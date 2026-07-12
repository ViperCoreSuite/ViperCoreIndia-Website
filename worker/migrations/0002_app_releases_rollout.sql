-- Migration 0002: reconcile the rollout_percent column the worker reads
-- (previously present only in live databases, missing from schema.sql).
--
-- Apply once to EACH edition's D1 database (restaurant and retail), e.g.:
--   npx wrangler d1 execute vipercore-releases-uae-restaurant \
--     --file=./worker/migrations/0002_app_releases_rollout.sql --remote
--   npx wrangler d1 execute vipercore-releases-uae-retail \
--     --file=./worker/migrations/0002_app_releases_rollout.sql --remote
--
-- SQLite has no "ADD COLUMN IF NOT EXISTS"; if the column already exists the
-- statement errors harmlessly ("duplicate column name") — skip that line.

ALTER TABLE app_releases ADD COLUMN rollout_percent INTEGER NOT NULL DEFAULT 100;
