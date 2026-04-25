'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { Appointment } from '@/types';

export function useBookings(userId?: string) {
  const [bookings, setBookings] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    const supabase = createClient();

    const fetchBookings = async () => {
      const { data } = await supabase
        .from('appointments')
        .select('*, service_providers(*, profiles(full_name, avatar_url))')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      setBookings((data as unknown as Appointment[]) ?? []);
      setLoading(false);
    };

    fetchBookings();

    // Subscribe to appointment changes for this user
    const channel = supabase
      .channel(`bookings-${userId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'appointments',
          filter: `user_id=eq.${userId}`,
        },
        () => {
          fetchBookings();
        }
      )
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, [userId]);

  return { bookings, loading };
}
