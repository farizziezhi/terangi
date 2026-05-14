'use client';

import { useRouter } from 'next/navigation';
import { useConselorStatus } from '@/hooks/useConselorStatus';
import { OnlineConselorList } from '@/components/chat/OnlineConselorList';
import { OfflineFallback } from '@/components/chat/OfflineFallback';
import { createClient } from '@/lib/supabase/client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ChatPage() {
  const [userId, setUserId] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const router = useRouter();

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
      setInitialLoading(false);
    };
    getUser();
  }, []);

  const { onlineConselors, loading } = useConselorStatus(userId);

  const handleStartChat = async (providerId: string) => {
    if (!userId || starting) return;
    setStarting(true);

    const supabase = createClient();
    const channelName = `chat:${crypto.randomUUID()}`;

    const { data, error } = await supabase
      .from('chat_sessions')
      .insert({
        user_id: userId,
        provider_id: providerId,
        channel_name: channelName,
        status: 'active',
      })
      .select('id')
      .single();

    if (!error && data) {
      router.push(`/chat/${data.id}`);
    }
    setStarting(false);
  };

  if (!initialLoading && userRole === 'konselor') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="glass-card p-12">
          <h2 className="font-editorial text-3xl text-ink mb-3">
            Halaman khusus pengguna
          </h2>
          <p className="text-graphite mb-6">
            Sebagai konselor, Anda menerima chat dari pengguna melalui dashboard
            konselor.
          </p>
          <Link href="/dashboard/konselor/chat" className="btn-primary">
            Buka dashboard chat
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="font-editorial text-4xl md:text-5xl text-ink mb-3">
          Chat dengan konselor
        </h1>
        <p className="text-graphite max-w-2xl">
          Pilih konselor yang tersedia untuk memulai percakapan aman dan privat.
        </p>
      </div>

      {loading || initialLoading ? (
        <OnlineConselorList conselors={[]} onStartChat={() => {}} isLoading />
      ) : onlineConselors.length > 0 ? (
        <OnlineConselorList
          conselors={onlineConselors}
          onStartChat={handleStartChat}
        />
      ) : (
        <OfflineFallback />
      )}

      {starting && (
        <div className="fixed inset-0 z-50 bg-ink/30 backdrop-blur-sm flex items-center justify-center">
          <div className="glass-card p-10 text-center animate-scale-in">
            <div className="animate-spin w-8 h-8 border-2 border-ink border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-ink font-medium">Memulai sesi chat...</p>
          </div>
        </div>
      )}
    </div>
  );
}
