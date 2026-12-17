"use client";

import { useState } from "react";
import { CheckCircle2, Flame, Microscope, Shield } from "lucide-react";
import { FIBER_PROFILES, type FiberProfile } from "@/data/learning-lab";

function FiberCrossSectionSvg({ fiber }: { fiber: FiberProfile }) {
  const stroke = fiber.accentColor;

  switch (fiber.id) {
    case "acetate":
      return (
        <svg viewBox="0 0 180 180" className="h-44 w-44" aria-label="Acetate lobed cross-section">
          <g fill={`${stroke}22`} stroke={stroke} strokeWidth="2.5">
            <path d="M90 38 C108 32,126 48,118 66 C136 72,138 96,120 106 C128 124,108 142,92 132 C76 144,54 132,62 112 C42 106,42 82,60 72 C52 52,72 34,90 38 Z" />
            <path d="M52 52 C62 48,68 58,64 68" fill="none" opacity="0.4" />
          </g>
        </svg>
      );
    case "cotton":
      return (
        <svg viewBox="0 0 180 180" className="h-44 w-44" aria-label="Cotton kidney-bean cross-section with lumen">
          <g fill={`${stroke}22`} stroke={stroke} strokeWidth="2.5">
            <path d="M40 72 C32 45,78 36,114 54 C146 70,150 112,122 128 C98 142,74 114,56 118 C40 120,44 90,40 72 Z" />
            <path d="M64 78 C78 72,102 82,114 96 C98 100,76 92,64 78 Z" fill="#050B18" />
          </g>
        </svg>
      );
    case "nylon":
      return (
        <svg viewBox="0 0 180 180" className="h-44 w-44" aria-label="Nylon trilobal cross-section">
          <g fill={`${stroke}22`} stroke={stroke} strokeWidth="2.5">
            <path d="M90 34 C104 34,106 62,116 74 C134 78,150 96,140 110 C130 124,106 112,92 112 C78 112,50 126,40 110 C30 94,48 76,66 72 C76 60,76 34,90 34 Z" />
            <circle cx="90" cy="88" r="3.5" fill={stroke} opacity="0.6" />
          </g>
        </svg>
      );
    case "polyester":
      return (
        <svg viewBox="0 0 180 180" className="h-44 w-44" aria-label="Polyester circular cross-section">
          <g fill={`${stroke}22`} stroke={stroke} strokeWidth="2.5">
            <circle cx="66" cy="68" r="24" />
            <circle cx="118" cy="72" r="24" />
            <circle cx="92" cy="116" r="24" />
            <circle cx="62" cy="64" r="2" fill={stroke} />
            <circle cx="122" cy="75" r="2" fill={stroke} />
            <circle cx="88" cy="112" r="2" fill={stroke} />
          </g>
        </svg>
      );
    case "rayon":
      return (
        <svg viewBox="0 0 180 180" className="h-44 w-44" aria-label="Rayon serrated cross-section">
          <g fill={`${stroke}22`} stroke={stroke} strokeWidth="2.2">
            <path d="M90 36 L100 50 L114 42 L116 58 L134 58 L126 74 L142 84 L128 96 L138 112 L120 116 L122 134 L104 128 L94 142 L82 128 L66 136 L66 118 L48 116 L56 98 L40 88 L56 76 L46 60 L64 60 L66 44 L80 50 Z" />
          </g>
        </svg>
      );
    case "silk":
      return (
        <svg viewBox="0 0 180 180" className="h-44 w-44" aria-label="Silk rounded triangular cross-section">
          <g fill={`${stroke}22`} stroke={stroke} strokeWidth="2.5">
            <path d="M74 44 C88 42,118 82,110 98 C102 114,48 114,42 96 C36 78,60 46,74 44 Z" />
            <path d="M120 68 C134 66,154 102,146 118 C138 134,94 134,88 116 C82 98,106 70,120 68 Z" />
          </g>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 180" className="h-44 w-44" aria-label="Aramid high-modulus filament cross-section">
          <g fill={`${stroke}22`} stroke={stroke} strokeWidth="2.5">
            <circle cx="90" cy="90" r="46" />
            <circle cx="90" cy="90" r="32" strokeDasharray="4 4" />
            <circle cx="90" cy="90" r="14" fill={`${stroke}44`} />
          </g>
        </svg>
      );
  }
}

export function FiberMorphologyLab() {
  const [selectedId, setSelectedId] = useState(FIBER_PROFILES[0].id);
  const [guessResult, setGuessResult] = useState<string | null>(null);
  const selected =
    FIBER_PROFILES.find((f) => f.id === selectedId) ?? FIBER_PROFILES[0];

  return (
    <div className="space-y-8">
      <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#3B82F6]/20 pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
              <Microscope className="h-3.5 w-3.5" aria-hidden="true" />
              Interactive Fiber Microscopy Atlas
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#F1F5F9]">
              Cross-Sectional Morphology & Space Textile Comparison
            </h2>
          </div>
          <span className="rounded-full border border-[#3B82F6]/30 bg-[#050B18] px-3 py-1 text-xs text-[#94A3B8]">
            {selected.category}
          </span>
        </div>

        {/* Fiber Selector Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select fiber specimen">
          {FIBER_PROFILES.map((fiber) => {
            const active = fiber.id === selected.id;
            return (
              <button
                key={fiber.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(fiber.id)}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                  active
                    ? "bg-[#3B82F6] text-[#F1F5F9] shadow-[0_0_20px_-6px_rgba(34,211,238,0.65)]"
                    : "border border-[#3B82F6]/25 bg-[#050B18]/80 text-[#94A3B8] hover:text-[#F1F5F9]"
                }`}
              >
                {fiber.name}
              </button>
            );
          })}
        </div>

        {/* Specimen Viewer */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-2xl border border-[#22D3EE]/30 bg-[#050B18]/90 p-6 space-y-3">
            <div className="relative flex items-center justify-center rounded-full border border-[#3B82F6]/25 bg-[#0E1A33]/60 p-4">
              <FiberCrossSectionSvg fiber={selected} />
            </div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#22D3EE]">
              Optical Cross-Section · {selected.name}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-display text-2xl font-bold text-[#F1F5F9]">
              {selected.name}
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#3B82F6]/20 bg-[#050B18]/75 p-4 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                  Cross-Section Geometry
                </p>
                <p className="text-sm text-[#F1F5F9]">
                  {selected.crossSectionShape}
                </p>
              </div>
              <div className="rounded-xl border border-[#3B82F6]/20 bg-[#050B18]/75 p-4 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                  Longitudinal View
                </p>
                <p className="text-sm text-[#F1F5F9]">
                  {selected.longitudinalAppearance}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#3B82F6]/20 bg-[#050B18]/75 p-4 space-y-1.5">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                Space & Textile Engineering Relevance
              </p>
              <p className="text-sm leading-relaxed text-[#F1F5F9]">
                {selected.spaceRelevance}
              </p>
              <p className="text-xs text-[#94A3B8]">
                Key Properties: {selected.keyProperties}
              </p>
            </div>

            <div className="rounded-xl border border-[#3B82F6]/20 bg-[#050B18]/75 p-4 flex items-start gap-2.5">
              <Flame
                className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                aria-hidden="true"
              />
              <div className="text-xs sm:text-sm text-[#94A3B8]">
                <strong className="text-[#F1F5F9]">Burn Behavior: </strong>
                {selected.burnBehavior}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Diagnostic Check */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
          Quick Identification Check
        </p>
        <p className="font-display text-lg font-bold text-[#F1F5F9]">
          Which fiber displays a serrated cross-section under microscopy?
        </p>
        <div className="flex flex-wrap gap-2.5">
          {["Polyester", "Rayon (Viscose)", "Silk", "Aramid"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() =>
                setGuessResult(
                  option === "Rayon (Viscose)"
                    ? "Correct! Viscose rayon exhibits a serrated cross-section due to coagulation skin collapse during wet spinning."
                    : `Not quite — ${option} does not have a serrated profile. Inspect Rayon above!`
                )
              }
              className="btn-secondary rounded-xl px-4 py-2 text-xs sm:text-sm font-medium"
            >
              {option}
            </button>
          ))}
        </div>
        {guessResult && (
          <p className="flex items-center gap-2 text-sm text-[#22D3EE]">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{guessResult}</span>
          </p>
        )}
      </div>
    </div>
  );
}
