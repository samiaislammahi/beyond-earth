import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Compass,
  FlaskConical,
  Layers,
  Sparkles,
} from "lucide-react";
import { LEARNING_MODULES } from "@/data/learning-lab";
import { HOME_CONTENT } from "@/data/about";
import { TextReveal } from "@/components/ui/TextReveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TiltGlowCard } from "@/components/ui/TiltGlowCard";
import { YoutubeWatchFrame } from "@/components/ui/YoutubeWatchFrame";
import { CoatingExperimentZone } from "@/components/lab/CoatingExperimentZone";
import { ProjectSubmissionPanel } from "@/components/lab/ProjectSubmissionPanel";
import { SkillAssessmentPanel } from "@/components/lab/SkillAssessmentPanel";
import { CommunityBoard } from "@/components/lab/CommunityBoard";

export const metadata: Metadata = {
  title: "Virtual Learning Lab",
  description:
    "An interactive learning and research platform for textile science, advanced materials, spacesuit layers, virtual simulations, and student submissions.",
};

export default function VirtualLabPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16 space-y-12 sm:space-y-16">
      {/* 1. Welcome Section */}
      <section className="glass-card rounded-3xl p-5 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-[#050B18]/85 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#22D3EE] sm:px-4 sm:text-xs sm:tracking-[0.2em]">
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
              1. Welcome Section
            </span>

            <TextReveal
              as="h1"
              text="VIRTUAL LEARNING LAB"
              className="font-display text-3xl font-bold tracking-tight text-[#F1F5F9] sm:text-5xl"
            />
            <p className="font-display text-lg font-semibold text-[#22D3EE] sm:text-xl">
              Learn. Experiment. Discover. Innovate.
            </p>
            <p className="text-base leading-relaxed text-[#94A3B8]">
              An interactive learning and research platform for textile science,
              advanced materials, and space technology.
            </p>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                {
                  level: "Beginner",
                  detail: "Fiber morphology & cross-sections",
                },
                {
                  level: "Intermediate",
                  detail: "Spacesuit layers & thermal transfer",
                },
                {
                  level: "Advanced",
                  detail: "Coating add-on & ISO/ASTM testing",
                },
              ].map((track) => (
                <div
                  key={track.level}
                  className="rounded-xl border border-[#3B82F6]/25 bg-[#050B18]/75 p-3"
                >
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-[#22D3EE]">
                    {track.level}
                  </p>
                  <p className="mt-1 text-xs text-[#94A3B8]">{track.detail}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:gap-3">
              <a
                href="#learning-modules"
                className="btn-highlight inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-[13px] sm:px-6 sm:text-sm"
              >
                Start Learning
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#experiment-zone"
                className="btn-secondary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-[13px] font-semibold sm:px-5 sm:text-sm"
              >
                <Compass className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                Jump to Simulator
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <YoutubeWatchFrame
              videoId={HOME_CONTENT.secondaryVideo.id}
              title={HOME_CONTENT.secondaryVideo.title}
              caption="Lab orientation: how spacesuit protective textile layers are fabricated and tested for future lunar exploration."
              watchUrl={HOME_CONTENT.secondaryVideo.watchUrl}
              badgeText="Virtual Lab Briefing Video"
            />
          </div>
        </div>
      </section>

      {/* 2. 6 Learning Modules */}
      <section id="learning-modules" className="scroll-mt-24 space-y-8">
        <ScrollReveal>
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              2. Learning Modules
            </span>
            <h2 className="font-display text-3xl font-bold text-[#F1F5F9] sm:text-4xl">
              Six Specialized Space Textile Modules
            </h2>
            <p className="max-w-2xl text-sm sm:text-base text-[#94A3B8]">
              Explore four interactive core laboratory modules available right
              now plus two upcoming modules in active curriculum development.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LEARNING_MODULES.map((mod, idx) => (
            <ScrollReveal key={mod.slug} delay={idx * 0.05}>
              <Link
                href={`/virtual-lab/${mod.slug}`}
                className="block h-full"
              >
                <TiltGlowCard className="h-full p-3.5">
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div className="space-y-4">
                      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#050B18]">
                        <Image
                          src={mod.image}
                          alt={mod.imageAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className={`object-cover ${mod.imageClass ?? "object-center"} transition-transform duration-500 group-hover:scale-105`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/85 via-transparent to-transparent" />
                        <div className="absolute top-2.5 right-2.5 flex items-center gap-2">
                          {mod.comingSoon ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#22D3EE]/50 bg-[#050B18]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#22D3EE]">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              Coming Soon
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#3B82F6]/45 bg-[#050B18]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F1F5F9]">
                              <Sparkles className="h-3 w-3 text-[#22D3EE]" aria-hidden="true" />
                              {mod.level}
                            </span>
                          )}
                        </div>
                        <span className="absolute bottom-2.5 left-3 font-mono text-xs font-bold text-[#22D3EE]">
                          MODULE {mod.number}
                        </span>
                      </div>

                      <div className="space-y-1.5 px-1.5">
                        <h3 className="font-display text-xl font-bold text-[#F1F5F9]">
                          {mod.number}. {mod.title}
                        </h3>
                        <p className="text-xs font-medium text-[#22D3EE]">
                          {mod.subtitle}
                        </p>
                        <p className="text-sm leading-relaxed text-[#94A3B8]">
                          {mod.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-1.5 pb-1">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] group-hover:translate-x-1 transition-transform">
                        {mod.comingSoon ? "View Module Roadmap" : "Enter Lab Module"}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </TiltGlowCard>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 3. Hands-On Experiment Zone */}
      <div id="experiment-zone" className="scroll-mt-24">
        <ScrollReveal>
          <CoatingExperimentZone />
        </ScrollReveal>
      </div>

      {/* 4. Research & Project Submission */}
      <ScrollReveal>
        <ProjectSubmissionPanel />
      </ScrollReveal>

      {/* 5. Knowledge & Skill Assessment */}
      <ScrollReveal>
        <SkillAssessmentPanel />
      </ScrollReveal>

      {/* 6. Community & Collaboration */}
      <ScrollReveal>
        <CommunityBoard
          spaceScope="virtual_lab"
          heading="6. Community & Collaboration Space"
          subheading="Collaborate on textile science discussions, seek student research partners, propose joint experiments, or share new ideas."
        />
      </ScrollReveal>
    </div>
  );
}
