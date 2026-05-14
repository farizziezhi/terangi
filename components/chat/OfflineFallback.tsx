import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function OfflineFallback({ jadwalHref = '/jadwal' }: { jadwalHref?: string }) {
  return (
    <div className="glass-card text-center py-16 px-6 animate-fade-in">
      <div className="w-16 h-16 rounded-full bg-cloud-canvas border border-platinum flex items-center justify-center mx-auto mb-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-deep-plum"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      </div>

      <h2 className="font-editorial text-3xl text-ink mb-3">
        Tidak ada konselor tersedia
      </h2>
      <p className="text-graphite max-w-md mx-auto mb-2">
        Saat ini semua konselor sedang offline. Silakan jadwalkan sesi atau
        hubungi kontak darurat jika membutuhkan bantuan segera.
      </p>
      <p className="text-sm text-deep-plum mb-8">
        Konselor kami melayani{' '}
        <span className="text-ink font-medium">
          Senin – Jumat, 08.00 – 17.00 WIB
        </span>
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href={jadwalHref}>
          <Button size="lg">Jadwalkan sesi</Button>
        </Link>
        <Link href="/darurat">
          <Button variant="secondary" size="lg">
            Kontak darurat
          </Button>
        </Link>
      </div>
    </div>
  );
}
