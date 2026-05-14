'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const supabase = createClient();
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError('Email atau password salah. Silakan coba lagi.');
      setLoading(false);
    } else {
      const userId = authData.user?.id;
      if (userId) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', userId)
          .single();
        const role = profile?.role ?? 'user';
        if (role === 'admin') {
          router.push('/dashboard/admin');
        } else if (role === 'konselor') {
          router.push('/dashboard/konselor');
        } else {
          router.push('/dashboard/user');
        }
      } else {
        router.push('/');
      }
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen bg-cloud-canvas relative flex items-center justify-center px-4 overflow-hidden">
      {/* Soft amethyst atmosphere */}
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-amethyst/40 blur-3xl pointer-events-none"
      />
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />

      <div className="relative z-10 w-full max-w-md animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 mb-6 group"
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
          <h1 className="font-editorial text-4xl text-ink mb-2">Selamat datang kembali.</h1>
          <p className="text-graphite">Masuk untuk melanjutkan ke akun Anda.</p>
        </div>

        {/* Form */}
        <div className="glass-card p-10">
          <form onSubmit={handleLogin} className="space-y-5">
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
              id="password"
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <div className="px-4 py-3 rounded-button bg-danger/10 border border-danger/20 text-sm text-danger">
                {error}
              </div>
            )}

            <Button type="submit" isLoading={loading} className="w-full" size="lg">
              Masuk
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-graphite">
            Belum punya akun?{' '}
            <Link
              href="/register"
              className="text-ink font-medium underline decoration-amethyst decoration-2 underline-offset-4 hover:decoration-ink transition-colors"
            >
              Daftar di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
