import Image from "next/image";
import Link from "next/link";
import { Mail, ExternalLink, ShieldAlert } from "lucide-react";
import { FOUNDER_CONTENT } from "@/data/founder";
import { FlyingAstronaut } from "@/components/three/FlyingAstronaut";

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-[#3B82F6]/25 bg-[#050B18]">
      {/* Ambient Animated EVA Astronaut Flying in Footer Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-24 right-8 h-72 w-72 rounded-full bg-[#22D3EE]/10 blur-3xl" />
        <div className="absolute inset-y-0 right-[-24px] flex w-full items-center justify-end opacity-35 sm:right-6 sm:w-4/5 md:opacity-30 lg:w-3/5">
          <FlyingAstronaut variant="footer-bg" />
        </div>
        {/* Uniform cosmic scrim across all columns so foreground typography remains crisp */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/85 via-[#050B18]/60 to-[#050B18]/45 md:via-[#050B18]/65 md:to-[#050B18]/55" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 drop-shadow-[0_1px_10px_rgba(5,11,24,0.95)]">
        <div className="grid gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-4">
          <div className="space-y-3 lg:col-span-2">
            <div className="flex items-center gap-3.5">
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#22D3EE]/50 bg-[#0E1A33] shadow-[0_0_20px_-6px_rgba(34,211,238,0.5)]">
                <Image
                  src="/images/logo.jpg"
                  alt="BEYOND EARTH Space Research crest"
                  width={48}
                  height={48}
                  className="h-full w-full rounded-full object-cover scale-105"
                />
              </span>
              <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
                <span className="font-display text-lg font-bold tracking-wider text-[#F8FAFC]">
                  BEYOND EARTH
                </span>
                <span className="inline-flex w-fit rounded-full border border-[#7DD3FC]/40 bg-[#0E1A33]/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#7DD3FC] sm:text-[11px]">
                  The Future of Space Textiles
                </span>
              </div>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-[#E2E8F0]">
              To explore advanced textile materials and protective clothing
              technologies that can make future space exploration safer,
              smarter and more sustainable.
            </p>
            <p className="text-xs font-medium italic text-[#7DD3FC]">
              {FOUNDER_CONTENT.motto}
            </p>
          </div>

          <div className="space-y-3 border-t border-[#3B82F6]/15 pt-6 md:border-t-0 md:pt-0">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F8FAFC]">
              Platform
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px] font-medium text-[#E2E8F0] sm:block sm:space-y-2 sm:text-sm">
              <li>
                <Link href="/about" className="hover:text-[#7DD3FC] transition-colors">
                  About BEYOND EARTH
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-[#7DD3FC] transition-colors">
                  Spacesuit Material Proposal
                </Link>
              </li>
              <li>
                <Link href="/virtual-lab" className="hover:text-[#7DD3FC] transition-colors">
                  Virtual Learning Lab
                </Link>
              </li>
              <li>
                <Link href="/nasa-connect" className="hover:text-[#7DD3FC] transition-colors">
                  NASA Glenn Connect
                </Link>
              </li>
              <li>
                <Link href="/founder" className="hover:text-[#7DD3FC] transition-colors">
                  About the Founder
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 border-t border-[#3B82F6]/15 pt-6 md:border-t-0 md:pt-0">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F8FAFC]">
              Founder Contact
            </h3>
            <p className="text-sm font-semibold text-[#F8FAFC]">
              {FOUNDER_CONTENT.name}
            </p>
            <p className="text-xs font-medium text-[#CBD5E1]">
              B.Sc. Textile Engineering Student · Bangladesh
            </p>
            <div className="space-y-2 pt-1 text-sm font-medium">
              <a
                href={`mailto:${FOUNDER_CONTENT.email}`}
                className="flex items-center gap-2 text-[#7DD3FC] hover:text-[#F8FAFC] transition-colors break-all"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                {FOUNDER_CONTENT.email}
              </a>
              <a
                href={FOUNDER_CONTENT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-[13px] leading-snug text-[#E2E8F0] hover:text-[#7DD3FC] transition-colors"
              >
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3FC]" aria-hidden="true" />
                <span className="min-w-0 break-words">
                  LinkedIn ·{" "}
                  <span className="inline-block">{FOUNDER_CONTENT.linkedinHandle}</span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 rounded-xl border border-[#3B82F6]/30 bg-[#050B18]/88 p-4 text-xs text-[#CBD5E1] backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <ShieldAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3FC]"
              aria-hidden="true"
            />
            <p>
              Independent Initiative Disclaimer: BEYOND EARTH is an independent
              educational and research platform founded by {FOUNDER_CONTENT.name}.
              It is not affiliated with, endorsed by, or officially connected to
              NASA or NASA Glenn Research Center.
            </p>
          </div>
          <p className="shrink-0 font-medium text-[#E2E8F0]">
            © 2026 BEYOND EARTH
          </p>
        </div>
      </div>
    </footer>
  );
}
