import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function OfflineFallback({ jadwalHref = '/jadwal' }: { jadwalHref?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      {/* Icon */}
      <div className="w-24 h-24 rounded-full bg-bg-tertiary flex items-center justify-center mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2" />
          <rect width="18" height="18" x="3" y="4" rx="2" />
          <circle cx="12" cy="10" r="2" />
          <line x1="8" y1="2" x2="8" y2="4" />
          <line x1="16" y1="2" x2="16" y2="4" />
        </svg>
      </div>

      <h2 className="text-xl font-sora font-bold text-text-primary mb-2">
        Tidak Ada Konselor Tersedia
      </h2>
      <p className="text-text-secondary max-w-md mb-2">
        Saat ini semua konselor sedang offline. Silakan jadwalkan sesi atau hubungi kontak darurat jika membutuhkan bantuan segera.
      </p>
      <p className="text-sm text-text-secondary/70 mb-8">
        Konselor kami melayani <span className="text-accent-cyan">Senin – Jumat, 08.00 – 17.00 WIB</span>
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link href={jadwalHref}>
          <Button size="lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Jadwalkan Sesi
          </Button>
        </Link>
        <Link href="/darurat">
          <Button variant="danger" size="lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            Kontak Darurat
          </Button>
        </Link>
      </div>
    </div>
  );
}
