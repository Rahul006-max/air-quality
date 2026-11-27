"use client";

import { Check, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { UI_COPY } from "@/lib/i18n";
import type {
  AqiData,
  HouseholdProfile,
  Language,
  WhatIfChoiceId,
  WhatIfResult,
} from "@/lib/types";
import { computeWhatIfScore, WHAT_IF_OPTIONS } from "@/lib/whatif";

interface WhatIfSimulatorProps {
  profile: HouseholdProfile;
  aqiData: AqiData;
  language: Language;
  children?: ReactNode;
}

export function WhatIfSimulator({
  profile,
  aqiData,
  language,
  children,
}: WhatIfSimulatorProps) {
  const t = UI_COPY[language];
  const [selected, setSelected] = useState<WhatIfChoiceId[]>([
    "n95",
    "avoid_peak_hours",
  ]);
  const [explanation, setExplanation] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  const result: WhatIfResult = computeWhatIfScore(
    aqiData.aqi,
    profile,
    selected
  );

  const fetchExplanation = useCallback(async () => {
    if (selected.length === 0) {
      setLoading(false);
      setError(false);
      setExplanation("");
      return;
    }

    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/whatif", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, aqiData, selected, language }),
      });
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      setExplanation(data.explanation || "");
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [selected, aqiData, profile, language]);

  useEffect(() => {
    if (selected.length === 0) {
      return;
    }

    const timer = setTimeout(() => {
      fetchExplanation();
    }, 300);

    return () => clearTimeout(timer);
  }, [selected, fetchExplanation]);

  const toggleChoice = (id: WhatIfChoiceId) => {
    setSelected((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      if (next.length === 0) {
        setLoading(false);
        setError(false);
        setExplanation("");
      }
      return next;
    });
  };

  const barWidthPct =
    result.baselineExposure > 0
      ? Math.round((result.projectedExposure / result.baselineExposure) * 100)
      : 100;

  return (
    <section aria-labelledby="whatif-heading" className="ss-card p-6 space-y-5">
      <div>
        <h2 id="whatif-heading" className="text-xl font-bold text-[var(--ink)]">
          {t.whatIfTitle}
        </h2>
        <p className="text-sm text-[var(--muted)] mt-1">{t.whatIfSubtitle}</p>
      </div>

      {/* Full-width toggle cards */}
      <div className="space-y-2.5">
        {WHAT_IF_OPTIONS.map((opt) => {
          const active = selected.includes(opt.id);
          const pct = Math.round(opt.exposureWeight * 100);
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => toggleChoice(opt.id)}
              className="w-full flex items-center justify-between gap-3 rounded-[14px] border px-4 py-3 text-left cursor-pointer"
              style={{
                borderColor: active ? "var(--ok)" : "var(--line)",
                backgroundColor: active
                  ? "color-mix(in srgb, var(--ok) 12%, transparent)"
                  : "var(--bg)",
              }}
            >
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] border"
                  style={{
                    borderColor: active ? "var(--ok)" : "var(--line)",
                    backgroundColor: active ? "var(--ok)" : "var(--surface)",
                    color: "#ffffff",
                  }}
                >
                  {active && <Check className="w-3.5 h-3.5" />}
                </span>
                <span className="text-sm font-medium text-[var(--ink)]">
                  {opt.ruleSummary}
                </span>
              </span>
              <span
                className="shrink-0 text-sm font-semibold"
                style={{ color: active ? "var(--ok)" : "var(--muted)" }}
              >
                -{pct}%
              </span>
            </button>
          );
        })}
      </div>

      {/* Exposure Meter */}
      <div className="rounded-[14px] border border-[var(--line)] bg-[var(--bg)] p-4 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="text-sm font-medium text-[var(--muted)]">
              {t.exposureScore}
            </div>
            <div className="mt-1 flex items-baseline gap-2.5">
              <span className="font-heading text-4xl font-extrabold text-[var(--ink)]">
                {result.projectedExposure}
              </span>
              {selected.length > 0 && (
                <span className="text-sm text-[var(--muted)] line-through">
                  {result.baselineExposure}
                </span>
              )}
            </div>
          </div>

          <span
            className="rounded-full px-3 py-1 text-sm font-semibold"
            style={{
              backgroundColor: "color-mix(in srgb, var(--ok) 15%, transparent)",
              color: "var(--ok)",
            }}
          >
            {result.exposureReductionPct}% lower
          </span>
        </div>

        <div className="h-2.5 w-full rounded-full bg-[var(--line)] overflow-hidden">
          <div
            className="h-full rounded-full bg-[var(--ok)] transition-[width] duration-400 ease-out"
            style={{ width: `${barWidthPct}%` }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[var(--muted)]">
          <span>
            {t.emissionsCut}:{" "}
            <strong className="font-semibold text-[var(--ink)]">
              ~{result.emissionsReductionPct}%
            </strong>
          </span>
          <span>{t.approxLabel}</span>
        </div>

        {selected.length === 0 ? (
          <p className="pt-2 border-t border-[var(--line)] text-sm text-[var(--muted)]">
            {t.whatIfEmpty}
          </p>
        ) : error ? (
          <div className="pt-2 border-t border-[var(--line)] flex items-center justify-between gap-2">
            <span className="text-sm text-[var(--muted)]">
              Could not load summary.
            </span>
            <button
              type="button"
              onClick={fetchExplanation}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-sm font-medium text-[var(--ink)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              {t.whatIfRetry}
            </button>
          </div>
        ) : loading ? (
          <p className="pt-2 border-t border-[var(--line)] text-sm text-[var(--muted)]">
            Updating summary…
          </p>
        ) : explanation ? (
          <p className="pt-2 border-t border-[var(--line)] text-sm text-[var(--ink)] leading-relaxed">
            {explanation}
          </p>
        ) : null}
      </div>

      {children}
    </section>
  );
}
