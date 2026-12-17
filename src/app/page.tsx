import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Compass,
  FlaskConical,
  Globe2,
  Layers,
  Microscope,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { HOME_CONTENT } from "@/data/about";
import { FOUNDER_CONTENT } from "@/data/founder";
import { HeroEarthCanvas } from "@/components/three/HeroEarthCanvas";
import { TextReveal } from "@/components/ui/TextReveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TiltGlowCard } from "@/components/ui/TiltGlowCard";
import { YoutubeWatchFrame } from "@/components/ui/YoutubeWatchFrame";

const EXPLORE_PORTALS = [
  {
    href: "/about",
    tag: "01 · MISSION & VALUES",
    title: "About BEYOND EARTH",
    description:
      "Explore Our Story, Mission, Vision, and the 6 Core Values bridging Textile Engineering and space exploration.",
    icon: Globe2,
  },
  {
    href: "/research",
    tag: "02 · FULL PROPOSAL",
    title: "Spacesuit Textile Proposal",
    description:
      "Read the complete research proposal on multifunctional coated textiles, formulas, tables, timeline, and standards.",
    icon: Microscope,
  },
  {
    href: "/virtual-lab",
    tag: "03 · INTERACTIVE LAB",
    title: "Virtual Learning Lab",
    description:
      "Experiment with fiber cross-sections, spacesuit layers, thermal simulations, lab protocols, quizzes, and submissions.",
    icon: FlaskConical,
  },
  {
    href: "/nasa-connect",
    tag: "04 · RESEARCH DIRECTORY",
    title: "NASA Glenn Connect",
    description:
      "Discover verified NASA Glenn material & facility contacts, outreach templates, and community scientific Q&A.",
    icon: Compass,
  },
  {
    href: "/founder",
    tag: "05 · LEADERSHIP",
    title: "About the Founder",
    description:
      "Meet Samia Islam Mahi, Textile Engineering B.Sc. student, Millennium Fellow Class of 2026, and founder of BEYOND EARTH.",
    icon: UserCheck,
  },
  {
    href: "/research#layer-explorer",
    tag: "06 · INTERACTIVE SYSTEM",
    title: "Spacesuit Layer Explorer",
    description:
      "Inspect all 8 protective layers from LCVG nylon tricot and cooling channels up to aluminized Mylar MLI and Ortho-fabric.",
    icon: Layers,
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* HERO SECTION WITH 3D EARTH & STAR FIELD */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden border-b border-[#3B82F6]/20">
        <HeroEarthCanvas />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-3xl space-y-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-[#0E1A33]/80 px-4 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-wide text-[#22D3EE]">
                {HOME_CONTENT.pillars.join("  •  ")}
              </span>
            </div>

            <div className="space-y-3">
              <TextReveal
                as="h1"
                text={HOME_CONTENT.brand}
                className="font-display text-5xl font-bold tracking-tight text-[#F1F5F9] sm:text-6xl lg:text-7xl"
              />
              <TextReveal
                as="p"
                delay={0.12}
                text={HOME_CONTENT.tagline}
                className="font-display text-lg font-semibold tracking-[0.18em] text-[#22D3EE] sm:text-2xl"
              />
            </div>

            <div className="glass-card max-w-2xl rounded-2xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-4 border-b border-[#3B82F6]/20 pb-2.5">
                <div className="flex items-center gap-2.5">
                  <Image
                    src="/images/logo.jpg"
                    alt="BEYOND EARTH emblem"
                    width={28}
                    height={28}
                    className="h-7 w-7 rounded-full border border-[#22D3EE]/40 object-cover scale-105"
                  />
                  <span className="font-display text-sm font-semibold uppercase tracking-wider text-[#22D3EE]">
                    {HOME_CONTENT.missionHeading}
                  </span>
                </div>
                <span className="text-xs text-[#94A3B8]">
                  {HOME_CONTENT.founderCredit}
                </span>
              </div>
              <p className="text-base leading-relaxed text-[#F1F5F9] sm:text-lg">
                {HOME_CONTENT.missionText}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/research"
                className="btn-highlight inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm sm:text-base"
              >
                Explore Research
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/virtual-lab"
                className="btn-secondary inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold sm:text-base"
              >
                Start Learning
                <FlaskConical className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              </Link>
              <a
                href="#watch"
                className="inline-flex items-center gap-2 px-2 py-2 text-xs font-medium uppercase tracking-widest text-[#94A3B8] hover:text-[#22D3EE] transition-colors"
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
                Watch Briefing
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WATCH SECTION DIRECTLY BELOW HERO */}
      <section
        id="watch"
        className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <ScrollReveal>
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
                Watch · Spacesuit Engineering Visuals
              </p>
              <h2 className="font-display text-3xl font-bold text-[#F1F5F9] sm:text-4xl">
                Inside Next-Generation Spacesuit Systems
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                Explore how multi-layer protective garments, cooling systems,
                and pressure fabrics work together for human spaceflight.
              </p>
            </div>
            <Link
              href="/research"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#22D3EE] hover:text-[#F1F5F9] transition-colors shrink-0"
            >
              Read Full Research Proposal
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Primary Watch Frame directly below Hero */}
            <div className="lg:col-span-7">
              <YoutubeWatchFrame
                videoId={HOME_CONTENT.primaryVideo.id}
                title={HOME_CONTENT.primaryVideo.title}
                caption={HOME_CONTENT.primaryVideo.caption}
                watchUrl={HOME_CONTENT.primaryVideo.watchUrl}
                badgeText="Primary Watch · Spacesuit Architecture"
              />
            </div>

            {/* Companion Lab Manufacturing Video */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <YoutubeWatchFrame
                videoId={HOME_CONTENT.secondaryVideo.id}
                title={HOME_CONTENT.secondaryVideo.title}
                caption={HOME_CONTENT.secondaryVideo.caption}
                watchUrl={HOME_CONTENT.secondaryVideo.watchUrl}
                badgeText="Lab Briefing · Artemis II Spacesuits"
              />
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* PLATFORM PORTALS GRID */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
              Research & Learning Architecture
            </p>
            <h2 className="font-display text-3xl font-bold text-[#F1F5F9] sm:text-4xl">
              Explore the Platform
            </h2>
            <p className="max-w-2xl text-sm text-[#94A3B8] sm:text-base">
              Navigate directly to the full research proposal, interactive
              spacesuit layer explorer, virtual textile testing lab, verified
              NASA Glenn resources, or founder profile.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EXPLORE_PORTALS.map((portal) => {
              const Icon = portal.icon;
              return (
                <Link key={portal.href} href={portal.href} className="block h-full">
                  <TiltGlowCard className="h-full p-6">
                    <div className="flex h-full flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold uppercase tracking-widest text-[#22D3EE]">
                            {portal.tag}
                          </span>
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#050B18]/80 text-[#3B82F6] group-hover:text-[#22D3EE] transition-colors">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-bold text-[#F1F5F9]">
                          {portal.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#94A3B8]">
                          {portal.description}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] group-hover:translate-x-1 transition-transform">
                        Open Module
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </TiltGlowCard>
                </Link>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Founder Direct Spotlight Strip */}
        <ScrollReveal className="mt-14">
          <div className="glass-card flex flex-col gap-6 rounded-2xl p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                Founder & Research Lead
              </p>
              <h3 className="font-display text-2xl font-bold text-[#F1F5F9]">
                {FOUNDER_CONTENT.name} — {FOUNDER_CONTENT.subtitle}
              </h3>
              <p className="text-sm leading-relaxed text-[#94A3B8]">
                Currently pursuing B.Sc. in Textile Engineering (Wet Process
                Engineering) at Jhenaidah Textile Engineering College, affiliated
                with Bangladesh University of Textiles (BUTEX). Millennium
                Fellow, Class of 2026.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${FOUNDER_CONTENT.email}`}
                className="btn-secondary rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                {FOUNDER_CONTENT.email}
              </a>
              <a
                href={FOUNDER_CONTENT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                LinkedIn Profile
              </a>
              <Link
                href="/founder"
                className="btn-highlight rounded-xl px-5 py-2.5 text-xs"
              >
                View Founder Profile
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
