'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

interface ConselorToggleProps {
  providerId: string;
  initialOnline: boolean;
}

export function ConselorToggle({ providerId, initialOnline }: ConselorToggleProps) {
  const [isOnline, setIsOnline] = useState(initialOnline);
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    setLoading(true);
    const supabase = createClient();
    const newStatus = !isOnline;

    await supabase
      .from('service_providers')
      .update({
        is_online: newStatus,
        ...(newStatus ? { last_online_at: new Date().toISOString() } : {}),
      })
      .eq('id', providerId);

    if (!newStatus) {
      await supabase
        .from('chat_sessions')
        .update({ status: 'ended', ended_at: new Date().toISOString() })
        .eq('provider_id', providerId)
        .eq('status', 'active');
    }

    setIsOnline(newStatus);
    setLoading(false);
  };

  return (
    <div className="glass-card p-6 flex items-center gap-4">
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              isOnline ? 'bg-success' : 'bg-platinum'
            }`}
          />
          <p className="font-medium text-ink">Status Online</p>
        </div>
        <p className="text-sm text-graphite mt-1">
          {isOnline
            ? 'Anda saat ini menerima chat dari pengguna.'
            : 'Anda sedang offline. Aktifkan untuk menerima chat.'}
        </p>
      </div>
      <button
        onClick={handleToggle}
        disabled={loading}
        className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
          isOnline ? 'bg-amethyst' : 'bg-platinum'
        } ${loading ? 'opacity-60' : ''}`}
        aria-label={isOnline ? 'Set offline' : 'Set online'}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-porcelain shadow-subtle transition-transform ${
            isOnline ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}
