'use client';

import { useEffect, useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { AppointmentPanel } from '@/components/dashboard/AppointmentPanel';
import type { Appointment } from '@/types';

export default function KonselorJadwalPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [mySpecializations, setMySpecializations] = useState<string[]>([]);

  const fetchAppointments = useCallback(async () => {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    // Get this counselor's specializations
    const { data: provider } = await supabase
      .from('service_providers')
      .select('specialization')
      .eq('profile_id', user.id)
      .single();

    const specs = provider?.specialization ?? [];
    setMySpecializations(specs);

    // Fetch all appointments
    const { data } = await supabase
      .from('appointments')
      .select('*, profiles!user_id(full_name)')
      .order('created_at', { ascending: false });

    // Filter: show appointments that match my specializations OR have no specialization set
    const filtered = (data ?? []).filter((apt: Record<string, unknown>) => {
      if (!apt.specialization) return true; // no specialization = visible to all
      return specs.includes(apt.specialization as string);
    });

    setAppointments(filtered as unknown as Appointment[]);
    setLoading(false);
  }, []);

  useEffect(() => { fetchAppointments(); }, [fetchAppointments]);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-sora font-bold text-text-primary mb-2">Kelola Jadwal</h1>
        {mySpecializations.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {mySpecializations.map((s) => (
              <span key={s} className="px-2.5 py-1 rounded-full bg-accent-cyan/10 text-accent-cyan text-xs font-medium">
                {s.replace(/_/g, ' ')}
              </span>
            ))}
          </div>
        )}
      </div>
      {loading ? (
        <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="glass-card p-6 animate-pulse h-32" />)}</div>
      ) : (
        <AppointmentPanel appointments={appointments} onRefresh={fetchAppointments} />
      )}
    </div>
  );
}
