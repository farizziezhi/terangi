'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useBookings } from '@/hooks/useBookings';
import { BookingCard } from '@/components/schedule/BookingCard';
import { Card } from '@/components/ui/Card';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import type { Notification } from '@/types';

export default function UserDashboard() {
  const [userId, setUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState('');
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      setUserId(user.id);

      const { data: profile } = await supabase.from('profiles').select('full_name').eq('id', user.id).single();
      setUserName(profile?.full_name || 'User');

      const { data: notifs } = await supabase.from('notifications').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(5);
      setNotifications((notifs as Notification[]) ?? []);
    };
    load();
  }, []);

  const { bookings, loading } = useBookings(userId ?? undefined);
  const recentBookings = bookings.slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-sora font-bold text-text-primary mb-1">Halo, {userName}! 👋</h1>
        <p className="text-text-secondary">Selamat datang di dashboard Anda.</p>
      </div>

      {/* Quick Actions — compact 4-col grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <Link href="/dashboard/user/chat" className="glass-card p-4 hover:border-accent-cyan/40 transition-colors group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 flex items-center justify-center text-lg shrink-0">💬</div>
            <div>
              <p className="text-sm font-sora font-semibold text-text-primary group-hover:text-accent-cyan transition-colors">Chat</p>
              <p className="text-xs text-text-secondary">Konselor</p>
            </div>
          </div>
        </Link>

        <Link href="/dashboard/user/jadwal" className="glass-card p-4 hover:border-blue-400/40 transition-colors group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-lg shrink-0">📅</div>
            <div>
              <p className="text-sm font-sora font-semibold text-text-primary group-hover:text-blue-400 transition-colors">Jadwal</p>
              <p className="text-xs text-text-secondary">Buat Sesi</p>
            </div>
          </div>
        </Link>

        <Link href="/dashboard/user/riwayat" className="glass-card p-4 hover:border-amber-400/40 transition-colors group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-lg shrink-0">📋</div>
            <div>
              <p className="text-sm font-sora font-semibold text-text-primary group-hover:text-amber-400 transition-colors">Riwayat</p>
              <p className="text-xs text-text-secondary">Lihat</p>
            </div>
          </div>
        </Link>

        <Link href="/peta" className="glass-card p-4 hover:border-emerald-400/40 transition-colors group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-lg shrink-0">🗺️</div>
            <div>
              <p className="text-sm font-sora font-semibold text-text-primary group-hover:text-emerald-400 transition-colors">Peta</p>
              <p className="text-xs text-text-secondary">Layanan</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-sora font-bold text-text-primary mb-4">Notifikasi Terbaru</h2>
          <div className="space-y-2">
            {notifications.map((n) => (
              <Card key={n.id} className={`${n.is_read ? 'opacity-60' : ''}`} padding="sm">
                <div className="flex items-start gap-3">
                  <span className={`mt-0.5 w-2 h-2 rounded-full ${n.is_read ? 'bg-border' : 'bg-accent-cyan'}`} />
                  <div>
                    <p className="text-sm font-medium text-text-primary">{n.title}</p>
                    <p className="text-xs text-text-secondary">{n.body}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Recent Bookings */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-sora font-bold text-text-primary">Jadwal Terbaru</h2>
          <Link href="/dashboard/user/riwayat"><Button variant="ghost" size="sm">Lihat Semua</Button></Link>
        </div>
        {loading ? (
          <div className="space-y-4">{[1,2].map(i => <div key={i} className="glass-card p-6 animate-pulse h-28" />)}</div>
        ) : recentBookings.length > 0 ? (
          <div className="space-y-4">{recentBookings.map(b => <BookingCard key={b.id} booking={b} />)}</div>
        ) : (
          <Card className="text-center py-8"><p className="text-text-secondary">Belum ada jadwal.</p></Card>
        )}
      </div>
    </div>
  );
}
