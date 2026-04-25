import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Terangi — Platform Layanan Sosial Digital',
  description:
    'Menghubungkan masyarakat rentan dengan pekerja sosial, konselor profesional, dan layanan bantuan terdekat secara cepat, aman, dan mudah diakses.',
  keywords: ['layanan sosial', 'konseling online', 'bantuan darurat', 'konselor', 'pekerja sosial'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="dark">
      <body className="min-h-screen bg-bg-primary text-text-primary font-inter antialiased">
        {children}
      </body>
    </html>
  );
}
