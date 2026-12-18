import type { Metadata } from "next";
import Image from "next/image";
import { Compass, ExternalLink, ShieldAlert } from "lucide-react";
import { NASA_CONNECT_CONTENT } from "@/data/nasa-connect";
import { TextReveal } from "@/components/ui/TextReveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { NasaConnectClient } from "@/components/nasa/NasaConnectClient";
import { CommunityBoard } from "@/components/lab/CommunityBoard";

export const metadata: Metadata = {
  title: "NASA Glenn Connect",
  description:
    "Discover officially published NASA Glenn materials & facility contacts, responsible outreach guide, email template, and community research Q&A.",
};

export default function NasaConnectPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16 space-y-10 sm:space-y-14">
      {/* Header & Non-Affiliation Disclaimer */}
      <header className="glass-card rounded-3xl p-5 sm:p-10 space-y-5 sm:space-y-6">
        <div className="inline-flex max-w-full items-center gap-2 rounded-xl border border-[#22D3EE]/35 bg-[#050B18]/85 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#22D3EE] sm:rounded-full sm:px-4 sm:text-xs sm:tracking-[0.2em]">
          <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>NASA Glenn Connect · Public Scientific Outreach</span>
        </div>

        <TextReveal
          as="h1"
          text="Connect with Aerospace Materials Research"
          className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-5xl"
        />

        <p className="max-w-3xl text-base leading-relaxed text-[#94A3B8]">
          {NASA_CONNECT_CONTENT.heroSubtitle}
        </p>

        <div className="flex items-start gap-3 rounded-2xl border border-[#22D3EE]/35 bg-[#050B18]/90 p-4 text-xs sm:text-sm text-[#F1F5F9]">
          <ShieldAlert
            className="mt-0.5 h-5 w-5 shrink-0 text-[#22D3EE]"
            aria-hidden="true"
          />
          <p>{NASA_CONNECT_CONTENT.disclaimer}</p>
        </div>

        <div className="grid gap-6 pt-2 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-[#3B82F6]/25 bg-[#050B18]">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/nasa-glenn-iss-materials.jpg"
                alt="Materials researcher in a NASA Glenn Research Center laboratory (NASA public domain)"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <p className="p-2.5 text-[11px] text-[#94A3B8]">
              NASA Glenn Research Center materials testing laboratory (NASA public domain image)
            </p>
          </div>
          <div className="lg:col-span-7 grid gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
              1. NASA Glenn Research Areas &amp; Facilities
            </p>
            {NASA_CONNECT_CONTENT.facilityHighlights.map((fac) => (
              <div
                key={fac.name}
                className="rounded-xl border border-[#3B82F6]/20 bg-[#050B18]/75 p-4 space-y-1.5"
              >
                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                  <h2 className="font-display text-base font-bold text-[#F1F5F9]">
                    {fac.name}
                  </h2>
                  <a
                    href={fac.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#22D3EE] hover:underline shrink-0"
                  >
                    Official Page
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
                  {fac.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* 2. 4-Step Contact Guide */}
      <section className="space-y-6">
        <ScrollReveal>
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
              Structured Outreach Workflow
            </p>
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              2. 4-Step Responsible Contact Guide
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {NASA_CONNECT_CONTENT.contactSteps.map((item, idx) => (
            <ScrollReveal key={item.step} delay={idx * 0.06}>
              <div className="glass-card h-full rounded-2xl p-5 space-y-2.5">
                <span className="font-mono text-xs font-bold text-[#22D3EE]">
                  STEP {item.step}
                </span>
                <h3 className="font-display text-lg font-bold text-[#F1F5F9]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Researcher Directory & Email Template */}
      <NasaConnectClient />

      {/* Community Research Questions */}
      <ScrollReveal>
        <CommunityBoard
          spaceScope="nasa_connect"
          heading="5. Community Research Questions & Collaboration"
          subheading="Learn collaboratively before reaching out externally: post questions to the community platform, discuss test methods, or publish consent-verified expert responses."
        />
      </ScrollReveal>
    </div>
  );
}
