"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Compass,
  LogIn,
  LogOut,
  Map,
  Menu,
  Moon,
  Route,
  Sun,
  Target,
  UserPlus,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/context/ThemeContext";
import { buttonDanger } from "@/lib/uiStyles";

const navigation = [
  { name: "Beranda", href: "/", icon: Compass },
  { name: "Tes Minat", href: "/tes-minat", icon: Target },
  { name: "Roadmap", href: "/roadmap", icon: Route },
  { name: "Konsultasi", href: "/konsultasi", icon: Map },
];

export default function Header() {
  const pathname = usePathname();
  const { loading, isLoggedIn, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logout berhasil");
      setIsMobileMenuOpen(false);
    } catch (error) {
      toast.error("Gagal logout");
    }
  };

  const renderNavLink = (item) => {
    const Icon = item.icon;
    const isActive = pathname === item.href;

    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={() => setIsMobileMenuOpen(false)}
        className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold ${
          isActive
            ? "border-[var(--hm-border-strong)] bg-[var(--hm-surface-strong)] text-[var(--hm-text)] shadow-[0_10px_24px_rgba(21,31,17,0.08)]"
            : "border-transparent text-[var(--hm-muted)] hover:border-[var(--hm-border)] hover:bg-[var(--hm-surface-strong)] hover:text-[var(--hm-text)]"
        }`}
      >
        <Icon className="h-4 w-4" />
        {item.name}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--hm-border)] bg-[var(--hm-header-bg)] shadow-[0_14px_40px_rgba(21,31,17,0.07)] backdrop-blur-2xl">
      <nav className="hm-container flex h-[68px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-[var(--hm-radius-md)] border border-[var(--hm-border)] bg-[var(--hm-surface-strong)] shadow-[0_10px_26px_rgba(21,31,17,0.08)]">
            <Image
              src="/images/h-logo.png"
              alt="H-Mate"
              width={28}
              height={28}
            />
          </div>
          <div>
            <div className="hm-display text-xl leading-none">H-Mate</div>
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--hm-faint)]">
              Career Growth OS
            </div>
          </div>
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-[var(--hm-border)] bg-[var(--hm-surface-muted)] p-1 md:flex">
          {navigation.map(renderNavLink)}
        </div>

        <div className="flex items-center gap-2 rounded-full border border-transparent bg-transparent md:border-[var(--hm-border)] md:bg-[var(--hm-surface-muted)] md:p-1">
          {!loading && isLoggedIn && (
            <Link href="/dashboard" className="hidden sm:inline-flex">
              <span className="hm-button-secondary h-9 min-h-9 !rounded-full px-3 text-sm font-semibold">
                <BarChart3 className="h-4 w-4" />
                Dashboard
              </span>
            </Link>
          )}

          {!loading && !isLoggedIn && (
            <>
              <Link href="/login" className="hidden sm:inline-flex">
                <span className="hm-button-secondary h-9 min-h-9 !rounded-full px-3 text-sm font-semibold">
                  <LogIn className="h-4 w-4" />
                  Masuk
                </span>
              </Link>
              <Link href="/register" className="hidden md:inline-flex">
                <span className="hm-button h-9 min-h-9 !rounded-full px-3 text-sm">
                  <UserPlus className="h-4 w-4" />
                  Daftar
                </span>
              </Link>
            </>
          )}

          {!loading && isLoggedIn && (
            <button
              type="button"
              onClick={handleLogout}
              className={`hidden h-9 !rounded-full px-3 text-sm sm:inline-flex ${buttonDanger}`}
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            className="hm-button-secondary h-9 w-9 min-h-9 !rounded-full p-0"
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((value) => !value)}
            className="hm-button-secondary h-9 w-9 min-h-9 !rounded-full p-0 md:!hidden"
            aria-label="Toggle navigation"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="border-t border-[var(--hm-border)] bg-[var(--hm-header-bg-strong)] md:hidden">
          <div className="hm-container flex flex-col gap-2 py-4">
            {navigation.map(renderNavLink)}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[var(--hm-border)] pt-4">
              {isLoggedIn ? (
                <>
                  <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                    <span className="hm-button-secondary w-full px-3 text-sm">
                      Dashboard
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className={`${buttonDanger} flex min-h-11 items-center justify-center gap-2 px-3 text-sm`}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                    <span className="hm-button-secondary w-full px-3 text-sm">
                      Masuk
                    </span>
                  </Link>
                  <Link href="/register" onClick={() => setIsMobileMenuOpen(false)}>
                    <span className="hm-button w-full px-3 text-sm">Daftar</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
