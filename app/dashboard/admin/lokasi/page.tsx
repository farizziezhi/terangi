'use client';

import { useEffect, useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const CATEGORY_OPTIONS = [
  { value: 'dinas_sosial', label: 'Dinas Sosial' },
  { value: 'panti_rehabilitasi', label: 'Panti Rehabilitasi' },
  { value: 'rumah_sakit', label: 'Rumah Sakit' },
  { value: 'pusat_krisis', label: 'Pusat Krisis' },
  { value: 'lembaga_perlindungan_anak', label: 'Lembaga Perlindungan Anak' },
  { value: 'posko_bencana', label: 'Posko Bencana' },
];

interface Location {
  id: string;
  name: string;
  category: string;
  address: string;
  phone: string | null;
  latitude: number;
  longitude: number;
  operational_hours: string | null;
  is_active: boolean;
}

const EMPTY_FORM = {
  name: '',
  category: 'dinas_sosial',
  address: '',
  phone: '',
  latitude: '',
  longitude: '',
  operational_hours: '',
};

export default function AdminLokasiPage() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const fetchLocations = useCallback(async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from('locations')
      .select('id, name, category, address, phone, latitude, longitude, operational_hours, is_active')
      .order('created_at', { ascending: false });
    setLocations((data as Location[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchLocations(); }, [fetchLocations]);

  const handleSave = async () => {
    if (!form.name || !form.address || !form.latitude || !form.longitude) return;
    setSaving(true);
    const supabase = createClient();

    const payload = {
      name: form.name,
      category: form.category,
      address: form.address,
      phone: form.phone || null,
      latitude: parseFloat(form.latitude),
      longitude: parseFloat(form.longitude),
      operational_hours: form.operational_hours || null,
      is_active: true,
    };

    if (editingId) {
      await supabase.from('locations').update(payload).eq('id', editingId);
    } else {
      await supabase.from('locations').insert(payload);
    }

    setForm(EMPTY_FORM);
    setShowForm(false);
    setEditingId(null);
    setSaving(false);
    fetchLocations();
  };

  const handleEdit = (loc: Location) => {
    setEditingId(loc.id);
    setForm({
      name: loc.name,
      category: loc.category,
      address: loc.address,
      phone: loc.phone ?? '',
      latitude: String(loc.latitude),
      longitude: String(loc.longitude),
      operational_hours: loc.operational_hours ?? '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus lokasi ini?')) return;
    const supabase = createClient();
    await supabase.from('locations').delete().eq('id', id);
    fetchLocations();
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-sora font-bold text-text-primary">Kelola Lokasi Layanan</h1>
          <p className="text-sm text-text-secondary">{locations.length} lokasi terdaftar</p>
        </div>
        <Button onClick={() => { setShowForm(!showForm); setEditingId(null); setForm(EMPTY_FORM); }}>
          {showForm && !editingId ? 'Tutup' : '+ Tambah Lokasi'}
        </Button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="glass-card p-6 mb-6 space-y-4">
          <h3 className="text-lg font-sora font-semibold text-text-primary">
            {editingId ? 'Edit Lokasi' : 'Tambah Lokasi Baru'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input id="loc-name" label="Nama" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />

            <div className="space-y-1.5">
              <label htmlFor="loc-category" className="block text-sm font-medium text-text-secondary">Kategori</label>
              <select
                id="loc-category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="input-base w-full"
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
          </div>

          <Input id="loc-address" label="Alamat" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input id="loc-phone" label="Telepon" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <Input id="loc-hours" label="Jam Operasional" placeholder="Senin-Jumat 08:00-17:00" value={form.operational_hours} onChange={(e) => setForm({ ...form, operational_hours: e.target.value })} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input id="loc-lat" label="Latitude" type="number" step="any" value={form.latitude} onChange={(e) => setForm({ ...form, latitude: e.target.value })} required />
            <Input id="loc-lng" label="Longitude" type="number" step="any" value={form.longitude} onChange={(e) => setForm({ ...form, longitude: e.target.value })} required />
          </div>

          <div className="flex gap-2">
            <Button onClick={handleSave} isLoading={saving}>
              {editingId ? 'Simpan Perubahan' : 'Tambah Lokasi'}
            </Button>
            <Button variant="secondary" onClick={handleCancel}>Batal</Button>
          </div>
        </div>
      )}

      {/* Location List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => <div key={i} className="glass-card p-6 animate-pulse h-24" />)}
        </div>
      ) : locations.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <p className="text-text-secondary">Belum ada lokasi terdaftar.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {locations.map((loc) => (
            <div key={loc.id} className="glass-card p-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-sora font-semibold text-text-primary">{loc.name}</h3>
                    <span className="px-2 py-0.5 rounded-full bg-accent-cyan/10 text-accent-cyan text-xs">
                      {CATEGORY_OPTIONS.find(c => c.value === loc.category)?.label ?? loc.category}
                    </span>
                    {!loc.is_active && (
                      <span className="px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 text-xs">Nonaktif</span>
                    )}
                  </div>
                  <p className="text-sm text-text-secondary">📍 {loc.address}</p>
                  <div className="flex gap-4 text-xs text-text-secondary/70">
                    {loc.phone && <span>📞 {loc.phone}</span>}
                    {loc.operational_hours && <span>🕐 {loc.operational_hours}</span>}
                    <span>📐 {loc.latitude.toFixed(4)}, {loc.longitude.toFixed(4)}</span>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button size="sm" variant="secondary" onClick={() => handleEdit(loc)}>Edit</Button>
                  <Button size="sm" variant="danger" onClick={() => handleDelete(loc.id)}>Hapus</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
