'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { BookingForm } from '@/components/schedule/BookingForm';
import Link from 'next/link';

export default function JadwalPage() {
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

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="font-editorial text-4xl md:text-5xl text-ink mb-3">
          Jadwalkan sesi
        </h1>
        <p className="text-graphite">
          Buat janji temu dengan konselor profesional, daring atau tatap muka.
        </p>
      </div>
      {userId ? (
        <BookingForm userId={userId} />
      ) : (
        <div className="glass-card p-10 text-center">
          <p className="text-graphite">Memuat...</p>
        </div>
      )}
    </div>
  );
}
