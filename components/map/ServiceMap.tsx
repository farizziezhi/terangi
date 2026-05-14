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

const createCategoryIcon = (category: string) => {
  const color =
    CATEGORY_COLORS[category as keyof typeof CATEGORY_COLORS] || '#000000';
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width: 32px; height: 32px;
        background: ${color};
        border: 3px solid #ffffff;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        box-shadow: rgba(0, 0, 0, 0.12) 0px 4px 12px 0px;
        display: flex; align-items: center; justify-content: center;
      ">
        <div style="transform: rotate(45deg); color: #000; font-size: 12px; font-weight: 600;">
          ${
            category === 'rumah_sakit'
              ? '+'
              : category === 'pusat_krisis'
                ? '!'
                : '•'
          }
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
      width: 18px; height: 18px;
      background: #000000;
      border: 3px solid #ffffff;
      border-radius: 50%;
      box-shadow: 0 0 0 6px rgba(241, 204, 255, 0.45), rgba(0, 0, 0, 0.12) 0px 4px 12px 0px;
    "></div>
  `,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

export default function ServiceMap({
  locations,
  userLat,
  userLng,
  onLocationSelect,
}: ServiceMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const centerLat = userLat ?? -6.2088;
    const centerLng = userLng ?? 106.8456;

    const map = L.map(mapRef.current, {
      zoomControl: false,
    }).setView([centerLat, centerLng], 12);

    // Light theme map tiles to match Cloud Canvas
    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
        maxZoom: 19,
      },
    ).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    if (userLat && userLng) {
      L.marker([userLat, userLng], { icon: userIcon })
        .addTo(map)
        .bindPopup(
          '<div style="color:#000;font-weight:500;font-family:Inter,sans-serif;">Lokasi Anda</div>',
        );
    }

    locations.forEach((loc) => {
      const marker = L.marker([loc.latitude, loc.longitude], {
        icon: createCategoryIcon(loc.category),
      }).addTo(map);

      const categoryLabel =
        CATEGORY_LABELS[loc.category as keyof typeof CATEGORY_LABELS] ||
        loc.category;
      const categoryColor =
        CATEGORY_COLORS[loc.category as keyof typeof CATEGORY_COLORS] ||
        '#000000';
      const distanceText = loc.distance_meters
        ? `<p style="margin:6px 0 0;color:#7b7b7b;font-size:11px;">${(loc.distance_meters / 1000).toFixed(1)} km dari Anda</p>`
        : '';

      marker.bindPopup(`
        <div style="min-width:220px;color:#000;font-family:Inter,sans-serif;line-height:1.4;">
          <h3 style="font-size:14px;font-weight:600;margin:0 0 6px;letter-spacing:-0.01em;">${loc.name}</h3>
          <span style="display:inline-block;padding:3px 10px;border-radius:10px;background:${categoryColor}33;color:#000;font-size:11px;font-weight:500;border:1px solid ${categoryColor}66;">${categoryLabel}</span>
          <p style="margin:10px 0 4px;color:#333;font-size:12px;">${loc.address}</p>
          ${loc.operational_hours ? `<p style="margin:4px 0;color:#7b7b7b;font-size:11px;">${loc.operational_hours}</p>` : ''}
          ${distanceText}
          ${loc.phone ? `<a href="tel:${loc.phone}" style="display:inline-block;margin-top:10px;padding:7px 14px;background:#f1ccff;color:#000;border-radius:10px;font-size:12px;font-weight:500;text-decoration:none;border:1px solid #f1ccff;">${loc.phone}</a>` : ''}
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
      className="relative z-0 w-full h-[500px] md:h-[600px] rounded-card overflow-hidden border border-platinum shadow-md"
      style={{ background: '#f5f2f0' }}
    />
  );
}
