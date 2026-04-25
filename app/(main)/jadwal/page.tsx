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
        <div className="glass-card p-8 text-center">
          <p className="text-text-secondary">Memuat...</p>
        </div>
      </div>
    );
  }

  // Block counselors — they receive appointments, not make them
  if (userRole === 'konselor') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="glass-card p-12">
          <div className="w-16 h-16 rounded-full bg-accent-cyan/10 flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-cyan">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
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
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-sora font-bold text-text-primary mb-2">Jadwalkan Sesi</h1>
        <p className="text-text-secondary">
          Buat janji temu dengan konselor profesional.
        </p>
      </div>
      {userId ? (
        <BookingForm userId={userId} />
      ) : (
        <div className="glass-card p-8 text-center">
          <p className="text-text-secondary">Memuat...</p>
        </div>
      )}
    </div>
  );
}
