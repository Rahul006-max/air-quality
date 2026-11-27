"use client";

import { Check, Copy, Printer } from "lucide-react";
import { useState } from "react";
import { UI_COPY } from "@/lib/i18n";
import type { AirPlan, AqiData, HouseholdProfile, Language } from "@/lib/types";

interface ShareExportProps {
  plan: AirPlan;
  profile: HouseholdProfile;
  aqiData: AqiData;
  language: Language;
}

export function ShareExport({
  plan,
  profile,
  aqiData,
  language,
}: ShareExportProps) {
  const t = UI_COPY[language];
  const [copied, setCopied] = useState(false);

  const buildWhatsAppText = () => {
    const lines = [
      `*SmogShield Air Plan — ${profile.city}*`,
      `AQI: ${aqiData.aqi} (${aqiData.category}, ${aqiData.dominantPollutant})`,
      "",
      `*Summary:* ${plan.riskSummary}`,
      "",
      "*Daily Routine:*",
      ...plan.dailyRoutine.map((i) => `• ${i.action} (${i.impact})`),
      "",
      "*Indoor Hacks:*",
      ...plan.indoorHacks.map((i) => `• ${i.action}`),
      "",
      "*Community Actions:*",
      ...plan.communityActions.map((i) => `• ${i.action}`),
      "",
      "_Note: Estimates are approximate; consult a doctor for symptoms._",
    ];
    return lines.join("\n");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div className="no-print flex flex-wrap gap-3">
      <button
        type="button"
        onClick={handleCopy}
        className="brutal-btn inline-flex items-center gap-2 bg-[#39ff14] text-zinc-950 px-3.5 py-2 text-xs font-black uppercase font-mono cursor-pointer"
      >
        {copied ? (
          <Check className="w-4 h-4" aria-hidden="true" />
        ) : (
          <Copy className="w-4 h-4" aria-hidden="true" />
        )}
        {copied ? t.copied : t.copyWhatsapp}
      </button>

      <button
        type="button"
        onClick={() => window.print()}
        className="brutal-btn inline-flex items-center gap-2 bg-purple-700 text-white px-3.5 py-2 text-xs font-black uppercase font-mono cursor-pointer"
      >
        <Printer className="w-4 h-4 text-[#39ff14]" aria-hidden="true" />
        {t.downloadPdf}
      </button>
    </div>
  );
}
