-- D1 schema for app releases
CREATE TABLE IF NOT EXISTS app_releases (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    channel TEXT NOT NULL DEFAULT 'stable',
    platform TEXT NOT NULL DEFAULT 'win32',
    arch TEXT NOT NULL DEFAULT 'x64',
    version TEXT NOT NULL,
    file_name TEXT NOT NULL,
    sha256 TEXT,
    release_notes TEXT,
    mandatory INTEGER NOT NULL DEFAULT 0,
    file_size INTEGER,
    download_url TEXT,
    active INTEGER NOT NULL DEFAULT 1,
    published_at TEXT NOT NULL DEFAULT (datetime('now')),
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_app_releases_lookup
    ON app_releases (channel, platform, arch, active);
