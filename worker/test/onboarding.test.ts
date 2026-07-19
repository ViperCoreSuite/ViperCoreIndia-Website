import { describe, it, expect } from 'vitest';
import worker from '../src/index';
import { makeEnv, seedKey, seedRelease, post, get, tenantPayload } from './harness.mjs';

const KEY = 'ABCDE-FGHIJ-KLMNO-PQRST-UVWXY';

describe('customer onboarding — activation', () => {
  it('activates a valid key: creates tenant, admin, device, and year-1 maintenance', async () => {
    const { env, restaurant } = makeEnv();
    seedKey(restaurant, KEY);

    const { status, body } = await post(worker, env, 'initialize-tenant', tenantPayload('restaurant', KEY));
    expect(status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.tenant.tenant_id).toBe('tenant-restaurant-1');
    expect(body.adminUser.username).toBe('admin');

    // Key is now consumed.
    const key = restaurant.prepare('SELECT status FROM activation_keys WHERE key_code = ?').get(KEY);
    expect(key.status).toBe('used');

    // A 1-year maintenance subscription was granted (year one included).
    const tenant = restaurant.prepare("SELECT id FROM tenants WHERE tenant_id = 'tenant-restaurant-1'").get();
    const sub = restaurant.prepare('SELECT status, plan_name FROM tenant_subscriptions WHERE tenant_id = ?').get(tenant.id);
    expect(sub.status).toBe('active');
    expect(sub.plan_name).toBe('maintenance-annual');
  });

  it('rejects a malformed activation key (400)', async () => {
    const { env } = makeEnv();
    const { status, body } = await post(worker, env, 'initialize-tenant', tenantPayload('restaurant', 'not-a-key'));
    expect(status).toBe(400);
    expect(body.success).toBe(false);
  });

  it('rejects reusing an already-used key (409)', async () => {
    const { env, restaurant } = makeEnv();
    seedKey(restaurant, KEY);
    await post(worker, env, 'initialize-tenant', tenantPayload('restaurant', KEY));
    const second = await post(worker, env, 'initialize-tenant', tenantPayload('restaurant', KEY, { tenantId: 'tenant-restaurant-2', appInstanceId: 'device-2' }));
    expect(second.status).toBe(409);
  });

  it('idempotent retry: same installation re-activating with its own consumed key succeeds', async () => {
    // Scenario: worker activation succeeded but the app's LOCAL persistence failed;
    // the customer retries with the same key from the same appInstanceId. Must not brick.
    const { env, restaurant } = makeEnv();
    seedKey(restaurant, KEY);
    const first = await post(worker, env, 'initialize-tenant', tenantPayload('restaurant', KEY));
    expect(first.status).toBe(200);

    const retry = await post(worker, env, 'initialize-tenant', tenantPayload('restaurant', KEY));
    expect(retry.status).toBe(200);
    expect(retry.body.success).toBe(true);
    expect(retry.body.idempotentRetry).toBe(true);
    expect(retry.body.tenant.tenant_id).toBe('tenant-restaurant-1');
    expect(retry.body.adminUser.username).toBe('admin');

    // No duplicate tenant was created.
    const n = restaurant.prepare('SELECT COUNT(*) AS n FROM tenants').get();
    expect(n.n).toBe(1);
  });

  it('rejects a request with no/invalid product (400)', async () => {
    const { env, restaurant } = makeEnv();
    seedKey(restaurant, KEY);
    const { status, body } = await post(worker, env, 'initialize-tenant', tenantPayload('', KEY));
    expect(status).toBe(400);
    expect(String(body.message)).toMatch(/product/i);
  });

  it('rejects a too-short PIN and a weak admin password', async () => {
    const { env, restaurant } = makeEnv();
    seedKey(restaurant, KEY);
    const badPin = await post(worker, env, 'initialize-tenant', tenantPayload('restaurant', KEY, { masterPin: '12' }));
    expect(badPin.status).toBe(400);
    seedKey(restaurant, 'AAAAA-BBBBB-CCCCC-DDDDD-EEEEE');
    const badPw = await post(worker, env, 'initialize-tenant', tenantPayload('restaurant', 'AAAAA-BBBBB-CCCCC-DDDDD-EEEEE', { adminPassword: '123' }));
    expect(badPw.status).toBe(400);
  });
});

describe('editions are isolated', () => {
  it('a restaurant activation is invisible to the retail database', async () => {
    const { env, restaurant } = makeEnv();
    seedKey(restaurant, KEY);
    await post(worker, env, 'initialize-tenant', tenantPayload('restaurant', KEY));

    // Same tenantId, but asking as retail → not found (separate DB).
    const { status } = await post(worker, env, 'check-update', {
      product: 'retail',
      tenantId: 'tenant-restaurant-1',
      appInstanceId: 'device-1',
      currentVersion: '1.0.0',
    });
    expect(status).toBe(404);
  });

  it('the same key code can be issued independently per edition', async () => {
    const { env, restaurant, retail } = makeEnv();
    seedKey(restaurant, KEY);
    seedKey(retail, KEY);
    const r1 = await post(worker, env, 'initialize-tenant', tenantPayload('restaurant', KEY));
    const r2 = await post(worker, env, 'initialize-tenant', tenantPayload('retail', KEY, { tenantId: 'tenant-retail-1' }));
    expect(r1.body.success).toBe(true);
    expect(r2.body.success).toBe(true);
  });
});

describe('subscription-status', () => {
  it('reports the included first-year maintenance with remaining days', async () => {
    const { env, restaurant } = makeEnv();
    seedKey(restaurant, KEY);
    await post(worker, env, 'initialize-tenant', tenantPayload('restaurant', KEY));

    const { status, body } = await post(worker, env, 'subscription-status', {
      product: 'restaurant',
      tenantId: 'tenant-restaurant-1',
    });
    expect(status).toBe(200);
    expect(body.subscription.status).toBe('active');
    expect(body.subscription.remainingDays).toBeGreaterThan(360);
  });
});

async function activate(env: any, db: any, product = 'restaurant') {
  seedKey(db, KEY);
  await post(worker, env, 'initialize-tenant', tenantPayload(product, KEY));
}

describe('check-update — lifetime access + maintenance-gated updates', () => {
  it('reports no update when none is configured (app still works)', async () => {
    const { env, restaurant } = makeEnv();
    await activate(env, restaurant);
    const { status, body } = await post(worker, env, 'check-update', {
      product: 'restaurant', tenantId: 'tenant-restaurant-1', appInstanceId: 'device-1', currentVersion: '1.0.0',
    });
    expect(status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.updateAvailable).toBe(false);
  });

  it('offers a newer version while maintenance is active', async () => {
    const { env, restaurant } = makeEnv();
    await activate(env, restaurant);
    seedRelease(restaurant, { version: '1.1.0' });
    const { body } = await post(worker, env, 'check-update', {
      product: 'restaurant', tenantId: 'tenant-restaurant-1', appInstanceId: 'device-1', currentVersion: '1.0.0',
    });
    expect(body.updateAvailable).toBe(true);
    expect(body.latestVersion).toBe('1.1.0');
    expect(body.updatesEntitled).toBe(true);
    expect(body.downloadUrl).toBeTruthy();
    // Regression guard: the download URL must be the worker's own R2-streaming
    // /download route, NOT the stale app_releases.download_url column the CI
    // pipeline writes (https://vipercore.app/api/download/... — a dead path on
    // the now-static site). See buildDownloadUrl() in the worker.
    expect(body.downloadUrl).toContain('/download/restaurant/');
    expect(body.downloadUrl).not.toContain('/api/download/');
    expect(body.downloadUrl).not.toContain('vipercore.app');
  });

  it('recomputes the download URL even when the stored column is a dead /api/download link, and it streams from R2', async () => {
    const { env, restaurant, r2Restaurant } = makeEnv();
    await activate(env, restaurant);
    const fileName = 'ViperCore-Restaurant-setup-1.1.0.exe';
    // Seed exactly the broken shape observed in production D1.
    seedRelease(restaurant, {
      version: '1.1.0',
      fileName,
      downloadUrl: `https://vipercore.app/api/download/restaurant/${fileName}`,
    });
    // Put the actual installer bytes in R2 so the recomputed URL can serve them.
    r2Restaurant.put(`releases/${fileName}`, new Uint8Array([1, 2, 3, 4, 5]));

    const { body } = await post(worker, env, 'check-update', {
      product: 'restaurant', tenantId: 'tenant-restaurant-1', appInstanceId: 'device-1', currentVersion: '1.0.0',
    });
    expect(body.updateAvailable).toBe(true);
    expect(body.downloadUrl).toBe(`https://worker.test/download/restaurant/${fileName}`);

    // The recomputed URL must actually stream the installer from R2 (this is the
    // exact fetch the desktop updateService performs).
    const dl = await worker.fetch(new Request(body.downloadUrl, { method: 'GET' }), env as any);
    expect(dl.status).toBe(200);
    expect(new Uint8Array(await dl.arrayBuffer()).length).toBe(5);
  });

  it('withholds the update but does NOT lock the app when maintenance has lapsed', async () => {
    const { env, restaurant } = makeEnv();
    await activate(env, restaurant);
    seedRelease(restaurant, { version: '1.1.0' });
    // Expire the maintenance plan.
    const tenant = restaurant.prepare("SELECT id FROM tenants WHERE tenant_id = 'tenant-restaurant-1'").get();
    restaurant.prepare("UPDATE tenant_subscriptions SET expires_at = datetime('now','-1 day') WHERE tenant_id = ?").run(tenant.id);

    const { status, body } = await post(worker, env, 'check-update', {
      product: 'restaurant', tenantId: 'tenant-restaurant-1', appInstanceId: 'device-1', currentVersion: '1.0.0',
    });
    expect(status).toBe(200);           // not a lockout
    expect(body.success).toBe(true);
    expect(body.updateAvailable).toBe(false);
    expect(body.maintenanceExpired).toBe(true);
    expect(body.updatesEntitled).toBe(false);
  });

  it('reports already-on-latest when versions match', async () => {
    const { env, restaurant } = makeEnv();
    await activate(env, restaurant);
    seedRelease(restaurant, { version: '1.0.0' });
    const { body } = await post(worker, env, 'check-update', {
      product: 'restaurant', tenantId: 'tenant-restaurant-1', appInstanceId: 'device-1', currentVersion: '1.0.0',
    });
    expect(body.updateAvailable).toBe(false);
  });
});

describe('admin password recovery + brute-force lockout', () => {
  it('recovers the password with the correct master PIN', async () => {
    const { env, restaurant } = makeEnv();
    await activate(env, restaurant);
    const { status, body } = await post(worker, env, 'admin-reset-password-self', {
      product: 'restaurant', tenantId: 'tenant-restaurant-1', adminUsername: 'admin', masterPin: '1234', newPassword: 'newsecret1',
    });
    expect(status).toBe(200);
    expect(body.success).toBe(true);
  });

  it('locks out after repeated wrong PINs (429)', async () => {
    const { env, restaurant } = makeEnv();
    await activate(env, restaurant);
    let last;
    for (let i = 0; i < 5; i++) {
      last = await post(worker, env, 'admin-reset-password-self', {
        product: 'restaurant', tenantId: 'tenant-restaurant-1', adminUsername: 'admin', masterPin: '0000', newPassword: 'newsecret1',
      });
      expect(last.status).toBe(401);
    }
    // 6th attempt is now locked out — even the correct PIN is refused.
    const locked = await post(worker, env, 'admin-reset-password-self', {
      product: 'restaurant', tenantId: 'tenant-restaurant-1', adminUsername: 'admin', masterPin: '1234', newPassword: 'newsecret1',
    });
    expect(locked.status).toBe(429);
  });
});

describe('public release routes (website download page)', () => {
  it('latest-release: reports no release when none is published', async () => {
    const { env } = makeEnv();
    const { status, body } = await get(worker, env, 'latest-release?product=restaurant');
    expect(status).toBe(200);
    expect(body.available).toBe(false);
  });

  it('latest-release: returns version + a worker download URL', async () => {
    const { env, restaurant } = makeEnv();
    seedRelease(restaurant, { version: '1.2.0' });
    const { status, body } = await get(worker, env, 'latest-release?product=restaurant');
    expect(status).toBe(200);
    expect(body.available).toBe(true);
    expect(body.version).toBe('1.2.0');
    expect(body.downloadUrl).toContain('/download/restaurant/');
  });

  it('latest-release: 400 on unknown product', async () => {
    const { env } = makeEnv();
    expect((await get(worker, env, 'latest-release?product=bogus')).status).toBe(400);
  });

  it('latest-release: accepts legacy ?app= param', async () => {
    const { env, retail } = makeEnv();
    seedRelease(retail, { version: '2.0.0' });
    const { body } = await get(worker, env, 'latest-release?app=retail');
    expect(body.version).toBe('2.0.0');
  });

  it('download: streams the installer from R2 with attachment headers', async () => {
    const { env, r2Restaurant } = makeEnv();
    r2Restaurant.put('releases/ViperCore-Restaurant-setup-1.0.0.exe', new Uint8Array([1, 2, 3, 4, 5]));
    const res = await worker.fetch(
      new Request('https://worker.test/download/restaurant/ViperCore-Restaurant-setup-1.0.0.exe', { method: 'GET' }),
      env as any
    );
    expect(res.status).toBe(200);
    expect(res.headers.get('Content-Disposition')).toContain('attachment');
    expect(res.headers.get('Content-Length')).toBe('5');
    expect(new Uint8Array(await res.arrayBuffer()).length).toBe(5);
  });

  it('download: 404 when the file is not in the bucket', async () => {
    const { env } = makeEnv();
    expect((await get(worker, env, 'download/restaurant/missing.exe')).status).toBe(404);
  });

  it('download: 400 on a path-traversal / bad filename', async () => {
    const { env } = makeEnv();
    expect((await get(worker, env, 'download/restaurant/..%2f..%2fsecret')).status).toBe(400);
  });

  it('download: 400 on unknown product', async () => {
    const { env } = makeEnv();
    expect((await get(worker, env, 'download/bogus/x.exe')).status).toBe(400);
  });
});

describe('transport', () => {
  it('handles CORS preflight', async () => {
    const { env } = makeEnv();
    const res = await worker.fetch(new Request('https://worker.test/check-update', { method: 'OPTIONS' }), env as any);
    expect(res.status).toBe(200);
    expect(res.headers.get('Access-Control-Allow-Methods')).toContain('POST');
  });

  it('returns 404 for an unknown GET path', async () => {
    const { env } = makeEnv();
    const res = await worker.fetch(new Request('https://worker.test/check-update', { method: 'GET' }), env as any);
    expect(res.status).toBe(404);
  });

  it('rejects unsupported methods (405)', async () => {
    const { env } = makeEnv();
    const res = await worker.fetch(new Request('https://worker.test/check-update', { method: 'DELETE' }), env as any);
    expect(res.status).toBe(405);
  });
});
