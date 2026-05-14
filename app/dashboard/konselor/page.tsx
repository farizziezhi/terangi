'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { ConselorToggle } from '@/components/dashboard/ConselorToggle';
import Link from 'next/link';

export default function KonselorDashboard() {
  const [provider, setProvider] = useState<{ id: string; is_online: boolean } | null>(null);
  const [userName, setUserName] = useState('');
  const [stats, setStats] = useState({ pending: 0, active: 0 });

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profile } = await supabase.from('profiles').select('full_name').eq('id', user.id).single();
      setUserName(profile?.full_name || 'Konselor');

      const { data: p } = await supabase.from('service_providers').select('id, is_online').eq('profile_id', user.id).single();
      if (p) {
        setProvider(p);
        const { count: pending } = await supabase.from('appointments').select('*', { count: 'exact', head: true }).eq('status', 'pending');
        const { count: active } = await supabase.from('chat_sessions').select('*', { count: 'exact', head: true }).eq('provider_id', p.id).eq('status', 'active');
        setStats({ pending: pending ?? 0, active: active ?? 0 });
      }
    };
    load();
  }, []);

  if (!provider) return <div className="p-8 text-graphite">Memuat...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="font-editorial text-4xl md:text-5xl text-ink mb-2">
          Halo, {userName}.
        </h1>
        <p className="text-graphite">
          Kelola sesi konseling dan jadwal Anda.
        </p>
      </div>

      <ConselorToggle providerId={provider.id} initialOnline={provider.is_online} />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 mb-8">
        <Link href="/dashboard/konselor/jadwal" className="glass-card-hover p-6 block">
          <p className="text-xs text-deep-plum uppercase tracking-wide mb-3">Menunggu</p>
          <p className="font-editorial text-4xl text-ink">{stats.pending}</p>
          <p className="text-xs text-graphite mt-1">Permintaan jadwal</p>
        </Link>

        <Link href="/dashboard/konselor/chat" className="glass-card-hover p-6 block">
          <p className="text-xs text-deep-plum uppercase tracking-wide mb-3">Aktif</p>
          <p className="font-editorial text-4xl text-ink">{stats.active}</p>
          <p className="text-xs text-graphite mt-1">Sesi chat aktif</p>
        </Link>

        <Link href="/dashboard/konselor/jadwal" className="glass-card-hover p-6 block">
          <p className="text-xs text-deep-plum uppercase tracking-wide mb-3">Jadwal</p>
          <p className="font-medium text-ink">Kelola</p>
          <p className="text-xs text-graphite mt-1">Lihat semua jadwal</p>
        </Link>

        <Link href="/dashboard/konselor/chat" className="glass-card-hover p-6 block">
          <p className="text-xs text-deep-plum uppercase tracking-wide mb-3">Chat</p>
          <p className="font-medium text-ink">Lobby</p>
          <p className="text-xs text-graphite mt-1">Buka antrian chat</p>
        </Link>
      </div>
    </div>
  );
}
