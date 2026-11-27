"use client";

import { UI_COPY } from "@/lib/i18n";
import type { Language, PlanItem } from "@/lib/types";

interface ImpactExplainerProps {
  item: PlanItem;
  language: Language;
}

export function ImpactExplainer({ item, language }: ImpactExplainerProps) {
  const t = UI_COPY[language];
  const withoutVal = Math.min(100, Math.max(10, Math.round(item.withoutExposure)));
  const withVal = Math.min(withoutVal, Math.max(0, Math.round(item.withExposure)));

  return (
    <div className="print-break-avoid border-2 border-zinc-950 dark:border-purple-500 bg-[#f9f9f6] dark:bg-zinc-950 p-4 space-y-2.5 shadow-[3px_3px_0px_#09090b] dark:shadow-[3px_3px_0px_#9333ea]">
      <h4 className="font-black text-sm text-zinc-950 dark:text-[#39ff14] leading-snug">
        &gt; {item.action}
      </h4>
      <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
        {item.why}
      </p>

      <div className="border-2 border-zinc-950 dark:border-[#39ff14]/80 bg-purple-100 dark:bg-purple-950/60 px-3 py-2.5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-purple-950 dark:text-purple-100">
            {item.impact}
          </span>
          <span className="shrink-0 bg-[#39ff14] text-zinc-950 border border-zinc-950 px-1.5 py-0.5 text-[10px] uppercase tracking-wider font-black font-mono">
            {t.approxLabel}
          </span>
        </div>

        <div className="space-y-1.5" aria-label="Approximate exposure comparison">
          <div className="flex items-center gap-2 text-[11px] font-mono">
            <span className="w-24 shrink-0 font-bold text-zinc-700 dark:text-zinc-300">
              {t.withoutAction}
            </span>
            <div className="flex-1 h-3 border border-zinc-950 dark:border-zinc-700 bg-white dark:bg-zinc-900 overflow-hidden">
              <div
                className="h-full bg-purple-700 dark:bg-purple-500"
                style={{ width: `${withoutVal}%` }}
              />
            </div>
            <span className="w-7 text-right font-black text-zinc-800 dark:text-zinc-200">
              {withoutVal}
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono">
            <span className="w-24 shrink-0 font-black text-zinc-950 dark:text-[#39ff14]">
              {t.withAction}
            </span>
            <div className="flex-1 h-3 border border-zinc-950 dark:border-zinc-700 bg-white dark:bg-zinc-900 overflow-hidden">
              <div
                className="h-full bg-[#39ff14] transition-all duration-500"
                style={{ width: `${withVal}%` }}
              />
            </div>
            <span className="w-7 text-right font-black text-purple-900 dark:text-[#39ff14]">
              {withVal}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
