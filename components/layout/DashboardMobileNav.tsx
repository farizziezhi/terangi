'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';

interface MobileNavLink {
  href: string;
  label: string;
  icon: React.ReactNode;
}

interface DashboardMobileNavProps {
  links: MobileNavLink[];
}

export function DashboardMobileNav({ links }: DashboardMobileNavProps) {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t border-border bg-bg-secondary/95 backdrop-blur-xl safe-area-bottom">
      <div className="flex items-center justify-around px-2 py-2">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 min-w-[60px]',
                isActive
                  ? 'text-accent-cyan'
                  : 'text-text-secondary hover:text-text-primary'
              )}
            >
              <span className={cn(
                'transition-transform duration-200',
                isActive && 'scale-110'
              )}>
                {link.icon}
              </span>
              <span className="truncate">{link.label}</span>
              {isActive && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-accent-cyan rounded-full" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
