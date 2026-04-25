import Link from 'next/link';

const FEATURES = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: 'Chat Konselor',
    description: 'Berbicara langsung dengan konselor profesional secara realtime. Privasi terjaga — pesan tidak disimpan.',
    href: '/chat',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: 'Peta Layanan',
    description: 'Temukan lokasi layanan sosial terdekat — dinas sosial, rumah sakit, pusat krisis, dan lainnya.',
    href: '/peta',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    title: 'Jadwalkan Sesi',
    description: 'Buat janji temu dengan konselor — pilih sesi daring (online) atau luring (tatap muka).',
    href: '/jadwal',
    color: 'from-violet-500 to-purple-500',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    title: 'Kontak Darurat',
    description: 'Akses cepat ke nomor darurat nasional — polisi, ambulans, hotline anak, dan PMI.',
    href: '/darurat',
    color: 'from-red-500 to-orange-500',
  },
];

const STEPS = [
  { step: '01', title: 'Daftar Akun', desc: 'Buat akun gratis dalam hitungan detik' },
  { step: '02', title: 'Pilih Layanan', desc: 'Chat, jadwalkan sesi, atau cari lokasi bantuan' },
  { step: '03', title: 'Dapatkan Bantuan', desc: 'Terhubung dengan konselor atau layanan terdekat' },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-accent-cyan/5 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent-cyan/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-32 md:pb-32">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 mb-8 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
              <span className="text-sm text-accent-cyan font-medium">Platform Layanan Sosial Digital</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-sora font-bold text-text-primary leading-tight mb-6 animate-slide-up">
              Membawa{' '}
              <span className="gradient-text">Cahaya Informasi</span>
              <br />
              ke dalam Masalah Sosial
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Menghubungkan masyarakat rentan dengan pekerja sosial, konselor profesional, dan layanan bantuan terdekat secara cepat, aman, dan mudah diakses.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Link
                href="/register"
                className="btn-primary text-lg px-8 py-4 rounded-xl shadow-lg shadow-accent-cyan/20 hover:shadow-xl hover:shadow-accent-cyan/30"
              >
                Mulai Sekarang — Gratis
              </Link>
              <Link
                href="/peta"
                className="btn-secondary text-lg px-8 py-4 rounded-xl"
              >
                🗺️ Lihat Peta Layanan
              </Link>
            </div>
          </div>
        </div>

        {/* Divider wave */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">Layanan yang Kami Sediakan</h2>
          <p className="section-subtitle mx-auto">
            Akses berbagai layanan sosial digital yang dirancang untuk membantu Anda dalam situasi sulit.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {FEATURES.map((feature, i) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="group glass-card-hover p-8 animate-fade-in"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 text-white group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-sora font-bold text-text-primary mb-2 group-hover:text-accent-cyan transition-colors">
                {feature.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">{feature.description}</p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm text-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity">
                Selengkapnya
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">Cara Kerja</h2>
            <p className="section-subtitle mx-auto">
              Tiga langkah sederhana untuk mendapatkan bantuan yang Anda butuhkan.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map((step, i) => (
              <div key={step.step} className="text-center animate-fade-in" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent-cyan/10 border border-accent-cyan/20 mb-5">
                  <span className="text-2xl font-sora font-bold gradient-text">{step.step}</span>
                </div>
                <h3 className="text-lg font-sora font-bold text-text-primary mb-2">{step.title}</h3>
                <p className="text-text-secondary">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <div className="glass-card p-12 md:p-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/5 to-transparent" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-sora font-bold text-text-primary mb-4">
                Butuh Bantuan Sekarang?
              </h2>
              <p className="text-text-secondary text-lg mb-8 max-w-lg mx-auto">
                Jangan ragu untuk menghubungi kami. Tim konselor siap membantu Anda.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/chat" className="btn-primary text-lg px-8 py-4 rounded-xl">
                  💬 Chat Sekarang
                </Link>
                <Link href="/darurat" className="btn-danger text-lg px-8 py-4 rounded-xl">
                  🚨 Kontak Darurat
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-gradient-to-br from-accent-cyan to-cyan-300 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0A0F1A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v8" />
                  <path d="m8 6 4-4 4 4" />
                  <path d="M16 18a4 4 0 0 0-8 0" />
                </svg>
              </div>
              <span className="font-sora font-bold gradient-text">Terangi</span>
            </div>
            <p className="text-sm text-text-secondary">
              © {new Date().getFullYear()} Terangi. Membawa cahaya informasi ke dalam masalah sosial.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
