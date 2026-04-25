'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

interface BookingFormProps {
  userId: string;
  onSuccess?: () => void;
}

const SPECIALIZATIONS = [
  { value: '', label: 'Pilih Spesialisasi...' },
  { value: 'kesehatan_mental', label: '🧠 Kesehatan Mental' },
  { value: 'keluarga', label: '👨‍👩‍👧 Keluarga' },
  { value: 'hukum', label: '⚖️ Hukum & Advokasi' },
  { value: 'anak', label: '👶 Perlindungan Anak' },
  { value: 'kekerasan', label: '🛡️ Kekerasan & Trauma' },
  { value: 'narkoba', label: '💊 Rehabilitasi Narkoba' },
  { value: 'umum', label: '💬 Konsultasi Umum' },
];

export function BookingForm({ userId, onSuccess }: BookingFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    method: 'daring' as 'daring' | 'luring',
    scheduled_at: '',
    specialization: '',
    topic: '',
    location_note: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.scheduled_at) {
      setError('Pilih tanggal dan waktu sesi');
      return;
    }

    setLoading(true);
    setError('');

    const supabase = createClient();
    const { error: insertError } = await supabase.from('appointments').insert({
      user_id: userId,
      method: form.method,
      scheduled_at: new Date(form.scheduled_at).toISOString(),
      specialization: form.specialization || null,
      topic: form.topic || null,
      location_note: form.location_note || null,
    });

    if (insertError) {
      setError('Gagal membuat jadwal. Silakan coba lagi.');
    } else {
      setSuccess(true);
      setForm({ method: 'daring', scheduled_at: '', specialization: '', topic: '', location_note: '' });
      onSuccess?.();
    }
    setLoading(false);
  };

  if (success) {
    return (
      <Card className="text-center py-12">
        <div className="w-16 h-16 mx-auto rounded-full bg-success/20 flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="text-xl font-sora font-bold text-text-primary mb-2">Jadwal Berhasil Dibuat!</h3>
        <p className="text-text-secondary mb-6">Konselor dengan spesialisasi yang sesuai akan meninjau permintaan Anda.</p>
        <Button variant="secondary" onClick={() => setSuccess(false)}>
          Buat Jadwal Lagi
        </Button>
      </Card>
    );
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-6">
        <h3 className="text-lg font-sora font-semibold text-text-primary">Jadwalkan Sesi Konseling</h3>

        {/* Method Selection */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-secondary">Metode Sesi</label>
          <div className="grid grid-cols-2 gap-3">
            {(['daring', 'luring'] as const).map((method) => (
              <button
                key={method}
                type="button"
                onClick={() => setForm({ ...form, method })}
                className={`px-4 py-3 rounded-lg border text-sm font-medium transition-all ${
                  form.method === method
                    ? 'border-accent-cyan bg-accent-cyan/10 text-accent-cyan'
                    : 'border-border bg-bg-tertiary text-text-secondary hover:border-border/80'
                }`}
              >
                {method === 'daring' ? '🖥️ Daring (Online)' : '🏢 Luring (Tatap Muka)'}
              </button>
            ))}
          </div>
        </div>

        {/* Specialization Dropdown */}
        <div className="space-y-1.5">
          <label htmlFor="specialization" className="block text-sm font-medium text-text-secondary">
            Jenis Konseling
          </label>
          <select
            id="specialization"
            value={form.specialization}
            onChange={(e) => setForm({ ...form, specialization: e.target.value })}
            className="input-base w-full"
          >
            {SPECIALIZATIONS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
          <p className="text-xs text-text-secondary/60">
            Pilih jenis konseling agar permintaan Anda ditujukan ke konselor yang tepat.
          </p>
        </div>

        {/* Date/Time */}
        <Input
          id="scheduled_at"
          label="Tanggal & Waktu"
          type="datetime-local"
          value={form.scheduled_at}
          onChange={(e) => setForm({ ...form, scheduled_at: e.target.value })}
          min={new Date().toISOString().slice(0, 16)}
          required
        />

        {/* Topic */}
        <div className="space-y-1.5">
          <label htmlFor="topic" className="block text-sm font-medium text-text-secondary">
            Topik / Keluhan (Opsional)
          </label>
          <textarea
            id="topic"
            value={form.topic}
            onChange={(e) => setForm({ ...form, topic: e.target.value })}
            placeholder="Ceritakan secara singkat apa yang ingin Anda konsultasikan..."
            rows={3}
            className="input-base resize-none"
          />
        </div>

        {/* Location note (for luring) */}
        {form.method === 'luring' && (
          <Input
            id="location_note"
            label="Alamat / Lokasi Pertemuan"
            placeholder="Masukkan alamat atau preferensi lokasi..."
            value={form.location_note}
            onChange={(e) => setForm({ ...form, location_note: e.target.value })}
          />
        )}

        {error && (
          <div className="px-4 py-3 rounded-lg bg-danger/10 border border-danger/20 text-sm text-danger">
            {error}
          </div>
        )}

        <Button type="submit" isLoading={loading} className="w-full" size="lg">
          Kirim Permintaan Jadwal
        </Button>
      </form>
    </Card>
  );
}
