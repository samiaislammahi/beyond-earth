"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Atom,
  FlaskConical,
  Menu,
  Rocket,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/virtual-lab", label: "Virtual Lab" },
  { href: "/nasa-connect", label: "NASA Glenn Connect" },
  { href: "/founder", label: "Founder" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;

    let active = true;

    supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      const user = data.user;
      setUserEmail(user?.email ?? null);
      setIsAdmin(user?.app_metadata?.role === "admin");
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user ?? null;
      setUserEmail(user?.email ?? null);
      setIsAdmin(user?.app_metadata?.role === "admin");
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#3B82F6]/20 bg-[#050B18]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#22D3EE] rounded-lg"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3EE]/40 bg-[#0E1A33] shadow-[0_0_24px_-6px_rgba(34,211,238,0.6)] transition-transform group-hover:scale-105">
            <svg
              viewBox="0 0 36 36"
              className="h-6 w-6"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="18"
                cy="18"
                r="10"
                stroke="#3B82F6"
                strokeWidth="1.75"
              />
              <ellipse
                cx="18"
                cy="18"
                rx="15"
                ry="6"
                transform="rotate(-24 18 18)"
                stroke="#22D3EE"
                strokeWidth="1.5"
              />
              <path
                d="M12 18h12M18 12v12"
                stroke="#F1F5F9"
                strokeOpacity="0.55"
                strokeWidth="1.1"
              />
              <circle cx="27" cy="11" r="2" fill="#22D3EE" />
            </svg>
          </span>
          <span className="flex flex-col">
            <span className="font-display text-base font-bold tracking-wider text-[#F1F5F9] sm:text-lg">
              BEYOND EARTH
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#22D3EE]">
              Space Textiles
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#3B82F6]/20 text-[#22D3EE] border border-[#22D3EE]/30"
                    : "text-[#94A3B8] hover:bg-[#0E1A33]/70 hover:text-[#F1F5F9]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          {isAdmin && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#22D3EE]/35 bg-[#0E1A33] px-3 py-2 text-xs font-semibold text-[#22D3EE] hover:bg-[#3B82F6]/20 transition-colors"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Review Queue
            </Link>
          )}
          <Link
            href="/auth"
            className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
          >
            <User className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            {userEmail ? userEmail.split("@")[0] : "Researcher Sign In"}
          </Link>
          <Link
            href="/virtual-lab"
            className="btn-highlight inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs"
          >
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            Start Learning
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#0E1A33] text-[#F1F5F9] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#3B82F6]/20 bg-[#050B18]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium ${
                    isActive
                      ? "bg-[#3B82F6]/20 text-[#22D3EE] border border-[#22D3EE]/30"
                      : "text-[#F1F5F9] hover:bg-[#0E1A33]"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <Atom className="h-4 w-4 text-[#22D3EE]" />}
                </Link>
              );
            })}
            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-[#22D3EE]/35 bg-[#0E1A33] px-4 py-3 text-sm font-medium text-[#22D3EE]"
              >
                <ShieldCheck className="h-4 w-4" />
                Admin Review Queue
              </Link>
            )}
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <Link
                href="/auth"
                onClick={() => setMobileOpen(false)}
                className="btn-secondary flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold"
              >
                <User className="h-3.5 w-3.5 text-[#22D3EE]" />
                {userEmail ? "Account" : "Sign In"}
              </Link>
              <Link
                href="/research"
                onClick={() => setMobileOpen(false)}
                className="btn-highlight flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs"
              >
                <Rocket className="h-3.5 w-3.5" />
                Explore Research
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
