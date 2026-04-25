'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { ChatRoom } from '@/components/chat/ChatRoom';
import type { ChatSession } from '@/types';

export default function ChatSessionPage() {
  const params = useParams();
  const router = useRouter();
  const sessionId = params.sessionId as string;
  const [session, setSession] = useState<ChatSession | null>(null);
  const [currentUser, setCurrentUser] = useState<{ id: string; full_name: string } | null>(null);
  const [partnerName, setPartnerName] = useState('Konselor');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSession = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/login'); return; }

      // Get user profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('full_name')
        .eq('id', user.id)
        .single();

      setCurrentUser({ id: user.id, full_name: profile?.full_name || 'User' });

      // Get session
      const { data: sessionData } = await supabase
        .from('chat_sessions')
        .select('*, service_providers(*, profiles(full_name))')
        .eq('id', sessionId)
        .single();

      if (sessionData) {
        setSession(sessionData as unknown as ChatSession);
        const provider = sessionData.service_providers as { profiles?: { full_name?: string } } | undefined;
        if (provider?.profiles?.full_name) {
          setPartnerName(provider.profiles.full_name);
        }
      }
      setLoading(false);
    };

    loadSession();
  }, [sessionId, router]);

  const handleEndChat = async () => {
    const supabase = createClient();
    await supabase
      .from('chat_sessions')
      .update({ status: 'ended', ended_at: new Date().toISOString() })
      .eq('id', sessionId);
    router.push('/chat');
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="glass-card h-[500px] animate-pulse flex items-center justify-center">
          <p className="text-text-secondary">Memuat sesi chat...</p>
        </div>
      </div>
    );
  }

  if (!session || !currentUser) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <p className="text-text-secondary">Sesi chat tidak ditemukan.</p>
      </div>
    );
  }

  if (session.status === 'ended') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <div className="glass-card p-12">
          <h2 className="text-xl font-sora font-bold text-text-primary mb-2">Sesi Telah Berakhir</h2>
          <p className="text-text-secondary mb-6">Terima kasih telah menggunakan layanan Terangi.</p>
          <button onClick={() => router.push('/chat')} className="btn-primary">
            Kembali ke Daftar Konselor
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <ChatRoom
        channelName={session.channel_name}
        currentUser={currentUser}
        partnerName={partnerName}
        onEndChat={handleEndChat}
      />
    </div>
  );
}
