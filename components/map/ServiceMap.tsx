'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Location } from '@/types';
import { CATEGORY_LABELS, CATEGORY_COLORS } from '@/types';

interface ServiceMapProps {
  locations: Location[];
  userLat?: number;
  userLng?: number;
  onLocationSelect?: (location: Location) => void;
}

// Fix default marker icons in Leaflet with Next.js
const createCategoryIcon = (category: string) => {
  const color = CATEGORY_COLORS[category as keyof typeof CATEGORY_COLORS] || '#06B6D4';
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width: 32px; height: 32px;
        background: ${color};
        border: 3px solid white;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex; align-items: center; justify-content: center;
      ">
        <div style="transform: rotate(45deg); color: white; font-size: 12px; font-weight: bold;">
          ${category === 'rumah_sakit' ? '🏥' : category === 'pusat_krisis' ? '🚨' : '📍'}
        </div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

const userIcon = L.divIcon({
  className: 'user-marker',
  html: `
    <div style="
      width: 20px; height: 20px;
      background: #06B6D4;
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 0 0 6px rgba(6, 182, 212, 0.2), 0 2px 8px rgba(0,0,0,0.3);
    "></div>
  `,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

export default function ServiceMap({ locations, userLat, userLng, onLocationSelect }: ServiceMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Default to Jakarta if no user location
    const centerLat = userLat ?? -6.2088;
    const centerLng = userLng ?? 106.8456;

    const map = L.map(mapRef.current, {
      zoomControl: false,
    }).setView([centerLat, centerLng], 12);

    // Dark theme map tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
      maxZoom: 19,
    }).addTo(map);

    // Add zoom control to bottom right
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // User location marker
    if (userLat && userLng) {
      L.marker([userLat, userLng], { icon: userIcon })
        .addTo(map)
        .bindPopup('<div style="color:#0A0F1A;font-weight:600;">📍 Lokasi Anda</div>');
    }

    // Location markers
    locations.forEach((loc) => {
      const marker = L.marker([loc.latitude, loc.longitude], {
        icon: createCategoryIcon(loc.category),
      }).addTo(map);

      const categoryLabel = CATEGORY_LABELS[loc.category as keyof typeof CATEGORY_LABELS] || loc.category;
      const distanceText = loc.distance_meters
        ? `<p style="margin:4px 0;color:#666;font-size:11px;">📏 ${(loc.distance_meters / 1000).toFixed(1)} km</p>`
        : '';

      marker.bindPopup(`
        <div style="min-width:200px;color:#0A0F1A;font-family:Inter,sans-serif;">
          <h3 style="font-size:14px;font-weight:700;margin:0 0 4px;">${loc.name}</h3>
          <span style="display:inline-block;padding:2px 8px;border-radius:12px;background:${CATEGORY_COLORS[loc.category as keyof typeof CATEGORY_COLORS]}22;color:${CATEGORY_COLORS[loc.category as keyof typeof CATEGORY_COLORS]};font-size:11px;font-weight:500;">${categoryLabel}</span>
          <p style="margin:8px 0 4px;color:#444;font-size:12px;">📍 ${loc.address}</p>
          ${loc.operational_hours ? `<p style="margin:4px 0;color:#666;font-size:11px;">🕐 ${loc.operational_hours}</p>` : ''}
          ${distanceText}
          ${loc.phone ? `<a href="tel:${loc.phone}" style="display:inline-block;margin-top:8px;padding:6px 12px;background:#06B6D4;color:white;border-radius:6px;font-size:12px;font-weight:600;text-decoration:none;">📞 ${loc.phone}</a>` : ''}
        </div>
      `);

      marker.on('click', () => {
        onLocationSelect?.(loc);
      });
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [locations, userLat, userLng, onLocationSelect]);

  return (
    <div
      ref={mapRef}
      className="relative z-0 w-full h-[500px] md:h-[600px] rounded-xl overflow-hidden border border-border"
      style={{ background: '#0A0F1A' }}
    />
  );
}
