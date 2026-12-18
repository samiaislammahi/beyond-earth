import Image from "next/image";
import Link from "next/link";
import { Mail, ExternalLink, ShieldAlert } from "lucide-react";
import { FOUNDER_CONTENT } from "@/data/founder";
import { FlyingAstronaut } from "@/components/three/FlyingAstronaut";

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-[#3B82F6]/20 bg-[#050B18]/95">
      {/* Ambient Animated EVA Astronaut Flying in Footer Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-24 right-8 h-72 w-72 rounded-full bg-[#22D3EE]/10 blur-3xl" />
        <div className="absolute inset-y-0 right-[-24px] flex w-full items-center justify-end opacity-35 sm:right-6 sm:w-4/5 sm:opacity-45 lg:w-3/5">
          <FlyingAstronaut variant="footer-bg" />
        </div>
        {/* Readability scrim keeping footer typography crisp over orbital graphics */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/85 via-[#050B18]/45 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3 lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#22D3EE]/45 bg-[#0E1A33] shadow-[0_0_20px_-6px_rgba(34,211,238,0.5)]">
                <Image
                  src="/images/logo.jpg"
                  alt="BEYOND EARTH Space Research crest"
                  width={48}
                  height={48}
                  className="h-full w-full rounded-full object-cover scale-105"
                />
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-display text-lg font-bold tracking-wider text-[#F1F5F9]">
                  BEYOND EARTH
                </span>
                <span className="rounded-full border border-[#22D3EE]/35 bg-[#0E1A33] px-2.5 py-0.5 text-[11px] font-medium text-[#22D3EE]">
                  The Future of Space Textiles
                </span>
              </div>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-[#94A3B8]">
              To explore advanced textile materials and protective clothing
              technologies that can make future space exploration safer,
              smarter and more sustainable.
            </p>
            <p className="text-xs font-medium italic text-[#22D3EE]">
              {FOUNDER_CONTENT.motto}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#F1F5F9]">
              Platform
            </h3>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              <li>
                <Link href="/about" className="hover:text-[#22D3EE] transition-colors">
                  About BEYOND EARTH
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-[#22D3EE] transition-colors">
                  Spacesuit Material Proposal
                </Link>
              </li>
              <li>
                <Link href="/virtual-lab" className="hover:text-[#22D3EE] transition-colors">
                  Virtual Learning Lab
                </Link>
              </li>
              <li>
                <Link href="/nasa-connect" className="hover:text-[#22D3EE] transition-colors">
                  NASA Glenn Connect
                </Link>
              </li>
              <li>
                <Link href="/founder" className="hover:text-[#22D3EE] transition-colors">
                  About the Founder
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#F1F5F9]">
              Founder Contact
            </h3>
            <p className="text-sm font-medium text-[#F1F5F9]">
              {FOUNDER_CONTENT.name}
            </p>
            <p className="text-xs text-[#94A3B8]">
              B.Sc. Textile Engineering Student · Bangladesh
            </p>
            <div className="space-y-2 pt-1 text-sm">
              <a
                href={`mailto:${FOUNDER_CONTENT.email}`}
                className="flex items-center gap-2 text-[#22D3EE] hover:text-[#F1F5F9] transition-colors break-all"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {FOUNDER_CONTENT.email}
              </a>
              <a
                href={FOUNDER_CONTENT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-[#94A3B8] hover:text-[#22D3EE] transition-colors break-all"
              >
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>LinkedIn · {FOUNDER_CONTENT.linkedinHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 rounded-xl border border-[#3B82F6]/20 bg-[#0E1A33]/65 p-4 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <ShieldAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
              aria-hidden="true"
            />
            <p>
              Independent Initiative Disclaimer: BEYOND EARTH is an independent
              educational and research platform founded by {FOUNDER_CONTENT.name}.
              It is not affiliated with, endorsed by, or officially connected to
              NASA or NASA Glenn Research Center.
            </p>
          </div>
          <p className="shrink-0 text-[#94A3B8]">
            © 2026 BEYOND EARTH
          </p>
        </div>
      </div>
    </footer>
  );
}
