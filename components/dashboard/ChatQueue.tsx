'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { timeAgo } from '@/lib/utils/formatDate';
import type { ChatSession } from '@/types';

interface ChatQueueProps {
  sessions: ChatSession[];
  onJoinChat: (sessionId: string) => void;
  onEndChat: (sessionId: string) => void;
}

export function ChatQueue({ sessions, onJoinChat, onEndChat }: ChatQueueProps) {
  if (sessions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 mx-auto rounded-full bg-bg-tertiary flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </div>
        <p className="text-text-secondary">Tidak ada chat aktif saat ini</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sessions.map((session) => (
        <Card key={session.id} hover className="animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent-cyan/20 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-text-primary text-sm">Sesi Chat</p>
                <p className="text-xs text-text-secondary">{timeAgo(session.started_at)}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" onClick={() => onJoinChat(session.id)}>
                Buka Chat
              </Button>
              <Button size="sm" variant="danger" onClick={() => onEndChat(session.id)}>
                Akhiri
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
