'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { useGeolocation } from '@/hooks/useGeolocation';
import { Badge } from '@/components/ui/Badge';
import { CATEGORY_LABELS, CATEGORY_COLORS } from '@/types';
import type { Location, LocationCategory } from '@/types';

const ServiceMap = dynamic(() => import('@/components/map/ServiceMap'), {
  ssr: false,
  loading: () => (
    <div className="h-[500px] md:h-[600px] bg-bg-secondary animate-pulse rounded-xl border border-border flex items-center justify-center">
      <p className="text-text-secondary">Memuat peta...</p>
    </div>
  ),
});

// Mock data for demonstration (works without Supabase)
const MOCK_LOCATIONS: Location[] = [
  { id: '1', name: 'Dinas Sosial DKI Jakarta', category: 'dinas_sosial', address: 'Jl. Merdeka Selatan No.8, Jakarta Pusat', phone: '(021) 3813295', latitude: -6.1754, longitude: 106.8272, operational_hours: 'Senin-Jumat 08:00-16:00' },
  { id: '2', name: 'RSUP Fatmawati', category: 'rumah_sakit', address: 'Jl. RS Fatmawati Raya, Jakarta Selatan', phone: '(021) 7501524', latitude: -6.2929, longitude: 106.7936, operational_hours: '24 Jam' },
  { id: '3', name: 'Pusat Krisis Perempuan', category: 'pusat_krisis', address: 'Jl. Gatot Subroto Kav. 44, Jakarta Selatan', phone: '(021) 5205525', latitude: -6.2352, longitude: 106.8243, operational_hours: 'Senin-Jumat 09:00-17:00' },
  { id: '4', name: 'KPAI - Komisi Perlindungan Anak', category: 'lembaga_perlindungan_anak', address: 'Jl. Teuku Umar No.10-12, Jakarta Pusat', phone: '(021) 31901556', latitude: -6.1943, longitude: 106.8387, operational_hours: 'Senin-Jumat 08:00-16:00' },
  { id: '5', name: 'Panti Rehabilitasi Sosial', category: 'panti_rehabilitasi', address: 'Jl. Cipinang Besar Selatan No.12, Jakarta Timur', phone: '(021) 8191512', latitude: -6.2297, longitude: 106.8729, operational_hours: 'Senin-Sabtu 08:00-15:00' },
  { id: '6', name: 'RSUD Budhi Asih', category: 'rumah_sakit', address: 'Jl. Dewi Sartika No.200, Jakarta Timur', phone: '(021) 8009242', latitude: -6.2547, longitude: 106.8646, operational_hours: '24 Jam' },
  { id: '7', name: 'Dinas Sosial Kota Bandung', category: 'dinas_sosial', address: 'Jl. Ambon No.1, Bandung', phone: '(022) 4232338', latitude: -6.9147, longitude: 107.6098, operational_hours: 'Senin-Jumat 08:00-16:00' },
  { id: '8', name: 'RS Dr. Hasan Sadikin', category: 'rumah_sakit', address: 'Jl. Pasteur No.38, Bandung', phone: '(022) 2034953', latitude: -6.8955, longitude: 107.5938, operational_hours: '24 Jam' },
  { id: '9', name: 'Dinas Sosial Kota Surabaya', category: 'dinas_sosial', address: 'Jl. Arief Rachman Hakim No.99, Surabaya', phone: '(031) 5946014', latitude: -7.2756, longitude: 112.7513, operational_hours: 'Senin-Jumat 08:00-16:00' },
  { id: '10', name: 'Posko Bencana PMI Surabaya', category: 'posko_bencana', address: 'Jl. Bung Tomo No.1, Surabaya', phone: '(031) 5027582', latitude: -7.2624, longitude: 112.7473, operational_hours: '24 Jam' },
];

const ALL_CATEGORIES = Object.keys(CATEGORY_LABELS) as LocationCategory[];

export default function PetaPage() {
  const { latitude, longitude, error: geoError, loading: geoLoading } = useGeolocation();
  const [selectedCategory, setSelectedCategory] = useState<LocationCategory | null>(null);
  const [locations] = useState<Location[]>(MOCK_LOCATIONS);

  const filteredLocations = selectedCategory
    ? locations.filter((l) => l.category === selectedCategory)
    : locations;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-sora font-bold text-text-primary mb-2">Peta Layanan Sosial</h1>
        <p className="text-text-secondary">
          Temukan lokasi layanan sosial terdekat dari posisi Anda.
        </p>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
            !selectedCategory
              ? 'bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/30'
              : 'bg-bg-tertiary text-text-secondary border border-border hover:border-border/80'
          }`}
        >
          Semua
        </button>
        {ALL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              selectedCategory === cat
                ? 'text-white border'
                : 'bg-bg-tertiary text-text-secondary border border-border hover:border-border/80'
            }`}
            style={
              selectedCategory === cat
                ? { backgroundColor: `${CATEGORY_COLORS[cat]}33`, color: CATEGORY_COLORS[cat], borderColor: `${CATEGORY_COLORS[cat]}50` }
                : {}
            }
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {/* Geo status */}
      {geoLoading && (
        <div className="mb-4 px-4 py-2 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 text-sm text-accent-cyan">
          📍 Mendeteksi lokasi Anda...
        </div>
      )}
      {geoError && (
        <div className="mb-4 px-4 py-2 rounded-lg bg-warning/10 border border-warning/20 text-sm text-warning">
          ⚠️ {geoError} — Menampilkan lokasi default (Jakarta).
        </div>
      )}

      {/* Map */}
      <ServiceMap
        locations={filteredLocations}
        userLat={latitude ?? undefined}
        userLng={longitude ?? undefined}
      />

      {/* Location list */}
      <div className="mt-8">
        <h2 className="text-xl font-sora font-bold text-text-primary mb-4">
          {filteredLocations.length} Lokasi Ditemukan
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {filteredLocations.map((loc) => (
            <div key={loc.id} className="glass-card-hover p-5 animate-fade-in">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-sora font-semibold text-text-primary">{loc.name}</h3>
                <Badge variant="info">{CATEGORY_LABELS[loc.category]}</Badge>
              </div>
              <p className="text-sm text-text-secondary mb-1">📍 {loc.address}</p>
              {loc.operational_hours && (
                <p className="text-xs text-text-secondary">🕐 {loc.operational_hours}</p>
              )}
              {loc.phone && (
                <a
                  href={`tel:${loc.phone.replace(/[() -]/g, '')}`}
                  className="inline-flex items-center gap-1 mt-3 text-sm text-accent-cyan hover:underline"
                >
                  📞 {loc.phone}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
