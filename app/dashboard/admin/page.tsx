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
    { label: 'Total Pengguna', value: stats.totalUsers, accent: 'bg-sky-blue/40' },
    { label: 'Total Konselor', value: stats.totalKonselor, accent: 'bg-amethyst' },
    { label: 'Jadwal Pending', value: stats.pendingAppointments, accent: 'bg-warning/20' },
    { label: 'Lokasi Layanan', value: stats.totalLocations, accent: 'bg-success/15' },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-10">
        <h1 className="font-editorial text-4xl md:text-5xl text-ink mb-2">
          Halo, {userName}.
        </h1>
        <p className="text-graphite">
          Kelola konselor, jadwal, dan layanan Terangi.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {cards.map((card) => (
          <div key={card.label} className="glass-card p-8">
            {loading ? (
              <div className="animate-pulse h-16" />
            ) : (
              <>
                <div className={`w-2 h-2 rounded-full ${card.accent} mb-5`} />
                <p className="font-editorial text-4xl text-ink">{card.value}</p>
                <p className="text-sm text-graphite mt-1">{card.label}</p>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <a href="/dashboard/admin/konselor" className="glass-card-hover p-8 group block">
          <h3 className="font-editorial text-2xl text-ink mb-2 group-hover:text-ink">
            Kelola Konselor
          </h3>
          <p className="text-sm text-graphite mb-5">
            Promosikan user menjadi konselor, atur spesialisasi, dan kelola data konselor.
          </p>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-ink group-hover:gap-2 transition-all">
            Buka
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
          </span>
        </a>
        <a href="/dashboard/admin/jadwal" className="glass-card-hover p-8 group block">
          <h3 className="font-editorial text-2xl text-ink mb-2">
            Kelola Jadwal
          </h3>
          <p className="text-sm text-graphite mb-5">
            Lihat semua jadwal, assign konselor ke jadwal yang belum di-assign.
          </p>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-ink group-hover:gap-2 transition-all">
            Buka
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
          </span>
        </a>
      </div>
    </div>
  );
}
