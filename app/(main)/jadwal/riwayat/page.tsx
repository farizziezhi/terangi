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
        <div className="glass-card p-8 text-center">
          <p className="text-text-secondary">Memuat...</p>
        </div>
      </div>
    );
  }

  // Block counselors
  if (userRole === 'konselor') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="glass-card p-12">
          <h2 className="text-2xl font-sora font-bold text-text-primary mb-3">Halaman Khusus Pengguna</h2>
          <p className="text-text-secondary mb-6">
            Sebagai konselor, Anda mengelola jadwal melalui dashboard konselor.
          </p>
          <Link
            href="/dashboard/konselor/jadwal"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-cyan text-bg-primary font-semibold hover:bg-cyan-300 transition-colors"
          >
            Buka Dashboard Jadwal
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-sora font-bold text-text-primary mb-2">Riwayat Jadwal</h1>
          <p className="text-text-secondary">Semua permintaan sesi konseling Anda.</p>
        </div>
        <Link href="/jadwal">
          <Button>+ Buat Jadwal</Button>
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
          <p className="text-text-secondary mb-4">Belum ada riwayat jadwal.</p>
          <Link href="/jadwal"><Button>Buat Jadwal Pertama</Button></Link>
        </div>
      )}
    </div>
  );
}
