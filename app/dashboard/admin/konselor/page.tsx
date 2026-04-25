'use client';

import { useEffect, useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const SPECIALIZATION_OPTIONS = [
  { value: 'kesehatan_mental', label: 'Kesehatan Mental' },
  { value: 'keluarga', label: 'Keluarga' },
  { value: 'hukum', label: 'Hukum & Advokasi' },
  { value: 'anak', label: 'Perlindungan Anak' },
  { value: 'kekerasan', label: 'Kekerasan & Trauma' },
  { value: 'narkoba', label: 'Rehabilitasi Narkoba' },
  { value: 'umum', label: 'Konsultasi Umum' },
];

interface KonselorProfile {
  id: string;
  full_name: string;
  phone: string | null;
  avatar_url: string | null;
  provider?: {
    id: string;
    specialization: string[];
    institution: string | null;
    bio: string | null;
    is_online: boolean;
  };
}

export default function AdminKonselorPage() {
  const [konselors, setKonselors] = useState<KonselorProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [promoting, setPromoting] = useState(false);
  const [showPromoteForm, setShowPromoteForm] = useState(false);
  const [searchEmail, setSearchEmail] = useState('');
  const [foundUser, setFoundUser] = useState<{ id: string; full_name: string } | null>(null);
  const [searchError, setSearchError] = useState('');
  const [promoteForm, setPromoteForm] = useState({
    specialization: [] as string[],
    institution: '',
  });

  // Editing state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    specialization: [] as string[],
    institution: '',
    bio: '',
  });

  const [createForm, setCreateForm] = useState({
    email: '',
    password: '',
    fullName: '',
    specialization: [] as string[],
    institution: '',
  });
  const [createMode, setCreateMode] = useState<'promote' | 'create'>('promote');

  const fetchKonselors = useCallback(async () => {
    const supabase = createClient();
    const { data: profiles } = await supabase
      .from('profiles')
      .select('id, full_name, phone, avatar_url')
      .eq('role', 'konselor');

    if (!profiles) { setLoading(false); return; }

    const konselorList: KonselorProfile[] = [];
    for (const p of profiles) {
      const { data: provider } = await supabase
        .from('service_providers')
        .select('id, specialization, institution, bio, is_online')
        .eq('profile_id', p.id)
        .single();

      konselorList.push({
        ...p,
        provider: provider ?? undefined,
      });
    }

    setKonselors(konselorList);
    setLoading(false);
  }, []);

  useEffect(() => { fetchKonselors(); }, [fetchKonselors]);

  const handleSearch = async () => {
    setSearchError('');
    setFoundUser(null);
    if (!searchEmail.trim()) return;

    const supabase = createClient();
    const { data } = await supabase
      .from('profiles')
      .select('id, full_name, role')
      .ilike('full_name', `%${searchEmail.trim()}%`)
      .eq('role', 'user')
      .limit(1)
      .single();

    if (data) {
      setFoundUser({ id: data.id, full_name: data.full_name });
    } else {
      setSearchError('User tidak ditemukan atau sudah menjadi konselor.');
    }
  };

  const handlePromote = async () => {
    if (!foundUser || promoteForm.specialization.length === 0) return;
    setPromoting(true);
    const supabase = createClient();

    await supabase.from('profiles').update({ role: 'konselor' }).eq('id', foundUser.id);
    await supabase.from('service_providers').insert({
      profile_id: foundUser.id,
      specialization: promoteForm.specialization,
      institution: promoteForm.institution || null,
    });

    setPromoting(false);
    setShowPromoteForm(false);
    setFoundUser(null);
    setSearchEmail('');
    setPromoteForm({ specialization: [], institution: '' });
    fetchKonselors();
  };

  const handleCreateNew = async () => {
    if (!createForm.email || !createForm.password || !createForm.fullName || createForm.specialization.length === 0) return;
    setPromoting(true);
    setSearchError('');
    
    try {
      const { createKonselorAccount } = await import('./actions');
      const res = await createKonselorAccount(createForm);
      if (res.error) {
        setSearchError(res.error);
      } else {
        setShowPromoteForm(false);
        setCreateForm({ email: '', password: '', fullName: '', specialization: [], institution: '' });
        fetchKonselors();
      }
    } catch (err) {
      console.error(err);
      setSearchError('Terjadi kesalahan saat memanggil aksi server.');
    }
    setPromoting(false);
  };

  const handleDemote = async (profileId: string) => {
    if (!confirm('Yakin ingin menghapus status konselor ini?')) return;
    const supabase = createClient();
    await supabase.from('service_providers').delete().eq('profile_id', profileId);
    await supabase.from('profiles').update({ role: 'user' }).eq('id', profileId);
    fetchKonselors();
  };

  const handleStartEdit = (k: KonselorProfile) => {
    setEditingId(k.id);
    setEditForm({
      specialization: k.provider?.specialization ?? [],
      institution: k.provider?.institution ?? '',
      bio: k.provider?.bio ?? '',
    });
  };

  const handleSaveEdit = async (profileId: string) => {
    const supabase = createClient();
    await supabase.from('service_providers').update({
      specialization: editForm.specialization,
      institution: editForm.institution || null,
      bio: editForm.bio || null,
    }).eq('profile_id', profileId);
    setEditingId(null);
    fetchKonselors();
  };

  const toggleSpec = (spec: string, target: 'promote' | 'edit' | 'create') => {
    if (target === 'promote') {
      setPromoteForm((prev) => ({
        ...prev, specialization: prev.specialization.includes(spec) ? prev.specialization.filter((s) => s !== spec) : [...prev.specialization, spec],
      }));
    } else if (target === 'edit') {
      setEditForm((prev) => ({
        ...prev, specialization: prev.specialization.includes(spec) ? prev.specialization.filter((s) => s !== spec) : [...prev.specialization, spec],
      }));
    } else {
      setCreateForm((prev) => ({
        ...prev, specialization: prev.specialization.includes(spec) ? prev.specialization.filter((s) => s !== spec) : [...prev.specialization, spec],
      }));
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-sora font-bold text-text-primary">Kelola Konselor</h1>
          <p className="text-sm text-text-secondary">{konselors.length} konselor terdaftar</p>
        </div>
        <Button onClick={() => setShowPromoteForm(!showPromoteForm)}>
          {showPromoteForm ? 'Tutup Form' : '+ Tambah Konselor'}
        </Button>
      </div>

      {showPromoteForm && (
        <div className="glass-card p-6 mb-6 space-y-4">
          <div className="flex gap-4 border-b border-border pb-2 mb-4">
            <button 
              className={`font-sora font-semibold text-sm pb-2 border-b-2 transition-colors ${createMode === 'promote' ? 'border-accent-cyan text-accent-cyan' : 'border-transparent text-text-secondary hover:text-text-primary'}`}
              onClick={() => { setCreateMode('promote'); setSearchError(''); }}
            >
              Promosi Akun Eksisting
            </button>
            <button 
              className={`font-sora font-semibold text-sm pb-2 border-b-2 transition-colors ${createMode === 'create' ? 'border-accent-cyan text-accent-cyan' : 'border-transparent text-text-secondary hover:text-text-primary'}`}
              onClick={() => { setCreateMode('create'); setSearchError(''); }}
            >
              Buat Akun Baru
            </button>
          </div>

          {searchError && <p className="text-sm text-danger bg-danger/10 p-3 rounded-lg border border-danger/20">{searchError}</p>}

          {createMode === 'promote' ? (
            <div className="space-y-4">
              <div className="flex gap-2">
                <Input id="search-user" label="" placeholder="Cari nama pengguna..." value={searchEmail} onChange={(e) => setSearchEmail(e.target.value)} />
                <Button onClick={handleSearch} variant="secondary" className="shrink-0 mt-0.5">Cari</Button>
              </div>

              {foundUser && (
                <div className="p-4 rounded-lg bg-bg-tertiary border border-border">
                  <p className="text-text-primary font-medium mb-3">Ditemukan: <span className="text-accent-cyan">{foundUser.full_name}</span></p>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">Spesialisasi</label>
                      <div className="flex flex-wrap gap-2">
                        {SPECIALIZATION_OPTIONS.map((s) => (
                          <button key={s.value} type="button" onClick={() => toggleSpec(s.value, 'promote')} className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${promoteForm.specialization.includes(s.value) ? 'border-accent-cyan bg-accent-cyan/10 text-accent-cyan' : 'border-border text-text-secondary hover:border-border/80'}`}>{s.label}</button>
                        ))}
                      </div>
                    </div>
                    <Input id="promote-institution" label="Institusi" placeholder="Universitas / Lembaga..." value={promoteForm.institution} onChange={(e) => setPromoteForm({ ...promoteForm, institution: e.target.value })} />
                    <Button onClick={handlePromote} isLoading={promoting} disabled={promoteForm.specialization.length === 0} className="w-full">Promosikan ke Konselor</Button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input id="c-name" label="Nama Lengkap" placeholder="Budi Santoso" value={createForm.fullName} onChange={(e) => setCreateForm({ ...createForm, fullName: e.target.value })} />
                <Input id="c-inst" label="Institusi" placeholder="Lembaga..." value={createForm.institution} onChange={(e) => setCreateForm({ ...createForm, institution: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input id="c-email" label="Email" type="email" placeholder="budi@terangi.id" value={createForm.email} onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })} />
                <Input id="c-pass" label="Password" type="password" placeholder="Minimal 6 karakter" value={createForm.password} onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })} />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Spesialisasi</label>
                <div className="flex flex-wrap gap-2">
                  {SPECIALIZATION_OPTIONS.map((s) => (
                    <button key={s.value} type="button" onClick={() => toggleSpec(s.value, 'create')} className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${createForm.specialization.includes(s.value) ? 'border-accent-cyan bg-accent-cyan/10 text-accent-cyan' : 'border-border text-text-secondary hover:border-border/80'}`}>{s.label}</button>
                  ))}
                </div>
              </div>
              <Button onClick={handleCreateNew} isLoading={promoting} disabled={createForm.specialization.length === 0 || !createForm.email || !createForm.password || !createForm.fullName} className="w-full">Buat Akun Konselor</Button>
            </div>
          )}
        </div>
      )}

      {/* Konselor List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => <div key={i} className="glass-card p-6 animate-pulse h-32" />)}
        </div>
      ) : konselors.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <p className="text-text-secondary">Belum ada konselor terdaftar.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {konselors.map((k) => (
            <div key={k.id} className="glass-card p-6">
              {editingId === k.id ? (
                /* Edit Mode */
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-sora font-semibold text-text-primary">{k.full_name}</h3>
                    <div className="flex gap-2">
                      <Button size="sm" variant="secondary" onClick={() => setEditingId(null)}>Batal</Button>
                      <Button size="sm" onClick={() => handleSaveEdit(k.id)}>Simpan</Button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Spesialisasi</label>
                    <div className="flex flex-wrap gap-2">
                      {SPECIALIZATION_OPTIONS.map((s) => (
                        <button
                          key={s.value}
                          type="button"
                          onClick={() => toggleSpec(s.value, 'edit')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                            editForm.specialization.includes(s.value)
                              ? 'border-accent-cyan bg-accent-cyan/10 text-accent-cyan'
                              : 'border-border text-text-secondary hover:border-border/80'
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Input
                    id={`edit-inst-${k.id}`}
                    label="Institusi"
                    value={editForm.institution}
                    onChange={(e) => setEditForm({ ...editForm, institution: e.target.value })}
                  />

                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-text-secondary">Bio</label>
                    <textarea
                      value={editForm.bio}
                      onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                      rows={2}
                      className="input-base resize-none"
                    />
                  </div>
                </div>
              ) : (
                /* View Mode */
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-accent-cyan/20 flex items-center justify-center text-accent-cyan font-bold">
                        {k.full_name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-sora font-semibold text-text-primary">{k.full_name}</h3>
                        <p className="text-xs text-text-secondary">
                          {k.provider?.institution || 'Tidak ada institusi'}
                          {k.provider?.is_online && <span className="ml-2 text-emerald-400">● Online</span>}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {k.provider?.specialization.map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded-full bg-accent-cyan/10 text-accent-cyan text-xs">
                          {s.replace(/_/g, ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" variant="secondary" onClick={() => handleStartEdit(k)}>Edit</Button>
                    <Button size="sm" variant="danger" onClick={() => handleDemote(k.id)}>Hapus</Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
