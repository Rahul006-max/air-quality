export type ImpactRuleKey =
  | "mask_n95"
  | "purifier_hepa"
  | "avoid_peak"
  | "clean_cooking"
  | "wet_mop"
  | "seal_gaps"
  | "commute_shift"
  | "ventilation_good"
  | "prevention_general";

export interface ImpactRule {
  withoutIndex: number;
  withIndex: number;
  label: string;
}

const BASE_RULES: Record<ImpactRuleKey, ImpactRule> = {
  mask_n95: {
    withoutIndex: 85,
    withIndex: 20,
    label: "N95/FFP2 filtration reduces inhaled fine particles during outdoor travel.",
  },
  purifier_hepa: {
    withoutIndex: 80,
    withIndex: 30,
    label: "Continuous indoor HEPA or Corsi-Rosenthal filtration lowers room particulate load.",
  },
  avoid_peak: {
    withoutIndex: 82,
    withIndex: 42,
    label: "Shifting outdoor time away from dawn and dusk inversions avoids peak street-level smog.",
  },
  clean_cooking: {
    withoutIndex: 80,
    withIndex: 25,
    label: "Clean cooking fuel with active exhaust prevents indoor smoke buildup.",
  },
  wet_mop: {
    withoutIndex: 65,
    withIndex: 40,
    label: "Wet mopping captures settled dust instead of kicking it back into the air.",
  },
  seal_gaps: {
    withoutIndex: 72,
    withIndex: 46,
    label: "Sealing window and door gaps slows outdoor smog infiltration.",
  },
  commute_shift: {
    withoutIndex: 70,
    withIndex: 42,
    label: "Shared transit or fewer vehicle trips lowers roadside exposure and local emissions.",
  },
  ventilation_good: {
    withoutIndex: 40,
    withIndex: 22,
    label: "Fresh outdoor cross-ventilation clears indoor CO2 when outdoor air is clean.",
  },
  prevention_general: {
    withoutIndex: 35,
    withIndex: 20,
    label: "Low-emission habits help keep neighbourhood air clean.",
  },
};

export function getImpactFromRule(
  key: ImpactRuleKey,
  aqi: number
): { withoutExposure: number; withExposure: number } {
  const rule = BASE_RULES[key];
  const scale = aqi <= 100 ? 0.55 : aqi <= 200 ? 0.8 : 1;
  const withoutExposure = Math.max(15, Math.min(100, Math.round(rule.withoutIndex * scale)));
  const withExposure = Math.max(
    5,
    Math.min(withoutExposure - 5, Math.round(rule.withIndex * scale))
  );
  return { withoutExposure, withExposure };
}

export function inferRuleKeyFromText(text: string, aqi: number): ImpactRuleKey {
  const lower = text.toLowerCase();
  if (lower.includes("n95") || lower.includes("ffp2") || lower.includes("mask")) {
    return "mask_n95";
  }
  if (lower.includes("purifier") || lower.includes("corsi") || lower.includes("hepa")) {
    return "purifier_hepa";
  }
  if (lower.includes("dawn") || lower.includes("dusk") || lower.includes("morning") || lower.includes("evening")) {
    return aqi <= 100 ? "ventilation_good" : "avoid_peak";
  }
  if (lower.includes("cook") || lower.includes("lpg") || lower.includes("induction") || lower.includes("exhaust")) {
    return "clean_cooking";
  }
  if (lower.includes("mop") || lower.includes("sweep") || lower.includes("dust")) {
    return "wet_mop";
  }
  if (lower.includes("seal") || lower.includes("gap") || lower.includes("window")) {
    return aqi <= 100 ? "ventilation_good" : "seal_gaps";
  }
  if (lower.includes("metro") || lower.includes("bus") || lower.includes("carpool") || lower.includes("commute")) {
    return "commute_shift";
  }
  return aqi <= 100 ? "prevention_general" : "avoid_peak";
}
