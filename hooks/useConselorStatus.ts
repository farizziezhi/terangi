'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { OnlineConselor } from '@/types';

export function useConselorStatus(currentUserId?: string | null) {
  const [onlineConselors, setOnlineConselors] = useState<OnlineConselor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    const fetchOnline = async () => {
      let query = supabase
        .from('service_providers')
        .select('id, profile_id, specialization, institution, bio, profiles(full_name, avatar_url)')
        .eq('is_online', true);

      // Exclude the current user so counselors can't chat themselves
      if (currentUserId) {
        query = query.neq('profile_id', currentUserId);
      }

      const { data } = await query;
      setOnlineConselors((data as unknown as OnlineConselor[]) ?? []);
      setLoading(false);
    };

    fetchOnline();

    // Subscribe to realtime changes
    const channel = supabase
      .channel('konselor-status')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'service_providers',
        },
        () => {
          fetchOnline();
        }
      )
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, [currentUserId]);

  return { onlineConselors, loading };
}
