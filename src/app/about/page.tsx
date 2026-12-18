import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Eye, Sparkles } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/about";
import { TextReveal } from "@/components/ui/TextReveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TiltGlowCard } from "@/components/ui/TiltGlowCard";

export const metadata: Metadata = {
  title: "About BEYOND EARTH",
  description:
    "Our Story, Mission, Vision, and 6 Core Values driving space textiles research and education.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-14 lg:px-8 lg:py-20 space-y-12 sm:space-y-20">
      {/* Header */}
      <section className="space-y-4 sm:space-y-6">
        <div className="inline-flex flex-wrap items-center gap-2">
          {ABOUT_CONTENT.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#3B82F6]/35 bg-[#0E1A33]/80 px-3.5 py-1 text-xs font-medium text-[#22D3EE]"
            >
              {tag}
            </span>
          ))}
        </div>
        <TextReveal
          as="h1"
          text={ABOUT_CONTENT.heroTitle}
          className="font-display text-4xl font-bold tracking-tight text-[#F1F5F9] sm:text-5xl lg:text-6xl"
        />
        <p className="max-w-3xl text-lg leading-relaxed text-[#94A3B8]">
          {ABOUT_CONTENT.heroSubtitle}
        </p>
      </section>

      {/* Our Story */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <ScrollReveal className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Origin &amp; Motivation</span>
          </div>
          <h2 className="font-display text-3xl font-bold text-[#F1F5F9]">
            {ABOUT_CONTENT.story.title}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-[#94A3B8]">
            {ABOUT_CONTENT.story.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === ABOUT_CONTENT.story.paragraphs.length - 1
                    ? "font-medium text-[#F1F5F9]"
                    : undefined
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="lg:col-span-6">
          <div className="glass-card overflow-hidden rounded-2xl p-2">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl">
              <Image
                src={ABOUT_CONTENT.story.image}
                alt={ABOUT_CONTENT.story.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
            <p className="px-3 py-2.5 text-xs text-[#94A3B8]">
              {ABOUT_CONTENT.story.imageAlt}
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Our Mission */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <ScrollReveal className="order-2 lg:order-1 lg:col-span-6">
          <div className="glass-card overflow-hidden rounded-2xl p-2">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl">
              <Image
                src={ABOUT_CONTENT.mission.image}
                alt={ABOUT_CONTENT.mission.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="px-3 py-2.5 text-xs text-[#94A3B8]">
              {ABOUT_CONTENT.mission.imageAlt}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="order-1 lg:order-2 lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Mission Statement</span>
          </div>
          <h2 className="font-display text-3xl font-bold text-[#F1F5F9]">
            {ABOUT_CONTENT.mission.title}
          </h2>
          <p className="text-base leading-relaxed text-[#94A3B8]">
            {ABOUT_CONTENT.mission.intro}
          </p>
          <div className="glass-card rounded-2xl p-6 space-y-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#22D3EE]">
              {ABOUT_CONTENT.mission.aimHeading}
            </h3>
            <ul className="space-y-2.5">
              {ABOUT_CONTENT.mission.aims.map((aim) => (
                <li
                  key={aim}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F1F5F9]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <span>{aim}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-base leading-relaxed text-[#94A3B8]">
            {ABOUT_CONTENT.mission.closing}
          </p>
        </ScrollReveal>
      </section>

      {/* Our Vision */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <ScrollReveal className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>Long-Term Direction</span>
          </div>
          <h2 className="font-display text-3xl font-bold text-[#F1F5F9]">
            {ABOUT_CONTENT.vision.title}
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-[#94A3B8]">
            {ABOUT_CONTENT.vision.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3 pt-2 sm:flex sm:flex-wrap">
            <Link
              href="/research"
              className="btn-highlight inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm"
            >
              Read Research Proposal
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/founder"
              className="btn-secondary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              Meet the Founder
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="lg:col-span-6">
          <div className="glass-card overflow-hidden rounded-2xl p-2">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl">
              <Image
                src={ABOUT_CONTENT.vision.image}
                alt={ABOUT_CONTENT.vision.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="px-3 py-2.5 text-xs text-[#94A3B8]">
              {ABOUT_CONTENT.vision.imageAlt}
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* 4. Core Values */}
      <section className="space-y-8">
        <ScrollReveal>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
              Guiding Principles
            </p>
            <h2 className="font-display text-3xl font-bold text-[#F1F5F9] sm:text-4xl">
              4. Core Values
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ABOUT_CONTENT.coreValues.map((value, idx) => (
            <ScrollReveal key={value.id} delay={idx * 0.06}>
              <TiltGlowCard className="h-full overflow-hidden p-3">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#050B18]">
                  <Image
                    src={value.image}
                    alt={value.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`object-cover ${value.imageClass ?? "object-center"} transition-transform duration-500 group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/85 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 rounded-md border border-[#22D3EE]/35 bg-[#050B18]/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-widest text-[#22D3EE]">
                    {value.metricTag}
                  </span>
                </div>
                <div className="space-y-1.5 p-3">
                  <h3 className="font-display text-xl font-bold text-[#F1F5F9]">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#94A3B8]">
                    {value.description}
                  </p>
                </div>
              </TiltGlowCard>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
