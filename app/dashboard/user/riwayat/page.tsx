'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { BookingCard } from '@/components/schedule/BookingCard';
import { useBookings } from '@/hooks/useBookings';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function DashboardRiwayatPage() {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const getUser = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) setUserId(user.id);
    };
    getUser();
  }, []);

  const { bookings, loading } = useBookings(userId ?? undefined);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-sora font-bold text-text-primary mb-2">Riwayat Jadwal</h1>
          <p className="text-text-secondary">Semua permintaan sesi konseling Anda.</p>
        </div>
        <Link href="/dashboard/user/jadwal">
          <Button>+ Buat Jadwal</Button>
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card p-6 animate-pulse h-32" />
          ))}
        </div>
      ) : bookings.length > 0 ? (
        <div className="space-y-4">
          {bookings.map((b) => (
            <BookingCard key={b.id} booking={b} />
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 text-center">
          <p className="text-text-secondary mb-4">Belum ada riwayat jadwal.</p>
          <Link href="/dashboard/user/jadwal"><Button>Buat Jadwal Pertama</Button></Link>
        </div>
      )}
    </div>
  );
}
