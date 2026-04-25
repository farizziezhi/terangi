-- =============================================
-- Terangi: Step 6 — Specialization + Admin
-- Run in Supabase SQL Editor
-- =============================================

-- 1. Add specialization column to appointments
ALTER TABLE appointments ADD COLUMN IF NOT EXISTS specialization TEXT;

-- 2. Admin RLS Policies

-- Admin can see all profiles
CREATE POLICY "Admin lihat semua profil" ON profiles FOR SELECT
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- Admin can update any profile (promote/demote)
CREATE POLICY "Admin update semua profil" ON profiles FOR UPDATE
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- Admin can INSERT service_providers (promote user to konselor)
CREATE POLICY "Admin insert provider" ON service_providers FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- Admin can DELETE service_providers (demote konselor)
CREATE POLICY "Admin delete provider" ON service_providers FOR DELETE
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- Admin can UPDATE service_providers
CREATE POLICY "Admin update provider" ON service_providers FOR UPDATE
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- Admin can see & manage all appointments
CREATE POLICY "Admin lihat semua jadwal" ON appointments FOR SELECT
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admin update jadwal" ON appointments FOR UPDATE
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- Admin can manage locations (CRUD)
CREATE POLICY "Admin insert lokasi" ON locations FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admin update lokasi" ON locations FOR UPDATE
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "Admin delete lokasi" ON locations FOR DELETE
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

-- Admin can insert notifications
CREATE POLICY "Admin insert notifikasi" ON notifications FOR INSERT
  WITH CHECK (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));
