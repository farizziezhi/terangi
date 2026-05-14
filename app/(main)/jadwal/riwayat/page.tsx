'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { BookingCard } from '@/components/schedule/BookingCard';
import { useBookings } from '@/hooks/useBookings';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function RiwayatPage() {
  const [userId, setUserId] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();
        setUserRole(profile?.role ?? 'user');
      }
      setLoading(false);
    };
    getUser();
  }, []);

  const { bookings, loading: bookingsLoading } = useBookings(userId ?? undefined);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass-card p-10 text-center">
          <p className="text-graphite">Memuat...</p>
        </div>
      </div>
    );
  }

  if (userRole === 'konselor') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="glass-card p-12">
          <h2 className="font-editorial text-3xl text-ink mb-3">
            Halaman khusus pengguna
          </h2>
          <p className="text-graphite mb-6">
            Sebagai konselor, Anda mengelola jadwal melalui dashboard konselor.
          </p>
          <Link href="/dashboard/konselor/jadwal" className="btn-primary">
            Buka dashboard jadwal
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="font-editorial text-4xl md:text-5xl text-ink mb-3">
            Riwayat jadwal
          </h1>
          <p className="text-graphite">
            Semua permintaan sesi konseling Anda.
          </p>
        </div>
        <Link href="/jadwal">
          <Button>+ Buat jadwal</Button>
        </Link>
      </div>

      {bookingsLoading ? (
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
          <p className="text-graphite mb-4">Belum ada riwayat jadwal.</p>
          <Link href="/jadwal">
            <Button>Buat jadwal pertama</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
