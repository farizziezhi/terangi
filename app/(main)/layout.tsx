import { Navbar } from '@/components/layout/Navbar';
import { PanicButton } from '@/components/layout/PanicButton';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-4rem)]">{children}</main>
      <PanicButton />
    </>
  );
}
