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
  Orbit,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { HOME_CONTENT } from "@/data/about";
import { FOUNDER_CONTENT } from "@/data/founder";
import { RESEARCH_PROPOSAL, SPACESUIT_LAYERS } from "@/data/proposal";
import { LEARNING_MODULES } from "@/data/learning-lab";
import { HeroEarthCanvas } from "@/components/three/HeroEarthCanvas";
import { FlyingAstronaut } from "@/components/three/FlyingAstronaut";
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

const VISUAL_SPOTLIGHTS = [
  {
    href: "/research#layer-explorer",
    tag: "EVA ARCHITECTURE",
    title: "8-Layer Spacesuit Protection",
    caption: "Ortho-fabric outer TMG, aluminized Mylar MLI, Dacron restraint & LCVG.",
    image: "/images/nasa-artemis-suit.jpg",
    alt: "NASA next-generation articulated spacesuit engineering display",
    imageClass: "object-top",
  },
  {
    href: "/research#surface-treatments",
    tag: "SURFACE FINISHING",
    title: "Functional Coating Chemistry",
    caption: "Polyurethane, silicone/fluoropolymer & silane treatments evaluated cleanly.",
    image: "/images/nasa-glenn-iss-materials.jpg",
    alt: "NASA Glenn materials testing laboratory preparation",
    imageClass: "object-top",
  },
  {
    href: "/virtual-lab/fiber-identification",
    tag: "MICROSCOPY & LABS",
    title: "Fiber Cross-Section Diagnostics",
    caption: "Inspect textile morphology, tensile strength, abrasion & dust adhesion.",
    image: "/images/value-microscopy.jpg",
    alt: "Optical microscope analysis of advanced textile fibers",
    imageClass: "object-center",
  },
  {
    href: "/about",
    tag: "PLANETARY VISION",
    title: "Lunar & Regolith Endurance",
    caption: "Bridging textile science with safer garments beyond Earth.",
    image: "/images/about-vision-mars.jpg",
    alt: "Astronaut traversing planetary terrain under starlit sky",
    imageClass: "object-center",
  },
];

const HERO_METRICS = [
  {
    value: `${SPACESUIT_LAYERS.length} Layers`,
    label: "TMG Ortho-Fabric to LCVG Inner Tricot",
  },
  {
    value: `${LEARNING_MODULES.length} Lab Modules`,
    label: "4 Interactive Modules + 2 Planned",
  },
  {
    value: `${RESEARCH_PROPOSAL.toc.length} Sections`,
    label: "Structured Coated Textile Proposal",
  },
  {
    value: "Verified NASA",
    label: "Official Public Glenn Contacts & Guides",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* HERO SECTION WITH 3D EARTH, STAR FIELD, FULL-BLEED LUNAR EVA & FLYING ASTRONAUT */}
      <section className="relative flex min-h-[88vh] flex-col justify-between overflow-hidden border-b border-[#3B82F6]/20">
        <HeroEarthCanvas />

        {/* Desktop Full-Bleed Right Lunar Surface & Apollo 11 EVA Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-[2] hidden w-[60%] overflow-hidden lg:block xl:w-[58%]"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.28) 14%, rgba(0,0,0,0.85) 34%, #000 52%, #000 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.28) 14%, rgba(0,0,0,0.85) 34%, #000 52%, #000 100%)",
          }}
        >
          <Image
            src="/images/nasa-apollo11-eva.jpg"
            alt="Apollo 11 lunar surface EVA spacesuit standing on cratered lunar regolith (NASA public domain AS11-40-5903)"
            fill
            priority
            sizes="60vw"
            className="object-cover object-[42%_6%] scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-[#050B18]/25 to-[#050B18]/40" />
          <div className="absolute inset-0 bg-[#0B1E44]/15 mix-blend-color" />
        </div>

        {/* Mobile Full-Width Top Lunar Surface EVA Banner */}
        <div
          aria-hidden="true"
          className="relative z-[2] w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#050B18] lg:hidden"
        >
          <Image
            src="/images/nasa-apollo11-eva.jpg"
            alt="Apollo 11 lunar surface EVA spacesuit standing on cratered lunar regolith (NASA public domain AS11-40-5903)"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_10%] scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-[#050B18]/25 to-[#050B18]/30" />
        </div>

        {/* Subtle ambient cyan & blue horizon glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/4 z-[3] h-80 w-80 rounded-full bg-[#3B82F6]/15 blur-3xl"
        />

        <div className="relative z-10 mx-auto -mt-8 w-full max-w-7xl px-4 pt-0 pb-8 sm:px-6 lg:mt-0 lg:px-8 lg:pt-14 lg:pb-10">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
            {/* Left Editorial Content Column */}
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#94A3B8]/30 bg-[#050B18]/80 px-4 py-1.5 backdrop-blur-md">
                <Sparkles
                  className="h-3.5 w-3.5 shrink-0 text-[#7DD3FC]"
                  aria-hidden="true"
                />
                <span className="text-xs font-medium tracking-wide text-[#E2E8F0]">
                  {HOME_CONTENT.pillars.join("  •  ")}
                </span>
              </div>

              <div className="space-y-3">
                <TextReveal
                  as="h1"
                  text={HOME_CONTENT.brand}
                  className="font-display text-5xl font-bold tracking-tight text-[#F1F5F9] drop-shadow-[0_4px_26px_rgba(5,11,24,0.85)] sm:text-6xl lg:text-7xl"
                  wordClasses={{
                    0: "text-[#F1F5F9]",
                    1: "bg-gradient-to-r from-[#E0F2FE] via-[#7DD3FC] to-[#38BDF8] bg-clip-text text-transparent",
                  }}
                />
                <TextReveal
                  as="p"
                  delay={0.12}
                  text={HOME_CONTENT.tagline}
                  className="font-display text-lg font-semibold tracking-[0.2em] text-[#CBD5E1] drop-shadow-[0_2px_14px_rgba(5,11,24,0.9)] sm:text-2xl"
                />
                <div className="h-0.5 w-32 rounded-full bg-gradient-to-r from-[#7DD3FC] via-[#3B82F6] to-transparent" />
              </div>

              <div className="glass-card max-w-xl rounded-2xl bg-[#050B18]/78 p-5 sm:p-6 space-y-3 backdrop-blur-xl">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3B82F6]/20 pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src="/images/logo.jpg"
                      alt="BEYOND EARTH emblem"
                      width={28}
                      height={28}
                      className="h-7 w-7 rounded-full border border-[#7DD3FC]/45 object-cover scale-105"
                    />
                    <span className="font-display text-xs font-semibold uppercase tracking-wider text-[#7DD3FC] sm:text-sm">
                      {HOME_CONTENT.missionHeading}
                    </span>
                  </div>
                  <span className="text-xs text-[#94A3B8]">
                    {HOME_CONTENT.founderCredit}
                  </span>
                </div>
                <p className="text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
                  {HOME_CONTENT.missionText}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-1 sm:gap-4">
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
                  <FlaskConical
                    className="h-4 w-4 text-[#7DD3FC]"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href="#watch"
                  className="inline-flex items-center gap-2 px-2 py-2 text-xs font-medium uppercase tracking-widest text-[#CBD5E1] hover:text-[#7DD3FC] transition-colors"
                >
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  Watch Briefing
                </a>
              </div>
            </div>

            {/* Right Lower Foreground — Flying EVA Astronaut Animation Below */}
            <div className="flex flex-col justify-end lg:col-span-5 lg:min-h-[540px] lg:pt-56 xl:min-h-[580px] xl:pt-64">
              <FlyingAstronaut compact />
            </div>
          </div>
        </div>

        {/* Hero Key Architecture Metrics Ribbon */}
        <div className="relative z-10 border-t border-[#3B82F6]/20 bg-[#050B18]/75 backdrop-blur-md">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[#3B82F6]/15 px-4 sm:grid-cols-4 sm:divide-y-0 sm:px-6 lg:px-8">
            {HERO_METRICS.map((item) => (
              <div key={item.value} className="px-3 py-4 sm:px-5">
                <p className="font-display text-base font-bold text-[#22D3EE] sm:text-lg">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-[#94A3B8]">
                  {item.label}
                </p>
              </div>
            ))}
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
            <div className="min-w-0 lg:col-span-7">
              <YoutubeWatchFrame
                videoId={HOME_CONTENT.primaryVideo.id}
                title={HOME_CONTENT.primaryVideo.title}
                caption={HOME_CONTENT.primaryVideo.caption}
                watchUrl={HOME_CONTENT.primaryVideo.watchUrl}
                badgeText="Primary Watch · Spacesuit Architecture"
              />
            </div>

            {/* Companion Lab Manufacturing Video */}
            <div className="min-w-0 lg:col-span-5 flex flex-col justify-between gap-4">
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

      {/* VISUAL MATERIAL & AEROSPACE SPOTLIGHT GALLERY */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <ScrollReveal>
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
                <Orbit className="h-3.5 w-3.5" aria-hidden="true" />
                <span>From Microfibers to Planetary EVA</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-[#F1F5F9] sm:text-4xl">
                Space Textile Engineering in Focus
              </h2>
            </div>
            <Link
              href="/research#layer-explorer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#22D3EE] hover:text-[#F1F5F9] transition-colors shrink-0"
            >
              Inspect 8 Spacesuit Layers
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VISUAL_SPOTLIGHTS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="glass-card group flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#3B82F6]/20 bg-[#050B18]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className={`object-cover ${card.imageClass} transition-transform duration-500 group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/85 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full border border-[#22D3EE]/35 bg-[#050B18]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#22D3EE] backdrop-blur-sm">
                    {card.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 p-4 sm:p-5">
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-bold text-[#F1F5F9] group-hover:text-[#22D3EE] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#94A3B8]">
                      {card.caption}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE]">
                    Explore Section
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* PLATFORM PORTALS GRID */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 h-px w-full bg-gradient-to-r from-transparent via-[#22D3EE]/35 to-transparent" />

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
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center max-w-2xl">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#22D3EE]/40 bg-[#050B18]">
                <Image
                  src="/images/founder.jpg"
                  alt="Portrait of Samia Islam Mahi, Founder of BEYOND EARTH"
                  fill
                  sizes="80px"
                  className="object-cover object-[50%_72%]"
                />
              </div>
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Founder & Research Lead</span>
                </div>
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
