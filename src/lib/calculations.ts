/**
 * Domain calculations derived directly from the BEYOND EARTH Research Proposal
 * (Sections 11.3, 12.3, 14) and Educational Simulation physics models.
 */

export function calculateCoatingAddOn(w1: number, w2: number): number {
  if (!Number.isFinite(w1) || !Number.isFinite(w2) || w1 <= 0 || w2 < 0) {
    throw new Error("W1 must be > 0 and W2 must be >= 0.");
  }
  return Number((((w2 - w1) / w1) * 100).toFixed(2));
}

export function calculatePercentageChange(
  controlValue: number,
  treatedValue: number
): number {
  if (
    !Number.isFinite(controlValue) ||
    !Number.isFinite(treatedValue) ||
    controlValue === 0
  ) {
    throw new Error("Control value must be finite and non-zero.");
  }
  return Number((((treatedValue - controlValue) / controlValue) * 100).toFixed(2));
}

export function calculatePercentageReduction(
  controlValue: number,
  treatedValue: number
): number {
  if (
    !Number.isFinite(controlValue) ||
    !Number.isFinite(treatedValue) ||
    controlValue === 0
  ) {
    throw new Error("Control value must be finite and non-zero.");
  }
  return Number((((controlValue - treatedValue) / controlValue) * 100).toFixed(2));
}

export function calculateDustRetentionMgPerCm2(
  massBeforeMg: number,
  massAfterRemovalMg: number,
  areaCm2: number
): number {
  if (
    !Number.isFinite(massBeforeMg) ||
    !Number.isFinite(massAfterRemovalMg) ||
    !Number.isFinite(areaCm2) ||
    areaCm2 <= 0
  ) {
    throw new Error("Masses must be finite and specimen area must be > 0.");
  }
  const retained = Math.max(0, massAfterRemovalMg - massBeforeMg);
  return Number((retained / areaCm2).toFixed(3));
}

export type SubstrateKey = "aramid" | "polyester" | "nylon";
export type TreatmentKey =
  | "untreated"
  | "pu"
  | "silicone"
  | "antistatic"
  | "combined";

export interface SimulationMetrics {
  /** Educational simulation index (0-100), not empirical lab data */
  tensileIndex: number;
  abrasionIndex: number;
  dustRejectionIndex: number;
  flexibilityIndex: number;
  thermalResistanceIndex: number;
  antistaticScore: number;
  tradeOffSummary: string;
}

const SUBSTRATE_BASELINES: Record<
  SubstrateKey,
  {
    tensile: number;
    abrasion: number;
    dustRejection: number;
    flexibility: number;
    thermal: number;
    antistatic: number;
  }
> = {
  aramid: {
    tensile: 92,
    abrasion: 84,
    dustRejection: 52,
    flexibility: 62,
    thermal: 82,
    antistatic: 32,
  },
  polyester: {
    tensile: 76,
    abrasion: 74,
    dustRejection: 58,
    flexibility: 78,
    thermal: 64,
    antistatic: 26,
  },
  nylon: {
    tensile: 72,
    abrasion: 88,
    dustRejection: 54,
    flexibility: 90,
    thermal: 60,
    antistatic: 29,
  },
};

function clampScore(value: number): number {
  return Math.max(5, Math.min(99, Math.round(value)));
}

/**
 * Computes educational simulation indices demonstrating the coating trade-offs
 * described in Section 4 (Problem Statement) & Section 16 (Expected Outcomes).
 * Explicitly for virtual educational simulation only — never real lab measurements.
 */
export function simulateCoatingTradeOff(
  substrate: SubstrateKey,
  treatment: TreatmentKey,
  addOnPercent: number
): SimulationMetrics {
  const base = SUBSTRATE_BASELINES[substrate];
  const clampedAddOn = Math.max(0, Math.min(35, addOnPercent));
  const addOnFactor = treatment === "untreated" ? 0 : clampedAddOn / 10;

  switch (treatment) {
    case "untreated":
      return {
        tensileIndex: base.tensile,
        abrasionIndex: base.abrasion,
        dustRejectionIndex: base.dustRejection,
        flexibilityIndex: base.flexibility,
        thermalResistanceIndex: base.thermal,
        antistaticScore: base.antistatic,
        tradeOffSummary:
          "Baseline control group (G1): preserves native fiber flexibility with higher surface dust entrapment and untreated electrostatic charge retention.",
      };
    case "pu":
      return {
        tensileIndex: clampScore(base.tensile + 4 * Math.min(addOnFactor, 1.5)),
        abrasionIndex: clampScore(base.abrasion + 9 * Math.min(addOnFactor, 2)),
        dustRejectionIndex: clampScore(base.dustRejection + 18 * Math.min(addOnFactor, 2.2)),
        flexibilityIndex: clampScore(base.flexibility - 14 * addOnFactor),
        thermalResistanceIndex: clampScore(base.thermal + 6 * Math.min(addOnFactor, 2)),
        antistaticScore: clampScore(base.antistatic + 4),
        tradeOffSummary:
          "PU coating (G2): educational model indicates stronger abrasion & dust barrier performance accompanied by increased fabric stiffness as dry add-on rises.",
      };
    case "silicone":
      return {
        tensileIndex: clampScore(base.tensile + 2),
        abrasionIndex: clampScore(base.abrasion + 6 * Math.min(addOnFactor, 2)),
        dustRejectionIndex: clampScore(base.dustRejection + 21 * Math.min(addOnFactor, 2.2)),
        flexibilityIndex: clampScore(base.flexibility - 6 * addOnFactor),
        thermalResistanceIndex: clampScore(base.thermal + 8 * Math.min(addOnFactor, 2)),
        antistaticScore: clampScore(base.antistatic - 2),
        tradeOffSummary:
          "Silicone coating (G3): educational model demonstrates smoother hydrophobic surface release while preserving greater bending flexibility than rigid coatings.",
      };
    case "antistatic":
      return {
        tensileIndex: clampScore(base.tensile),
        abrasionIndex: clampScore(base.abrasion + 2),
        dustRejectionIndex: clampScore(base.dustRejection + 14 * Math.min(addOnFactor, 2)),
        flexibilityIndex: clampScore(base.flexibility - 2 * addOnFactor),
        thermalResistanceIndex: clampScore(base.thermal + 1),
        antistaticScore: clampScore(base.antistatic + 52 * Math.min(Math.max(addOnFactor, 0.7), 1.4)),
        tradeOffSummary:
          "Antistatic finish (G4): educational model emphasizes lower surface electrical resistance to mitigate static dust clinging with minimal stiffness penalty.",
      };
    case "combined":
      return {
        tensileIndex: clampScore(base.tensile + 3 * Math.min(addOnFactor, 1.5)),
        abrasionIndex: clampScore(base.abrasion + 10 * Math.min(addOnFactor, 2)),
        dustRejectionIndex: clampScore(base.dustRejection + 28 * Math.min(addOnFactor, 2.2)),
        flexibilityIndex: clampScore(base.flexibility - 11 * addOnFactor),
        thermalResistanceIndex: clampScore(base.thermal + 7 * Math.min(addOnFactor, 2)),
        antistaticScore: clampScore(base.antistatic + 46 * Math.min(Math.max(addOnFactor, 0.7), 1.4)),
        tradeOffSummary:
          "Combined system (G5): illustrates balanced multi-property synergy versus single finishes, requiring empirical verification of coating compatibility and stiffness trade-offs.",
      };
  }
}

export interface ThermalSimResult {
  effectiveRValue: number;
  estimatedHeatFluxWPerM2: number;
  trappedAirFraction: number;
  radiationReductionPct: number;
}

/**
 * Educational thermal insulation model showing trapped air (convection/conduction)
 * plus MLI aluminized layers (radiation) across atmospheric vs vacuum regimes.
 */
export function simulateThermalInsulation(params: {
  environment: "earth" | "leo_vacuum" | "lunar_night";
  thicknessMm: number;
  trappedAirRatio: number;
  mliLayers: number;
}): ThermalSimResult {
  const thicknessM = Math.max(0.0005, params.thicknessMm / 1000);
  const airRatio = Math.max(0.1, Math.min(0.95, params.trappedAirRatio));
  const mli = Math.max(0, Math.min(12, Math.round(params.mliLayers)));

  // Effective thermal conductivity drops with trapped air / vacuum & MLI layers
  const baseK =
    params.environment === "earth"
      ? 0.048 - airRatio * 0.022
      : 0.022 - airRatio * 0.012;
  const effectiveK = Math.max(0.004, baseK);
  const conductiveR = thicknessM / effectiveK;
  const radiativeR = mli * 0.14;
  const effectiveRValue = Number((conductiveR + radiativeR).toFixed(3));

  const deltaT =
    params.environment === "earth"
      ? 35
      : params.environment === "leo_vacuum"
        ? 140
        : 250;
  const heatFlux = deltaT / Math.max(0.05, effectiveRValue * 2.5);
  const radiationReductionPct = Number(
    ((mli / (mli + 1)) * 96).toFixed(1)
  );

  return {
    effectiveRValue,
    estimatedHeatFluxWPerM2: Number(heatFlux.toFixed(1)),
    trappedAirFraction: Number((airRatio * 100).toFixed(0)),
    radiationReductionPct,
  };
}
