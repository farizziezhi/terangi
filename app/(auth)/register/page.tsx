'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      setError('Password minimal 6 karakter');
      return;
    }

    setLoading(true);
    setError('');

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          phone,
          role: 'user',
        },
      },
    });

    if (authError) {
      console.error('Registration error:', authError);
      if (authError.message === 'User already registered') {
        setError('Email sudah terdaftar. Silakan login.');
      } else {
        setError(`Gagal mendaftar: ${authError.message}`);
      }
      setLoading(false);
    } else {
      router.push('/');
    }
  };

  return (
    <div className="min-h-screen bg-cloud-canvas relative flex items-center justify-center px-4 py-12 overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-amethyst/40 blur-3xl pointer-events-none"
      />
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />

      <div className="relative z-10 w-full max-w-md animate-fade-in">
        <div className="text-center mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 mb-6"
          >
            <span className="inline-flex w-9 h-9 items-center justify-center rounded-button bg-amethyst">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#000"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2v8" />
                <path d="m8 6 4-4 4 4" />
                <path d="M16 18a4 4 0 0 0-8 0" />
              </svg>
            </span>
            <span className="font-editorial text-3xl text-ink">Terangi</span>
          </Link>
          <h1 className="font-editorial text-4xl text-ink mb-2">Buat akun baru.</h1>
          <p className="text-graphite">Bergabung dengan ribuan pengguna lainnya.</p>
        </div>

        <div className="glass-card p-10">
          <form onSubmit={handleRegister} className="space-y-5">
            <Input
              id="fullName"
              label="Nama Lengkap"
              type="text"
              placeholder="Masukkan nama lengkap Anda"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />

            <Input
              id="email"
              label="Email"
              type="email"
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              id="phone"
              label="Nomor Telepon (Opsional)"
              type="tel"
              placeholder="08xxxxxxxxxx"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <Input
              id="password"
              label="Password"
              type="password"
              placeholder="Minimal 6 karakter"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              helperText="Minimal 6 karakter"
              required
            />

            {error && (
              <div className="px-4 py-3 rounded-button bg-danger/10 border border-danger/20 text-sm text-danger">
                {error}
              </div>
            )}

            <Button type="submit" isLoading={loading} className="w-full" size="lg">
              Daftar
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-graphite">
            Sudah punya akun?{' '}
            <Link
              href="/login"
              className="text-ink font-medium underline decoration-amethyst decoration-2 underline-offset-4 hover:decoration-ink transition-colors"
            >
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
