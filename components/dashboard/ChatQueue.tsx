"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { timeAgo } from "@/lib/utils/formatDate";
import type { ChatSession } from "@/types";

interface ChatQueueProps {
  sessions: ChatSession[];
  onJoinChat: (sessionId: string) => void;
  onEndChat: (sessionId: string) => void;
}

export function ChatQueue({ sessions, onJoinChat, onEndChat }: ChatQueueProps) {
  if (sessions.length === 0) {
    return (
      <div className="glass-card text-center py-16">
        <div className="w-14 h-14 mx-auto rounded-full bg-cloud-canvas border border-platinum flex items-center justify-center mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-deep-plum"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </div>
        <p className="text-graphite">Tidak ada chat aktif saat ini.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sessions.map((session) => (
        <Card key={session.id} hover className="animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-amethyst flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#000"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-ink">Sesi Chat</p>
                <p className="text-sm text-deep-plum">
                  {timeAgo(session.started_at)}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" onClick={() => onJoinChat(session.id)}>
                Buka
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onEndChat(session.id)}
                className="text-danger hover:bg-danger/10"
              >
                Akhiri
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
