"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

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
    <nav className="fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t border-platinum bg-porcelain shadow-subtle">
      <div className="flex items-center justify-around px-2 py-2">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative flex flex-col items-center gap-1 px-3 py-2 text-[11px] font-medium rounded-button min-w-[60px] transition-colors",
                isActive
                  ? "text-ink"
                  : "text-deep-plum hover:text-ink",
              )}
            >
              <span>{link.icon}</span>
              <span className="truncate">{link.label}</span>
              {isActive && (
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full bg-amethyst" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
