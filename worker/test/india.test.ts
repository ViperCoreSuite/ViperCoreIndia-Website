import { describe, it, expect } from 'vitest';
import worker from '../src/index';
import { makeEnv, seedKey, seedRelease, post, get, tenantPayload } from './harness.mjs';

// New editions added alongside the existing UAE 'restaurant'/'retail' products.
// These tests prove: (a) 'india-restaurant' and 'india-retail' route to their
// own D1 databases and R2 buckets and work end-to-end through real flows
// (activation + check-update), (b) the hyphenated product id survives
// /download/:product/:file URL building AND parsing, and (c) the india
// editions never leak into (or read from) the UAE databases.

const KEY = 'ABCDE-FGHIJ-KLMNO-PQRST-UVWXY';

describe('india editions route to their own D1 databases', () => {
  it('india-restaurant: activation creates a tenant only in the india-restaurant DB', async () => {
    const { env, indiaRestaurant, restaurant, retail, indiaRetail } = makeEnv();
    seedKey(indiaRestaurant, KEY);

    const { status, body } = await post(worker, env, 'initialize-tenant', tenantPayload('india-restaurant', KEY));
    expect(status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.tenant.tenant_id).toBe('tenant-india-restaurant-1');
    expect(body.adminUser.username).toBe('admin');

    // Key consumed in the india-restaurant DB.
    const key = indiaRestaurant.prepare('SELECT status FROM activation_keys WHERE key_code = ?').get(KEY);
    expect(key.status).toBe('used');

    // Not visible from any other edition's database.
    expect(restaurant.prepare('SELECT COUNT(*) AS n FROM tenants').get().n).toBe(0);
    expect(retail.prepare('SELECT COUNT(*) AS n FROM tenants').get().n).toBe(0);
    expect(indiaRetail.prepare('SELECT COUNT(*) AS n FROM tenants').get().n).toBe(0);
  });

  it('india-retail: the same key code can be issued independently from every other edition', async () => {
    const { env, restaurant, indiaRestaurant, indiaRetail } = makeEnv();
    seedKey(restaurant, KEY);
    seedKey(indiaRestaurant, KEY);
    seedKey(indiaRetail, KEY);

    const r1 = await post(worker, env, 'initialize-tenant', tenantPayload('restaurant', KEY));
    const r2 = await post(worker, env, 'initialize-tenant', tenantPayload('india-restaurant', KEY, { tenantId: 'tenant-india-restaurant-1' }));
    const r3 = await post(worker, env, 'initialize-tenant', tenantPayload('india-retail', KEY, { tenantId: 'tenant-india-retail-1' }));
    expect(r1.body.success).toBe(true);
    expect(r2.body.success).toBe(true);
    expect(r3.body.success).toBe(true);
  });

  it('india-retail: check-update offers an update, entitlement + audit all scoped to the india-retail DB, and mints a working download URL', async () => {
    const { env, indiaRetail, r2IndiaRetail } = makeEnv();
    seedKey(indiaRetail, KEY);
    await post(worker, env, 'initialize-tenant', tenantPayload('india-retail', KEY));

    const fileName = 'ViperCore-IndiaRetail-setup-1.1.0.exe';
    seedRelease(indiaRetail, { version: '1.1.0', fileName });
    r2IndiaRetail.put(`releases/${fileName}`, new Uint8Array([1, 2, 3, 4, 5]));

    const { status, body } = await post(worker, env, 'check-update', {
      product: 'india-retail',
      tenantId: 'tenant-india-retail-1',
      appInstanceId: 'device-1',
      currentVersion: '1.0.0',
    });
    expect(status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.updateAvailable).toBe(true);
    expect(body.latestVersion).toBe('1.1.0');
    expect(body.updatesEntitled).toBe(true);
    expect(body.product).toBe('india-retail');

    // Hyphenated product id must round-trip through buildDownloadUrl AND the
    // GET /download/:product/:file parser, which splits on the FIRST '/' only
    // (not on '-'), so "india-retail" must not be mistaken for a path segment
    // boundary.
    expect(body.downloadUrl).toContain(`/download/india-retail/${fileName}`);
    expect(body.downloadUrl).toContain('token=');
    expect(body.downloadUrl).not.toContain('/download/india/retail/'); // would indicate a bad split

    // The minted token actually authorizes a real stream from the india-retail
    // R2 bucket (proves selectBucket picked the right bucket for the hyphenated id).
    const dl = await worker.fetch(new Request(body.downloadUrl, { method: 'GET' }), env as any);
    expect(dl.status).toBe(200);
    expect(dl.headers.get('Content-Disposition')).toContain(fileName);
    expect(new Uint8Array(await dl.arrayBuffer()).length).toBe(5);
  });

  it('india-restaurant activation is invisible to check-update on india-retail (edition isolation)', async () => {
    const { env, indiaRestaurant } = makeEnv();
    seedKey(indiaRestaurant, KEY);
    await post(worker, env, 'initialize-tenant', tenantPayload('india-restaurant', KEY));

    const { status } = await post(worker, env, 'check-update', {
      product: 'india-retail',
      tenantId: 'tenant-india-restaurant-1',
      appInstanceId: 'device-1',
      currentVersion: '1.0.0',
    });
    expect(status).toBe(404);
  });

  it('latest-release: works independently for both india editions (public GET route)', async () => {
    const { env, indiaRestaurant, indiaRetail } = makeEnv();
    seedRelease(indiaRestaurant, { version: '3.0.0', fileName: 'ir.exe' });
    seedRelease(indiaRetail, { version: '4.0.0', fileName: 'irt.exe' });

    const resRestaurant = await get(worker, env, 'latest-release?product=india-restaurant');
    const resRetail = await get(worker, env, 'latest-release?product=india-retail');

    expect(resRestaurant.body.available).toBe(true);
    expect(resRestaurant.body.version).toBe('3.0.0');
    expect(resRestaurant.body.downloadUrl).toContain('/download/india-restaurant/ir.exe');

    expect(resRetail.body.available).toBe(true);
    expect(resRetail.body.version).toBe('4.0.0');
    expect(resRetail.body.downloadUrl).toContain('/download/india-retail/irt.exe');
  });

  it('GET /download/:product/:file: parses the hyphenated product before the auth check (401, not 400)', async () => {
    const { env, r2IndiaRestaurant } = makeEnv();
    r2IndiaRestaurant.put('releases/setup.exe', new Uint8Array([9, 9]));
    // No key/token -> must be refused for lack of authorization (401), which only
    // happens if selectBucket recognised "india-restaurant" as a real edition.
    // An unrecognised product would instead 400 ("Unknown product edition").
    const res = await get(worker, env, 'download/india-restaurant/setup.exe');
    expect(res.status).toBe(401);
  });

  it('GET /download/:product/:file: 400 on a product that merely LOOKS like an india edition', async () => {
    const { env } = makeEnv();
    const res = await get(worker, env, 'download/india-bogus/setup.exe');
    expect(res.status).toBe(400);
  });

  it('rejects requests with an unknown product with a message listing all four editions', async () => {
    const { env } = makeEnv();
    const { status, body } = await post(worker, env, 'check-update', {
      product: 'bogus',
      tenantId: 'x',
      appInstanceId: 'y',
    });
    expect(status).toBe(400);
    expect(body.message).toMatch(/india-restaurant/);
    expect(body.message).toMatch(/india-retail/);
    expect(body.message).toMatch(/restaurant/);
    expect(body.message).toMatch(/retail/);
  });

  it('verify-download-key\'s cross-edition scan reaches the india DBs too (not found here, since no key is seeded, but must not 500)', async () => {
    const { env } = makeEnv();
    const { status, body } = await post(worker, env, 'verify-download-key', { downloadKey: 'NOPE' });
    expect(status).toBe(403);
    expect(body.success).toBe(false);
  });
});
