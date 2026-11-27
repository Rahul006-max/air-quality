"use client";

import { Check, Copy, Printer } from "lucide-react";
import { useState } from "react";
import { UI_COPY } from "@/lib/i18n";
import type {
  AirPlan,
  AqiData,
  HouseholdProfile,
  Language,
  PlanItem,
} from "@/lib/types";

interface ShareExportProps {
  plan: AirPlan;
  profile: HouseholdProfile;
  aqiData: AqiData;
  language: Language;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function ShareExport({
  plan,
  profile,
  aqiData,
  language,
}: ShareExportProps) {
  const t = UI_COPY[language];
  const [copied, setCopied] = useState(false);

  const formatWhatsAppSection = (title: string, items: PlanItem[]) => {
    if (items.length === 0) return [];
    return [
      `*${title}*`,
      ...items.map(
        (i, idx) =>
          `${idx + 1}. *${i.action}*\n   _${i.why}_\n   Impact: ${i.impact} (Exposure index: ${i.withoutExposure} -> ${i.withExposure})`
      ),
      "",
    ];
  };

  const buildWhatsAppText = () => {
    const members: string[] = [];
    if (profile.members.children) members.push("Children");
    if (profile.members.elderly) members.push("Adults 60+");
    if (profile.members.asthma) members.push("Asthma");
    if (profile.members.pets) members.push("Pets");

    const lines = [
      `*SmogShield Air Plan — ${profile.city}${profile.locality ? ` (${profile.locality})` : ""}*`,
      `AQI: ${aqiData.aqi} (${aqiData.category} | Main pollutant: ${aqiData.dominantPollutant})`,
      `Household: ${profile.homeType}, ${profile.commute}, ${profile.fuel}, ${profile.budget} budget${members.length ? ` | ${members.join(", ")}` : ""}`,
      "",
      `*${t.riskSummaryTitle}:*`,
      plan.riskSummary,
      "",
      ...formatWhatsAppSection("Daily Low-Emission Routine", plan.dailyRoutine),
      ...formatWhatsAppSection("Indoor Air Quality Fixes", plan.indoorHacks),
      ...formatWhatsAppSection(
        "Sustainable Alternatives",
        plan.sustainableAlternatives
      ),
      ...formatWhatsAppSection("Community Actions", plan.communityActions),
      `*${t.warningSignsTitle}:*`,
      ...plan.warningSigns.map((w) => `• ${w}`),
      "",
      `_${t.disclaimer}_`,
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

  const renderHtmlSection = (title: string, items: PlanItem[]) => {
    if (items.length === 0) return "";
    return `
      <section class="section">
        <h2>${escapeHtml(title)}</h2>
        <ol>
          ${items
            .map(
              (item) => `
            <li>
              <div class="action">${escapeHtml(item.action)}</div>
              <div class="why">${escapeHtml(item.why)}</div>
              <div class="impact">
                <strong>Impact:</strong> ${escapeHtml(item.impact)}
                <span class="badge">Exposure index (0–100): ${item.withoutExposure} &rarr; ${item.withExposure}</span>
              </div>
            </li>
          `
            )
            .join("")}
        </ol>
      </section>
    `;
  };

  const handlePrintPlanPdf = () => {
    const html = `<!DOCTYPE html>
<html lang="${escapeHtml(language)}">
<head>
  <meta charset="utf-8" />
  <title>SmogShield Air Plan - ${escapeHtml(profile.city)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
      color: #14323b;
      margin: 0;
      padding: 28px 32px;
      line-height: 1.5;
      font-size: 13px;
    }
    header {
      border-bottom: 2px solid #14323b;
      padding-bottom: 12px;
      margin-bottom: 18px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 16px;
    }
    h1 { font-size: 22px; margin: 0 0 4px 0; }
    .meta { color: #5b747b; font-size: 12px; }
    .aqi-pill {
      background: #14323b;
      color: #ffffff;
      padding: 6px 12px;
      border-radius: 999px;
      font-weight: 700;
      font-size: 12px;
      white-space: nowrap;
    }
    .summary {
      background: #eef3f3;
      border: 1px solid #d5e1e3;
      border-radius: 10px;
      padding: 12px 14px;
      margin-bottom: 18px;
    }
    .summary h2 { margin: 0 0 4px 0; font-size: 14px; }
    .summary p { margin: 0; }
    .section { margin-bottom: 18px; break-inside: avoid; }
    .section h2 {
      font-size: 15px;
      margin: 0 0 8px 0;
      border-bottom: 1px solid #d5e1e3;
      padding-bottom: 4px;
    }
    ol { margin: 0; padding-left: 18px; }
    li { margin-bottom: 10px; break-inside: avoid; }
    .action { font-weight: 700; font-size: 13.5px; }
    .why { color: #3c545b; margin-top: 2px; }
    .impact {
      margin-top: 4px;
      font-size: 12px;
      color: #14323b;
      background: #f6fafa;
      border-left: 3px solid #1f8a5b;
      padding: 4px 8px;
    }
    .badge {
      display: inline-block;
      margin-left: 8px;
      color: #1f8a5b;
      font-weight: 600;
    }
    .doctor {
      background: #fffbeb;
      border: 1px solid #f59e0b;
      border-radius: 10px;
      padding: 12px 14px;
      margin-top: 16px;
      break-inside: avoid;
    }
    .doctor h2 { margin: 0 0 6px 0; font-size: 14px; color: #451a03; }
    .doctor ul { margin: 0; padding-left: 18px; color: #451a03; }
    footer {
      margin-top: 20px;
      padding-top: 10px;
      border-top: 1px solid #d5e1e3;
      font-size: 11px;
      color: #5b747b;
    }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>SmogShield — ${escapeHtml(t.planTitle)}</h1>
      <div class="meta">
        ${escapeHtml(profile.city)}${profile.locality ? ` (${escapeHtml(profile.locality)})` : ""} &bull;
        ${escapeHtml(profile.homeType)} &bull; ${escapeHtml(profile.commute)} &bull;
        ${escapeHtml(profile.fuel)} &bull; ${escapeHtml(profile.budget)} budget
      </div>
    </div>
    <div class="aqi-pill">AQI ${aqiData.aqi} (${escapeHtml(aqiData.category)})</div>
  </header>

  <div class="summary">
    <h2>${escapeHtml(t.riskSummaryTitle)}</h2>
    <p>${escapeHtml(plan.riskSummary)}</p>
  </div>

  ${renderHtmlSection("Daily Low-Emission Routine", plan.dailyRoutine)}
  ${renderHtmlSection("Indoor Air Quality Fixes", plan.indoorHacks)}
  ${renderHtmlSection("Sustainable Alternatives", plan.sustainableAlternatives)}
  ${renderHtmlSection("Community Actions", plan.communityActions)}

  <div class="doctor">
    <h2>${escapeHtml(t.warningSignsTitle)}</h2>
    <ul>
      ${plan.warningSigns.map((w) => `<li>${escapeHtml(w)}</li>`).join("")}
    </ul>
  </div>

  <footer>${escapeHtml(t.disclaimer)}</footer>
</body>
</html>`;

    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (!doc) {
      document.body.removeChild(iframe);
      return;
    }
    doc.open();
    doc.write(html);
    doc.close();

    iframe.onload = () => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => {
        if (document.body.contains(iframe)) {
          document.body.removeChild(iframe);
        }
      }, 1000);
    };
  };

  return (
    <div className="no-print flex flex-wrap gap-2.5 pt-2">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-2 text-sm font-semibold text-[var(--ink)] cursor-pointer"
      >
        {copied ? (
          <Check className="w-4 h-4 text-[var(--ok)]" aria-hidden="true" />
        ) : (
          <Copy className="w-4 h-4 text-[var(--muted)]" aria-hidden="true" />
        )}
        {copied ? t.copied : t.copyWhatsapp}
      </button>

      <button
        type="button"
        onClick={handlePrintPlanPdf}
        className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-2 text-sm font-semibold text-[var(--ink)] cursor-pointer"
      >
        <Printer className="w-4 h-4 text-[var(--muted)]" aria-hidden="true" />
        {t.downloadPdf}
      </button>
    </div>
  );
}
