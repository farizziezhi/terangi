-- =============================================
-- Terangi: Step 7 — Fix Admin RLS (self-referencing policy fix)
-- Run this in Supabase SQL Editor
-- =============================================

-- 1. Create a SECURITY DEFINER function to check admin role
--    This bypasses RLS, preventing the infinite recursion issue
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- 2. Drop the broken self-referencing policies from 006
DROP POLICY IF EXISTS "Admin lihat semua profil" ON profiles;
DROP POLICY IF EXISTS "Admin update semua profil" ON profiles;
DROP POLICY IF EXISTS "Admin insert lokasi" ON locations;
DROP POLICY IF EXISTS "Admin update lokasi" ON locations;
DROP POLICY IF EXISTS "Admin delete lokasi" ON locations;
DROP POLICY IF EXISTS "Admin insert notifikasi" ON notifications;

-- 3. Also drop admin-related appointment policies if they exist
DROP POLICY IF EXISTS "Admin lihat semua jadwal" ON appointments;
DROP POLICY IF EXISTS "Admin update semua jadwal" ON appointments;

-- 4. Recreate all admin policies using the safe is_admin() function

-- Profiles: Admin can see all profiles
CREATE POLICY "Admin lihat semua profil" ON profiles FOR SELECT
  USING (is_admin());

-- Profiles: Admin can update any profile (promote/demote)
CREATE POLICY "Admin update semua profil" ON profiles FOR UPDATE
  USING (is_admin());

-- Appointments: Admin can see all appointments
CREATE POLICY "Admin lihat semua jadwal" ON appointments FOR SELECT
  USING (is_admin());

-- Appointments: Admin can update any appointment (force-assign)
CREATE POLICY "Admin update semua jadwal" ON appointments FOR UPDATE
  USING (is_admin());

-- Locations: Admin CRUD
CREATE POLICY "Admin insert lokasi" ON locations FOR INSERT
  WITH CHECK (is_admin());

CREATE POLICY "Admin update lokasi" ON locations FOR UPDATE
  USING (is_admin());

CREATE POLICY "Admin delete lokasi" ON locations FOR DELETE
  USING (is_admin());

-- Notifications: Admin can create notifications
CREATE POLICY "Admin insert notifikasi" ON notifications FOR INSERT
  WITH CHECK (is_admin());

-- Service Providers: Admin can insert (when promoting users)
DROP POLICY IF EXISTS "Admin insert provider" ON service_providers;
CREATE POLICY "Admin insert provider" ON service_providers FOR INSERT
  WITH CHECK (is_admin());

-- Service Providers: Admin can update any provider
DROP POLICY IF EXISTS "Admin update provider" ON service_providers;
CREATE POLICY "Admin update provider" ON service_providers FOR UPDATE
  USING (is_admin());

-- Service Providers: Admin can delete provider (when demoting)
DROP POLICY IF EXISTS "Admin delete provider" ON service_providers;
CREATE POLICY "Admin delete provider" ON service_providers FOR DELETE
  USING (is_admin());
