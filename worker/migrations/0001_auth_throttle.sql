-- Migration 0001: auth throttle columns for tenant_users
--
-- Adds per-account lockout tracking used by admin-reset-password-self
-- (worker/src/index.ts) to defend against brute-forcing the 4-8 digit
-- master PIN: after RESET_MAX_ATTEMPTS (5) consecutive wrong-PIN attempts
-- for the same tenant+username, resets are locked out for
-- RESET_LOCKOUT_MINUTES (15) minutes.
--
-- HOW TO APPLY (manual, one-time -- this migration is NOT run automatically
-- by the worker or by wrangler on deploy):
--
--   npx wrangler d1 execute <DATABASE_NAME_OR_BINDING> \
--     --file=./worker/migrations/0001_auth_throttle.sql --remote
--
--   (drop --remote to apply to your local/dev D1 instance instead)
--
-- IMPORTANT / IDEMPOTENCY NOTE: SQLite's `ALTER TABLE ... ADD COLUMN` has no
-- `IF NOT EXISTS` guard, so re-running this file against a database that
-- already has these columns will fail with "duplicate column name:
-- failed_reset_attempts" (or similarly for reset_locked_until). That failure
-- is harmless in effect -- the columns already exist and no data is lost --
-- but do not wire this into an automated/repeatable migration runner without
-- first checking column existence (e.g. via `PRAGMA table_info(tenant_users)`)
-- or tracking applied migrations in a separate table. For a brand-new
-- database created from schema-full.sql, these columns already exist from
-- the CREATE TABLE statement, so this file is only needed to patch
-- already-provisioned/deployed databases.

ALTER TABLE tenant_users ADD COLUMN failed_reset_attempts INTEGER NOT NULL DEFAULT 0;
ALTER TABLE tenant_users ADD COLUMN reset_locked_until TEXT;
