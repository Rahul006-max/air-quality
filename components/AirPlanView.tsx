"use client";

import { Stethoscope } from "lucide-react";
import { useState } from "react";
import { UI_COPY } from "@/lib/i18n";
import type { AirPlan, Language, PlanItem } from "@/lib/types";
import { ImpactExplainer } from "./ImpactExplainer";

interface AirPlanViewProps {
  plan: AirPlan | null;
  mode: "gemini" | "offline" | null;
  notice?: string;
  loading: boolean;
  language: Language;
}

type PlanTabId = "morning" | "daytime" | "evening" | "home" | "community";

function PlanSkeleton() {
  return (
    <div
      id="air-plan-section"
      className="pt-6 mt-6 border-t border-[var(--line)] space-y-4 animate-pulse"
      aria-busy="true"
      aria-label="Loading air plan"
    >
      <div className="h-20 rounded-[14px] bg-[var(--line)]" />
      <div className="h-32 rounded-[14px] bg-[var(--line)]" />
      <div className="h-32 rounded-[14px] bg-[var(--line)]" />
    </div>
  );
}

export function AirPlanView({
  plan,
  mode,
  notice,
  loading,
  language,
}: AirPlanViewProps) {
  const t = UI_COPY[language];
  const [activeTab, setActiveTab] = useState<PlanTabId>("morning");

  if (loading) {
    return <PlanSkeleton />;
  }

  if (!plan) {
    return null;
  }

  // Cap total actions at 10 across sections
  const allItems: PlanItem[] = [
    ...plan.dailyRoutine,
    ...plan.indoorHacks,
    ...plan.sustainableAlternatives,
    ...plan.communityActions,
  ].slice(0, 10);

  const topThree = allItems.slice(0, 3);

  const tabs: Array<{ id: PlanTabId; label: string; items: PlanItem[] }> = [
    {
      id: "morning",
      label: t.tabMorning,
      items: plan.dailyRoutine.slice(0, 2),
    },
    {
      id: "daytime",
      label: t.tabDaytime,
      items: [
        ...plan.dailyRoutine.slice(2),
        ...plan.sustainableAlternatives.slice(0, 2),
      ].slice(0, 4),
    },
    {
      id: "evening",
      label: t.tabEvening,
      items: [
        ...plan.dailyRoutine.slice(0, 1),
        ...plan.indoorHacks.slice(0, 2),
      ].slice(0, 3),
    },
    {
      id: "home",
      label: t.tabHome,
      items: plan.indoorHacks.slice(0, 4),
    },
    {
      id: "community",
      label: t.tabCommunity,
      items: plan.communityActions.slice(0, 3),
    },
  ];

  const currentTabItems =
    tabs.find((tab) => tab.id === activeTab)?.items ?? topThree;

  return (
    <div id="air-plan-section" className="pt-6 mt-6 border-t border-[var(--line)] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-bold text-[var(--ink)]">{t.planTitle}</h3>
        {mode === "offline" && (
          <span
            title={notice}
            className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 text-sm font-medium text-[var(--muted)]"
          >
            {t.offlineBadge}
          </span>
        )}
      </div>

      {/* Risk Summary */}
      <div className="rounded-[14px] border border-[var(--line)] bg-[var(--bg)] p-4">
        <h4 className="text-base font-bold text-[var(--ink)]">
          {t.riskSummaryTitle}
        </h4>
        <p className="mt-1.5 text-base text-[var(--ink)] leading-relaxed max-w-[68ch]">
          {plan.riskSummary}
        </p>
      </div>

      {/* Do these 3 first */}
      <div className="space-y-3">
        <h4 className="text-base font-bold text-[var(--ink)]">
          {t.doFirstTitle}
        </h4>
        <ol className="space-y-2.5 list-none p-0 m-0">
          {topThree.map((item, idx) => (
            <li
              key={idx}
              className="rounded-[14px] border border-[var(--ok)] px-4 py-3 text-base font-medium text-[var(--ink)]"
              style={{
                backgroundColor: "color-mix(in srgb, var(--ok) 10%, transparent)",
              }}
            >
              {item.action}
            </li>
          ))}
        </ol>
      </div>

      {/* Category Tabs */}
      <div className="space-y-4">
        <div
          role="tablist"
          aria-label="Plan sections"
          className="no-print flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full border px-4 py-1.5 text-sm font-semibold cursor-pointer ${
                  selected
                    ? "bg-[var(--ink)] text-[var(--surface)] border-[var(--ink)]"
                    : "bg-[var(--bg)] text-[var(--ink)] border-[var(--line)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <ul className="space-y-3 list-none p-0 m-0">
          {currentTabItems.map((item, idx) => (
            <ImpactExplainer key={idx} item={item} language={language} />
          ))}
        </ul>
      </div>

      {/* When to see a doctor (high-contrast calm amber style) */}
      <div
        className="print-break-avoid rounded-[14px] border p-4"
        style={{
          backgroundColor: "var(--warn-bg)",
          borderColor: "var(--warn-border)",
          color: "var(--warn-ink)",
        }}
      >
        <h4
          className="text-base font-bold flex items-center gap-2"
          style={{ color: "var(--warn-ink)" }}
        >
          <Stethoscope
            className="w-5 h-5 shrink-0"
            style={{ color: "var(--warn-icon)" }}
            aria-hidden="true"
          />
          {t.warningSignsTitle}
        </h4>
        <ul
          className="mt-2.5 list-disc pl-5 space-y-1.5 text-sm"
          style={{ color: "var(--warn-ink)" }}
        >
          {plan.warningSigns.map((sign, i) => (
            <li key={i}>{sign}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
