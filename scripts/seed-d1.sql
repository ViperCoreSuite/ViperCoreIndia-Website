-- ============================================================
-- ViperCore D1 Seed Data
-- Run this against both Restaurant and Retail D1 databases
-- ============================================================

-- ─── Activation Keys ───────────────────────────────────────
-- Restaurant Edition keys (RC prefix)
INSERT OR IGNORE INTO activation_keys (key_code, status, notes, created_at) VALUES
  ('RC5A1-2F8JK-9N3WP-6T7XD-00001', 'available', 'Seed key - Restaurant', datetime('now')),
  ('RC8B3-4L1HM-5Q2YS-8V9AN-00002', 'available', 'Seed key - Restaurant', datetime('now')),
  ('RC2D7-6P4CJ-1K8RT-3W5BL-00003', 'used', 'Demo customer - Al Baik Marina', '2026-01-15 10:30:00'),
  ('RC9E5-7X2FN-3H6MQ-4J8KT-00004', 'used', 'Demo customer - Dubai Kitchen', '2026-02-20 14:15:00'),
  ('RC4G8-9R1DP-2V5WL-7M3HS-00005', 'reserved', 'Pending - Sharjah Cafe', '2026-03-10 09:00:00');

-- Retail Edition keys (RT prefix)
INSERT OR IGNORE INTO activation_keys (key_code, status, notes, created_at) VALUES
  ('RT3H2-8M5KJ-4N1WP-7V6XC-00001', 'available', 'Seed key - Retail', datetime('now')),
  ('RT7J9-1P3DL-6Q8YS-2W4AN-00002', 'available', 'Seed key - Retail', datetime('now')),
  ('RT5L4-9R2CJ-3K7BT-8X1MH-00003', 'used', 'Demo customer - Abu Dhabi Mart', '2026-01-20 11:45:00'),
  ('RT1N6-5T8FJ-2H4MQ-9J3WL-00004', 'used', 'Demo customer - Jumeirah Grocers', '2026-03-05 16:30:00'),
  ('RT8Q3-4W1PJ-7V6KS-5M2HD-00005', 'revoked', 'Refunded customer', '2026-02-01 08:00:00');

-- ─── Tenants ───────────────────────────────────────────────
INSERT OR IGNORE INTO tenants (tenant_id, tenant_name, tenant_location, contact_name, contact_phone, contact_email, contact_address, master_pin_hash, activation_key_id, activation_status, activated_at, created_at) VALUES
  ('TEN-001', 'Al Baik Marina', 'Dubai Marina, UAE', 'Ahmed Al Rashid', '+971 50 123 4567', 'ahmed@albaikmarina.ae', 'Marina Walk, Tower 3, Dubai', '$2a$12$LJ3m4ks8H2g9T1KjKLx5HqXv8N1M2P3Q4R5S6T7U8V9W0X1Y2Z3', 3, 'active', '2026-01-15 10:45:00', '2026-01-15 10:30:00'),
  ('TEN-002', 'Dubai Kitchen', 'Business Bay, UAE', 'Sara Mohammed', '+971 55 987 6543', 'sara@dubaikitchen.ae', 'Business Bay Tower A, Floor 12, Dubai', '$2a$12$Mk5N7P8Q9R0S1T2U3V4W5X6Y7Z8A9B0C1D2E3F4G5H6I7J8K9', 4, 'active', '2026-02-20 14:30:00', '2026-02-20 14:15:00'),
  ('TEN-003', 'Abu Dhabi Mart', 'Al Ain, UAE', 'Khalid Al Mansoori', '+971 56 456 7890', 'khalid@admart.ae', 'Al Ain Mall, Ground Floor, Abu Dhabi', '$2a$12$Np8Q9R0S1T2U3V4W5X6Y7Z8A9B0C1D2E3F4G5H6I7J8K9L0M1', 8, 'active', '2026-01-20 12:00:00', '2026-01-20 11:45:00'),
  ('TEN-004', 'Jumeirah Grocers', 'Jumeirah, UAE', 'Fatima Al Hashimi', '+971 50 321 0987', 'fatima@jgrocers.ae', 'Jumeirah Beach Road, Villa 42, Dubai', '$2a$12$Qr1S2T3U4V5W6X7Y8Z9A0B1C2D3E4F5G6H7I8J9K0L1M2N3O4', 9, 'active', '2026-03-05 17:00:00', '2026-03-05 16:30:00');

-- ─── Tenant Users ──────────────────────────────────────────
INSERT OR IGNORE INTO tenant_users (tenant_id, user_type, full_name, username, password_hash, pin_hash, login_method_preference, active, created_at) VALUES
  -- Al Baik Marina users
  (1, 'master_admin', 'Ahmed Al Rashid', 'ahmed', '$2a$12$LJ3m4ks8H2g9T1KjKLx5HqXv8N1M2P3Q4R5S6T7U8V9W0X1Y2Z3', '$2a$12$PIN1HASH2HASH3HASH4HASH5HASH6HASH7HASH8HASH9', 'both', 1, '2026-01-15 10:45:00'),
  (1, 'employee', 'Omar Hassan', 'omar', '$2a$12$HASHA1HASHB2HASHC3HASHD4HASHE5HASHF6HASHG7HASHH8', '$2a$12$PINA1HASHB2HASHC3HASHD4HASHE5HASHF6HASHG7HASHH8', 'pin', 1, '2026-01-16 09:00:00'),
  (1, 'employee', 'Layla Ibrahim', 'layla', '$2a$12$HASHI1HASHJ2HASHK3HASHL4HASHM5HASHN6HASHO7HASHQ8', '$2a$12$PINI1HASHJ2HASHK3HASHL4HASHM5HASHN6HASHO7HASHQ8', 'pin', 1, '2026-01-16 09:00:00'),
  -- Dubai Kitchen users
  (2, 'master_admin', 'Sara Mohammed', 'sara', '$2a$12$Mk5N7P8Q9R0S1T2U3V4W5X6Y7Z8A9B0C1D2E3F4G5H6I7J8K9', '$2a$12$PINM5N6O7P8Q9R0S1T2U3V4W5X6Y7Z8A9B0C1D2E3F4G5H6', 'both', 1, '2026-02-20 14:30:00'),
  (2, 'employee', 'Yusuf Ali', 'yusuf', '$2a$12$HASHK1HASHL2HASHM3HASHN4HASHO5HASHP6HASHQ7HASHR8', '$2a$12$PINK1HASHL2HASHM3HASHN4HASHO5HASHP6HASHQ7HASHR8', 'pin', 1, '2026-02-21 10:00:00'),
  -- Abu Dhabi Mart users
  (3, 'master_admin', 'Khalid Al Mansoori', 'khalid', '$2a$12$Np8Q9R0S1T2U3V4W5X6Y7Z8A9B0C1D2E3F4G5H6I7J8K9L0M1', '$2a$12$PINP8Q9R0S1T2U3V4W5X6Y7Z8A9B0C1D2E3F4G5H6I7J8K9', 'both', 1, '2026-01-20 12:00:00'),
  (3, 'employee', 'Nadia Saeed', 'nadia', '$2a$12$HASHS1HASHU2HASHV3HASHW4HASHX5HASHY6HASHZ7HASHA8', '$2a$12$PINS1HASHU2HASHV3HASHW4HASHX5HASHY6HASHZ7HASHA8', 'password', 1, '2026-01-21 08:30:00'),
  -- Jumeirah Grocers users
  (4, 'master_admin', 'Fatima Al Hashimi', 'fatima', '$2a$12$Qr1S2T3U4V5W6X7Y8Z9A0B1C2D3E4F5G6H7I8J9K0L1M2N3O4', '$2a$12$PINQ1R2S3T4U5V6W7X8Y9Z0A1B2C3D4E5F6G7H8I9J0K1L2M', 'both', 1, '2026-03-05 17:00:00'),
  (4, 'employee', 'Hassan Juma', 'hassan', '$2a$12$HASHB1HASHC2HASHD3HASHE4HASHF5HASHG6HASHH7HASHI8', '$2a$12$PINB1HASHC2HASHD3HASHE4HASHF5HASHG6HASHH7HASHI8', 'pin', 1, '2026-03-06 09:15:00');

-- ─── Tenant Devices ────────────────────────────────────────
INSERT OR IGNORE INTO tenant_devices (tenant_id, app_instance_id, machine_fingerprint_hash, platform, arch, app_version, status, first_registered_at, last_seen_at) VALUES
  (1, 'INST-001-A', '$2a$12$FP1HASH2HASH3HASH4HASH5', 'win32', 'x64', '0.1.0', 'active', '2026-01-15 10:50:00', '2026-06-18 08:30:00'),
  (1, 'INST-001-B', '$2a$12$FP2HASH2HASH3HASH4HASH5', 'win32', 'x64', '0.1.0', 'active', '2026-02-01 14:00:00', '2026-06-17 22:15:00'),
  (2, 'INST-002-A', '$2a$12$FP3HASH2HASH3HASH4HASH5', 'win32', 'x64', '0.1.0', 'active', '2026-02-20 14:35:00', '2026-06-18 09:00:00'),
  (3, 'INST-003-A', '$2a$12$FP4HASH2HASH3HASH4HASH5', 'win32', 'x64', '0.1.0', 'active', '2026-01-20 12:05:00', '2026-06-18 07:45:00'),
  (3, 'INST-003-B', '$2a$12$FP5HASH2HASH3HASH4HASH5', 'win32', 'x64', '0.1.0', 'inactive', '2026-01-25 11:00:00', '2026-04-10 16:30:00'),
  (4, 'INST-004-A', '$2a$12$FP6HASH2HASH3HASH4HASH5', 'win32', 'x64', '0.1.0', 'active', '2026-03-05 17:05:00', '2026-06-18 10:00:00');

-- ─── Tenant Subscriptions ──────────────────────────────────
INSERT OR IGNORE INTO tenant_subscriptions (tenant_id, plan_name, status, starts_at, expires_at, grace_until, notes, created_at) VALUES
  (1, 'premium', 'active', '2026-01-15 10:45:00', '2027-01-15 10:45:00', '2027-02-15 10:45:00', 'Lifetime purchase + 1yr premium', '2026-01-15 10:45:00'),
  (2, 'premium', 'active', '2026-02-20 14:30:00', '2027-02-20 14:30:00', '2027-03-20 14:30:00', 'Lifetime purchase + 1yr premium', '2026-02-20 14:30:00'),
  (3, 'premium', 'active', '2026-01-20 12:00:00', '2027-01-20 12:00:00', '2027-02-20 12:00:00', 'Lifetime purchase + 1yr premium', '2026-01-20 12:00:00'),
  (4, 'premium', 'active', '2026-03-05 17:00:00', '2027-03-05 17:00:00', '2027-04-05 17:00:00', 'Lifetime purchase + 1yr premium', '2026-03-05 17:00:00');

-- ─── Update Audit Log ──────────────────────────────────────
INSERT OR IGNORE INTO update_audit_log (tenant_id, app_instance_id, action, current_version, target_version, channel, platform, arch, reason, created_at) VALUES
  (1, 'INST-001-A', 'allowed', '0.0.9', '0.1.0', 'stable', 'win32', 'x64', 'Normal update', '2026-03-01 10:00:00'),
  (1, 'INST-001-A', 'allowed', '0.1.0', '0.1.1', 'stable', 'win32', 'x64', 'Bug fix update', '2026-04-15 14:30:00'),
  (2, 'INST-002-A', 'allowed', '0.0.9', '0.1.0', 'stable', 'win32', 'x64', 'Normal update', '2026-03-05 09:15:00'),
  (3, 'INST-003-A', 'allowed', '0.0.9', '0.1.0', 'stable', 'win32', 'x64', 'Normal update', '2026-02-28 11:00:00'),
  (3, 'INST-003-A', 'no_update', '0.1.0', NULL, 'stable', 'win32', 'x64', 'Already on latest', '2026-06-18 08:00:00'),
  (4, 'INST-004-A', 'allowed', '0.0.9', '0.1.0', 'stable', 'win32', 'x64', 'Normal update', '2026-03-10 16:00:00');

-- ─── App Releases ──────────────────────────────────────────
-- (Run this on the app_releases table if it exists)
INSERT OR IGNORE INTO app_releases (channel, platform, arch, version, file_name, sha256, release_notes, mandatory, file_size, download_url, active, published_at) VALUES
  ('stable', 'win32', 'x64', '0.1.0', 'ViperCore-Restaurant-Setup.exe', 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', 'Initial release with billing, menu, inventory, and reporting', 0, 85432320, NULL, 1, '2026-03-01 10:00:00'),
  ('stable', 'win32', 'x64', '0.1.1', 'ViperCore-Restaurant-Setup.exe', 'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2', 'Bug fixes and performance improvements', 0, 86579200, NULL, 1, '2026-04-15 14:30:00'),
  ('stable', 'win32', 'x64', '0.1.0', 'ViperCore-Retail-Setup.exe', 'f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5', 'Initial retail release with quick checkout and inventory', 0, 79845376, NULL, 1, '2026-03-01 10:00:00'),
  ('stable', 'win32', 'x64', '0.1.1', 'ViperCore-Retail-Setup.exe', 'b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3', 'Bug fixes and performance improvements', 0, 80926720, NULL, 1, '2026-04-20 11:00:00');
