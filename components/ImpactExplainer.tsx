"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { UI_COPY } from "@/lib/i18n";
import type { Language, PlanItem } from "@/lib/types";

interface ImpactExplainerProps {
  item: PlanItem;
  language: Language;
}

export function ImpactExplainer({ item, language }: ImpactExplainerProps) {
  const t = UI_COPY[language];
  const [expanded, setExpanded] = useState(false);
  const withoutVal = Math.min(100, Math.max(10, Math.round(item.withoutExposure)));
  const withVal = Math.min(withoutVal, Math.max(0, Math.round(item.withExposure)));

  return (
    <li className="print-break-avoid rounded-[14px] border border-[var(--line)] bg-[var(--bg)] p-4">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
        <div className="space-y-1 flex-1">
          <h4 className="font-semibold text-base text-[var(--ink)] leading-snug">
            {item.action}
          </h4>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            {item.why}
          </p>
        </div>

        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
          className="no-print shrink-0 self-start inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-sm font-medium text-[var(--ink)] cursor-pointer"
        >
          {expanded ? t.hideImpact : t.seeImpact}
          {expanded ? (
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {expanded && (
        <div className="mt-3 rounded-[12px] border border-[var(--line)] bg-[var(--surface)] px-4 py-3 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium text-[var(--ink)]">
              {item.impact}
            </span>
            <span className="text-sm text-[var(--muted)]">
              {t.exposureUnit}
            </span>
          </div>

          <div className="space-y-2" aria-label={t.exposureUnit}>
            <div className="flex items-center gap-3 text-sm">
              <span className="w-32 shrink-0 text-[var(--muted)]">
                {t.withoutAction}
              </span>
              <div className="flex-1 h-2.5 rounded-full bg-[var(--line)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--muted)]"
                  style={{ width: `${withoutVal}%` }}
                />
              </div>
              <span className="w-9 text-right font-semibold text-[var(--ink)]">
                {withoutVal}
              </span>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <span className="w-32 shrink-0 font-medium text-[var(--ink)]">
                {t.withAction}
              </span>
              <div className="flex-1 h-2.5 rounded-full bg-[var(--line)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--ok)] transition-[width] duration-400 ease-out"
                  style={{ width: `${withVal}%` }}
                />
              </div>
              <span className="w-9 text-right font-semibold text-[var(--ok)]">
                {withVal}
              </span>
            </div>
          </div>
        </div>
      )}
    </li>
  );
}
