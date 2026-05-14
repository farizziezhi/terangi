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
      <div className="grid gap-5 md:grid-cols-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass-card p-8 animate-pulse">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-cloud-canvas" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-cloud-canvas rounded w-3/4" />
                <div className="h-3 bg-cloud-canvas rounded w-1/2" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {conselors.map((conselor) => (
        <Card key={conselor.id} hover padding="lg" className="animate-fade-in">
          <div className="flex items-start gap-4">
            {/* Avatar */}
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-amethyst flex items-center justify-center overflow-hidden">
                {conselor.profiles.avatar_url ? (
                  <Image
                    src={conselor.profiles.avatar_url}
                    alt={conselor.profiles.full_name}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <span className="text-ink font-medium text-lg">
                    {conselor.profiles.full_name.charAt(0)}
                  </span>
                )}
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-success rounded-full border-2 border-porcelain" />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-ink truncate">
                {conselor.profiles.full_name}
              </h3>
              {conselor.institution && (
                <p className="text-xs text-deep-plum mt-0.5 truncate">{conselor.institution}</p>
              )}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {conselor.specialization.slice(0, 3).map((spec) => (
                  <Badge key={spec} variant="default">
                    {spec.replace(/_/g, ' ')}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-platinum">
            <Button
              onClick={() => onStartChat(conselor.id)}
              size="sm"
              className="w-full"
            >
              Mulai chat
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}
