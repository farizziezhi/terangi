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

  if (!provider) return <div className="p-8 text-text-secondary">Memuat...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-sora font-bold text-text-primary mb-1">Halo, {userName}! 🩺</h1>
        <p className="text-text-secondary">Kelola sesi konseling dan jadwal Anda.</p>
      </div>

      <ConselorToggle providerId={provider.id} initialOnline={provider.is_online} />

      {/* Stat Cards — compact row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 mb-8">
        <Link href="/dashboard/konselor/jadwal" className="glass-card p-4 hover:border-amber-500/40 transition-colors group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-lg shrink-0">⏳</div>
            <div>
              <p className="text-2xl font-sora font-bold text-amber-400">{stats.pending}</p>
              <p className="text-xs text-text-secondary">Menunggu</p>
            </div>
          </div>
        </Link>

        <Link href="/dashboard/konselor/chat" className="glass-card p-4 hover:border-emerald-500/40 transition-colors group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-lg shrink-0">💬</div>
            <div>
              <p className="text-2xl font-sora font-bold text-emerald-400">{stats.active}</p>
              <p className="text-xs text-text-secondary">Chat Aktif</p>
            </div>
          </div>
        </Link>

        <Link href="/dashboard/konselor/jadwal" className="glass-card p-4 hover:border-accent-cyan/40 transition-colors group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 flex items-center justify-center text-lg shrink-0">📅</div>
            <div>
              <p className="text-sm font-sora font-semibold text-text-primary group-hover:text-accent-cyan transition-colors">Jadwal</p>
              <p className="text-xs text-text-secondary">Kelola</p>
            </div>
          </div>
        </Link>

        <Link href="/dashboard/konselor/chat" className="glass-card p-4 hover:border-blue-400/40 transition-colors group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-lg shrink-0">🖥️</div>
            <div>
              <p className="text-sm font-sora font-semibold text-text-primary group-hover:text-blue-400 transition-colors">Chat</p>
              <p className="text-xs text-text-secondary">Buka Lobby</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
