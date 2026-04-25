import { createClient } from '@/lib/supabase/server';
import type { Location } from '@/types';

export interface NearbyLocation extends Location {
  distance_meters: number;
}

/**
 * Query nearby service locations using PostGIS
 * @param lat - User latitude
 * @param lng - User longitude
 * @param radiusMeters - Search radius in meters (default 10km)
 * @param category - Optional category filter
 */
export async function getNearbyLocations(
  lat: number,
  lng: number,
  radiusMeters: number = 10000,
  category?: string
): Promise<NearbyLocation[]> {
  const supabase = createClient();

  const { data, error } = await supabase.rpc('get_nearby_locations', {
    user_lat: lat,
    user_lng: lng,
    radius_meters: radiusMeters,
    filter_category: category ?? null,
  });

  if (error) throw new Error(error.message);
  return data as NearbyLocation[];
}
