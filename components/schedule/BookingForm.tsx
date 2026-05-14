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
  { value: '', label: 'Pilih spesialisasi...' },
  { value: 'kesehatan_mental', label: 'Kesehatan Mental' },
  { value: 'keluarga', label: 'Keluarga' },
  { value: 'hukum', label: 'Hukum & Advokasi' },
  { value: 'anak', label: 'Perlindungan Anak' },
  { value: 'kekerasan', label: 'Kekerasan & Trauma' },
  { value: 'narkoba', label: 'Rehabilitasi Narkoba' },
  { value: 'umum', label: 'Konsultasi Umum' },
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
      setForm({
        method: 'daring',
        scheduled_at: '',
        specialization: '',
        topic: '',
        location_note: '',
      });
      onSuccess?.();
    }
    setLoading(false);
  };

  if (success) {
    return (
      <Card padding="lg" className="text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-success/10 flex items-center justify-center mb-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-success"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="font-editorial text-2xl text-ink mb-2">
          Jadwal berhasil dibuat
        </h3>
        <p className="text-graphite mb-6">
          Konselor dengan spesialisasi yang sesuai akan meninjau permintaan Anda.
        </p>
        <Button variant="secondary" onClick={() => setSuccess(false)}>
          Buat jadwal lagi
        </Button>
      </Card>
    );
  }

  return (
    <Card padding="lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <h3 className="font-editorial text-2xl text-ink">
            Jadwalkan sesi konseling
          </h3>
          <p className="text-sm text-graphite mt-1">
            Lengkapi detail di bawah untuk mengirim permintaan.
          </p>
        </div>

        {/* Method Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-medium text-graphite uppercase tracking-wide">
            Metode Sesi
          </label>
          <div className="grid grid-cols-2 gap-3">
            {(['daring', 'luring'] as const).map((method) => (
              <button
                key={method}
                type="button"
                onClick={() => setForm({ ...form, method })}
                className={`px-4 py-3 rounded-button border text-sm font-medium transition-colors ${
                  form.method === method
                    ? 'border-ink bg-amethyst/30 text-ink'
                    : 'border-platinum bg-porcelain text-graphite hover:border-graphite'
                }`}
              >
                {method === 'daring' ? 'Daring (Online)' : 'Luring (Tatap Muka)'}
              </button>
            ))}
          </div>
        </div>

        {/* Specialization */}
        <div className="space-y-1.5">
          <label
            htmlFor="specialization"
            className="block text-xs font-medium text-graphite uppercase tracking-wide"
          >
            Jenis Konseling
          </label>
          <select
            id="specialization"
            value={form.specialization}
            onChange={(e) =>
              setForm({ ...form, specialization: e.target.value })
            }
            className="input-base w-full"
          >
            {SPECIALIZATIONS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          <p className="text-xs text-deep-plum">
            Pilih jenis konseling agar permintaan Anda ditujukan ke konselor yang
            tepat.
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
          <label
            htmlFor="topic"
            className="block text-xs font-medium text-graphite uppercase tracking-wide"
          >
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

        {form.method === 'luring' && (
          <Input
            id="location_note"
            label="Alamat / Lokasi Pertemuan"
            placeholder="Masukkan alamat atau preferensi lokasi..."
            value={form.location_note}
            onChange={(e) =>
              setForm({ ...form, location_note: e.target.value })
            }
          />
        )}

        {error && (
          <div className="px-4 py-3 rounded-button bg-danger/10 border border-danger/20 text-sm text-danger">
            {error}
          </div>
        )}

        <Button type="submit" isLoading={loading} className="w-full" size="lg">
          Kirim permintaan jadwal
        </Button>
      </form>
    </Card>
  );
}
