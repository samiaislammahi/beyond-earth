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

  return (
    <div id="layer-explorer" className="glass-card rounded-2xl p-5 sm:p-8 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#3B82F6]/20 pb-5">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Interactive Spacesuit Layer Explorer
          </span>
          <h3 className="font-display text-2xl font-bold text-[#F1F5F9]">
            Multilayer EVA Textile Architecture (Outer TMG → Inner LCVG)
          </h3>
          <p className="text-xs sm:text-sm text-[#94A3B8]">
            Select any protective layer below to inspect its material composition,
            reference thickness from the proposal schematics, and EVA function.
          </p>
        </div>

        {/* Zone Filter Pills */}
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter spacesuit zones">
          {(["All", "TMG (Outer)", "Pressure & Restraint", "LCVG (Inner)"] as const).map(
            (zone) => (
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
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  zoneFilter === zone
                    ? "bg-[#3B82F6] text-[#F1F5F9]"
                    : "border border-[#3B82F6]/25 bg-[#050B18]/70 text-[#94A3B8] hover:text-[#F1F5F9]"
                }`}
              >
                {zone}
              </button>
            )
          )}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Interactive Cross-Section Stack */}
        <div className="lg:col-span-6 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#94A3B8] px-1">
            <span>Outer Space / Lunar Regolith Interface</span>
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
                  whileHover={{ x: 4 }}
                  className={`w-full text-left rounded-xl border p-3.5 transition-all ${
                    isSelected
                      ? "border-[#22D3EE] bg-[#3B82F6]/20 shadow-[0_0_25px_-10px_rgba(34,211,238,0.65)]"
                      : "border-[#3B82F6]/20 bg-[#050B18]/75 hover:border-[#3B82F6]/45"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="h-7 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: layer.colorHex }}
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-widest text-[#22D3EE]">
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
                    <span className="text-xs font-mono text-[#94A3B8] shrink-0">
                      {isSelected ? "ACTIVE" : "INSPECT"}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#94A3B8] px-1">
            <span>Innermost Astronaut Skin-Contact Interface</span>
            <span>8-Layer Integrated Assembly</span>
          </div>
        </div>

        {/* Active Layer Detail & Cross-Section Vector Schematic */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-5">
          <div className="rounded-2xl border border-[#22D3EE]/30 bg-[#050B18]/85 p-5 sm:p-6 space-y-4">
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
              <h4 className="font-display text-xl font-bold text-[#F1F5F9]">
                {selectedLayer.name}
              </h4>
              <p className="mt-1 text-sm font-medium text-[#22D3EE]">
                Material: {selectedLayer.material}
              </p>
            </div>

            <div className="grid gap-3 pt-1">
              <div className="rounded-xl border border-[#3B82F6]/20 bg-[#0E1A33]/65 p-3.5">
                <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                  <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                  Primary Protective Role
                </p>
                <p className="text-sm leading-relaxed text-[#F1F5F9]">
                  {selectedLayer.primaryRole}
                </p>
              </div>
              <div className="rounded-xl border border-[#3B82F6]/20 bg-[#0E1A33]/65 p-3.5">
                <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
                  <ThermometerSnowflake className="h-3.5 w-3.5" aria-hidden="true" />
                  Engineering & Textile Context
                </p>
                <p className="text-sm leading-relaxed text-[#94A3B8]">
                  {selectedLayer.engineeringNotes}
                </p>
              </div>
            </div>

            {/* Clean Visual Thickness / Cross-Section Bar */}
            <div className="pt-2">
              <p className="mb-2 text-[11px] uppercase tracking-wider text-[#94A3B8]">
                Cross-Section Position Visualization (Outer Left → Inner Right)
              </p>
              <div className="flex h-6 w-full overflow-hidden rounded-lg border border-[#3B82F6]/30 bg-[#0E1A33]">
                {SPACESUIT_LAYERS.map((layer) => {
                  const active = layer.id === selectedLayer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedId(layer.id)}
                      title={layer.name}
                      aria-label={`Select ${layer.name}`}
                      className="h-full flex-1 transition-all border-r border-[#050B18]/60 last:border-r-0"
                      style={{
                        backgroundColor: layer.colorHex,
                        opacity: active ? 1 : 0.3,
                        transform: active ? "scaleY(1.1)" : "scaleY(1)",
                      }}
                    />
                  );
                })}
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
