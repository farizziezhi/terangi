'use client';

import { cn } from '@/lib/utils/cn';
import { formatTime } from '@/lib/utils/formatDate';
import type { ChatMessage } from '@/types';

interface MessageBubbleProps {
  message: ChatMessage;
  isOwn: boolean;
}

export function MessageBubble({ message, isOwn }: MessageBubbleProps) {
  return (
    <div className={cn('flex', isOwn ? 'justify-end' : 'justify-start')}>
      <div className={cn('max-w-[75%] animate-fade-in', isOwn ? 'items-end' : 'items-start')}>
        {!isOwn && (
          <p className="text-xs text-text-secondary mb-1 ml-1">{message.sender_name}</p>
        )}
        <div
          className={cn(
            'px-4 py-2.5 rounded-2xl text-sm leading-relaxed',
            isOwn
              ? 'bg-accent-cyan text-bg-primary rounded-br-md'
              : 'bg-bg-tertiary text-text-primary rounded-bl-md'
          )}
        >
          {message.content}
        </div>
        <p className={cn('text-[10px] text-text-secondary mt-1', isOwn ? 'text-right mr-1' : 'ml-1')}>
          {formatTime(message.sent_at)}
        </p>
      </div>
    </div>
  );
}
