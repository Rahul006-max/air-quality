"use client";

import { RefreshCw, Wind } from "lucide-react";
import { getAqiCategoryStyle, getIndianAqiCategory } from "@/lib/aqi";
import { UI_COPY } from "@/lib/i18n";
import type { AqiData, Language } from "@/lib/types";

interface AqiCardProps {
  aqiData: AqiData;
  language: Language;
  loading: boolean;
  notice?: string;
  onRefresh: () => void;
  onManualChange: (nextAqi: number) => void;
}

export function AqiCard({
  aqiData,
  language,
  loading,
  notice,
  onRefresh,
  onManualChange,
}: AqiCardProps) {
  const t = UI_COPY[language];
  const category = getIndianAqiCategory(aqiData.aqi);
  const style = getAqiCategoryStyle(category);

  return (
    <section
      aria-labelledby="aqi-heading"
      className="brutal-card bg-white dark:bg-[#140e24] p-5"
    >
      <div className="flex items-start justify-between gap-3 border-b-2 border-zinc-950 dark:border-purple-500 pb-3">
        <div>
          <h2
            id="aqi-heading"
            className="text-sm font-black uppercase tracking-wider font-mono text-zinc-950 dark:text-[#39ff14] flex items-center gap-1.5"
          >
            <Wind className="w-4 h-4 text-purple-700 dark:text-[#39ff14]" aria-hidden="true" />
            [01] {t.aqiTitle}
          </h2>
          <p className="text-xs font-mono text-zinc-600 dark:text-purple-300 mt-0.5">
            {aqiData.stationName}
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          aria-label={t.fetchAqi}
          className="no-print brutal-btn inline-flex items-center gap-1.5 bg-purple-700 text-white px-2.5 py-1.5 text-xs font-bold uppercase font-mono disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
            aria-hidden="true"
          />
          {t.fetchAqi}
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-baseline gap-2.5">
          <span className="text-5xl font-black tracking-tighter font-mono text-purple-800 dark:text-[#39ff14]">
            {aqiData.aqi}
          </span>
          <span className="text-xs font-black uppercase font-mono text-zinc-600 dark:text-purple-300">
            NAQI
          </span>
        </div>

        <span
          className={`inline-flex items-center border-2 border-zinc-950 px-3 py-1 text-xs font-black uppercase font-mono shadow-[2px_2px_0px_#09090b] ${style.badgeBg} ${style.badgeText}`}
        >
          {category} ({style.range})
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-700 dark:text-zinc-300">
        <span>
          {t.dominantPollutant}:{" "}
          <strong className="bg-[#39ff14] text-zinc-950 px-1.5 py-0.5 border border-zinc-950">
            {aqiData.dominantPollutant}
          </strong>
        </span>
        <span>
          {t.updatedAt}:{" "}
          {new Date(aqiData.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>

      <div className="no-print mt-4 pt-3 border-t-2 border-zinc-950 dark:border-purple-500/70">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <label
            htmlFor="manual-aqi-range"
            className="text-xs font-bold uppercase font-mono text-zinc-800 dark:text-purple-200"
          >
            {t.manualOverride}
          </label>
          <input
            type="number"
            min={0}
            max={500}
            aria-label="Manual AQI value"
            value={aqiData.aqi}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (!Number.isNaN(val)) {
                onManualChange(Math.min(500, Math.max(0, val)));
              }
            }}
            className="w-16 border-2 border-zinc-950 dark:border-[#39ff14] bg-white dark:bg-zinc-900 px-2 py-0.5 text-xs text-right font-mono font-bold"
          />
        </div>
        <input
          id="manual-aqi-range"
          type="range"
          min={10}
          max={500}
          step={5}
          value={aqiData.aqi}
          onChange={(e) => onManualChange(Number(e.target.value))}
          className="w-full accent-purple-700 dark:accent-[#39ff14] cursor-pointer"
        />
        {notice && (
          <p className="mt-1.5 text-[11px] font-mono text-zinc-600 dark:text-purple-300">
            {notice}
          </p>
        )}
      </div>
    </section>
  );
}
