import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock } from "lucide-react";
import { LEARNING_MODULES } from "@/data/learning-lab";
import { FiberMorphologyLab } from "@/components/lab/FiberMorphologyLab";
import { SpacesuitLayerExplorer } from "@/components/research/SpacesuitLayerExplorer";
import { ThermalSimulationLab } from "@/components/lab/ThermalSimulationLab";
import { CoatingExperimentZone } from "@/components/lab/CoatingExperimentZone";
import { ProposalFormulaCalculator } from "@/components/research/ResearchVisuals";
import { TextReveal } from "@/components/ui/TextReveal";

export function generateStaticParams() {
  return LEARNING_MODULES.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const mod = LEARNING_MODULES.find((m) => m.slug === slug);
  if (!mod) return { title: "Module Not Found" };
  return {
    title: `${mod.number}. ${mod.title}`,
    description: mod.summary,
  };
}

export default async function LearningModuleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mod = LEARNING_MODULES.find((m) => m.slug === slug);

  if (!mod) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 space-y-10">
      <div>
        <Link
          href="/virtual-lab"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#22D3EE] hover:text-[#F1F5F9] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Virtual Learning Lab
        </Link>
      </div>

      {/* Module Header */}
      <header className="glass-card rounded-3xl p-6 sm:p-10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#22D3EE]">
            Module {mod.number} · {mod.level}
          </span>
          {mod.comingSoon && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/45 bg-[#050B18] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#22D3EE]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Coming Soon
            </span>
          )}
        </div>

        <TextReveal
          as="h1"
          text={`${mod.number}. ${mod.title}`}
          className="font-display text-3xl font-bold text-[#F1F5F9] sm:text-5xl"
        />

        <p className="max-w-3xl text-base leading-relaxed text-[#94A3B8]">
          {mod.summary}
        </p>

        <div className="grid gap-3 pt-2 sm:grid-cols-3">
          {mod.learningOutcomes.map((outcome) => (
            <div
              key={outcome}
              className="flex items-start gap-2.5 rounded-xl border border-[#3B82F6]/20 bg-[#050B18]/80 p-3.5 text-xs sm:text-sm text-[#F1F5F9]"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                aria-hidden="true"
              />
              <span>{outcome}</span>
            </div>
          ))}
        </div>
      </header>

      {/* Curriculum Context */}
      {mod.sections.map((section) => (
        <section
          key={section.heading}
          className="glass-card rounded-2xl p-6 sm:p-8 space-y-4"
        >
          <h2 className="font-display text-2xl font-bold text-[#F1F5F9]">
            {section.heading}
          </h2>
          <div className="space-y-3 text-base leading-relaxed text-[#94A3B8]">
            {section.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          {section.bullets && (
            <ul className="space-y-2 pt-1">
              {section.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5 text-sm text-[#F1F5F9]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#22D3EE] shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {/* Module Interactive Workspace */}
      {mod.slug === "fiber-identification" && <FiberMorphologyLab />}
      {mod.slug === "spacesuit-layer-explorer" && <SpacesuitLayerExplorer />}
      {mod.slug === "thermal-insulation" && <ThermalSimulationLab />}
      {mod.slug === "textile-testing" && (
        <div className="space-y-8">
          <section className="glass-card rounded-2xl p-6 sm:p-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
              Universal Tensile Testing Rig Schematic (ISO 13934-1)
            </p>
            <div className="grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-5 rounded-xl border border-[#3B82F6]/25 bg-[#050B18]/85 p-4 flex justify-center">
                <svg viewBox="0 0 260 220" className="w-56 h-auto" role="img" aria-label="Universal tensile testing machine schematic">
                  <rect x="35" y="175" width="120" height="30" rx="4" fill="#0E1A33" stroke="#3B82F6" strokeWidth="1.5" />
                  <rect x="48" y="25" width="14" height="150" fill="#1E293B" stroke="#3B82F6" strokeWidth="1.2" />
                  <rect x="128" y="25" width="14" height="150" fill="#1E293B" stroke="#3B82F6" strokeWidth="1.2" />
                  <rect x="42" y="15" width="106" height="16" rx="3" fill="#0E1A33" stroke="#22D3EE" strokeWidth="1.5" />
                  <rect x="54" y="65" width="82" height="14" rx="2" fill="#3B82F6" fillOpacity="0.4" stroke="#22D3EE" strokeWidth="1.2" />
                  <rect x="87" y="79" width="16" height="14" fill="#94A3B8" />
                  <rect x="89" y="93" width="12" height="34" fill="#22D3EE" fillOpacity="0.55" stroke="#22D3EE" strokeWidth="1" />
                  <rect x="87" y="127" width="16" height="14" fill="#94A3B8" />
                  <rect x="172" y="110" width="66" height="46" rx="4" fill="#0E1A33" stroke="#22D3EE" strokeWidth="1.4" />
                  <polyline points="180,145 192,140 206,126 220,118 228,142" fill="none" stroke="#22D3EE" strokeWidth="2" />
                  <line x1="142" y1="140" x2="172" y2="140" stroke="#3B82F6" strokeDasharray="3 3" />
                </svg>
              </div>
              <div className="md:col-span-7 space-y-2.5 text-sm text-[#94A3B8]">
                <h3 className="font-display text-xl font-bold text-[#F1F5F9]">
                  Warp &amp; Weft Breaking Force + Data Acquisition
                </h3>
                <p>
                  Conditioned textile strips (minimum 5 independent specimens per group where feasible) are clamped vertically between upper moving and lower fixed crosshead grips. Breaking force (N) and elongation at break (%) are logged separately in warp and weft directions for untreated controls (G1) versus PU, Silicone, Antistatic, and Combined samples (G2–G5).
                </p>
              </div>
            </div>
          </section>
          <ProposalFormulaCalculator />
          <CoatingExperimentZone />
        </div>
      )}

      {mod.comingSoon && (
        <section className="glass-card rounded-2xl border-[#22D3EE]/35 p-8 text-center space-y-4">
          <Clock className="mx-auto h-10 w-10 text-[#22D3EE]" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-[#F1F5F9]">
            Module Currently in Development — Coming Soon
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#94A3B8]">
            Interactive simulations and virtual testing protocols for{" "}
            <strong className="text-[#F1F5F9]">{mod.title}</strong> are planned
            based on the Future Research Directions of the BEYOND EARTH
            proposal. Meanwhile, explore our four active modules or read the full
            research methodology.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/virtual-lab"
              className="btn-highlight rounded-xl px-5 py-2.5 text-sm"
            >
              Explore Active Labs
            </Link>
            <Link
              href="/research#future-directions"
              className="btn-secondary rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              View Future Directions
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
