'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

interface Stats {
  totalUsers: number;
  totalKonselor: number;
  pendingAppointments: number;
  totalLocations: number;
}

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<Stats>({ totalUsers: 0, totalKonselor: 0, pendingAppointments: 0, totalLocations: 0 });
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        const { data: profile } = await supabase.from('profiles').select('full_name').eq('id', user.id).single();
        setUserName(profile?.full_name || 'Admin');
      }

      const [usersRes, konselorRes, appointRes, locationRes] = await Promise.all([
        supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'user'),
        supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'konselor'),
        supabase.from('appointments').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('locations').select('id', { count: 'exact', head: true }),
      ]);

      setStats({
        totalUsers: usersRes.count ?? 0,
        totalKonselor: konselorRes.count ?? 0,
        pendingAppointments: appointRes.count ?? 0,
        totalLocations: locationRes.count ?? 0,
      });
      setLoading(false);
    };
    fetchStats();
  }, []);

  const cards = [
    { label: 'Total Pengguna', value: stats.totalUsers, icon: '👥', color: 'bg-blue-500/10 text-blue-400' },
    { label: 'Total Konselor', value: stats.totalKonselor, icon: '🧑‍⚕️', color: 'bg-accent-cyan/10 text-accent-cyan' },
    { label: 'Jadwal Pending', value: stats.pendingAppointments, icon: '⏳', color: 'bg-amber-500/10 text-amber-400' },
    { label: 'Lokasi Layanan', value: stats.totalLocations, icon: '📍', color: 'bg-emerald-500/10 text-emerald-400' },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-sora font-bold text-text-primary mb-2">Halo, {userName}! 🛡️</h1>
        <p className="text-text-secondary">Kelola konselor, jadwal, dan layanan Terangi.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((card) => (
          <div key={card.label} className="glass-card p-6">
            {loading ? (
              <div className="animate-pulse h-16" />
            ) : (
              <>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-3 ${card.color}`}>
                  {card.icon}
                </div>
                <p className="text-3xl font-sora font-bold text-text-primary">{card.value}</p>
                <p className="text-sm text-text-secondary mt-1">{card.label}</p>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <a href="/dashboard/admin/konselor" className="glass-card p-6 hover:border-accent-cyan/40 transition-colors group">
          <h3 className="text-lg font-sora font-semibold text-text-primary mb-2 group-hover:text-accent-cyan transition-colors">
            Kelola Konselor →
          </h3>
          <p className="text-sm text-text-secondary">Promosikan user menjadi konselor, atur spesialisasi, dan kelola data konselor.</p>
        </a>
        <a href="/dashboard/admin/jadwal" className="glass-card p-6 hover:border-accent-cyan/40 transition-colors group">
          <h3 className="text-lg font-sora font-semibold text-text-primary mb-2 group-hover:text-accent-cyan transition-colors">
            Kelola Jadwal →
          </h3>
          <p className="text-sm text-text-secondary">Lihat semua jadwal, assign konselor ke jadwal yang belum di-assign.</p>
        </a>
      </div>
    </div>
  );
}
