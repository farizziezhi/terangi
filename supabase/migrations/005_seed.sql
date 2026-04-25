-- =============================================
-- Terangi: Step 5 — Seed Data (Locations)
-- Run AFTER 004_functions.sql
-- These are sample locations — you can DELETE and replace with real data later
-- =============================================

INSERT INTO locations (name, category, address, phone, latitude, longitude, operational_hours) VALUES
-- Jakarta
('Dinas Sosial DKI Jakarta', 'dinas_sosial', 'Jl. Merdeka Selatan No.8, Jakarta Pusat', '(021) 3813295', -6.1754, 106.8272, 'Senin-Jumat 08:00-16:00'),
('RSUP Fatmawati', 'rumah_sakit', 'Jl. RS Fatmawati Raya, Cilandak, Jakarta Selatan', '(021) 7501524', -6.2929, 106.7936, '24 Jam'),
('Pusat Krisis Perempuan Rifka Annisa', 'pusat_krisis', 'Jl. Gatot Subroto Kav. 44, Jakarta Selatan', '(021) 5205525', -6.2352, 106.8243, 'Senin-Jumat 09:00-17:00'),
('KPAI - Komisi Perlindungan Anak Indonesia', 'lembaga_perlindungan_anak', 'Jl. Teuku Umar No.10-12, Menteng, Jakarta Pusat', '(021) 31901556', -6.1943, 106.8387, 'Senin-Jumat 08:00-16:00'),
('Panti Sosial Bina Insan Bangun Daya', 'panti_rehabilitasi', 'Jl. Cipinang Besar Selatan No.12, Jakarta Timur', '(021) 8191512', -6.2297, 106.8729, 'Senin-Sabtu 08:00-15:00'),
('RSUD Budhi Asih', 'rumah_sakit', 'Jl. Dewi Sartika No.200, Cawang, Jakarta Timur', '(021) 8009242', -6.2547, 106.8646, '24 Jam'),

-- Bandung
('Dinas Sosial Kota Bandung', 'dinas_sosial', 'Jl. Ambon No.1, Citarum, Bandung', '(022) 4232338', -6.9147, 107.6098, 'Senin-Jumat 08:00-16:00'),
('RSUP Dr. Hasan Sadikin', 'rumah_sakit', 'Jl. Pasteur No.38, Pasteur, Bandung', '(022) 2034953', -6.8955, 107.5938, '24 Jam'),

-- Surabaya
('Dinas Sosial Kota Surabaya', 'dinas_sosial', 'Jl. Arief Rachman Hakim No.99, Keputih, Surabaya', '(031) 5946014', -7.2756, 112.7513, 'Senin-Jumat 08:00-16:00'),
('Posko Bencana PMI Kota Surabaya', 'posko_bencana', 'Jl. Bung Tomo No.1, Surabaya', '(031) 5027582', -7.2624, 112.7473, '24 Jam'),

-- Yogyakarta
('Dinas Sosial DIY', 'dinas_sosial', 'Jl. Janti No.159, Banguntapan, Bantul, Yogyakarta', '(0274) 586890', -7.7956, 110.3940, 'Senin-Jumat 08:00-16:00'),
('Rifka Annisa Women''s Crisis Center', 'pusat_krisis', 'Jl. Jambon IV, Kricak, Tegalrejo, Yogyakarta', '(0274) 552171', -7.7713, 110.3534, 'Senin-Jumat 08:00-16:00'),

-- Semarang
('RSUP Dr. Kariadi', 'rumah_sakit', 'Jl. Dr. Sutomo No.16, Semarang', '(024) 8413476', -6.9932, 110.4203, '24 Jam'),

-- Medan
('Dinas Sosial Kota Medan', 'dinas_sosial', 'Jl. Pinang Baris No.50, Medan', '(061) 8461944', 3.5896, 98.6738, 'Senin-Jumat 08:00-16:00'),

-- Makassar
('Dinas Sosial Kota Makassar', 'dinas_sosial', 'Jl. A.P. Pettarani No.2, Makassar', '(0411) 449774', -5.1477, 119.4327, 'Senin-Jumat 08:00-16:00');
