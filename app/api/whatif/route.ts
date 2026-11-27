import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { generateFallbackWhatIf } from "@/lib/fallback";
import { generateWithFallbackModels } from "@/lib/gemini";
import { buildWhatIfPrompt } from "@/lib/prompts";
import type {
  AqiData,
  HouseholdProfile,
  Language,
  WhatIfChoiceId,
} from "@/lib/types";
import { computeWhatIfScore } from "@/lib/whatif";

interface WhatIfRequestBody {
  profile: HouseholdProfile;
  aqiData: AqiData;
  selected: WhatIfChoiceId[];
  language?: Language;
}

export async function POST(request: Request) {
  let body: WhatIfRequestBody;
  try {
    body = (await request.json()) as WhatIfRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { profile, aqiData, selected = [], language = "en" } = body;
  const result = computeWhatIfScore(aqiData.aqi, profile, selected);

  if (selected.length === 0) {
    return NextResponse.json({
      result,
      explanation: "",
      mode: "offline",
    });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    return NextResponse.json({
      result,
      explanation: generateFallbackWhatIf(profile, aqiData, result, language),
      mode: "offline",
    });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await generateWithFallbackModels(
      ai,
      buildWhatIfPrompt(profile, aqiData, result, language),
      { temperature: 0.4 }
    );
    return NextResponse.json({
      result,
      explanation: response.text.trim(),
      mode: "gemini",
    });
  } catch {
    return NextResponse.json({
      result,
      explanation: generateFallbackWhatIf(profile, aqiData, result, language),
      mode: "offline",
    });
  }
}
