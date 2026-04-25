import { NextRequest, NextResponse } from 'next/server';
import { getNearbyLocations } from '@/lib/postgis/queries';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const lat = parseFloat(searchParams.get('lat') ?? '0');
  const lng = parseFloat(searchParams.get('lng') ?? '0');
  const radius = parseInt(searchParams.get('radius') ?? '10000');
  const category = searchParams.get('category') ?? undefined;

  if (!lat || !lng) {
    return NextResponse.json({ error: 'Koordinat tidak valid' }, { status: 400 });
  }

  try {
    const locations = await getNearbyLocations(lat, lng, radius, category);
    return NextResponse.json({ locations });
  } catch {
    return NextResponse.json({ error: 'Gagal mengambil data lokasi' }, { status: 500 });
  }
}
