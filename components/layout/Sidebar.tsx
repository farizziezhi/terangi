"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

interface SidebarLink {
  href: string;
  label: string;
  icon: React.ReactNode;
}

interface SidebarProps {
  links: SidebarLink[];
  title: string;
}

export function Sidebar({ links, title }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen border-r border-platinum bg-porcelain p-6 hidden lg:flex lg:flex-col">
      <div className="mb-10">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex w-8 h-8 items-center justify-center rounded-button bg-amethyst">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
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
          <span className="font-editorial text-2xl text-ink">Terangi</span>
        </Link>
        <p className="text-[11px] text-deep-plum mt-3 font-medium uppercase tracking-wider">
          {title}
        </p>
      </div>

      <nav className="space-y-1">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-button transition-colors",
                isActive
                  ? "bg-amethyst text-ink"
                  : "text-graphite hover:text-ink hover:bg-cloud-canvas",
              )}
            >
              <span className={cn(isActive ? "text-ink" : "text-deep-plum")}>
                {link.icon}
              </span>
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-8">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-graphite hover:text-ink hover:bg-cloud-canvas rounded-button transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          Kembali ke Beranda
        </Link>
      </div>
    </aside>
  );
}
