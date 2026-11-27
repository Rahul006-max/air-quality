import type { IndianAqiCategory } from "./types";

export interface AqiCategoryStyle {
  category: IndianAqiCategory;
  badgeBg: string;
  badgeText: string;
  borderAccent: string;
  barColor: string;
  range: string;
}

export function getIndianAqiCategory(aqi: number): IndianAqiCategory {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Satisfactory";
  if (aqi <= 200) return "Moderate";
  if (aqi <= 300) return "Poor";
  if (aqi <= 400) return "Very Poor";
  return "Severe";
}

export function getAqiCategoryStyle(category: IndianAqiCategory): AqiCategoryStyle {
  switch (category) {
    case "Good":
      return {
        category,
        badgeBg: "bg-emerald-100 dark:bg-emerald-950/70",
        badgeText: "text-emerald-800 dark:text-emerald-200",
        borderAccent: "border-emerald-400/60 dark:border-emerald-700",
        barColor: "bg-emerald-600",
        range: "0–50",
      };
    case "Satisfactory":
      return {
        category,
        badgeBg: "bg-lime-100 dark:bg-lime-950/70",
        badgeText: "text-lime-800 dark:text-lime-200",
        borderAccent: "border-lime-400/60 dark:border-lime-700",
        barColor: "bg-lime-600",
        range: "51–100",
      };
    case "Moderate":
      return {
        category,
        badgeBg: "bg-amber-100 dark:bg-amber-950/70",
        badgeText: "text-amber-900 dark:text-amber-200",
        borderAccent: "border-amber-400/60 dark:border-amber-700",
        barColor: "bg-amber-500",
        range: "101–200",
      };
    case "Poor":
      return {
        category,
        badgeBg: "bg-orange-100 dark:bg-orange-950/70",
        badgeText: "text-orange-900 dark:text-orange-200",
        borderAccent: "border-orange-400/70 dark:border-orange-700",
        barColor: "bg-orange-600",
        range: "201–300",
      };
    case "Very Poor":
      return {
        category,
        badgeBg: "bg-red-100 dark:bg-red-950/70",
        badgeText: "text-red-900 dark:text-red-200",
        borderAccent: "border-red-400/70 dark:border-red-700",
        barColor: "bg-red-600",
        range: "301–400",
      };
    case "Severe":
      return {
        category,
        badgeBg: "bg-rose-950 dark:bg-rose-900",
        badgeText: "text-rose-50",
        borderAccent: "border-rose-700 dark:border-rose-600",
        barColor: "bg-rose-800",
        range: "401+",
      };
  }
}

export const CITY_DEFAULT_AQI: Record<string, { aqi: number; pollutant: string }> = {
  delhi: { aqi: 380, pollutant: "PM2.5" },
  "new delhi": { aqi: 380, pollutant: "PM2.5" },
  noida: { aqi: 365, pollutant: "PM2.5" },
  gurugram: { aqi: 350, pollutant: "PM2.5" },
  bengaluru: { aqi: 90, pollutant: "PM10" },
  bangalore: { aqi: 90, pollutant: "PM10" },
  mumbai: { aqi: 155, pollutant: "PM2.5" },
  kolkata: { aqi: 230, pollutant: "PM2.5" },
  chennai: { aqi: 85, pollutant: "PM10" },
  hyderabad: { aqi: 120, pollutant: "PM2.5" },
  pune: { aqi: 115, pollutant: "PM10" },
  lucknow: { aqi: 310, pollutant: "PM2.5" },
  patna: { aqi: 325, pollutant: "PM2.5" },
};
