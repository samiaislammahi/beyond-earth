"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calculator, Clock, GitCommitHorizontal } from "lucide-react";
import { RESEARCH_PROPOSAL } from "@/data/proposal";
import {
  calculateCoatingAddOn,
  calculatePercentageChange,
  calculatePercentageReduction,
} from "@/lib/calculations";

gsap.registerPlugin(ScrollTrigger);

export function AnimatedWorkflowPipeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".workflow-node",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const current =
    RESEARCH_PROPOSAL.workflow.stages.find((s) => s.stage === activeStage) ??
    RESEARCH_PROPOSAL.workflow.stages[0];

  return (
    <div ref={containerRef} className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
        {RESEARCH_PROPOSAL.workflow.stages.map((stage) => {
          const isActive = stage.stage === activeStage;
          return (
            <button
              key={stage.stage}
              type="button"
              onClick={() => setActiveStage(stage.stage)}
              className={`workflow-node flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all ${
                isActive
                  ? "border-[#22D3EE] bg-[#3B82F6]/20 shadow-[0_0_24px_-10px_rgba(34,211,238,0.6)]"
                  : "border-[#3B82F6]/20 bg-[#0E1A33]/70 hover:border-[#3B82F6]/45"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#22D3EE]">
                  {stage.label}
                </span>
                <GitCommitHorizontal
                  className={`h-3.5 w-3.5 ${
                    isActive ? "text-[#22D3EE]" : "text-[#94A3B8]"
                  }`}
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 font-display text-sm font-semibold text-[#F1F5F9]">
                {stage.title}
              </p>
              <p className="mt-1 text-xs leading-snug text-[#94A3B8]">
                {stage.description}
              </p>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-[#22D3EE]/30 bg-[#050B18]/85 p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            Active Workflow Stage · {current.label}
          </span>
          <p className="font-display text-base font-bold text-[#F1F5F9]">
            {current.title} — {current.description}
          </p>
        </div>
        <span className="text-xs font-mono text-[#94A3B8]">
          Stage {current.stage} / {RESEARCH_PROPOSAL.workflow.stages.length}
        </span>
      </div>
    </div>
  );
}

export function AnimatedResearchTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".timeline-bar-fill",
        { scaleX: 0 },
        {
          scaleX: 1,
          stagger: 0.09,
          duration: 0.75,
          ease: "power3.out",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  const totalWeeks = 22;

  return (
    <div ref={timelineRef} className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#3B82F6]/20 pb-3">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
          <span className="font-display text-sm font-semibold text-[#F1F5F9]">
            Indicative Research Schedule (21–24 Week Horizon)
          </span>
        </div>
        <span className="text-xs font-mono text-[#94A3B8]">
          Weeks 1 – {totalWeeks}
        </span>
      </div>

      <div className="space-y-3">
        {RESEARCH_PROPOSAL.timeline.items.map((item) => {
          const leftPct = ((item.startWeek - 1) / totalWeeks) * 100;
          const widthPct = (item.spanWeeks / totalWeeks) * 100;
          return (
            <div key={item.id} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="font-medium text-[#F1F5F9]">
                  {item.activity}
                </span>
                <span className="font-mono text-xs text-[#22D3EE]">
                  {item.estimatedDuration}
                </span>
              </div>
              <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-[#050B18] border border-[#3B82F6]/20">
                <div
                  className="timeline-bar-fill absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#22D3EE]"
                  style={{
                    left: `${leftPct}%`,
                    width: `${widthPct}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProposalFormulaCalculator() {
  const [w1, setW1] = useState("4.00");
  const [w2, setW2] = useState("4.48");
  const [controlVal, setControlVal] = useState("2.40");
  const [treatedVal, setTreatedVal] = useState("1.44");

  const parsedW1 = Number(w1);
  const parsedW2 = Number(w2);
  let addOnDisplay = "Enter valid masses (W₁ > 0)";
  try {
    if (w1 !== "" && w2 !== "") {
      addOnDisplay = `${calculateCoatingAddOn(parsedW1, parsedW2)}%`;
    }
  } catch {
    addOnDisplay = "Invalid input (W₁ > 0)";
  }

  const parsedCtrl = Number(controlVal);
  const parsedTrt = Number(treatedVal);
  let changeDisplay = "—";
  let reductionDisplay = "—";
  try {
    if (controlVal !== "" && treatedVal !== "") {
      changeDisplay = `${calculatePercentageChange(parsedCtrl, parsedTrt)}%`;
      reductionDisplay = `${calculatePercentageReduction(parsedCtrl, parsedTrt)}%`;
    }
  } catch {
    changeDisplay = "Control must be non-zero";
    reductionDisplay = "Control must be non-zero";
  }

  return (
    <div className="rounded-2xl border border-[#22D3EE]/30 bg-[#050B18]/85 p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Calculator className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
        <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-[#22D3EE]">
          Interactive Proposal Equation Workbench
        </h4>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#3B82F6]/20 bg-[#0E1A33]/65 p-4 space-y-3">
          <p className="text-xs font-semibold text-[#F1F5F9]">
            Coating Add-On Calculator (Section 11.3)
          </p>
          <div className="grid grid-cols-2 gap-3">
            <label htmlFor="calc-w1" className="space-y-1 text-xs text-[#94A3B8]">
              <span>W₁ Before (g)</span>
              <input
                id="calc-w1"
                name="calcW1"
                type="number"
                step="0.01"
                value={w1}
                onChange={(e) => setW1(e.target.value)}
                className="w-full rounded-lg border border-[#3B82F6]/30 bg-[#050B18] px-3 py-1.5 text-sm text-[#F1F5F9]"
              />
            </label>
            <label htmlFor="calc-w2" className="space-y-1 text-xs text-[#94A3B8]">
              <span>W₂ After (g)</span>
              <input
                id="calc-w2"
                name="calcW2"
                type="number"
                step="0.01"
                value={w2}
                onChange={(e) => setW2(e.target.value)}
                className="w-full rounded-lg border border-[#3B82F6]/30 bg-[#050B18] px-3 py-1.5 text-sm text-[#F1F5F9]"
              />
            </label>
          </div>
          <p className="text-sm text-[#94A3B8]">
            Coating add-on:{" "}
            <span className="font-mono font-bold text-[#22D3EE]">
              {addOnDisplay}
            </span>
          </p>
        </div>

        <div className="rounded-xl border border-[#3B82F6]/20 bg-[#0E1A33]/65 p-4 space-y-3">
          <p className="text-xs font-semibold text-[#F1F5F9]">
            Percentage Improvement Calculator (Section 14)
          </p>
          <div className="grid grid-cols-2 gap-3">
            <label htmlFor="calc-control" className="space-y-1 text-xs text-[#94A3B8]">
              <span>Control Value</span>
              <input
                id="calc-control"
                name="calcControl"
                type="number"
                step="0.01"
                value={controlVal}
                onChange={(e) => setControlVal(e.target.value)}
                className="w-full rounded-lg border border-[#3B82F6]/30 bg-[#050B18] px-3 py-1.5 text-sm text-[#F1F5F9]"
              />
            </label>
            <label htmlFor="calc-treated" className="space-y-1 text-xs text-[#94A3B8]">
              <span>Treated Value</span>
              <input
                id="calc-treated"
                name="calcTreated"
                type="number"
                step="0.01"
                value={treatedVal}
                onChange={(e) => setTreatedVal(e.target.value)}
                className="w-full rounded-lg border border-[#3B82F6]/30 bg-[#050B18] px-3 py-1.5 text-sm text-[#F1F5F9]"
              />
            </label>
          </div>
          <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-[#94A3B8]">
            <span>
              % Change:{" "}
              <strong className="font-mono text-[#22D3EE]">
                {changeDisplay}
              </strong>
            </span>
            <span>
              % Reduction:{" "}
              <strong className="font-mono text-[#22D3EE]">
                {reductionDisplay}
              </strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
