-- =============================================
-- Terangi: Step 2 — Create Tables
-- Run AFTER 001_extensions.sql
-- =============================================

-- Profiles (linked to auth.users)
CREATE TABLE profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name   TEXT NOT NULL,
  phone       TEXT,
  role        TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'konselor', 'admin')),
  avatar_url  TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Service Providers (konselor details)
CREATE TABLE service_providers (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id      UUID UNIQUE NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  specialization  TEXT[] NOT NULL DEFAULT '{}',
  institution     TEXT,
  bio             TEXT,
  is_online       BOOLEAN NOT NULL DEFAULT FALSE,
  last_online_at  TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Chat Sessions (metadata only — messages are broadcast, not stored)
CREATE TABLE chat_sessions (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID NOT NULL REFERENCES profiles(id),
  provider_id     UUID NOT NULL REFERENCES service_providers(id),
  channel_name    TEXT NOT NULL UNIQUE,
  status          TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'ended')),
  started_at      TIMESTAMPTZ DEFAULT NOW(),
  ended_at        TIMESTAMPTZ
);

-- Appointments (booking system)
CREATE TABLE appointments (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID NOT NULL REFERENCES profiles(id),
  provider_id     UUID REFERENCES service_providers(id),
  method          TEXT NOT NULL CHECK (method IN ('daring', 'luring')),
  scheduled_at    TIMESTAMPTZ NOT NULL,
  topic           TEXT,
  location_note   TEXT,
  meeting_link    TEXT,
  status          TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  rejection_note  TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Locations (social service locations with PostGIS)
CREATE TABLE locations (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name              TEXT NOT NULL,
  category          TEXT NOT NULL CHECK (category IN (
    'dinas_sosial', 'panti_rehabilitasi', 'rumah_sakit',
    'pusat_krisis', 'lembaga_perlindungan_anak', 'posko_bencana'
  )),
  address           TEXT NOT NULL,
  phone             TEXT,
  latitude          DOUBLE PRECISION NOT NULL,
  longitude         DOUBLE PRECISION NOT NULL,
  geom              GEOMETRY(Point, 4326) GENERATED ALWAYS AS (
                      ST_SetSRID(ST_MakePoint(longitude, latitude), 4326)
                    ) STORED,
  operational_hours TEXT,
  is_active         BOOLEAN DEFAULT TRUE,
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

-- Spatial index
CREATE INDEX locations_geom_idx ON locations USING GIST(geom);

-- Notifications
CREATE TABLE notifications (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES profiles(id),
  title         TEXT NOT NULL,
  body          TEXT NOT NULL,
  type          TEXT NOT NULL CHECK (type IN ('appointment_approved', 'appointment_rejected', 'system')),
  reference_id  UUID,
  is_read       BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);
