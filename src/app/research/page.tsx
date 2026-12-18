import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  FlaskConical,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { RESEARCH_PROPOSAL } from "@/data/proposal";
import { HOME_CONTENT } from "@/data/about";
import {
  DesktopStickyToc,
  MobileStickyToc,
} from "@/components/research/StickyToc";
import { SpacesuitLayerExplorer } from "@/components/research/SpacesuitLayerExplorer";
import {
  AnimatedResearchTimeline,
  AnimatedWorkflowPipeline,
  ProposalFormulaCalculator,
} from "@/components/research/ResearchVisuals";
import { TextReveal } from "@/components/ui/TextReveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { YoutubeWatchFrame } from "@/components/ui/YoutubeWatchFrame";

export const metadata: Metadata = {
  title: "Research Proposal — Spacesuit Textile Materials",
  description:
    "Full research proposal: Development and Evaluation of Multifunctional Coated Textile Materials for Next-Generation Spacesuit Applications.",
};

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16 space-y-10 sm:space-y-12">
      {/* Explicit Research Proposal Header */}
      <header className="glass-card rounded-3xl p-5 sm:p-10 space-y-5 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          <span className="inline-flex max-w-full items-start gap-2 rounded-xl border border-[#22D3EE]/40 bg-[#050B18]/85 px-3 py-1.5 text-[11px] font-semibold uppercase leading-snug tracking-wider text-[#22D3EE] sm:items-center sm:rounded-full sm:px-4 sm:text-xs sm:tracking-widest">
            <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 sm:mt-0" aria-hidden="true" />
            <span>{RESEARCH_PROPOSAL.documentTypeBadge}</span>
          </span>
          <span className="text-xs font-medium text-[#94A3B8]">
            {RESEARCH_PROPOSAL.sectionTag}
          </span>
        </div>

        <TextReveal
          as="h1"
          text={RESEARCH_PROPOSAL.title}
          className="font-display text-2xl font-bold leading-snug text-[#F1F5F9] sm:text-4xl lg:text-5xl lg:leading-tight"
        />

        <div className="flex items-start gap-3 rounded-xl border border-[#3B82F6]/30 bg-[#050B18]/80 p-3.5 sm:p-4 text-xs sm:text-sm text-[#94A3B8]">
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
            aria-hidden="true"
          />
          <p>{RESEARCH_PROPOSAL.statusNotice}</p>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
          <a
            href="#layer-explorer"
            className="btn-highlight inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm"
          >
            Inspect Spacesuit Layers
          </a>
          <Link
            href="/virtual-lab"
            className="btn-secondary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
          >
            <FlaskConical className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
            Open Virtual Learning Lab
          </Link>
        </div>
      </header>

      {/* Interactive Spacesuit Layer Explorer */}
      <ScrollReveal>
        <SpacesuitLayerExplorer />
      </ScrollReveal>

      {/* Mobile Sticky Jump Bar placed outside column wrapper so it sticks across the entire proposal */}
      <MobileStickyToc items={RESEARCH_PROPOSAL.toc} />

      {/* Sticky TOC + Complete Proposal Text */}
      <div className="lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start">
        <div className="hidden lg:block lg:col-span-3 lg:sticky lg:top-24">
          <DesktopStickyToc items={RESEARCH_PROPOSAL.toc} />
        </div>

        <article className="min-w-0 lg:col-span-9 space-y-12">
          {/* 1. Introduction */}
          <section
            id="introduction"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.introduction.heading}
            </h2>

            <div className="grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7 space-y-4 text-base leading-relaxed text-[#94A3B8]">
                {RESEARCH_PROPOSAL.introduction.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="md:col-span-5">
                <div className="overflow-hidden rounded-xl border border-[#3B82F6]/25 bg-[#050B18]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/nasa-artemis-suit.jpg"
                      alt="NASA Artemis generation spacesuit demonstration prototype (NASA public domain)"
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      className="object-cover"
                    />
                  </div>
                  <p className="p-2.5 text-[11px] text-[#94A3B8]">
                    Artemis generation EVA spacesuit assembly (NASA public domain image)
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#3B82F6]/25 bg-[#050B18]/75 p-5 space-y-3">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#22D3EE]">
                {RESEARCH_PROPOSAL.introduction.challengesHeading}
              </h3>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {RESEARCH_PROPOSAL.introduction.challenges.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-2.5 text-sm text-[#F1F5F9]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#22D3EE] shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 text-base leading-relaxed text-[#94A3B8]">
              {RESEARCH_PROPOSAL.introduction.closingParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>

          {/* Background of the Research */}
          <section
            id="background"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.background.heading}
            </h2>

            <div className="space-y-3 text-base leading-relaxed text-[#94A3B8]">
              {RESEARCH_PROPOSAL.background.introParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-xl font-bold text-[#22D3EE]">
                {RESEARCH_PROPOSAL.background.materialsHeading}
              </h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {RESEARCH_PROPOSAL.background.materials.map((mat) => (
                  <div
                    key={mat.name}
                    className="rounded-xl border border-[#3B82F6]/25 bg-[#050B18]/80 p-4 space-y-2"
                  >
                    <h4 className="font-display text-base font-bold text-[#F1F5F9]">
                      {mat.name}
                    </h4>
                    <p className="text-sm leading-relaxed text-[#94A3B8]">
                      {mat.description}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-sm italic text-[#94A3B8]">
                {RESEARCH_PROPOSAL.background.materialsNote}
              </p>
            </div>

            <div
              id="surface-treatments"
              className="scroll-mt-24 space-y-3 rounded-xl border border-[#3B82F6]/25 bg-[#050B18]/75 p-5"
            >
              <h3 className="font-display text-xl font-bold text-[#22D3EE]">
                {RESEARCH_PROPOSAL.background.treatmentsHeading}
              </h3>
              <p className="text-sm text-[#94A3B8]">
                {RESEARCH_PROPOSAL.background.treatmentsIntro}
              </p>
              <ul className="space-y-2">
                {RESEARCH_PROPOSAL.background.treatments.map((t) => (
                  <li
                    key={t}
                    className="flex items-start gap-2.5 text-sm text-[#F1F5F9]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                      aria-hidden="true"
                    />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-2 text-sm text-[#94A3B8]">
                {RESEARCH_PROPOSAL.background.treatmentsNote}
              </p>
            </div>
          </section>

          {/* 4. Problem Statement */}
          <section
            id="problem-statement"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.problemStatement.heading}
            </h2>
            <div className="space-y-3 text-base leading-relaxed text-[#94A3B8]">
              {RESEARCH_PROPOSAL.problemStatement.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <blockquote className="rounded-xl border-l-4 border-[#22D3EE] bg-[#050B18]/85 p-5 font-display text-lg font-semibold leading-relaxed text-[#F1F5F9]">
              {RESEARCH_PROPOSAL.problemStatement.centralProblem}
            </blockquote>
          </section>

          {/* 5. Research Aim */}
          <section
            id="research-aim"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-3"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.researchAim.heading}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#F1F5F9]">
              {RESEARCH_PROPOSAL.researchAim.text}
            </p>
          </section>

          {/* 6. Research Objectives */}
          <section
            id="research-objectives"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.researchObjectives.heading}
            </h2>
            <ol className="space-y-2.5">
              {RESEARCH_PROPOSAL.researchObjectives.items.map((obj, index) => (
                <li
                  key={obj}
                  className="flex items-start gap-3 rounded-xl border border-[#3B82F6]/20 bg-[#050B18]/70 p-3.5 text-sm sm:text-base text-[#F1F5F9]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#3B82F6]/25 font-mono text-xs font-bold text-[#22D3EE]">
                    {index + 1}
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* 7. Research Questions */}
          <section
            id="research-questions"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.researchQuestions.heading}
            </h2>
            <ol className="space-y-2.5">
              {RESEARCH_PROPOSAL.researchQuestions.items.map((q, index) => (
                <li
                  key={q}
                  className="flex items-start gap-3 text-base leading-relaxed text-[#94A3B8]"
                >
                  <span className="font-mono text-sm font-bold text-[#22D3EE]">
                    Q{index + 1}.
                  </span>
                  <span className="text-[#F1F5F9]">{q}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* 8. Research Hypotheses */}
          <section
            id="research-hypotheses"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.researchHypotheses.heading}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {RESEARCH_PROPOSAL.researchHypotheses.items.map((h) => (
                <div
                  key={h.code}
                  className="rounded-xl border border-[#3B82F6]/25 bg-[#050B18]/80 p-4 space-y-1.5"
                >
                  <span className="font-mono text-xs font-bold text-[#22D3EE]">
                    {h.code}
                  </span>
                  <p className="text-sm leading-relaxed text-[#F1F5F9]">
                    {h.statement}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-sm italic text-[#94A3B8]">
              {RESEARCH_PROPOSAL.researchHypotheses.note}
            </p>
          </section>

          {/* 9. Literature Review */}
          <section
            id="literature-review"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.literatureReview.heading}
            </h2>

            <div className="grid gap-6 md:grid-cols-12 md:items-start">
              <div className="md:col-span-7 space-y-5">
                {RESEARCH_PROPOSAL.literatureReview.subsections.map((sub) => (
                  <div key={sub.id} className="space-y-2">
                    <h3 className="font-display text-lg font-bold text-[#22D3EE]">
                      {sub.title}
                    </h3>
                    {Array.isArray(sub.body) ? (
                      <div className="space-y-2 text-sm sm:text-base leading-relaxed text-[#94A3B8]">
                        {sub.body.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm sm:text-base leading-relaxed text-[#94A3B8]">
                        {sub.body}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <div className="md:col-span-5 space-y-4">
                <div className="overflow-hidden rounded-xl border border-[#3B82F6]/25 bg-[#050B18]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/nasa-misse-tray.jpg"
                      alt="MISSE materials exposure hardware in NASA laboratory (NASA public domain)"
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      className="object-cover"
                    />
                  </div>
                  <p className="p-2.5 text-[11px] text-[#94A3B8]">
                    Materials International Space Station Experiment (MISSE)
                    specimen tray (NASA public domain photo)
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 10. Proposed Materials */}
          <section
            id="proposed-materials"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.proposedMaterials.heading}
            </h2>
            <p className="text-base text-[#94A3B8]">
              {RESEARCH_PROPOSAL.proposedMaterials.intro}
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#3B82F6]/25">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#050B18] text-xs uppercase tracking-wider text-[#22D3EE]">
                  <tr>
                    <th className="px-4 py-3">Material</th>
                    <th className="px-4 py-3">Proposed role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#3B82F6]/15 bg-[#0E1A33]/60">
                  {RESEARCH_PROPOSAL.proposedMaterials.rows.map((row) => (
                    <tr key={row.material}>
                      <td className="px-4 py-3 font-medium text-[#F1F5F9]">
                        {row.material}
                      </td>
                      <td className="px-4 py-3 text-[#94A3B8]">
                        {row.proposedRole}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="space-y-2 text-sm text-[#94A3B8]">
              {RESEARCH_PROPOSAL.proposedMaterials.notes.map((n, idx) => (
                <p key={idx}>{n}</p>
              ))}
            </div>
          </section>

          {/* 11. Experimental Design */}
          <section
            id="experimental-design"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-8"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.experimentalDesign.heading}
            </h2>

            {/* 11.1 */}
            <div className="space-y-4">
              <h3 className="font-display text-xl font-bold text-[#22D3EE]">
                {RESEARCH_PROPOSAL.experimentalDesign.sampleGroups.subheading}
              </h3>
              <p className="text-sm sm:text-base text-[#94A3B8]">
                {RESEARCH_PROPOSAL.experimentalDesign.sampleGroups.intro}
              </p>
              <div className="overflow-x-auto rounded-xl border border-[#3B82F6]/25">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#050B18] text-xs uppercase tracking-wider text-[#22D3EE]">
                    <tr>
                      <th className="px-4 py-3">Group</th>
                      <th className="px-4 py-3">Fabric condition</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#3B82F6]/15 bg-[#0E1A33]/60">
                    {RESEARCH_PROPOSAL.experimentalDesign.sampleGroups.groups.map(
                      (g) => (
                        <tr key={g.group}>
                          <td className="px-4 py-3 font-mono font-bold text-[#22D3EE]">
                            {g.group}
                          </td>
                          <td className="px-4 py-3 text-[#F1F5F9]">
                            {g.condition}
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
              <div className="space-y-1.5 text-sm text-[#94A3B8]">
                {RESEARCH_PROPOSAL.experimentalDesign.sampleGroups.notes.map(
                  (n, idx) => (
                    <p key={idx}>{n}</p>
                  )
                )}
              </div>
            </div>

            {/* 11.2 */}
            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-[#22D3EE]">
                {RESEARCH_PROPOSAL.experimentalDesign.samplePreparation.subheading}
              </h3>
              <ol className="space-y-2">
                {RESEARCH_PROPOSAL.experimentalDesign.samplePreparation.steps.map(
                  (step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#F1F5F9]"
                    >
                      <span className="font-mono text-xs font-bold text-[#22D3EE] mt-1">
                        {idx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  )
                )}
              </ol>
              <p className="text-sm italic text-[#94A3B8]">
                {RESEARCH_PROPOSAL.experimentalDesign.samplePreparation.note}
              </p>
            </div>

            {/* 11.3 */}
            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-[#22D3EE]">
                {RESEARCH_PROPOSAL.experimentalDesign.coatingAddOn.subheading}
              </h3>
              <p className="text-sm sm:text-base text-[#94A3B8]">
                {RESEARCH_PROPOSAL.experimentalDesign.coatingAddOn.intro}
              </p>
              <div className="rounded-xl border border-[#22D3EE]/35 bg-[#050B18] px-5 py-4 font-mono text-sm sm:text-base font-semibold text-[#22D3EE]">
                {RESEARCH_PROPOSAL.experimentalDesign.coatingAddOn.formula}
              </div>
              <ul className="space-y-1 text-sm text-[#94A3B8]">
                {RESEARCH_PROPOSAL.experimentalDesign.coatingAddOn.variables.map(
                  (v) => (
                    <li key={v}>• {v}</li>
                  )
                )}
              </ul>
              <p className="text-sm text-[#94A3B8]">
                {RESEARCH_PROPOSAL.experimentalDesign.coatingAddOn.note}
              </p>
            </div>
          </section>

          {/* 12. Proposed Experimental Methodology */}
          <section
            id="experimental-methodology"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.methodology.heading}
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              {RESEARCH_PROPOSAL.methodology.tests.map((test) => (
                <div
                  key={test.id}
                  className="rounded-2xl border border-[#3B82F6]/25 bg-[#050B18]/80 p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#22D3EE]">
                      {test.number}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#F1F5F9]">
                    {test.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8]">
                    <strong className="text-[#F1F5F9]">Purpose:</strong>{" "}
                    {test.purpose}
                  </p>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                      Method:
                    </p>
                    <ul className="space-y-1 text-xs sm:text-sm text-[#94A3B8]">
                      {test.method.map((step) => (
                        <li key={step}>• {step}</li>
                      ))}
                    </ul>
                  </div>
                  <p className="rounded-lg border border-[#3B82F6]/20 bg-[#0E1A33]/80 px-3 py-2 text-xs text-[#F1F5F9]">
                    <strong className="text-[#22D3EE]">Output:</strong>{" "}
                    {test.output}
                  </p>
                  {test.note && (
                    <p className="text-xs italic text-[#94A3B8]">{test.note}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 13. Experimental Workflow */}
          <section
            id="experimental-workflow"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.workflow.heading}
            </h2>
            <AnimatedWorkflowPipeline />
          </section>

          {/* 14. Data Analysis Plan */}
          <section
            id="data-analysis"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.dataAnalysis.heading}
            </h2>
            <p className="text-base text-[#94A3B8]">
              {RESEARCH_PROPOSAL.dataAnalysis.intro}
            </p>
            <div className="space-y-3">
              <p className="text-sm font-medium text-[#F1F5F9]">
                {RESEARCH_PROPOSAL.dataAnalysis.methodsIntro}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {RESEARCH_PROPOSAL.dataAnalysis.methods.map((m) => (
                  <div
                    key={m.name}
                    className="rounded-xl border border-[#3B82F6]/20 bg-[#050B18]/75 p-3.5"
                  >
                    <p className="font-display text-sm font-bold text-[#22D3EE]">
                      {m.name}
                    </p>
                    <p className="text-xs sm:text-sm text-[#94A3B8]">
                      {m.description}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-[#94A3B8]">
                {RESEARCH_PROPOSAL.dataAnalysis.significanceNote}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold text-[#F1F5F9]">
                {RESEARCH_PROPOSAL.dataAnalysis.improvementHeading}
              </h3>
              <p className="text-sm text-[#94A3B8]">
                {RESEARCH_PROPOSAL.dataAnalysis.higherIsBetterLabel}
              </p>
              <div className="rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-4 py-3 font-mono text-xs sm:text-sm text-[#22D3EE]">
                {RESEARCH_PROPOSAL.dataAnalysis.higherIsBetterFormula}
              </div>
              <p className="text-sm text-[#94A3B8]">
                {RESEARCH_PROPOSAL.dataAnalysis.lowerIsBetterLabel}
              </p>
              <div className="rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-4 py-3 font-mono text-xs sm:text-sm text-[#22D3EE]">
                {RESEARCH_PROPOSAL.dataAnalysis.lowerIsBetterFormula}
              </div>
              <p className="text-sm italic text-[#94A3B8]">
                {RESEARCH_PROPOSAL.dataAnalysis.interpretationNote}
              </p>
            </div>

            <ProposalFormulaCalculator />
          </section>

          {/* 15. Proposed Data Recording Tables */}
          <section
            id="data-tables"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.dataTables.heading}
            </h2>

            <div className="space-y-3">
              <h3 className="font-display text-lg font-bold text-[#22D3EE]">
                {RESEARCH_PROPOSAL.dataTables.tableATitle}
              </h3>
              <div className="overflow-x-auto rounded-xl border border-[#3B82F6]/25">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#050B18] text-xs uppercase tracking-wider text-[#22D3EE]">
                    <tr>
                      <th className="px-4 py-3">Sample ID</th>
                      <th className="px-4 py-3">Fabric type</th>
                      <th className="px-4 py-3">GSM</th>
                      <th className="px-4 py-3">Thickness</th>
                      <th className="px-4 py-3">Construction</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#3B82F6]/15 bg-[#0E1A33]/60">
                    {RESEARCH_PROPOSAL.dataTables.tableARows.map((r) => (
                      <tr key={r.sampleId}>
                        <td className="px-4 py-3 font-mono font-bold text-[#22D3EE]">
                          {r.sampleId}
                        </td>
                        <td className="px-4 py-3 text-[#F1F5F9]">
                          {r.fabricType}
                        </td>
                        <td className="px-4 py-3 text-[#94A3B8]">{r.gsm}</td>
                        <td className="px-4 py-3 text-[#94A3B8]">
                          {r.thickness}
                        </td>
                        <td className="px-4 py-3 text-[#94A3B8]">
                          {r.construction}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-lg font-bold text-[#22D3EE]">
                {RESEARCH_PROPOSAL.dataTables.tableBTitle}
              </h3>
              <div className="overflow-x-auto rounded-xl border border-[#3B82F6]/25">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#050B18] text-xs uppercase tracking-wider text-[#22D3EE]">
                    <tr>
                      <th className="px-4 py-3">Sample ID</th>
                      <th className="px-4 py-3">Treatment</th>
                      <th className="px-4 py-3">Dry add-on (%)</th>
                      <th className="px-4 py-3">Curing condition</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#3B82F6]/15 bg-[#0E1A33]/60">
                    {RESEARCH_PROPOSAL.dataTables.tableBRows.map((r) => (
                      <tr key={r.sampleId}>
                        <td className="px-4 py-3 font-mono font-bold text-[#22D3EE]">
                          {r.sampleId}
                        </td>
                        <td className="px-4 py-3 text-[#F1F5F9]">
                          {r.treatment}
                        </td>
                        <td className="px-4 py-3 text-[#94A3B8]">
                          {r.dryAddOn}
                        </td>
                        <td className="px-4 py-3 text-[#94A3B8]">
                          {r.curingCondition}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 16. Expected Outcomes */}
          <section
            id="expected-outcomes"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.expectedOutcomes.heading}
            </h2>
            <p className="text-base text-[#94A3B8]">
              {RESEARCH_PROPOSAL.expectedOutcomes.intro}
            </p>
            <ol className="space-y-2">
              {RESEARCH_PROPOSAL.expectedOutcomes.items.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-[#F1F5F9]"
                >
                  <span className="font-mono text-xs font-bold text-[#22D3EE] mt-1">
                    {idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
            <div className="space-y-1.5 pt-2 text-sm text-[#94A3B8]">
              {RESEARCH_PROPOSAL.expectedOutcomes.notes.map((n, idx) => (
                <p key={idx}>{n}</p>
              ))}
            </div>
          </section>

          {/* 17. Research Significance */}
          <section
            id="research-significance"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.significance.heading}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {RESEARCH_PROPOSAL.significance.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[#3B82F6]/25 bg-[#050B18]/80 p-5 space-y-2"
                >
                  <h3 className="font-display text-lg font-bold text-[#22D3EE]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#94A3B8]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 18. Limitations */}
          <section
            id="limitations"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.limitations.heading}
            </h2>
            <p className="text-base text-[#94A3B8]">
              {RESEARCH_PROPOSAL.limitations.intro}
            </p>
            <ul className="space-y-2">
              {RESEARCH_PROPOSAL.limitations.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-[#F1F5F9]"
                >
                  <AlertTriangle
                    className="mt-1 h-4 w-4 shrink-0 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="font-medium text-[#22D3EE]">
              {RESEARCH_PROPOSAL.limitations.closing}
            </p>
          </section>

          {/* 19. Safety and Research Ethics */}
          <section
            id="safety-ethics"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-6 w-6 text-[#22D3EE]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
                {RESEARCH_PROPOSAL.safetyEthics.heading}
              </h2>
            </div>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {RESEARCH_PROPOSAL.safetyEthics.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[#3B82F6]/20 bg-[#050B18]/75 p-3.5 text-sm text-[#F1F5F9]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 20. Proposed Research Timeline */}
          <section id="timeline" className="scroll-mt-24 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.timeline.heading}
            </h2>
            <AnimatedResearchTimeline />
            <p className="text-sm italic text-[#94A3B8]">
              {RESEARCH_PROPOSAL.timeline.note}
            </p>
          </section>

          {/* 21. Conclusion */}
          <section
            id="conclusion"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.conclusion.heading}
            </h2>
            <div className="space-y-3 text-base leading-relaxed text-[#94A3B8]">
              {RESEARCH_PROPOSAL.conclusion.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={
                    idx === RESEARCH_PROPOSAL.conclusion.paragraphs.length - 1
                      ? "font-semibold text-[#F1F5F9]"
                      : undefined
                  }
                >
                  {p}
                </p>
              ))}
            </div>
          </section>

          {/* 22. Future Research Directions */}
          <section
            id="future-directions"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              {RESEARCH_PROPOSAL.futureDirections.heading}
            </h2>
            <p className="text-base text-[#94A3B8]">
              {RESEARCH_PROPOSAL.futureDirections.intro}
            </p>
            <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {RESEARCH_PROPOSAL.futureDirections.items.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-[#3B82F6]/25 bg-[#050B18]/75 px-4 py-3 text-sm text-[#F1F5F9]"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-sm text-[#22D3EE]">
              {RESEARCH_PROPOSAL.futureDirections.closing}
            </p>
          </section>

          {/* 23. References */}
          <section
            id="references"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
                {RESEARCH_PROPOSAL.references.heading}
              </h2>
            </div>
            <ol className="space-y-3">
              {RESEARCH_PROPOSAL.references.items.map((ref) => (
                <li
                  key={ref.number}
                  className="rounded-xl border border-[#3B82F6]/20 bg-[#050B18]/75 p-4 space-y-1.5 text-sm"
                >
                  <p className="text-[#F1F5F9]">
                    <span className="font-mono font-bold text-[#22D3EE] mr-2">
                      [{ref.number}]
                    </span>
                    {ref.citation}
                  </p>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#22D3EE] hover:underline break-all"
                  >
                    {ref.url}
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
          </section>

          {/* 24. Proposed Testing Standards */}
          <section
            id="testing-standards"
            className="scroll-mt-24 glass-card rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center gap-2.5">
              <Scale className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
                {RESEARCH_PROPOSAL.testingStandards.heading}
              </h2>
            </div>
            <p className="text-base text-[#94A3B8]">
              {RESEARCH_PROPOSAL.testingStandards.intro}
            </p>
            <div className="space-y-2.5">
              {RESEARCH_PROPOSAL.testingStandards.standards.map((std) => (
                <div
                  key={std.code}
                  className="flex flex-col gap-1 rounded-xl border border-[#3B82F6]/25 bg-[#050B18]/80 p-4 sm:flex-row sm:items-center sm:gap-4"
                >
                  <span className="shrink-0 font-mono text-sm font-bold text-[#22D3EE]">
                    {std.code}
                  </span>
                  <span className="text-sm text-[#F1F5F9]">
                    {std.description}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-sm italic text-[#94A3B8]">
              {RESEARCH_PROPOSAL.testingStandards.closing}
            </p>
          </section>

          {/* Companion Spacesuit Fabrication Briefing Video */}
          <section className="glass-card rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9]">
              Artemis II Spacesuit Manufacturing Context
            </h2>
            <YoutubeWatchFrame
              videoId={HOME_CONTENT.secondaryVideo.id}
              title={HOME_CONTENT.secondaryVideo.title}
              caption={HOME_CONTENT.secondaryVideo.caption}
              watchUrl={HOME_CONTENT.secondaryVideo.watchUrl}
              badgeText="Research Context · Spacesuit Lab Fabrication"
            />
          </section>
        </article>
      </div>
    </div>
  );
}
