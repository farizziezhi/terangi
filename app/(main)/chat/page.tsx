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

  // Fetch current user info first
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

  // Only fetch counselors after we know the user (pass userId to exclude self)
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

  // Block counselors from using this page — they receive chats, not start them
  if (!initialLoading && userRole === 'konselor') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="glass-card p-12">
          <div className="w-16 h-16 rounded-full bg-accent-cyan/10 flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-cyan">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-sora font-bold text-text-primary mb-3">Halaman Khusus Pengguna</h2>
          <p className="text-text-secondary mb-6">
            Sebagai konselor, Anda menerima chat dari pengguna melalui dashboard konselor.
          </p>
          <Link
            href="/dashboard/konselor/chat"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-cyan text-bg-primary font-semibold hover:bg-cyan-300 transition-colors"
          >
            Buka Dashboard Chat
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-sora font-bold text-text-primary mb-2">Chat dengan Konselor</h1>
        <p className="text-text-secondary">
          Pilih konselor yang tersedia untuk memulai percakapan aman dan privat.
        </p>
      </div>

      {(loading || initialLoading) ? (
        <OnlineConselorList conselors={[]} onStartChat={() => {}} isLoading />
      ) : onlineConselors.length > 0 ? (
        <OnlineConselorList conselors={onlineConselors} onStartChat={handleStartChat} />
      ) : (
        <OfflineFallback />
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
