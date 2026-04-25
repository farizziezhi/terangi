'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/schedule/StatusBadge';
import { formatDateTime } from '@/lib/utils/formatDate';
import type { Appointment } from '@/types';

interface AppointmentPanelProps {
  appointments: Appointment[];
  onRefresh: () => void;
}

export function AppointmentPanel({ appointments, onRefresh }: AppointmentPanelProps) {
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectionNote, setRejectionNote] = useState('');

  const handleApprove = async (id: string, meetingLink?: string) => {
    setLoadingId(id);
    const supabase = createClient();
    await supabase
      .from('appointments')
      .update({ status: 'approved', meeting_link: meetingLink || null })
      .eq('id', id);
    setLoadingId(null);
    onRefresh();
  };

  const handleReject = async (id: string) => {
    setLoadingId(id);
    const supabase = createClient();
    await supabase
      .from('appointments')
      .update({ status: 'rejected', rejection_note: rejectionNote || null })
      .eq('id', id);
    setLoadingId(null);
    setRejectingId(null);
    setRejectionNote('');
    onRefresh();
  };

  if (appointments.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-text-secondary">Tidak ada permintaan jadwal saat ini</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {appointments.map((appt) => (
        <Card key={appt.id} className="animate-fade-in">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="font-sora font-semibold text-text-primary">
                {appt.profiles?.full_name || 'Pengguna'}
              </p>
              <p className="text-sm text-text-secondary">
                {appt.method === 'daring' ? '🖥️ Daring' : '🏢 Luring'} • {formatDateTime(appt.scheduled_at)}
              </p>
            </div>
            <StatusBadge status={appt.status} />
          </div>

          {appt.topic && (
            <p className="text-sm text-text-secondary mb-3">
              <span className="text-text-primary font-medium">Topik:</span> {appt.topic}
            </p>
          )}

          {appt.location_note && (
            <p className="text-sm text-text-secondary mb-3">📍 {appt.location_note}</p>
          )}

          {appt.status === 'pending' && (
            <div className="flex gap-2 mt-4 pt-4 border-t border-border">
              {rejectingId === appt.id ? (
                <div className="flex-1 space-y-2">
                  <textarea
                    value={rejectionNote}
                    onChange={(e) => setRejectionNote(e.target.value)}
                    placeholder="Alasan penolakan (opsional)..."
                    className="input-base resize-none text-sm"
                    rows={2}
                  />
                  <div className="flex gap-2">
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleReject(appt.id)}
                      isLoading={loadingId === appt.id}
                    >
                      Konfirmasi Tolak
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => { setRejectingId(null); setRejectionNote(''); }}
                    >
                      Batal
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <Button
                    size="sm"
                    onClick={() => handleApprove(appt.id)}
                    isLoading={loadingId === appt.id}
                  >
                    ✅ Setujui
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => setRejectingId(appt.id)}
                  >
                    ❌ Tolak
                  </Button>
                </>
              )}
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}
