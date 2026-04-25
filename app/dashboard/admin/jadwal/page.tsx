'use client';

import { useEffect, useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';

interface AdminAppointment {
  id: string;
  user_id: string;
  provider_id: string | null;
  method: string;
  scheduled_at: string;
  specialization: string | null;
  topic: string | null;
  status: string;
  created_at: string;
  profiles: { full_name: string };
  provider_name?: string;
}

interface KonselorOption {
  id: string;          // service_providers.id
  profile_id: string;
  full_name: string;
  specialization: string[];
}

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  approved: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  rejected: 'bg-red-500/10 text-red-400 border-red-500/20',
};

const STATUS_LABELS: Record<string, string> = {
  pending: 'Menunggu',
  approved: 'Disetujui',
  rejected: 'Ditolak',
};

export default function AdminJadwalPage() {
  const [appointments, setAppointments] = useState<AdminAppointment[]>([]);
  const [konselors, setKonselors] = useState<KonselorOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [assigningId, setAssigningId] = useState<string | null>(null);
  const [selectedKonselor, setSelectedKonselor] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const fetchData = useCallback(async () => {
    const supabase = createClient();

    // Fetch all appointments
    const { data: appts } = await supabase
      .from('appointments')
      .select('*, profiles!user_id(full_name)')
      .order('created_at', { ascending: false });

    // Fetch all counselors for assignment dropdown
    const { data: providers } = await supabase
      .from('service_providers')
      .select('id, profile_id, specialization, profiles!profile_id(full_name)');

    // Map provider names to appointments
    const providerMap = new Map<string, string>();
    const konselorList: KonselorOption[] = [];
    if (providers) {
      for (const p of providers) {
        const name = (p as unknown as { profiles: { full_name: string } }).profiles?.full_name ?? 'Unknown';
        providerMap.set(p.id, name);
        konselorList.push({
          id: p.id,
          profile_id: p.profile_id,
          full_name: name,
          specialization: p.specialization,
        });
      }
    }

    const enriched = (appts ?? []).map((a: Record<string, unknown>) => ({
      ...a,
      provider_name: a.provider_id ? providerMap.get(a.provider_id as string) : undefined,
    })) as unknown as AdminAppointment[];

    setAppointments(enriched);
    setKonselors(konselorList);
    setLoading(false);
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleAssign = async (appointmentId: string) => {
    if (!selectedKonselor) return;
    const supabase = createClient();
    await supabase.from('appointments').update({
      provider_id: selectedKonselor,
      status: 'approved',
    }).eq('id', appointmentId);

    setAssigningId(null);
    setSelectedKonselor('');
    fetchData();
  };

  const filteredAppointments = filterStatus === 'all'
    ? appointments
    : appointments.filter((a) => a.status === filterStatus);

  // Get matching counselors for a specialization
  const getMatchingKonselors = (spec: string | null) => {
    if (!spec) return konselors;
    return konselors.filter((k) => k.specialization.includes(spec));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-sora font-bold text-text-primary">Kelola Jadwal</h1>
          <p className="text-sm text-text-secondary">{appointments.length} total jadwal</p>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2">
          {['all', 'pending', 'approved', 'rejected'].map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                filterStatus === s
                  ? 'border-accent-cyan bg-accent-cyan/10 text-accent-cyan'
                  : 'border-border text-text-secondary hover:border-border/80'
              }`}
            >
              {s === 'all' ? 'Semua' : STATUS_LABELS[s]}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => <div key={i} className="glass-card p-6 animate-pulse h-32" />)}
        </div>
      ) : filteredAppointments.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <p className="text-text-secondary">Tidak ada jadwal ditemukan.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAppointments.map((apt) => (
            <div key={apt.id} className="glass-card p-6">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                {/* Info */}
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="font-sora font-semibold text-text-primary">
                      {apt.profiles?.full_name}
                    </h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${STATUS_COLORS[apt.status]}`}>
                      {STATUS_LABELS[apt.status]}
                    </span>
                    {apt.specialization && (
                      <span className="px-2 py-0.5 rounded-full bg-accent-cyan/10 text-accent-cyan text-xs">
                        {apt.specialization.replace(/_/g, ' ')}
                      </span>
                    )}
                  </div>

                  <div className="text-sm text-text-secondary space-y-1">
                    <p>📅 {new Date(apt.scheduled_at).toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' })}</p>
                    <p>{apt.method === 'daring' ? '🖥️ Daring' : '🏢 Luring'}</p>
                    {apt.topic && <p>📝 {apt.topic}</p>}
                    {apt.provider_name ? (
                      <p className="text-emerald-400">🧑‍⚕️ Assigned: {apt.provider_name}</p>
                    ) : (
                      <p className="text-amber-400">⚠️ Belum ada konselor</p>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="shrink-0">
                  {assigningId === apt.id ? (
                    <div className="space-y-3 min-w-[240px]">
                      <select
                        value={selectedKonselor}
                        onChange={(e) => setSelectedKonselor(e.target.value)}
                        className="input-base w-full text-sm"
                      >
                        <option value="">Pilih Konselor...</option>
                        {getMatchingKonselors(apt.specialization).map((k) => (
                          <option key={k.id} value={k.id}>
                            {k.full_name} ({k.specialization.map(s => s.replace(/_/g, ' ')).join(', ')})
                          </option>
                        ))}
                        {/* Show all others too, greyed label */}
                        {apt.specialization && konselors.filter(k => !k.specialization.includes(apt.specialization!)).length > 0 && (
                          <optgroup label="Konselor lainnya">
                            {konselors.filter(k => !k.specialization.includes(apt.specialization!)).map((k) => (
                              <option key={k.id} value={k.id}>
                                {k.full_name} ({k.specialization.map(s => s.replace(/_/g, ' ')).join(', ')})
                              </option>
                            ))}
                          </optgroup>
                        )}
                      </select>
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleAssign(apt.id)} disabled={!selectedKonselor}>
                          Assign
                        </Button>
                        <Button size="sm" variant="secondary" onClick={() => { setAssigningId(null); setSelectedKonselor(''); }}>
                          Batal
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button size="sm" variant="secondary" onClick={() => setAssigningId(apt.id)}>
                      {apt.provider_id ? 'Ganti Konselor' : 'Assign Konselor'}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
