"use client";

import { RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { getIndianAqiCategory } from "@/lib/aqi";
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

const ARC_LENGTH = Math.PI * 106;

function formatRelativeTime(
  iso: string,
  nowMs: number | null,
  justNowLabel: string
): string {
  if (!iso || nowMs === null) return justNowLabel;
  const parsed = new Date(iso).getTime();
  if (Number.isNaN(parsed)) return justNowLabel;
  const diffSec = Math.max(0, Math.round((nowMs - parsed) / 1000));
  if (diffSec < 60) return justNowLabel;
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  return `${hrs}h ago`;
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
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    const init = setTimeout(() => setNowMs(Date.now()), 0);
    const interval = setInterval(() => setNowMs(Date.now()), 30000);
    return () => {
      clearTimeout(init);
      clearInterval(interval);
    };
  }, [aqiData.timestamp]);
  const category = getIndianAqiCategory(aqiData.aqi);
  const clamped = Math.min(500, Math.max(0, aqiData.aqi));
  const dashOffset = ARC_LENGTH * (1 - clamped / 500);
  const darkPillText =
    category === "Good" ||
    category === "Satisfactory" ||
    category === "Moderate";

  const healthNote =
    aqiData.aqi <= 100
      ? t.healthNoteGood
      : aqiData.aqi <= 200
        ? t.healthNoteModerate
        : t.healthNotePoor;

  // Approximate PM2.5 / PM10 breakdown when station only reports main pollutant
  const pm25Approx = Math.max(6, Math.round(aqiData.aqi * 0.52));
  const pm10Approx = Math.max(12, Math.round(aqiData.aqi * 0.85));

  return (
    <section
      aria-labelledby="aqi-heading"
      className="ss-card relative overflow-hidden p-6"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 0%, var(--accent-soft) 0%, transparent 65%)",
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 id="aqi-heading" className="text-lg font-bold text-[var(--ink)]">
            {t.aqiTitle}
          </h2>
          <p className="text-sm text-[var(--muted)] mt-0.5">
            {aqiData.stationName}
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          aria-label={t.fetchAqi}
          className="no-print inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-sm font-semibold text-[var(--ink)] disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
            aria-hidden="true"
          />
          {t.fetchAqi}
        </button>
      </div>

      {/* Semicircle SVG Gauge */}
      <div className="mt-4 flex flex-col items-center">
        <div className="relative w-full max-w-[260px]">
          <svg
            viewBox="0 0 260 152"
            className="w-full h-auto overflow-visible"
            role="img"
            aria-label={`AQI ${aqiData.aqi}, ${category}`}
          >
            <path
              d="M 24 136 A 106 106 0 0 1 236 136"
              fill="none"
              stroke="var(--line)"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <path
              d="M 24 136 A 106 106 0 0 1 236 136"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="22"
              strokeLinecap="round"
              strokeDasharray={ARC_LENGTH}
              strokeDashoffset={dashOffset}
              className="ss-accent-transition"
            />
          </svg>
          <div className="absolute inset-x-0 bottom-2 flex flex-col items-center">
            <span
              className="font-heading font-extrabold leading-none tracking-tight text-[var(--ink)]"
              style={{ fontSize: "72px" }}
            >
              {aqiData.aqi}
            </span>
          </div>
        </div>

        <span
          className="ss-accent-transition mt-2 inline-flex items-center rounded-full px-4 py-1 text-sm font-semibold"
          style={{
            backgroundColor: "var(--accent)",
            color: darkPillText ? "#14323b" : "#ffffff",
          }}
        >
          {category}
        </span>

        <p className="mt-2.5 text-sm text-center text-[var(--ink)] max-w-[38ch]">
          {healthNote}
        </p>

        {/* Pollutant breakdown + relative timestamp */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-[var(--muted)]">
          <span>
            {t.dominantPollutant}:{" "}
            <strong className="font-semibold text-[var(--ink)]">
              {aqiData.dominantPollutant}
            </strong>
          </span>
          <span>PM2.5 ~{pm25Approx} µg/m³</span>
          <span>PM10 ~{pm10Approx} µg/m³</span>
        </div>

        <p className="mt-1 text-sm text-[var(--muted)]">
          {t.lastUpdated}:{" "}
          {formatRelativeTime(aqiData.timestamp, nowMs, t.justNow)}
        </p>
      </div>

      {/* Manual Override Slider */}
      <div className="no-print mt-5 pt-4 border-t border-[var(--line)]">
        <div className="flex items-center justify-between gap-2 mb-2">
          <label
            htmlFor="manual-aqi-range"
            className="text-sm font-medium text-[var(--ink)]"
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
            className="w-20 rounded-[12px] border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 text-sm text-right font-semibold text-[var(--ink)]"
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
          style={{ accentColor: "var(--accent)" }}
          className="w-full cursor-pointer"
        />
        <p className="mt-1.5 text-sm text-[var(--muted)]">
          {notice || t.aqiHint}
        </p>
      </div>
    </section>
  );
}
