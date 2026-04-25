# Terangi — Platform Layanan Sosial Digital 🌟

Terangi adalah platform layanan sosial digital terintegrasi yang dirancang untuk menghubungkan pengguna dengan layanan bantuan profesional secara aman, cepat, dan mudah diakses. Platform ini memfasilitasi tiga peran utama: Pengguna (Klien), Konselor (Profesional/Lembaga), dan Administrator.

## ✨ Fitur Utama

### 👤 Untuk Pengguna
*   **Pencarian Bantuan Terarah**: Temukan konselor berdasarkan spesialisasi (Kesehatan Mental, Hukum, Perlindungan Anak, Rehabilitasi Narkoba, dll).
*   **Jadwal Sesi**: Buat janji temu dengan konselor pilihan melalui sistem penjadwalan yang mudah.
*   **Live Chat Aman**: Konsultasi waktu nyata (real-time) dengan konselor melalui platform chat yang aman.
*   **Peta Layanan Interaktif**: Temukan lokasi layanan sosial dan darurat di sekitar Anda melalui peta interaktif.
*   **Tombol Darurat (Panic Button)**: Akses cepat ke kontak darurat di situasi genting.

### 🩺 Untuk Konselor / Lembaga
*   **Manajemen Jadwal**: Terima, tinjau, dan kelola permintaan sesi dari pengguna.
*   **Status Ketersediaan**: Atur status *Online* / *Offline* untuk menerima chat darurat atau *walk-in*.
*   **Dashboard Khusus**: Pantau jadwal mendatang dan chat aktif di satu layar.

### 🛡️ Untuk Administrator
*   **Manajemen Pengguna & Konselor**: Promosikan pengguna menjadi konselor atau buat akun konselor baru secara langsung.
*   **Manajemen Spesialisasi**: Atur bidang keahlian untuk setiap konselor agar routing jadwal lebih akurat.
*   **Oversight Jadwal**: Tinjau semua jadwal yang tertunda dan lakukan *force-assign* ke konselor yang tersedia.
*   **Manajemen Lokasi**: Tambah dan kelola titik lokasi layanan yang tampil di peta interaktif.

## 🛠️ Tech Stack

*   **Frontend**: Next.js 14 (App Router), React, Tailwind CSS, TypeScript
*   **Backend & Auth**: Supabase (PostgreSQL, Auth, RLS Policies, Edge Functions)
*   **State & Data Fetching**: React Hooks, Supabase SSR
*   **Mapping**: Leaflet / React-Leaflet
*   **Styling**: Glassmorphism UI, Custom Design System

## 🚀 Instalasi & Menjalankan secara Lokal

1.  **Clone repositori ini:**
    ```bash
    git clone https://github.com/farizziezhi/terangi.git
    cd terangi
    ```

2.  **Install dependensi:**
    ```bash
    pnpm install
    # atau npm install / yarn install
    ```

3.  **Setup Environment Variables:**
    Buat file `.env.local` di root direktori dan tambahkan kunci Supabase Anda:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
    SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key # (Dibutuhkan untuk fitur Admin: Buat Akun Baru)
    ```

4.  **Jalankan Migration Database (Supabase):**
    Terapkan file SQL yang berada di dalam folder `supabase/migrations/` ke SQL Editor Supabase Anda secara berurutan.

5.  **Jalankan server pengembangan:**
    ```bash
    pnpm dev
    ```

6.  Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## 🔒 Keamanan (Row Level Security - RLS)

Aplikasi ini menggunakan kebijakan RLS yang ketat di tingkat database:
*   Pemisahan data yang ketat antara Pengguna, Konselor, dan Admin.
*   *Security Definer Functions* digunakan untuk mencegah rekursi akses admin dan menjaga keamanan tingkat tabel.
*   Middleware Next.js mencegah bypass routing antar dashboard berdasarkan hak akses (Role-Based Access Control).

---
*Dibuat untuk memberikan dampak positif pada masyarakat melalui teknologi yang inklusif.*
