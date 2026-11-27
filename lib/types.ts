import { z } from "zod";

export type Language = "en" | "hi" | "kn";

export type HomeType = "apartment" | "house" | "pg";
export type CommuteType = "car" | "two-wheeler" | "bus-metro" | "walk-cycle" | "wfh";
export type FuelType = "lpg" | "induction" | "wood-biomass";
export type BudgetLevel = "low" | "medium" | "flexible";

export interface HouseholdMembers {
  children: boolean;
  elderly: boolean;
  asthma: boolean;
  pets: boolean;
}

export interface HouseholdProfile {
  city: string;
  locality?: string;
  homeType: HomeType;
  commute: CommuteType;
  fuel: FuelType;
  budget: BudgetLevel;
  members: HouseholdMembers;
  note: string;
}

export type IndianAqiCategory =
  | "Good"
  | "Satisfactory"
  | "Moderate"
  | "Poor"
  | "Very Poor"
  | "Severe";

export interface AqiData {
  aqi: number;
  category: IndianAqiCategory;
  dominantPollutant: string;
  stationName: string;
  timestamp: string;
  source: "waqi" | "manual";
  city: string;
}

export const PlanItemSchema = z.object({
  action: z.string().min(4),
  why: z.string().min(6),
  impact: z.string().min(6),
  withoutExposure: z.number().min(10).max(100),
  withExposure: z.number().min(0).max(100),
});

export const AirPlanSchema = z.object({
  riskSummary: z.string().min(15),
  dailyRoutine: z.array(PlanItemSchema).min(4).max(5),
  indoorHacks: z.array(PlanItemSchema).min(4).max(5),
  sustainableAlternatives: z.array(PlanItemSchema).min(3).max(4),
  communityActions: z.array(PlanItemSchema).min(3).max(3),
  warningSigns: z.array(z.string().min(5)).min(3).max(6),
});

export type PlanItem = z.infer<typeof PlanItemSchema>;
export type AirPlan = z.infer<typeof AirPlanSchema>;

export interface PlanApiResponse {
  plan: AirPlan;
  mode: "gemini" | "offline";
  model?: string;
  notice?: string;
}

export type WhatIfChoiceId =
  | "metro"
  | "n95"
  | "purifier"
  | "clean_cooking"
  | "avoid_peak_hours"
  | "seal_windows";

export interface WhatIfResult {
  baselineExposure: number;
  projectedExposure: number;
  exposureReductionPct: number;
  emissionsReductionPct: number;
  appliedLabels: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  mode?: "gemini" | "offline";
}
