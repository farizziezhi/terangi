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
    <div className="h-[500px] md:h-[600px] bg-porcelain animate-pulse rounded-card border border-platinum flex items-center justify-center">
      <p className="text-graphite">Memuat peta...</p>
    </div>
  ),
});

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
    <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="font-editorial text-4xl md:text-5xl text-ink mb-3">
          Peta layanan sosial
        </h1>
        <p className="text-graphite max-w-2xl">
          Temukan lokasi layanan sosial terdekat dari posisi Anda — dinas
          sosial, rumah sakit, pusat krisis, dan lainnya.
        </p>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-4 py-1.5 rounded-badge text-sm font-medium border transition-colors ${
            !selectedCategory
              ? 'bg-ink text-porcelain border-ink'
              : 'bg-transparent text-graphite border-platinum hover:border-graphite'
          }`}
        >
          Semua
        </button>
        {ALL_CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() =>
                setSelectedCategory(cat === selectedCategory ? null : cat)
              }
              className={`px-4 py-1.5 rounded-badge text-sm font-medium border transition-colors ${
                isActive
                  ? 'border-ink text-ink'
                  : 'border-platinum text-graphite hover:border-graphite'
              }`}
              style={
                isActive
                  ? {
                      backgroundColor: `${CATEGORY_COLORS[cat]}55`,
                    }
                  : {}
              }
            >
              {CATEGORY_LABELS[cat]}
            </button>
          );
        })}
      </div>

      {/* Geo status */}
      {geoLoading && (
        <div className="mb-4 px-4 py-2.5 rounded-button bg-amethyst/30 border border-amethyst text-sm text-ink">
          Mendeteksi lokasi Anda...
        </div>
      )}
      {geoError && (
        <div className="mb-4 px-4 py-2.5 rounded-button bg-warning/10 border border-warning/30 text-sm text-graphite">
          {geoError} — Menampilkan lokasi default (Jakarta).
        </div>
      )}

      <ServiceMap
        locations={filteredLocations}
        userLat={latitude ?? undefined}
        userLng={longitude ?? undefined}
      />

      {/* Location list */}
      <div className="mt-12">
        <h2 className="font-editorial text-3xl text-ink mb-6">
          {filteredLocations.length} lokasi ditemukan
        </h2>
        <div className="grid md:grid-cols-2 gap-5">
          {filteredLocations.map((loc) => (
            <div
              key={loc.id}
              className="glass-card-hover p-6 animate-fade-in"
            >
              <div className="flex items-start justify-between mb-3 gap-3">
                <h3 className="font-medium text-ink">{loc.name}</h3>
                <Badge variant="info">{CATEGORY_LABELS[loc.category]}</Badge>
              </div>
              <p className="text-sm text-graphite mb-1">📍 {loc.address}</p>
              {loc.operational_hours && (
                <p className="text-xs text-deep-plum">🕐 {loc.operational_hours}</p>
              )}
              {loc.phone && (
                <a
                  href={`tel:${loc.phone.replace(/[() -]/g, '')}`}
                  className="inline-flex items-center gap-1.5 mt-4 text-sm text-ink font-medium underline decoration-amethyst decoration-2 underline-offset-4 hover:decoration-ink transition-colors"
                >
                  {loc.phone}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
