'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { ChatQueue } from '@/components/dashboard/ChatQueue';
import type { ChatSession } from '@/types';

export default function KonselorChatPage() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchSessions = useCallback(async () => {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data: provider } = await supabase
      .from('service_providers')
      .select('id')
      .eq('profile_id', user.id)
      .single();

    if (provider) {
      const { data } = await supabase
        .from('chat_sessions')
        .select('*')
        .eq('provider_id', provider.id)
        .eq('status', 'active')
        .order('started_at', { ascending: false });
      setSessions((data as ChatSession[]) ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => { fetchSessions(); }, [fetchSessions]);

  const handleEndChat = async (sessionId: string) => {
    const supabase = createClient();
    await supabase
      .from('chat_sessions')
      .update({ status: 'ended', ended_at: new Date().toISOString() })
      .eq('id', sessionId);
    fetchSessions();
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-sora font-bold text-text-primary mb-6">Chat Aktif</h1>
      {loading ? (
        <div className="space-y-3">{[1,2].map(i => <div key={i} className="glass-card p-6 animate-pulse h-20" />)}</div>
      ) : (
        <ChatQueue
          sessions={sessions}
          onJoinChat={(id) => {
            const session = sessions.find(s => s.id === id);
            if (session) router.push(`/chat/${id}`);
          }}
          onEndChat={handleEndChat}
        />
      )}
    </div>
  );
}
