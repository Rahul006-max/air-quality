import type { HouseholdProfile, WhatIfChoiceId, WhatIfResult } from "./types";

export interface WhatIfOption {
  id: WhatIfChoiceId;
  exposureWeight: number; // approximate % reduction of remaining exposure
  emissionsWeight: number; // approximate % reduction in household emissions
  ruleSummary: string;
}

export const WHAT_IF_OPTIONS: WhatIfOption[] = [
  {
    id: "metro",
    exposureWeight: 0.18,
    emissionsWeight: 35,
    ruleSummary: "Switch private car/two-wheeler trips to metro/bus or WFH",
  },
  {
    id: "n95",
    exposureWeight: 0.35,
    emissionsWeight: 0,
    ruleSummary: "Wear a properly fitted N95/KN95 mask outdoors",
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
    emissionsWeight: 30,
    ruleSummary: "Stop wood/biomass burning and cook on induction/LPG with exhaust",
  },
  {
    id: "avoid_peak_hours",
    exposureWeight: 0.18,
    emissionsWeight: 5,
    ruleSummary: "Move outdoor chores/exercise away from dawn & dusk inversion peaks",
  },
  {
    id: "seal_windows",
    exposureWeight: 0.15,
    emissionsWeight: 0,
    ruleSummary: "Seal window gaps with wet towels/weatherstripping & wet-mop floors",
  },
];

export function computeWhatIfScore(
  aqi: number,
  profile: HouseholdProfile,
  selected: WhatIfChoiceId[]
): WhatIfResult {
  // Baseline exposure index (0-100) scales with AQI and household risk factors
  let baseline = Math.min(100, Math.max(15, Math.round((aqi / 450) * 85 + 10)));
  if (profile.fuel === "wood-biomass") baseline = Math.min(100, baseline + 10);
  if (profile.commute === "two-wheeler" || profile.commute === "walk-cycle") {
    baseline = Math.min(100, baseline + 6);
  }

  // Compounding multiplicative reduction on remaining exposure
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

  const projected = Math.max(5, Math.round(baseline * remainingFactor));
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
