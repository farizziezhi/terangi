'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { createChatChannel, sendMessage } from '@/lib/realtime/chatChannel';
import type { ChatMessage } from '@/types';

export function useChat(channelName: string, currentUser: { id: string; full_name: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const channelRef = useRef<ReturnType<typeof createChatChannel> | null>(null);

  useEffect(() => {
    const channel = createChatChannel(channelName);
    channelRef.current = channel;

    channel
      .on('broadcast', { event: 'new_message' }, ({ payload }) => {
        setMessages((prev) => [...prev, payload as ChatMessage]);
      })
      .subscribe((status) => {
        setIsConnected(status === 'SUBSCRIBED');
      });

    return () => {
      channel.unsubscribe();
    };
  }, [channelName]);

  const send = useCallback(
    async (content: string) => {
      if (!channelRef.current || !content.trim()) return;
      const msg: ChatMessage = {
        id: crypto.randomUUID(),
        sender_id: currentUser.id,
        sender_name: currentUser.full_name,
        content: content.trim(),
        sent_at: new Date().toISOString(),
      };
      await sendMessage(channelRef.current, msg);
    },
    [currentUser]
  );

  return { messages, send, isConnected };
}
