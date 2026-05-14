"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils/cn";

export function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        setIsLoggedIn(true);
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single();
        setUserRole(profile?.role ?? "user");
      }
    };
    checkUser();
  }, [supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  const NAV_LINKS = [
    { href: "/", label: "Beranda" },
    { href: "/peta", label: "Peta Layanan" },
    ...(userRole !== "konselor" && userRole !== "admin"
      ? [
          { href: "/chat", label: "Chat Konselor" },
          { href: "/jadwal", label: "Jadwalkan Sesi" },
        ]
      : []),
    { href: "/darurat", label: "Darurat", isDanger: true },
  ];

  const dashboardHref =
    userRole === "admin"
      ? "/dashboard/admin"
      : userRole === "konselor"
        ? "/dashboard/konselor"
        : "/dashboard/user";

  return (
    <nav className="sticky top-0 z-40 w-full bg-cloud-canvas/85 backdrop-blur-md border-b border-platinum">
      <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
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

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium transition-colors",
                    "after:absolute after:left-4 after:right-4 after:bottom-1 after:h-0.5 after:transition-opacity",
                    isActive
                      ? link.isDanger
                        ? "text-danger after:bg-danger after:opacity-100"
                        : "text-ink after:bg-amethyst after:opacity-100"
                      : link.isDanger
                        ? "text-danger/80 hover:text-danger after:bg-danger after:opacity-0 hover:after:opacity-50"
                        : "text-graphite hover:text-ink after:bg-amethyst after:opacity-0 hover:after:opacity-60",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <>
                <Link
                  href={dashboardHref}
                  className="text-sm font-medium text-graphite hover:text-ink transition-colors"
                >
                  Dashboard
                </Link>
                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="w-9 h-9 rounded-full bg-cloud-canvas border border-platinum flex items-center justify-center hover:border-graphite transition-colors"
                    aria-label="Profil"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-graphite"
                    >
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </button>
                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-porcelain border border-platinum rounded-card shadow-md animate-slide-down overflow-hidden">
                      <Link
                        href={dashboardHref}
                        className="block px-4 py-3 text-sm text-graphite hover:text-ink hover:bg-cloud-canvas transition-colors"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        Profil Saya
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-3 text-sm text-danger hover:bg-danger/10 transition-colors border-t border-platinum"
                      >
                        Keluar
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-graphite hover:text-ink transition-colors"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  className="btn-affirmative text-sm"
                >
                  Daftar Gratis
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 -mr-2 text-graphite hover:text-ink transition-colors"
            aria-label="Menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {isMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="8" x2="20" y2="8" />
                  <line x1="4" y1="16" x2="20" y2="16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-platinum bg-porcelain animate-slide-down">
          <div className="px-4 py-3 space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "block px-3 py-2.5 text-sm font-medium rounded-button transition-colors",
                    isActive
                      ? link.isDanger
                        ? "bg-danger/10 text-danger"
                        : "bg-amethyst text-ink"
                      : link.isDanger
                        ? "text-danger hover:bg-danger/10"
                        : "text-graphite hover:bg-cloud-canvas hover:text-ink",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <hr className="border-platinum my-2" />
            {isLoggedIn ? (
              <>
                <Link
                  href={dashboardHref}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-graphite hover:text-ink rounded-button hover:bg-cloud-canvas"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2.5 text-sm font-medium text-danger hover:bg-danger/10 rounded-button"
                >
                  Keluar
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-graphite hover:text-ink rounded-button hover:bg-cloud-canvas"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-center bg-ink text-porcelain rounded-button"
                >
                  Daftar Gratis
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
