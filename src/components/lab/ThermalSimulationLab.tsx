"use client";

import { useState } from "react";
import { AlertCircle, Flame, Layers, Snowflake } from "lucide-react";
import { simulateThermalInsulation } from "@/lib/calculations";

export function ThermalSimulationLab() {
  const [environment, setEnvironment] = useState<
    "earth" | "leo_vacuum" | "lunar_night"
  >("lunar_night");
  const [thicknessMm, setThicknessMm] = useState(2.2);
  const [trappedAirRatio, setTrappedAirRatio] = useState(0.65);
  const [mliLayers, setMliLayers] = useState(7);

  const result = simulateThermalInsulation({
    environment,
    thicknessMm,
    trappedAirRatio,
    mliLayers,
  });

  const heatArrowScale = Math.max(
    0.35,
    Math.min(1.15, result.estimatedHeatFluxWPerM2 / 180)
  );

  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3B82F6]/20 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
            <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
            Educational Thermal Transfer Simulation
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#F1F5F9]">
            Trapped Air vs. Multi-Layered Insulation (MLI) Heat Flux Model
          </h2>
        </div>
        <span className="rounded-full border border-[#22D3EE]/35 bg-[#050B18] px-3 py-1 text-[11px] font-semibold text-[#22D3EE]">
          EDUCATIONAL SIMULATION
        </span>
      </div>

      <div className="flex items-start gap-2.5 rounded-xl border border-[#3B82F6]/25 bg-[#050B18]/80 p-3.5 text-xs text-[#94A3B8]">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
        <p>
          Educational Simulation Notice: This interactive model illustrates
          conductive, convective (trapped air), and radiative (aluminized Mylar
          MLI) heat-loss trends. As noted in Section 12.4, a single textile
          layer cannot represent full multilayer spacesuit qualification.
        </p>
      </div>

      {/* Interactive Clothing Insulation Air-Trapping Schematic (PDF p.28 concept) */}
      <div className="rounded-2xl border border-[#3B82F6]/25 bg-[#050B18]/90 p-4 sm:p-5 space-y-2">
        <div className="flex items-center justify-between text-xs uppercase tracking-wider text-[#22D3EE]">
          <span>Clothing Insulation Mechanism — Trapped Air & Reflective Shields</span>
          <span className="text-[#94A3B8] font-mono">
            Flux: {result.estimatedHeatFluxWPerM2} W/m²
          </span>
        </div>
        <svg
          viewBox="0 0 600 185"
          className="w-full h-auto"
          role="img"
          aria-label="Clothing insulation diagram showing fabric trapping air pockets and reducing heat loss"
        >
          {/* Left Cold Arrows */}
          <text x="58" y="34" fill="#3B82F6" fontSize="13" fontWeight="700" textAnchor="middle">
            COLD
          </text>
          <path d="M155 68 L85 68 L98 56 M85 68 L98 80" stroke="#3B82F6" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M155 112 L75 112 L88 100 M75 112 L88 124" stroke="#3B82F6" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />

          {/* Central Magnified Fiber Matrix Circle */}
          <circle cx="300" cy="92" r="70" fill="#0E1A33" stroke="#22D3EE" strokeWidth="2.5" />
          {/* Woven fiber strands */}
          <path d="M238 96 Q270 72 300 96 T362 96" stroke="#D97706" strokeWidth="8" fill="none" strokeLinecap="round" opacity="0.85" />
          <path d="M240 112 Q272 88 302 112 T360 112" stroke="#B45309" strokeWidth="8" fill="none" strokeLinecap="round" opacity="0.85" />
          <path d="M246 128 Q276 106 304 128 T354 128" stroke="#92400E" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.85" />

          {/* Trapped Air Pockets scaling with trappedAirRatio */}
          {[
            { cx: 274, cy: 58, r: 14 },
            { cx: 318, cy: 52, r: 13 },
            { cx: 300, cy: 76, r: 12 },
          ].map((b, i) => (
            <g key={i} opacity={0.35 + trappedAirRatio * 0.65}>
              <circle cx={b.cx} cy={b.cy} r={b.r} fill="#22D3EE" fillOpacity="0.18" stroke="#22D3EE" strokeWidth="1.4" />
              <text x={b.cx} y={b.cy + 3} fill="#F1F5F9" fontSize="8.5" fontWeight="600" textAnchor="middle">
                Air
              </text>
            </g>
          ))}

          <text x="300" y="177" fill="#94A3B8" fontSize="11" fontWeight="600" textAnchor="middle">
            Fabric trapping air &amp; {mliLayers} MLI shields, reducing heat loss
          </text>

          {/* Right Heat Loss Arrows scaling inversely with insulation */}
          <text x="526" y="34" fill="#F87171" fontSize="13" fontWeight="700" textAnchor="middle">
            HEAT LOSS
          </text>
          <g opacity={0.35 + heatArrowScale * 0.55}>
            <path d="M445 68 L525 68 L512 56 M525 68 L512 80" stroke="#F87171" strokeWidth={2 + heatArrowScale * 2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M445 112 L515 112 L502 100 M515 112 L502 124" stroke="#F87171" strokeWidth={2 + heatArrowScale * 2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="lg:col-span-6 space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
              Operating Environment
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "earth" as const, label: "Earth Cold Air" },
                { id: "leo_vacuum" as const, label: "LEO Vacuum" },
                { id: "lunar_night" as const, label: "Lunar Night" },
              ].map((env) => (
                <button
                  key={env.id}
                  type="button"
                  onClick={() => setEnvironment(env.id)}
                  className={`rounded-xl px-3 py-2.5 text-xs font-semibold transition-all ${
                    environment === env.id
                      ? "bg-[#3B82F6] text-[#F1F5F9]"
                      : "border border-[#3B82F6]/25 bg-[#050B18] text-[#94A3B8] hover:text-[#F1F5F9]"
                  }`}
                >
                  {env.label}
                </button>
              ))}
            </div>
          </div>

          <label htmlFor="thermal-thickness" className="block space-y-1.5">
            <div className="flex justify-between text-xs sm:text-sm">
              <span className="text-[#F1F5F9]">Textile Assembly Thickness</span>
              <span className="font-mono text-[#22D3EE]">{thicknessMm.toFixed(1)} mm</span>
            </div>
            <input
              id="thermal-thickness"
              name="thicknessMm"
              type="range"
              min="0.5"
              max="6.0"
              step="0.1"
              value={thicknessMm}
              onChange={(e) => setThicknessMm(Number(e.target.value))}
              className="w-full accent-[#22D3EE]"
            />
          </label>

          <label htmlFor="thermal-air-ratio" className="block space-y-1.5">
            <div className="flex justify-between text-xs sm:text-sm">
              <span className="text-[#F1F5F9]">Porosity / Trapped Gas Volume</span>
              <span className="font-mono text-[#22D3EE]">{Math.round(trappedAirRatio * 100)}%</span>
            </div>
            <input
              id="thermal-air-ratio"
              name="trappedAirRatio"
              type="range"
              min="0.15"
              max="0.9"
              step="0.05"
              value={trappedAirRatio}
              onChange={(e) => setTrappedAirRatio(Number(e.target.value))}
              className="w-full accent-[#22D3EE]"
            />
          </label>

          <label htmlFor="thermal-mli-layers" className="block space-y-1.5">
            <div className="flex justify-between text-xs sm:text-sm">
              <span className="text-[#F1F5F9]">Aluminized Mylar MLI Shields</span>
              <span className="font-mono text-[#22D3EE]">{mliLayers} layers</span>
            </div>
            <input
              id="thermal-mli-layers"
              name="mliLayers"
              type="range"
              min="0"
              max="12"
              step="1"
              value={mliLayers}
              onChange={(e) => setMliLayers(Number(e.target.value))}
              className="w-full accent-[#22D3EE]"
            />
          </label>
        </div>

        {/* Live Telemetry Visualization */}
        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#3B82F6]/25 bg-[#050B18]/85 p-4 space-y-1">
              <p className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                Simulated Thermal Resistance
              </p>
              <p className="font-mono text-2xl font-bold text-[#22D3EE]">
                {result.effectiveRValue} m²·K/W
              </p>
            </div>
            <div className="rounded-2xl border border-[#3B82F6]/25 bg-[#050B18]/85 p-4 space-y-1">
              <p className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                Estimated Heat Loss Flux
              </p>
              <p className="font-mono text-2xl font-bold text-[#F1F5F9]">
                {result.estimatedHeatFluxWPerM2} W/m²
              </p>
            </div>
            <div className="rounded-2xl border border-[#3B82F6]/25 bg-[#050B18]/85 p-4 space-y-1">
              <p className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                Radiative Heat Block (MLI)
              </p>
              <p className="font-mono text-2xl font-bold text-[#22D3EE]">
                {result.radiationReductionPct}%
              </p>
            </div>
            <div className="rounded-2xl border border-[#3B82F6]/25 bg-[#050B18]/85 p-4 space-y-1">
              <p className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                Trapped Insulation Fraction
              </p>
              <p className="font-mono text-2xl font-bold text-[#F1F5F9]">
                {result.trappedAirFraction}%
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#3B82F6]/25 bg-[#050B18]/85 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-[#94A3B8]">
              <span className="inline-flex items-center gap-1.5 text-[#3B82F6]">
                <Snowflake className="h-3.5 w-3.5" /> External Cold Sink
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#22D3EE]">
                <Layers className="h-3.5 w-3.5" /> {mliLayers} MLI Shields
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#F1F5F9]">
                <Flame className="h-3.5 w-3.5" /> Suit Interior
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-[#0E1A33]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] via-[#22D3EE] to-[#F1F5F9] transition-all duration-300"
                style={{
                  width: `${Math.min(
                    100,
                    Math.max(8, 100 - result.estimatedHeatFluxWPerM2 * 0.28)
                  )}%`,
                }}
              />
            </div>
            <p className="text-xs text-[#94A3B8]">
              {environment === "earth"
                ? "In Earth atmosphere, fibrous weaves trap still air pockets to slow conduction & convection."
                : "In orbital/lunar vacuum, convective air disappears; multi-layer reflective Mylar dominates thermal retention."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
