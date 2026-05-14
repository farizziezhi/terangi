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

  const quickActions = [
    { href: '/dashboard/user/chat', title: 'Chat', desc: 'Konselor', accent: 'bg-amethyst' },
    { href: '/dashboard/user/jadwal', title: 'Jadwal', desc: 'Buat sesi', accent: 'bg-sky-blue/40' },
    { href: '/dashboard/user/riwayat', title: 'Riwayat', desc: 'Lihat semua', accent: 'bg-cloud-canvas' },
    { href: '/peta', title: 'Peta', desc: 'Layanan', accent: 'bg-success/15' },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="font-editorial text-4xl md:text-5xl text-ink mb-2">
          Halo, {userName}.
        </h1>
        <p className="text-graphite">Selamat datang di dashboard Anda.</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {quickActions.map((a) => (
          <Link
            key={a.href}
            href={a.href}
            className="glass-card-hover p-6 block group"
          >
            <div
              className={`w-9 h-9 rounded-button ${a.accent} flex items-center justify-center mb-4`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#000"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </div>
            <p className="font-medium text-ink">{a.title}</p>
            <p className="text-xs text-graphite mt-0.5">{a.desc}</p>
          </Link>
        ))}
      </div>

      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="mb-10">
          <h2 className="font-editorial text-2xl text-ink mb-4">
            Notifikasi terbaru
          </h2>
          <div className="space-y-2">
            {notifications.map((n) => (
              <Card
                key={n.id}
                className={n.is_read ? 'opacity-60' : ''}
                padding="sm"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                      n.is_read ? 'bg-platinum' : 'bg-amethyst'
                    }`}
                  />
                  <div>
                    <p className="text-sm font-medium text-ink">{n.title}</p>
                    <p className="text-xs text-graphite mt-0.5">{n.body}</p>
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
          <h2 className="font-editorial text-2xl text-ink">Jadwal terbaru</h2>
          <Link href="/dashboard/user/riwayat">
            <Button variant="ghost" size="sm">Lihat semua</Button>
          </Link>
        </div>
        {loading ? (
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="glass-card p-6 animate-pulse h-28" />
            ))}
          </div>
        ) : recentBookings.length > 0 ? (
          <div className="space-y-4">
            {recentBookings.map((b) => (
              <BookingCard key={b.id} booking={b} />
            ))}
          </div>
        ) : (
          <Card className="text-center py-10">
            <p className="text-graphite">Belum ada jadwal.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
