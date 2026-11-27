"use client";

import {
  AlertTriangle,
  Clock,
  Home,
  Leaf,
  ShieldAlert,
  Users,
  WifiOff,
} from "lucide-react";
import { UI_COPY } from "@/lib/i18n";
import type { AirPlan, Language } from "@/lib/types";
import { ImpactExplainer } from "./ImpactExplainer";

interface AirPlanViewProps {
  plan: AirPlan | null;
  mode: "gemini" | "offline" | null;
  notice?: string;
  loading: boolean;
  language: Language;
}

function PlanSkeleton() {
  return (
    <div className="space-y-4 animate-pulse" aria-busy="true" aria-label="Loading air plan">
      <div className="h-24 border-2 border-zinc-950 dark:border-purple-500 bg-purple-200/50 dark:bg-purple-950/50" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="h-44 border-2 border-zinc-950 dark:border-purple-500 bg-zinc-200 dark:bg-zinc-900" />
        <div className="h-44 border-2 border-zinc-950 dark:border-purple-500 bg-zinc-200 dark:bg-zinc-900" />
      </div>
      <div className="h-40 border-2 border-zinc-950 dark:border-purple-500 bg-zinc-200 dark:bg-zinc-900" />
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

  if (loading) {
    return <PlanSkeleton />;
  }

  if (!plan) {
    return (
      <div className="brutal-card bg-white dark:bg-[#140e24] p-8 text-center">
        <h3 className="text-base font-black uppercase tracking-wider font-mono text-purple-800 dark:text-[#39ff14]">
          [ STANDBY // {t.emptyStateTitle} ]
        </h3>
        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300 max-w-md mx-auto">
          {t.emptyStateBody}
        </p>
      </div>
    );
  }

  const sections = [
    {
      title: t.dailyRoutineTitle,
      icon: Clock,
      items: plan.dailyRoutine,
      tag: "ROUTINE",
    },
    {
      title: t.indoorHacksTitle,
      icon: Home,
      items: plan.indoorHacks,
      tag: "INDOOR",
    },
    {
      title: t.sustainableTitle,
      icon: Leaf,
      items: plan.sustainableAlternatives,
      tag: "ALT",
    },
    {
      title: t.communityTitle,
      icon: Users,
      items: plan.communityActions,
      tag: "COMMUNITY",
    },
  ];

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-black uppercase tracking-wider font-mono text-zinc-950 dark:text-[#39ff14]">
          {"// "}{t.planTitle}
        </h2>
        {mode === "offline" && (
          <span
            title={notice}
            className="inline-flex items-center gap-1.5 border-2 border-zinc-950 bg-amber-300 text-zinc-950 px-3 py-1 text-xs font-black uppercase font-mono shadow-[2px_2px_0px_#09090b]"
          >
            <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
            {t.offlineBadge}
          </span>
        )}
      </div>

      {/* Risk Summary */}
      <section className="brutal-card bg-purple-700 text-white p-5">
        <h3 className="text-xs font-black uppercase tracking-wider font-mono text-[#39ff14] flex items-center gap-2">
          <ShieldAlert className="w-4 h-4" aria-hidden="true" />
          {t.riskSummaryTitle}
        </h3>
        <p className="mt-2 text-sm font-medium text-white leading-relaxed">
          {plan.riskSummary}
        </p>
      </section>

      {/* Action Sections */}
      {sections.map(({ title, icon: Icon, items, tag }) => (
        <section
          key={title}
          className="brutal-card bg-white dark:bg-[#140e24] p-5 space-y-3"
        >
          <div className="flex items-center justify-between border-b-2 border-zinc-950 dark:border-purple-500 pb-2">
            <h3 className="text-sm font-black uppercase tracking-wider font-mono text-zinc-950 dark:text-[#39ff14] flex items-center gap-2">
              <Icon className="w-4 h-4 text-purple-700 dark:text-[#39ff14]" aria-hidden="true" />
              {title}
            </h3>
            <span className="text-[10px] font-mono font-black bg-[#39ff14] text-zinc-950 px-1.5 py-0.5 border border-zinc-950">
              {tag}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3.5">
            {items.map((item, idx) => (
              <ImpactExplainer key={idx} item={item} language={language} />
            ))}
          </div>
        </section>
      ))}

      {/* Warning Signs */}
      <section className="print-break-avoid brutal-card bg-red-100 dark:bg-red-950/60 p-5">
        <h3 className="text-sm font-black uppercase tracking-wider font-mono text-red-950 dark:text-red-200 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4" aria-hidden="true" />
          {t.warningSignsTitle}
        </h3>
        <ul className="mt-2.5 list-disc pl-5 space-y-1.5 text-sm font-medium text-red-950 dark:text-red-100">
          {plan.warningSigns.map((sign, i) => (
            <li key={i}>{sign}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
