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

    // Update provider status
    await supabase
      .from('service_providers')
      .update({
        is_online: newStatus,
        ...(newStatus ? { last_online_at: new Date().toISOString() } : {}),
      })
      .eq('id', providerId);

    // If going offline, end all active sessions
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
    <div className="flex items-center gap-4 p-4 glass-card rounded-xl">
      <div className="flex-1">
        <p className="font-sora font-semibold text-text-primary">Status Online</p>
        <p className="text-sm text-text-secondary mt-0.5">
          {isOnline ? 'Anda saat ini menerima chat dari pengguna' : 'Anda sedang offline'}
        </p>
      </div>
      <button
        onClick={handleToggle}
        disabled={loading}
        className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 ${
          isOnline ? 'bg-success' : 'bg-bg-tertiary'
        } ${loading ? 'opacity-50' : ''}`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
            isOnline ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}
