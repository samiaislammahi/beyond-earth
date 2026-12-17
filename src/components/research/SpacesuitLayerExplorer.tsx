"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Layers, Shield, ThermometerSnowflake } from "lucide-react";
import {
  SPACESUIT_LAYERS,
  SUIT_SUBSYSTEM_CALLOUTS,
  type SpacesuitLayer,
} from "@/data/proposal";

type ZoneFilter = "All" | SpacesuitLayer["zone"];

export function SpacesuitLayerExplorer() {
  const [selectedId, setSelectedId] = useState<string>(SPACESUIT_LAYERS[0].id);
  const [zoneFilter, setZoneFilter] = useState<ZoneFilter>("All");

  const visibleLayers =
    zoneFilter === "All"
      ? SPACESUIT_LAYERS
      : SPACESUIT_LAYERS.filter((layer) => layer.zone === zoneFilter);

  const selectedLayer =
    SPACESUIT_LAYERS.find((layer) => layer.id === selectedId) ??
    SPACESUIT_LAYERS[0];

  function handleSelectFromDiagram(layerId: string) {
    setSelectedId(layerId);
    const layer = SPACESUIT_LAYERS.find((l) => l.id === layerId);
    if (layer && zoneFilter !== "All" && layer.zone !== zoneFilter) {
      setZoneFilter("All");
    }
  }

  return (
    <div
      id="layer-explorer"
      className="glass-card overflow-hidden rounded-2xl p-4 sm:p-8 space-y-6"
    >
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between border-b border-[#3B82F6]/20 pb-5">
        <div className="min-w-0 space-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
            <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Interactive Spacesuit Layer Explorer
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F1F5F9]">
            Multilayer EVA Textile Architecture (Outer TMG → Inner LCVG)
          </h3>
          <p className="text-xs sm:text-sm text-[#94A3B8]">
            Click any layer in the stack or interactive cross-section diagram
            below to inspect its material composition, reference thickness, and
            protective role.
          </p>
        </div>

        {/* Zone Filter Pills — single clean row on desktop, wrapping cleanly on mobile */}
        <div
          className="flex flex-wrap gap-1.5 shrink-0"
          role="group"
          aria-label="Filter spacesuit zones"
        >
          {(
            ["All", "TMG (Outer)", "Pressure & Restraint", "LCVG (Inner)"] as const
          ).map((zone) => (
            <button
              key={zone}
              type="button"
              onClick={() => {
                setZoneFilter(zone);
                const firstMatch =
                  zone === "All"
                    ? SPACESUIT_LAYERS[0]
                    : SPACESUIT_LAYERS.find((l) => l.zone === zone);
                if (firstMatch) setSelectedId(firstMatch.id);
              }}
              className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                zoneFilter === zone
                  ? "bg-[#3B82F6] text-[#F1F5F9]"
                  : "border border-[#3B82F6]/25 bg-[#050B18]/70 text-[#94A3B8] hover:text-[#F1F5F9]"
              }`}
            >
              {zone}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Interactive Layer List (min-w-0 prevents mobile grid overflow) */}
        <div className="min-w-0 lg:col-span-6 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-[#94A3B8] px-1">
            <span>Outermost Layer (Space / Lunar Dust)</span>
            <span>Click layer to inspect</span>
          </div>

          <div className="space-y-2">
            {visibleLayers.map((layer) => {
              const isSelected = layer.id === selectedLayer.id;
              return (
                <motion.button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedId(layer.id)}
                  whileHover={{ x: 3 }}
                  className={`w-full min-w-0 text-left rounded-xl border p-3 sm:p-3.5 transition-all ${
                    isSelected
                      ? "border-[#22D3EE] bg-[#3B82F6]/20 shadow-[0_0_25px_-10px_rgba(34,211,238,0.65)]"
                      : "border-[#3B82F6]/20 bg-[#050B18]/75 hover:border-[#3B82F6]/45"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2.5 min-w-0">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <span
                        className="h-7 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: layer.colorHex }}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#22D3EE] truncate">
                            L{layer.order} · {layer.zone}
                          </span>
                          {layer.thickness && (
                            <span className="hidden sm:inline-block rounded bg-[#0E1A33] px-1.5 py-0.5 text-[10px] text-[#94A3B8]">
                              {layer.thickness.split("(")[0].trim()}
                            </span>
                          )}
                        </div>
                        <p className="truncate font-display text-sm font-semibold text-[#F1F5F9]">
                          {layer.name}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] sm:text-xs font-mono text-[#94A3B8] shrink-0">
                      {isSelected ? "ACTIVE" : "INSPECT"}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-[#94A3B8] px-1">
            <span>Innermost Layer (Skin Contact)</span>
            <span>8-Layer Assembly</span>
          </div>
        </div>

        {/* Active Layer Detail & Interactive Exploded Isometric Schematic */}
        <div className="min-w-0 lg:col-span-6 flex flex-col justify-between gap-5">
          {/* Interactive Exploded Isometric Vector Diagram (Proposal pp. 9 & 11) */}
          <div className="rounded-2xl border border-[#3B82F6]/25 bg-[#050B18]/90 p-3.5 sm:p-4 space-y-2 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-[#22D3EE]">
              <span>Interactive Exploded Cross-Section</span>
              <span className="text-[#94A3B8]">Click stratum plane</span>
            </div>
            <svg
              viewBox="0 0 510 225"
              className="w-full max-w-full h-auto"
              role="img"
              aria-label="Interactive exploded spacesuit textile layer diagram"
            >
              {[
                {
                  id: "tmg-cover",
                  y: 18,
                  label: "Orthofabric (0.56 mm)",
                  fill: "#F1F5F9",
                },
                {
                  id: "tmg-insulation",
                  y: 44,
                  label: "7 Layers Aluminized Mylar (0.42 mm)",
                  fill: "#22D3EE",
                },
                {
                  id: "tmg-liner",
                  y: 70,
                  label: "TMG Liner / STF-Kevlar 1148 (0.25 mm)",
                  fill: "#60A5FA",
                },
                {
                  id: "restraint-layer",
                  y: 96,
                  label: "Dacron Restraint Layer",
                  fill: "#3B82F6",
                },
                {
                  id: "pressure-bladder",
                  y: 122,
                  label: "Urethane-Coated Nylon Bladder (0.32 mm)",
                  fill: "#818CF8",
                },
                {
                  id: "lcvg-outer",
                  y: 148,
                  label: "LCVG Outer (Nylon / Spandex)",
                  fill: "#38BDF8",
                },
                {
                  id: "lcvg-tubing",
                  y: 174,
                  label: "LCVG Water Cooling Tubing",
                  fill: "#06B6D4",
                },
                {
                  id: "lcvg-liner",
                  y: 200,
                  label: "LCVG Liner (Nylon Tricot)",
                  fill: "#94A3B8",
                },
              ].map((plane) => {
                const active = selectedLayer.id === plane.id;
                return (
                  <g
                    key={plane.id}
                    onClick={() => handleSelectFromDiagram(plane.id)}
                    className="cursor-pointer"
                  >
                    <polygon
                      points={`18,${plane.y} 148,${plane.y - 11} 190,${plane.y + 4} 60,${plane.y + 15}`}
                      fill={plane.fill}
                      fillOpacity={active ? 0.55 : 0.16}
                      stroke={active ? "#22D3EE" : plane.fill}
                      strokeWidth={active ? 2.2 : 1.1}
                    />
                    <line
                      x1="178"
                      y1={plane.y}
                      x2="212"
                      y2={plane.y}
                      stroke={active ? "#22D3EE" : "#475569"}
                      strokeWidth="1"
                      strokeDasharray={active ? undefined : "2 2"}
                    />
                    <text
                      x="218"
                      y={plane.y + 4}
                      fill={active ? "#22D3EE" : "#94A3B8"}
                      fontSize="11"
                      fontWeight={active ? "700" : "500"}
                    >
                      {plane.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="rounded-2xl border border-[#22D3EE]/30 bg-[#050B18]/85 p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-[#3B82F6]/35 bg-[#0E1A33] px-3 py-1 text-xs font-semibold text-[#22D3EE]">
                Layer {selectedLayer.order} of 8 · {selectedLayer.zone}
              </span>
              {selectedLayer.thickness && (
                <span className="text-xs font-mono text-[#F1F5F9]">
                  {selectedLayer.thickness}
                </span>
              )}
            </div>

            <div>
              <h4 className="font-display text-lg sm:text-xl font-bold text-[#F1F5F9]">
                {selectedLayer.name}
              </h4>
              <p className="mt-1 text-xs sm:text-sm font-medium text-[#22D3EE]">
                Material: {selectedLayer.material}
              </p>
            </div>

            <div className="grid gap-3 pt-1">
              <div className="rounded-xl border border-[#3B82F6]/20 bg-[#0E1A33]/65 p-3.5">
                <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                  <Shield className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Primary Protective Role
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-[#F1F5F9]">
                  {selectedLayer.primaryRole}
                </p>
              </div>
              <div className="rounded-xl border border-[#3B82F6]/20 bg-[#0E1A33]/65 p-3.5">
                <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
                  <ThermometerSnowflake
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  Engineering &amp; Textile Context
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
                  {selectedLayer.engineeringNotes}
                </p>
              </div>
            </div>
          </div>

          {/* EVA Suit Subsystem Map (from PDF p.28 schematic labels) */}
          <div className="rounded-2xl border border-[#3B82F6]/20 bg-[#0E1A33]/55 p-4 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
              Integrated EVA Suit Subsystems (Reference Schematic Labels)
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUIT_SUBSYSTEM_CALLOUTS.map((label) => (
                <span
                  key={label}
                  className="rounded-md border border-[#3B82F6]/25 bg-[#050B18]/75 px-2.5 py-1 text-[11px] text-[#94A3B8]"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
