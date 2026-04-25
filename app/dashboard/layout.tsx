'use client';

import { PanicButton } from '@/components/layout/PanicButton';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-bg-primary">
      {children}
      <PanicButton />
    </div>
  );
}
