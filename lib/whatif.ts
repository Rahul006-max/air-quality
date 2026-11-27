import type { HouseholdProfile, WhatIfChoiceId, WhatIfResult } from "./types";

export interface WhatIfOption {
  id: WhatIfChoiceId;
  exposureWeight: number; // multiplicative reduction factor on remaining exposure
  emissionsWeight: number; // approximate weekly household emissions cut (%)
  ruleSummary: string;
}

export const WHAT_IF_OPTIONS: WhatIfOption[] = [
  {
    id: "metro",
    exposureWeight: 0.18,
    emissionsWeight: 30,
    ruleSummary: "Switch private vehicle trips to metro, bus, or WFH",
  },
  {
    id: "n95",
    exposureWeight: 0.35,
    emissionsWeight: 0,
    ruleSummary: "Wear a properly fitted N95/FFP2 mask outdoors",
  },
  {
    id: "purifier",
    exposureWeight: 0.32,
    emissionsWeight: 0,
    ruleSummary: "Run a HEPA purifier or DIY Corsi-Rosenthal box in main bedroom",
  },
  {
    id: "clean_cooking",
    exposureWeight: 0.2,
    emissionsWeight: 25,
    ruleSummary: "Cook on induction or LPG with active kitchen exhaust",
  },
  {
    id: "avoid_peak_hours",
    exposureWeight: 0.18,
    emissionsWeight: 5,
    ruleSummary: "Move outdoor chores away from dawn and dusk peak traffic",
  },
  {
    id: "seal_windows",
    exposureWeight: 0.15,
    emissionsWeight: 0,
    ruleSummary: "Seal window gaps and wet-mop floors daily",
  },
];

const MAX_COMBINED_REDUCTION = 0.85;

export function computeWhatIfScore(
  aqi: number,
  profile: HouseholdProfile,
  selected: WhatIfChoiceId[]
): WhatIfResult {
  // Baseline = 100% of current household exposure index (0-100 scale)
  let baseline = Math.min(100, Math.max(20, Math.round((aqi / 450) * 80 + 15)));
  if (profile.fuel === "wood-biomass") baseline = Math.min(100, baseline + 8);
  if (profile.commute === "two-wheeler" || profile.commute === "walk-cycle") {
    baseline = Math.min(100, baseline + 5);
  }

  if (selected.length === 0) {
    return {
      baselineExposure: baseline,
      projectedExposure: baseline,
      exposureReductionPct: 0,
      emissionsReductionPct: 0,
      appliedLabels: [],
    };
  }

  // Combine multiplicatively: remaining = product of (1 - effect), capped at 85% max reduction
  let remainingFactor = 1;
  let emissionsReduction = 0;
  const appliedLabels: string[] = [];

  for (const id of selected) {
    const opt = WHAT_IF_OPTIONS.find((o) => o.id === id);
    if (!opt) continue;
    remainingFactor *= 1 - opt.exposureWeight;
    emissionsReduction += opt.emissionsWeight;
    appliedLabels.push(opt.ruleSummary);
  }

  const rawReduction = 1 - remainingFactor;
  const cappedReduction = Math.min(MAX_COMBINED_REDUCTION, rawReduction);
  const projected = Math.max(5, Math.round(baseline * (1 - cappedReduction)));
  const exposureReductionPct =
    baseline > 0 ? Math.round(((baseline - projected) / baseline) * 100) : 0;

  return {
    baselineExposure: baseline,
    projectedExposure: projected,
    exposureReductionPct,
    emissionsReductionPct: Math.min(85, emissionsReduction),
    appliedLabels,
  };
}
