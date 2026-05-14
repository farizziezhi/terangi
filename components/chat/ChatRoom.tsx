'use client';

import { useState, useRef, useEffect } from 'react';
import { useChat } from '@/hooks/useChat';
import { MessageBubble } from './MessageBubble';
import { Button } from '@/components/ui/Button';

interface ChatRoomProps {
  channelName: string;
  currentUser: { id: string; full_name: string };
  partnerName: string;
  onEndChat?: () => void;
}

export function ChatRoom({ channelName, currentUser, partnerName, onEndChat }: ChatRoomProps) {
  const { messages, send, isConnected } = useChat(channelName, currentUser);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    await send(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-h-[700px] glass-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-platinum">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amethyst flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <div>
            <p className="font-medium text-ink">{partnerName}</p>
            <div className="flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-success' : 'bg-warning'}`} />
              <span className="text-xs text-deep-plum">
                {isConnected ? 'Terhubung' : 'Menghubungkan...'}
              </span>
            </div>
          </div>
        </div>
        {onEndChat && (
          <Button variant="ghost" size="sm" onClick={onEndChat} className="text-danger hover:bg-danger/10">
            Akhiri chat
          </Button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4 bg-cloud-canvas">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-14 h-14 rounded-full bg-amethyst/40 flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <p className="text-graphite text-sm">Mulai percakapan dengan mengirim pesan</p>
            <p className="text-deep-plum text-xs mt-1">Pesan tidak disimpan demi privasi Anda</p>
          </div>
        )}
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            message={msg}
            isOwn={msg.sender_id === currentUser.id}
          />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="px-6 py-4 border-t border-platinum bg-porcelain">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ketik pesan..."
            className="input-base flex-1"
            disabled={!isConnected}
          />
          <Button type="submit" disabled={!isConnected || !input.trim()}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </Button>
        </div>
      </form>
    </div>
  );
}
