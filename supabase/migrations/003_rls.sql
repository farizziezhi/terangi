-- =============================================
-- Terangi: Step 3 — Row Level Security Policies
-- Run AFTER 002_tables.sql
-- =============================================

-- PROFILES
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "User bisa lihat profil sendiri" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "User bisa update profil sendiri" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Semua bisa lihat profil konselor" ON profiles FOR SELECT USING (role = 'konselor');

-- SERVICE PROVIDERS
ALTER TABLE service_providers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Semua bisa lihat data provider" ON service_providers FOR SELECT USING (TRUE);
CREATE POLICY "Konselor update data sendiri" ON service_providers FOR UPDATE USING (profile_id = auth.uid());

-- CHAT SESSIONS
ALTER TABLE chat_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "User lihat sesi sendiri" ON chat_sessions FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Konselor lihat sesi mereka" ON chat_sessions FOR SELECT
  USING (provider_id IN (SELECT id FROM service_providers WHERE profile_id = auth.uid()));
CREATE POLICY "User buat sesi" ON chat_sessions FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "Update sesi jika terlibat" ON chat_sessions FOR UPDATE
  USING (user_id = auth.uid() OR provider_id IN (
    SELECT id FROM service_providers WHERE profile_id = auth.uid()
  ));

-- APPOINTMENTS
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "User lihat jadwal sendiri" ON appointments FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "User buat jadwal" ON appointments FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "Konselor lihat semua jadwal" ON appointments FOR SELECT
  USING (EXISTS (SELECT 1 FROM service_providers WHERE profile_id = auth.uid()));
CREATE POLICY "Konselor update status jadwal" ON appointments FOR UPDATE
  USING (EXISTS (SELECT 1 FROM service_providers WHERE profile_id = auth.uid()));

-- LOCATIONS
ALTER TABLE locations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Semua bisa lihat lokasi aktif" ON locations FOR SELECT USING (is_active = TRUE);

-- NOTIFICATIONS
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "User lihat notif sendiri" ON notifications FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "User update notif sendiri" ON notifications FOR UPDATE USING (user_id = auth.uid());
