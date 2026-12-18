import type { Metadata } from "next";
import {
  Award,
  BookOpen,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Mail,
  Phone,
  Sparkles,
  Telescope,
} from "lucide-react";
import { FOUNDER_CONTENT } from "@/data/founder";
import { TextReveal } from "@/components/ui/TextReveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TiltGlowCard } from "@/components/ui/TiltGlowCard";
import { FounderPortrait } from "@/components/founder/FounderPortrait";
import { FounderContactForm } from "@/components/founder/FounderContactForm";

export const metadata: Metadata = {
  title: "About the Founder — Samia Islam Mahi",
  description:
    "Samia Islam Mahi — Founder of BEYOND EARTH, Textile Engineering B.Sc. student, Millennium Fellow Class of 2026.",
};

export default function FounderPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16 space-y-12 sm:space-y-16">
      {/* Hero Profile Section */}
      <section className="grid gap-6 lg:grid-cols-12 lg:gap-10 lg:items-center">
        <div className="lg:col-span-4 w-full">
          <FounderPortrait />
        </div>

        <div className="lg:col-span-8 space-y-5 sm:space-y-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/35 bg-[#0E1A33] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#22D3EE] sm:text-xs sm:tracking-[0.2em]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              About the Founder
            </span>
            <TextReveal
              as="h1"
              text={FOUNDER_CONTENT.name}
              className="font-display text-3xl font-bold text-[#F1F5F9] sm:text-5xl"
            />
            <p className="font-display text-base font-semibold text-[#22D3EE] sm:text-lg">
              {FOUNDER_CONTENT.roleTitle}
            </p>
            <p className="text-sm sm:text-base font-medium text-[#94A3B8]">
              {FOUNDER_CONTENT.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
            <a
              href={`mailto:${FOUNDER_CONTENT.email}`}
              className="btn-highlight col-span-2 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:col-span-1 sm:text-sm"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              {FOUNDER_CONTENT.email}
            </a>
            <a
              href={FOUNDER_CONTENT.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold sm:px-5 sm:text-sm"
            >
              LinkedIn Profile
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
            </a>
            <a
              href={`tel:${FOUNDER_CONTENT.phone}`}
              className="btn-secondary inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold sm:px-5 sm:text-sm"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
              {FOUNDER_CONTENT.phone}
            </a>
          </div>

          <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-3.5 sm:space-y-4 text-sm sm:text-base leading-relaxed text-[#94A3B8]">
            {FOUNDER_CONTENT.bioParagraphs.map((p, idx) => (
              <p key={idx} className={idx === 0 ? "text-[#F1F5F9]" : undefined}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Background & Research Interests */}
      <section className="grid gap-8 lg:grid-cols-12">
        <ScrollReveal className="lg:col-span-5">
          <TiltGlowCard className="h-full p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[#F1F5F9]">
                Academic Background
              </h2>
            </div>

            <dl className="space-y-4">
              {FOUNDER_CONTENT.academicBackground.map((item) => (
                <div
                  key={item.label}
                  className="border-b border-[#3B82F6]/15 pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base text-[#F1F5F9]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </TiltGlowCard>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="lg:col-span-7">
          <TiltGlowCard className="h-full p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[#F1F5F9]">
                Research Interests
              </h2>
            </div>
            <p className="text-sm text-[#94A3B8]">
              {FOUNDER_CONTENT.researchInterestsIntro}
            </p>
            <ol className="grid gap-3 sm:grid-cols-2">
              {FOUNDER_CONTENT.researchInterests.map((interest, idx) => (
                <li
                  key={interest}
                  className="flex items-center gap-3 rounded-xl border border-[#3B82F6]/20 bg-[#050B18]/80 p-3.5 text-sm text-[#F1F5F9]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#3B82F6]/25 font-mono text-xs font-bold text-[#22D3EE]">
                    {idx + 1}
                  </span>
                  <span>{interest}</span>
                </li>
              ))}
            </ol>
          </TiltGlowCard>
        </ScrollReveal>
      </section>

      {/* Academic and Leadership Highlights */}
      <ScrollReveal>
        <section className="glass-card rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              Academic and Leadership Highlights
            </h2>
          </div>

          <ul className="grid gap-3 md:grid-cols-2">
            {FOUNDER_CONTENT.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 rounded-xl border border-[#3B82F6]/20 bg-[#050B18]/75 p-4 text-sm sm:text-base text-[#F1F5F9]"
              >
                <span className="mt-1.5 h-2 w-2 rounded-full bg-[#22D3EE] shrink-0" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </section>
      </ScrollReveal>

      {/* Future Research Vision & Why I Founded BEYOND EARTH */}
      <section className="grid gap-8 lg:grid-cols-2">
        <ScrollReveal>
          <div className="glass-card h-full rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <Telescope className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[#F1F5F9]">
                My Future Research Vision
              </h2>
            </div>
            <div className="space-y-3.5 text-sm sm:text-base leading-relaxed text-[#94A3B8]">
              {FOUNDER_CONTENT.futureVisionParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="glass-card h-full rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <HeartHandshake className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[#F1F5F9]">
                {FOUNDER_CONTENT.whyFoundedTitle}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#94A3B8]">
              {FOUNDER_CONTENT.whyFoundedLead}
            </p>
            <blockquote className="rounded-xl border-l-4 border-[#22D3EE] bg-[#050B18]/85 p-4 font-display text-lg font-bold text-[#F1F5F9]">
              {FOUNDER_CONTENT.whyFoundedQuote}
            </blockquote>
            <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#94A3B8]">
              {FOUNDER_CONTENT.whyFoundedParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              <p className="font-medium text-[#F1F5F9]">
                {FOUNDER_CONTENT.whyFoundedClosing}
              </p>
            </div>
            <p className="pt-1 font-display text-sm font-semibold italic text-[#22D3EE]">
              {FOUNDER_CONTENT.motto}
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Direct Contact Form */}
      <ScrollReveal>
        <section className="glass-card rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
              Get in Touch
            </p>
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              Contact {FOUNDER_CONTENT.name}
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Reach out for research discussions, student learning collaborations,
              or platform inquiries via{" "}
              <a
                href={`mailto:${FOUNDER_CONTENT.email}`}
                className="text-[#22D3EE] hover:underline"
              >
                {FOUNDER_CONTENT.email}
              </a>{" "}
              or{" "}
              <a
                href={FOUNDER_CONTENT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#22D3EE] hover:underline"
              >
                LinkedIn
              </a>
              .
            </p>
          </div>

          <FounderContactForm />
        </section>
      </ScrollReveal>
    </div>
  );
}
