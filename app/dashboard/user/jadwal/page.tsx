'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { BookingForm } from '@/components/schedule/BookingForm';

export default function DashboardJadwalPage() {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const getUser = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) setUserId(user.id);
    };
    getUser();
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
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
