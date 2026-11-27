import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { z } from "zod";
import { generateFallbackPlan } from "@/lib/fallback";
import { generateWithFallbackModels } from "@/lib/gemini";
import { getImpactFromRule, inferRuleKeyFromText } from "@/lib/impact";
import { buildAirPlanPrompt, buildRepairPrompt } from "@/lib/prompts";
import {
  AirPlanSchema,
  type AirPlan,
  type AqiData,
  type HouseholdProfile,
  type Language,
  type PlanApiResponse,
  type PlanItem,
} from "@/lib/types";

function normalizePlanWithRules(plan: AirPlan, aqi: number): AirPlan {
  const mapItem = (item: PlanItem): PlanItem => {
    const ruleKey = inferRuleKeyFromText(`${item.action} ${item.why}`, aqi);
    const { withoutExposure, withExposure } = getImpactFromRule(ruleKey, aqi);
    return { ...item, withoutExposure, withExposure };
  };
  return {
    ...plan,
    dailyRoutine: plan.dailyRoutine.slice(0, 3).map(mapItem),
    indoorHacks: plan.indoorHacks.slice(0, 3).map(mapItem),
    sustainableAlternatives: plan.sustainableAlternatives.slice(0, 2).map(mapItem),
    communityActions: plan.communityActions.slice(0, 2).map(mapItem),
  };
}

interface PlanRequestBody {
  profile: HouseholdProfile;
  aqiData: AqiData;
  language?: Language;
}

function parseJsonSafely(text: string): unknown {
  const cleaned = text
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "");
  return JSON.parse(cleaned);
}

export async function POST(request: Request) {
  let body: PlanRequestBody;
  try {
    body = (await request.json()) as PlanRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { profile, aqiData, language = "en" } = body;
  if (!profile?.city || typeof aqiData?.aqi !== "number") {
    return NextResponse.json(
      { error: "Missing required city or AQI data" },
      { status: 400 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    const resp: PlanApiResponse = {
      plan: generateFallbackPlan(profile, aqiData, language),
      mode: "offline",
      notice: "GEMINI_API_KEY not set — showing deterministic offline plan.",
    };
    return NextResponse.json(resp);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = buildAirPlanPrompt(profile, aqiData, language);
    const jsonSchema = z.toJSONSchema(AirPlanSchema);

    const first = await generateWithFallbackModels(ai, prompt, {
      responseMimeType: "application/json",
      responseJsonSchema: jsonSchema,
      temperature: 0.4,
    });

    const rawText = first.text;
    let usedModel = first.model;
    let parsed: unknown;
    let validation = AirPlanSchema.safeParse(undefined);

    try {
      parsed = parseJsonSafely(rawText);
      validation = AirPlanSchema.safeParse(parsed);
    } catch {
      // Will trigger repair retry below
    }

    if (!validation.success) {
      const errorMsg = validation.success
        ? ""
        : validation.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
      const repairPrompt = buildRepairPrompt(rawText, errorMsg || "Invalid JSON syntax");
      const retry = await generateWithFallbackModels(ai, repairPrompt, {
        responseMimeType: "application/json",
        responseJsonSchema: jsonSchema,
        temperature: 0.2,
      });
      usedModel = retry.model;
      const retryParsed = parseJsonSafely(retry.text);
      const retryValidation = AirPlanSchema.safeParse(retryParsed);
      if (retryValidation.success) {
        const resp: PlanApiResponse = {
          plan: normalizePlanWithRules(retryValidation.data, aqiData.aqi),
          mode: "gemini",
          model: usedModel,
        };
        return NextResponse.json(resp);
      }
      throw new Error("Schema validation failed after repair retry");
    }

    const resp: PlanApiResponse = {
      plan: normalizePlanWithRules(validation.data, aqiData.aqi),
      mode: "gemini",
      model: usedModel,
    };
    return NextResponse.json(resp);
  } catch (err) {
    console.error("[/api/plan] Gemini error, using fallback:", err);
    const resp: PlanApiResponse = {
      plan: generateFallbackPlan(profile, aqiData, language),
      mode: "offline",
      notice: "Live Gemini request failed — showing deterministic offline plan.",
    };
    return NextResponse.json(resp);
  }
}
