"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Beaker,
  CheckCircle2,
  ClipboardCheck,
  Database,
  Plus,
  ShieldAlert,
  Sliders,
  Trash2,
} from "lucide-react";
import {
  calculateCoatingAddOn,
  simulateCoatingTradeOff,
  type SubstrateKey,
  type TreatmentKey,
} from "@/lib/calculations";
import { LAB_PROTOCOLS } from "@/data/learning-lab";
import { createClient } from "@/lib/supabase/client";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { labObservationSchema } from "@/lib/validations";

interface ObservationEntry {
  id: string;
  substrate: string;
  treatment: string;
  w1Grams: number;
  w2Grams: number;
  addOnPercent: number;
  notes: string;
  persisted: boolean;
}

const SUBSTRATE_LABELS: Record<SubstrateKey, string> = {
  aramid: "S1 · Aramid Fabric",
  polyester: "S2 · High-Tenacity Polyester",
  nylon: "S3 · High-Tenacity Nylon",
};

const TREATMENT_LABELS: Record<TreatmentKey, string> = {
  untreated: "G1 · Untreated Control",
  pu: "G2 · Water-Based PU Coating",
  silicone: "G3 · Silicone Coating",
  antistatic: "G4 · Antistatic Finish",
  combined: "G5 · Combined Polymer + Antistatic",
};

export function CoatingExperimentZone() {
  const [substrate, setSubstrate] = useState<SubstrateKey>("aramid");
  const [treatment, setTreatment] = useState<TreatmentKey>("combined");
  const [addOn, setAddOn] = useState<number>(12);

  // Digital observation table state
  const [observations, setObservations] = useState<ObservationEntry[]>([]);
  const [w1Input, setW1Input] = useState("4.00");
  const [w2Input, setW2Input] = useState("4.48");
  const [obsNotes, setObsNotes] = useState("");
  const [obsFeedback, setObsFeedback] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  // Instant quiz inside simulator
  const [instantAnswer, setInstantAnswer] = useState<number | null>(null);

  // Active real lab protocol tab
  const [activeProtocolId, setActiveProtocolId] = useState(LAB_PROTOCOLS[0].id);

  const supabaseConfigured = getSupabaseConfig().configured;

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;
    let active = true;

    async function syncObservations() {
      if (!supabase) return;
      const { data } = await supabase.auth.getUser();
      const uid = data.user?.id ?? null;
      if (!active) return;
      setUserId(uid);
      if (uid) {
        const { data: rows } = await supabase
          .from("lab_observations")
          .select("id, substrate, treatment, w1_grams, w2_grams, add_on_percent, notes")
          .eq("experiment_slug", "coating-tradeoff")
          .order("created_at", { ascending: false })
          .limit(10);

        if (active && rows) {
          setObservations(
            rows.map((r) => ({
              id: r.id,
              substrate: r.substrate,
              treatment: r.treatment,
              w1Grams: Number(r.w1_grams),
              w2Grams: Number(r.w2_grams),
              addOnPercent: Number(r.add_on_percent),
              notes: r.notes ?? "",
              persisted: true,
            }))
          );
        }
      } else {
        setObservations((prev) => prev.filter((item) => !item.persisted));
      }
    }

    syncObservations();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      syncObservations();
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleDeleteObservation(entry: ObservationEntry) {
    if (entry.persisted) {
      const supabase = createClient();
      if (supabase && userId) {
        const { error } = await supabase
          .from("lab_observations")
          .delete()
          .eq("id", entry.id);
        if (error) {
          setObsFeedback("Could not delete observation row. Please try again.");
          return;
        }
      }
    }
    setObservations((prev) => prev.filter((item) => item.id !== entry.id));
  }

  const sim = simulateCoatingTradeOff(substrate, treatment, addOn);

  async function handleAddObservation(e: React.FormEvent) {
    e.preventDefault();
    setObsFeedback(null);

    const parsed = labObservationSchema.safeParse({
      experimentSlug: "coating-tradeoff",
      substrate: SUBSTRATE_LABELS[substrate],
      treatment: TREATMENT_LABELS[treatment],
      w1Grams: Number(w1Input),
      w2Grams: Number(w2Input),
      notes: obsNotes,
    });

    if (!parsed.success) {
      setObsFeedback(parsed.error.issues[0]?.message ?? "Invalid values.");
      return;
    }

    const computedAddOn = calculateCoatingAddOn(
      parsed.data.w1Grams,
      parsed.data.w2Grams
    );

    const supabase = createClient();
    if (supabase && userId) {
      const { data: inserted, error } = await supabase
        .from("lab_observations")
        .insert({
          user_id: userId,
          experiment_slug: "coating-tradeoff",
          substrate: parsed.data.substrate,
          treatment: parsed.data.treatment,
          w1_grams: parsed.data.w1Grams,
          w2_grams: parsed.data.w2Grams,
          add_on_percent: computedAddOn,
          notes: parsed.data.notes,
        })
        .select("id")
        .single();

      if (error) {
        setObsFeedback("Could not save observation to database. Please try again.");
        return;
      }

      setObservations((prev) => [
        {
          id: inserted.id,
          substrate: parsed.data.substrate,
          treatment: parsed.data.treatment,
          w1Grams: parsed.data.w1Grams,
          w2Grams: parsed.data.w2Grams,
          addOnPercent: computedAddOn,
          notes: parsed.data.notes,
          persisted: true,
        },
        ...prev,
      ]);
      setObsFeedback("Observation saved to your Supabase lab notebook.");
    } else {
      setObservations((prev) => [
        {
          id: `local-${Date.now()}`,
          substrate: parsed.data.substrate,
          treatment: parsed.data.treatment,
          w1Grams: parsed.data.w1Grams,
          w2Grams: parsed.data.w2Grams,
          addOnPercent: computedAddOn,
          notes: parsed.data.notes,
          persisted: false,
        },
        ...prev,
      ]);
      setObsFeedback(
        supabaseConfigured
          ? "Logged in current session (sign in to save permanently to Supabase)."
          : "Logged in session preview table."
      );
    }
    setObsNotes("");
  }

  const activeProtocol =
    LAB_PROTOCOLS.find((p) => p.id === activeProtocolId) ?? LAB_PROTOCOLS[0];

  const simMetrics = [
    { label: "Tensile Strength Index", value: sim.tensileIndex },
    { label: "Abrasion Resistance Index", value: sim.abrasionIndex },
    { label: "Dust Rejection Index", value: sim.dustRejectionIndex },
    { label: "Bending Flexibility Index", value: sim.flexibilityIndex },
    { label: "Thermal Resistance Index", value: sim.thermalResistanceIndex },
    { label: "Antistatic Dissipation Score", value: sim.antistaticScore },
  ];

  return (
    <div className="space-y-12">
      {/* A. Online Experiment */}
      <section className="glass-card rounded-2xl p-6 sm:p-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3B82F6]/20 pb-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
              <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
              3A. Online Experiment — Interactive Simulator
            </span>
            <h3 className="font-display text-2xl font-bold text-[#F1F5F9]">
              Surface Coating vs. Flexibility Virtual Testing Workbench
            </h3>
          </div>
          <span className="rounded-full border border-[#22D3EE]/35 bg-[#050B18] px-3 py-1 text-[11px] font-semibold text-[#22D3EE]">
            EDUCATIONAL SIMULATION
          </span>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl border border-[#3B82F6]/30 bg-[#050B18]/85 p-3.5 text-xs text-[#94A3B8]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
          <p>
            Explicitly labelled <strong>Educational Simulation</strong>: Indices
            below illustrate theoretical engineering trade-offs (Sections 4 &
            16) for learning purposes and are not experimental laboratory data.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                1. Select Textile Substrate
              </p>
              <div className="grid gap-2">
                {(Object.keys(SUBSTRATE_LABELS) as SubstrateKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSubstrate(key)}
                    className={`rounded-xl px-4 py-2.5 text-left text-xs sm:text-sm font-medium transition-all ${
                      substrate === key
                        ? "bg-[#3B82F6] text-[#F1F5F9]"
                        : "border border-[#3B82F6]/25 bg-[#050B18]/80 text-[#94A3B8] hover:text-[#F1F5F9]"
                    }`}
                  >
                    {SUBSTRATE_LABELS[key]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                2. Select Surface Treatment Group
              </p>
              <div className="grid gap-2">
                {(Object.keys(TREATMENT_LABELS) as TreatmentKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTreatment(key)}
                    className={`rounded-xl px-4 py-2.5 text-left text-xs sm:text-sm font-medium transition-all ${
                      treatment === key
                        ? "border-[#22D3EE] bg-[#3B82F6]/25 text-[#F1F5F9] border"
                        : "border border-[#3B82F6]/25 bg-[#050B18]/80 text-[#94A3B8] hover:text-[#F1F5F9]"
                    }`}
                  >
                    {TREATMENT_LABELS[key]}
                  </button>
                ))}
              </div>
            </div>

            <label htmlFor="sim-coating-addon" className="block space-y-2">
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="font-semibold text-[#F1F5F9]">
                  3. Simulated Coating Dry Add-On (%)
                </span>
                <span className="font-mono font-bold text-[#22D3EE]">
                  {treatment === "untreated" ? "0%" : `${addOn}%`}
                </span>
              </div>
              <input
                id="sim-coating-addon"
                name="simCoatingAddOn"
                type="range"
                min="2"
                max="30"
                step="1"
                disabled={treatment === "untreated"}
                value={treatment === "untreated" ? 0 : addOn}
                onChange={(e) => setAddOn(Number(e.target.value))}
                className="w-full accent-[#22D3EE] disabled:opacity-40"
              />
            </label>
          </div>

          {/* Virtual Testing Readouts */}
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-2xl border border-[#3B82F6]/25 bg-[#050B18]/85 p-5 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                Virtual Material Testing Profile (Relative Educational Indices)
              </p>
              <div className="space-y-3">
                {simMetrics.map((m) => (
                  <div key={m.label} className="space-y-1">
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span className="text-[#F1F5F9]">{m.label}</span>
                      <span className="font-mono font-bold text-[#22D3EE]">
                        {m.value}/100
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#0E1A33]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] transition-all duration-300"
                        style={{ width: `${m.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-[#3B82F6]/20 bg-[#0E1A33]/70 p-3.5 text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
                <strong className="text-[#F1F5F9]">Trade-off Interpretation: </strong>
                {sim.tradeOffSummary}
              </div>
            </div>

            {/* Instant Quiz inside Online Experiment */}
            <div className="rounded-2xl border border-[#3B82F6]/25 bg-[#050B18]/85 p-5 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                Instant Simulator Quiz
              </p>
              <p className="text-sm font-medium text-[#F1F5F9]">
                If increasing a PU coating add-on lowers surface dust adhesion
                but sharply decreases the Bending Flexibility Index above, which
                hypothesis does that illustrate?
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "H3 & H4 — Coating add-on influences flexibility & balance",
                  "Only tensile strength ever matters",
                  "Untreated cotton outperforms coated aramid everywhere",
                ].map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setInstantAnswer(idx)}
                    className={`rounded-xl px-3.5 py-2 text-xs text-left transition-colors ${
                      instantAnswer === idx
                        ? "bg-[#3B82F6] text-[#F1F5F9]"
                        : "border border-[#3B82F6]/25 bg-[#0E1A33] text-[#94A3B8] hover:text-[#F1F5F9]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {instantAnswer !== null && (
                <p className="text-xs text-[#22D3EE]">
                  {instantAnswer === 0
                    ? "Correct! Hypotheses H3 & H4 highlight that coating add-on affects flexibility and the optimal choice balances multiple properties."
                    : "Review Section 4 & Section 8: protective performance and textile flexibility must be balanced experimentally."}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Digital Observation Table */}
        <div className="border-t border-[#3B82F6]/20 pt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="font-display text-lg font-bold text-[#F1F5F9]">
                Digital Observation Table — Gravimetric Add-On Calculator
              </h4>
              <p className="text-xs text-[#94A3B8]">
                Log specimen dry masses (W₁, W₂) for the selected{" "}
                <strong className="text-[#F1F5F9]">{SUBSTRATE_LABELS[substrate]}</strong>{" "}
                & <strong className="text-[#F1F5F9]">{TREATMENT_LABELS[treatment]}</strong>.
              </p>
            </div>
            {!userId && (
              <Link
                href="/auth?next=/virtual-lab"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#22D3EE] hover:underline"
              >
                <Database className="h-3.5 w-3.5" aria-hidden="true" />
                Sign in to persist rows to Supabase
              </Link>
            )}
          </div>

          <form
            onSubmit={handleAddObservation}
            className="grid gap-3 sm:grid-cols-4 items-end"
          >
            <label htmlFor="obs-w1" className="space-y-1 text-xs text-[#94A3B8]">
              <span>Dry Mass Before W₁ (g)</span>
              <input
                id="obs-w1"
                name="obsW1"
                type="number"
                step="0.001"
                required
                value={w1Input}
                onChange={(e) => setW1Input(e.target.value)}
                className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3 py-2 text-sm text-[#F1F5F9]"
              />
            </label>
            <label htmlFor="obs-w2" className="space-y-1 text-xs text-[#94A3B8]">
              <span>Dry Mass After W₂ (g)</span>
              <input
                id="obs-w2"
                name="obsW2"
                type="number"
                step="0.001"
                required
                value={w2Input}
                onChange={(e) => setW2Input(e.target.value)}
                className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3 py-2 text-sm text-[#F1F5F9]"
              />
            </label>
            <label htmlFor="obs-notes" className="space-y-1 text-xs text-[#94A3B8]">
              <span>Observation Notes</span>
              <input
                id="obs-notes"
                name="obsNotes"
                type="text"
                placeholder="e.g. uniform film, slight edge stiffness"
                value={obsNotes}
                onChange={(e) => setObsNotes(e.target.value)}
                className="w-full rounded-xl border border-[#3B82F6]/30 bg-[#050B18] px-3 py-2 text-sm text-[#F1F5F9]"
              />
            </label>
            <button
              type="submit"
              className="btn-highlight inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs sm:text-sm"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Record Row
            </button>
          </form>

          {obsFeedback && (
            <p className="text-xs text-[#22D3EE]">{obsFeedback}</p>
          )}

          {observations.length > 0 && (
            <div className="overflow-x-auto rounded-xl border border-[#3B82F6]/25">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#050B18] text-[11px] uppercase tracking-wider text-[#22D3EE]">
                  <tr>
                    <th className="px-4 py-2.5">Substrate</th>
                    <th className="px-4 py-2.5">Treatment</th>
                    <th className="px-4 py-2.5">W₁ (g)</th>
                    <th className="px-4 py-2.5">W₂ (g)</th>
                    <th className="px-4 py-2.5">Add-On (%)</th>
                    <th className="px-4 py-2.5">Notes</th>
                    <th className="px-3 py-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#3B82F6]/15 bg-[#050B18]/60">
                  {observations.map((row) => (
                    <tr key={row.id}>
                      <td className="px-4 py-2.5 text-[#F1F5F9]">{row.substrate}</td>
                      <td className="px-4 py-2.5 text-[#94A3B8]">{row.treatment}</td>
                      <td className="px-4 py-2.5 font-mono text-[#F1F5F9]">{row.w1Grams}</td>
                      <td className="px-4 py-2.5 font-mono text-[#F1F5F9]">{row.w2Grams}</td>
                      <td className="px-4 py-2.5 font-mono font-bold text-[#22D3EE]">
                        {row.addOnPercent}%
                      </td>
                      <td className="px-4 py-2.5 text-[#94A3B8]">{row.notes || "—"}</td>
                      <td className="px-3 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteObservation(row)}
                          aria-label="Delete observation row"
                          className="inline-flex items-center justify-center rounded-lg p-1.5 text-[#94A3B8] hover:bg-[#0E1A33] hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* B. Real Laboratory Experiment Guides */}
      <section className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
            <Beaker className="h-3.5 w-3.5" aria-hidden="true" />
            3B. Real Laboratory Experiment Guides
          </span>
          <h3 className="font-display text-2xl font-bold text-[#F1F5F9]">
            Standardized Bench Protocols & Safety Instructions
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {LAB_PROTOCOLS.map((protocol) => (
            <button
              key={protocol.id}
              type="button"
              onClick={() => setActiveProtocolId(protocol.id)}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                activeProtocol.id === protocol.id
                  ? "bg-[#3B82F6] text-[#F1F5F9]"
                  : "border border-[#3B82F6]/25 bg-[#050B18] text-[#94A3B8] hover:text-[#F1F5F9]"
              }`}
            >
              {protocol.experimentTitle.split(":")[0]}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-[#3B82F6]/25 bg-[#050B18]/85 p-5 sm:p-6 space-y-6">
          <div>
            <h4 className="font-display text-xl font-bold text-[#F1F5F9]">
              {activeProtocol.experimentTitle}
            </h4>
            <p className="mt-1 text-sm text-[#94A3B8]">
              {activeProtocol.objective}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                Required Materials
              </p>
              <ul className="space-y-1.5 text-sm text-[#F1F5F9]">
                {activeProtocol.requiredMaterials.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#22D3EE] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                Experimental Procedure
              </p>
              <ol className="space-y-1.5 text-sm text-[#94A3B8]">
                {activeProtocol.experimentalProcedure.map((step, i) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="font-mono text-xs font-bold text-[#22D3EE] mt-0.5">
                      {i + 1}.
                    </span>
                    <span className="text-[#F1F5F9]">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
              Observation Table Template
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#3B82F6]/25">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#0E1A33] text-[#22D3EE]">
                  <tr>
                    {activeProtocol.observationColumns.map((col) => (
                      <th key={col} className="px-3 py-2.5 whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-[#050B18]/70 text-[#94A3B8]">
                    {activeProtocol.observationColumns.map((col) => (
                      <td key={col} className="px-3 py-2.5 italic">
                        To record
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#3B82F6]/20 bg-[#0E1A33]/60 p-4 space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Result and Discussion Guidance
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#94A3B8]">
                {activeProtocol.resultAndDiscussion.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22D3EE]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#3B82F6]/30 bg-[#0E1A33]/75 p-4 space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                Mandatory Safety Instructions
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#F1F5F9]">
                {activeProtocol.safetyInstructions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#22D3EE] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
