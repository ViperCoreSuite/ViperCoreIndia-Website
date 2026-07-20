-- Migration 0003: download_keys inventory (per-edition, alongside activation_keys).
-- Gates who may download the installer from the website and encodes which
-- edition + version the key serves. Idempotent (IF NOT EXISTS) — safe to apply
-- to each edition DB (restaurant + retail).

CREATE TABLE IF NOT EXISTS download_keys (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key_code TEXT NOT NULL UNIQUE,
    product TEXT NOT NULL CHECK (product IN ('restaurant', 'retail')),
    version TEXT,                          -- specific version to serve, or NULL = latest active release
    status TEXT NOT NULL DEFAULT 'active'
        CHECK (status IN ('active', 'revoked')),
    download_count INTEGER NOT NULL DEFAULT 0,
    last_used_at TEXT,
    notes TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_download_keys_lookup ON download_keys (key_code, status);
