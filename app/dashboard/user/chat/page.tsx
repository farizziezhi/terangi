'use client';

import { useRouter } from 'next/navigation';
import { useConselorStatus } from '@/hooks/useConselorStatus';
import { OnlineConselorList } from '@/components/chat/OnlineConselorList';
import { OfflineFallback } from '@/components/chat/OfflineFallback';
import { createClient } from '@/lib/supabase/client';
import { useState, useEffect } from 'react';

export default function DashboardChatPage() {
  const [userId, setUserId] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const getUser = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) setUserId(user.id);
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
      router.push(`/dashboard/user/chat/${data.id}`);
    }
    setStarting(false);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-sora font-bold text-text-primary mb-2">Chat dengan Konselor</h1>
        <p className="text-text-secondary">
          Pilih konselor yang tersedia untuk memulai percakapan aman dan privat.
        </p>
      </div>

      {loading ? (
        <OnlineConselorList conselors={[]} onStartChat={() => {}} isLoading />
      ) : onlineConselors.length > 0 ? (
        <OnlineConselorList conselors={onlineConselors} onStartChat={handleStartChat} />
      ) : (
        <OfflineFallback jadwalHref="/dashboard/user/jadwal" />
      )}

      {starting && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
          <div className="glass-card p-8 text-center animate-scale-in">
            <div className="animate-spin w-8 h-8 border-2 border-accent-cyan border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-text-primary font-medium">Memulai sesi chat...</p>
          </div>
        </div>
      )}
    </div>
  );
}
