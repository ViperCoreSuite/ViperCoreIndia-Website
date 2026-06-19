import { NextRequest, NextResponse } from "next/server";

const CLOUDFLARE_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID || "";
const CLOUDFLARE_API_TOKEN = process.env.CLOUDFLARE_API_TOKEN || "";
const D1_DATABASE_ID_RESTAURANT = process.env.D1_DATABASE_ID_RESTAURANT || "";
const D1_DATABASE_ID_RETAIL = process.env.D1_DATABASE_ID_RETAIL || "";
const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://viper-core.com"
).replace(/\/+$/, "");

const D1_BY_APP: Record<string, string> = {
  restaurant: D1_DATABASE_ID_RESTAURANT,
  retail: D1_DATABASE_ID_RETAIL,
};

async function queryD1(databaseId: string, sql: string, params?: unknown[]) {
  const url = `https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/d1/database/${databaseId}/query`;

  const body: Record<string, unknown> = { sql };
  if (params) body.params = params;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${CLOUDFLARE_API_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`D1 query failed: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  if (!data.success) {
    throw new Error(data.errors?.[0]?.message || "D1 query failed");
  }

  return data.result?.[0]?.results || [];
}

export async function GET(request: NextRequest) {
  if (!CLOUDFLARE_API_TOKEN) {
    return NextResponse.json(
      { success: false, message: "Server configuration error" },
      { status: 500 }
    );
  }

  const app = request.nextUrl.searchParams.get("app") || "restaurant";
  const databaseId = D1_BY_APP[app];

  if (!databaseId) {
    return NextResponse.json(
      { success: false, message: `Unknown app: ${app}` },
      { status: 400 }
    );
  }

  try {
    const rows = await queryD1(
      databaseId,
      `SELECT id, version, file_name, sha256, release_notes, mandatory,
              file_size, published_at, download_url
       FROM app_releases
       WHERE channel = ? AND platform = ? AND arch = ? AND active = ?
       ORDER BY published_at DESC
       LIMIT 1`,
      ["stable", "win32", "x64", 1]
    );

    if (!rows || rows.length === 0) {
      return NextResponse.json(
        { success: false, message: "No release available" },
        { status: 404 }
      );
    }

    const release = rows[0];

    const downloadUrl =
      release.download_url ||
      `${SITE_URL}/api/download/${app}/${release.file_name}`;

    return NextResponse.json({
      success: true,
      app,
      version: release.version,
      fileName: release.file_name,
      sha256: release.sha256,
      releaseNotes: release.release_notes,
      mandatory: Boolean(release.mandatory),
      fileSize: release.file_size,
      publishedAt: release.published_at,
      downloadUrl,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
