"use client";

import { Sliders } from "lucide-react";
import { useEffect, useState } from "react";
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
}

export function WhatIfSimulator({
  profile,
  aqiData,
  language,
}: WhatIfSimulatorProps) {
  const t = UI_COPY[language];
  const [selected, setSelected] = useState<WhatIfChoiceId[]>([
    "n95",
    "avoid_peak_hours",
  ]);
  const [explanation, setExplanation] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const result: WhatIfResult = computeWhatIfScore(
    aqiData.aqi,
    profile,
    selected
  );

  useEffect(() => {
    let active = true;
    if (selected.length === 0) {
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/whatif", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ profile, aqiData, selected, language }),
        });
        if (res.ok && active) {
          const data = await res.json();
          setExplanation(data.explanation || "");
        }
      } catch {
        // Ignore transient network errors
      } finally {
        if (active) setLoading(false);
      }
    }, 300);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [selected, aqiData, profile, language]);

  const toggleChoice = (id: WhatIfChoiceId) => {
    setSelected((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      if (next.length === 0) setExplanation("");
      return next;
    });
  };

  return (
    <section
      aria-labelledby="whatif-heading"
      className="no-print brutal-card bg-white dark:bg-[#140e24] p-5 space-y-4"
    >
      <div className="border-b-2 border-zinc-950 dark:border-purple-500 pb-2.5">
        <h3
          id="whatif-heading"
          className="text-sm font-black uppercase tracking-wider font-mono text-zinc-950 dark:text-[#39ff14] flex items-center gap-2"
        >
          <Sliders className="w-4 h-4 text-purple-700 dark:text-[#39ff14]" aria-hidden="true" />
          [SIM] {t.whatIfTitle}
        </h3>
        <p className="text-xs text-zinc-600 dark:text-purple-200 mt-0.5">
          {t.whatIfSubtitle}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {WHAT_IF_OPTIONS.map((opt) => {
          const active = selected.includes(opt.id);
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => toggleChoice(opt.id)}
              className={`border-2 px-3 py-1.5 text-xs font-bold font-mono text-left transition-all cursor-pointer ${
                active
                  ? "border-zinc-950 dark:border-[#39ff14] bg-purple-700 text-[#39ff14] shadow-[2px_2px_0px_#09090b] dark:shadow-[2px_2px_0px_#39ff14]"
                  : "border-zinc-950 dark:border-purple-600 bg-zinc-50 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:bg-purple-100 dark:hover:bg-purple-950"
              }`}
            >
              {active ? "[✓] " : "[+] "}
              {opt.ruleSummary}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="border-2 border-zinc-950 dark:border-purple-500 bg-zinc-50 dark:bg-zinc-950 p-3">
          <div className="text-[11px] font-mono uppercase font-bold text-zinc-600 dark:text-purple-300">
            {t.exposureScore} ({t.approxLabel})
          </div>
          <div className="mt-1 flex items-baseline gap-2 font-mono">
            <span className="text-2xl font-black text-purple-800 dark:text-[#39ff14]">
              {result.projectedExposure}/100
            </span>
            <span className="text-xs text-zinc-500 line-through">
              {result.baselineExposure}
            </span>
          </div>
          <div className="text-[11px] font-mono font-bold text-purple-800 dark:text-[#39ff14] mt-0.5">
            ~{result.exposureReductionPct}% LOWER EXPOSURE
          </div>
        </div>

        <div className="border-2 border-zinc-950 dark:border-[#39ff14] bg-[#39ff14]/20 dark:bg-zinc-950 p-3">
          <div className="text-[11px] font-mono uppercase font-bold text-zinc-700 dark:text-purple-300">
            {t.emissionsCut} ({t.approxLabel})
          </div>
          <div className="mt-1 text-2xl font-black font-mono text-zinc-950 dark:text-[#39ff14]">
            ~{result.emissionsReductionPct}%
          </div>
          <div className="text-[11px] font-mono text-zinc-600 dark:text-zinc-400 mt-0.5">
            Rule-based estimate
          </div>
        </div>
      </div>

      {(loading || explanation) && (
        <div className="border-2 border-zinc-950 dark:border-[#39ff14] bg-purple-100 dark:bg-purple-950/60 p-3 text-xs font-medium text-zinc-950 dark:text-purple-100 leading-relaxed">
          {loading ? "Updating impact summary..." : explanation}
        </div>
      )}
    </section>
  );
}
