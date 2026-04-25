'use client';

import Image from 'next/image';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import type { OnlineConselor } from '@/types';

interface OnlineConselorListProps {
  conselors: OnlineConselor[];
  onStartChat: (conselorId: string) => void;
  isLoading?: boolean;
}

export function OnlineConselorList({ conselors, onStartChat, isLoading }: OnlineConselorListProps) {
  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass-card p-6 animate-pulse">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-bg-tertiary" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-bg-tertiary rounded w-3/4" />
                <div className="h-3 bg-bg-tertiary rounded w-1/2" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {conselors.map((conselor) => (
        <Card key={conselor.id} hover className="animate-fade-in">
          <div className="flex items-start gap-4">
            {/* Avatar */}
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-accent-cyan/20 flex items-center justify-center">
                {conselor.profiles.avatar_url ? (
                  <Image
                    src={conselor.profiles.avatar_url}
                    alt={conselor.profiles.full_name}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <span className="text-accent-cyan font-sora font-bold text-lg">
                    {conselor.profiles.full_name.charAt(0)}
                  </span>
                )}
              </div>
              {/* Online indicator */}
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-success rounded-full border-2 border-bg-secondary" />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h3 className="font-sora font-semibold text-text-primary truncate">
                {conselor.profiles.full_name}
              </h3>
              {conselor.institution && (
                <p className="text-xs text-text-secondary mt-0.5 truncate">{conselor.institution}</p>
              )}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {conselor.specialization.slice(0, 3).map((spec) => (
                  <Badge key={spec} variant="info">
                    {spec}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Action */}
          <div className="mt-4 pt-4 border-t border-border/50">
            <Button
              onClick={() => onStartChat(conselor.id)}
              size="sm"
              className="w-full"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              Mulai Chat
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
