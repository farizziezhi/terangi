import Link from 'next/link';

const FEATURES = [
  {
    title: 'Chat Konselor',
    description:
      'Berbicara langsung dengan konselor profesional secara real-time, dengan privasi yang dijamin penuh.',
    href: '/chat',
    accent: 'bg-amethyst',
  },
  {
    title: 'Peta Layanan',
    description:
      'Temukan dinas sosial, rumah sakit, atau pusat krisis terdekat dengan navigasi yang ringkas.',
    href: '/peta',
    accent: 'bg-sky-blue',
  },
  {
    title: 'Jadwal Sesi',
    description:
      'Atur janji temu daring atau tatap muka pada waktu yang paling sesuai untuk Anda.',
    href: '/jadwal',
    accent: 'bg-cloud-canvas',
  },
  {
    title: 'Darurat',
    description:
      'Akses cepat ke kontak polisi, ambulans, dan hotline krisis ketika Anda membutuhkan.',
    href: '/darurat',
    accent: 'bg-danger/10',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Daftar Akun',
    desc: 'Buat akun gratis dalam hitungan detik. Tanpa proses berbelit.',
  },
  {
    step: '02',
    title: 'Pilih Bantuan',
    desc: 'Mulai chat, atur jadwal, atau cari lokasi layanan terdekat.',
  },
  {
    step: '03',
    title: 'Terhubung',
    desc: 'Dapatkan dukungan dari konselor terverifikasi atau layanan resmi.',
  },
];

export default function HomePage() {
  return (
    <div className="bg-cloud-canvas min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

        {/* Decorative soft amethyst orb */}
        <div
          aria-hidden
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-amethyst/40 blur-3xl pointer-events-none"
        />

        <div className="relative max-w-page mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <span className="pill mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-amethyst" />
              Platform layanan sosial digital
            </span>

            <h1 className="font-editorial text-5xl md:text-6xl lg:text-7xl text-ink leading-[1.1] mb-6">
              Membawa cahaya
              <br />
              ke masalah sosial.
            </h1>

            <p className="text-lg md:text-xl text-graphite max-w-2xl mb-10 leading-relaxed">
              Terangi menghubungkan Anda dengan pekerja sosial, konselor
              profesional, dan layanan bantuan terdekat. Aman, privat, dan mudah
              diakses.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/register" className="btn-primary text-base px-6 py-3">
                Mulai sekarang
              </Link>
              <Link href="/peta" className="btn-secondary text-base px-6 py-3">
                Jelajahi peta layanan
              </Link>
            </div>

            <p className="mt-8 text-xs text-deep-plum">
              Gratis untuk semua pengguna · Tidak menyimpan data sensitif
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-cloud-canvas py-20 md:py-24">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-deep-plum mb-3">
                Apa yang kami tawarkan
              </p>
              <h2 className="font-editorial text-4xl md:text-5xl text-ink leading-tight max-w-xl">
                Empat cara untuk mendapatkan bantuan.
              </h2>
            </div>
            <p className="text-graphite max-w-md">
              Setiap layanan dirancang untuk memberi rasa aman, kecepatan
              respons, dan akses ke ahli yang tepat.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {FEATURES.map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className="glass-card-hover p-10 group block"
              >
                <div
                  className={`inline-flex w-12 h-12 rounded-button items-center justify-center ${feature.accent} mb-6`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#000"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </div>
                <h3 className="font-editorial text-2xl text-ink mb-3">
                  {feature.title}
                </h3>
                <p className="text-graphite leading-relaxed mb-6">
                  {feature.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-ink group-hover:gap-2 transition-all">
                  Pelajari
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-porcelain py-20 md:py-24 border-y border-platinum">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs font-medium uppercase tracking-wider text-deep-plum mb-3">
              Tiga langkah mudah
            </p>
            <h2 className="font-editorial text-4xl md:text-5xl text-ink leading-tight">
              Cara kerja Terangi.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-card border border-platinum p-10 bg-cloud-canvas"
              >
                <span className="font-editorial text-5xl text-ink/20">
                  {step.step}
                </span>
                <h3 className="font-editorial text-2xl text-ink mt-4 mb-3">
                  {step.title}
                </h3>
                <p className="text-graphite leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-cloud-canvas py-20 md:py-24">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-large bg-ink p-12 md:p-16 text-center relative overflow-hidden">
            <div
              aria-hidden
              className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-amethyst/30 blur-3xl pointer-events-none"
            />
            <div
              aria-hidden
              className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-sky-blue/20 blur-3xl pointer-events-none"
            />

            <div className="relative">
              <h2 className="font-editorial text-4xl md:text-5xl text-porcelain leading-tight mb-5 max-w-2xl mx-auto">
                Butuh bantuan sekarang?
              </h2>
              <p className="text-platinum/90 text-lg max-w-xl mx-auto mb-8">
                Jangan dipendam sendiri. Konselor kami siap mendengarkan cerita
                Anda, kapan pun Anda butuh.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <Link
                  href="/chat"
                  className="btn-primary px-6 py-3"
                >
                  Mulai chat
                </Link>
                <Link
                  href="/darurat"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-button bg-porcelain/10 text-porcelain border border-porcelain/20 hover:bg-porcelain/20 transition-colors text-sm font-medium"
                >
                  Kontak darurat
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-cloud-canvas border-t border-platinum">
        <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="inline-flex w-7 h-7 items-center justify-center rounded-button bg-amethyst">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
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
              <span className="font-editorial text-xl text-ink">Terangi</span>
            </div>
            <p className="text-sm text-deep-plum">
              © {new Date().getFullYear()} Terangi. Membawa cahaya, satu sesi
              pada satu waktu.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
