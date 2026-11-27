import { GoogleGenAI, type GenerateContentConfig } from "@google/genai";

export function getCandidateModels(): string[] {
  const configured = process.env.GEMINI_MODEL?.trim();
  const defaults = [
    "gemini-3.6-flash",
    "gemini-3.5-flash",
    "gemini-3.5-flash-lite",
    "gemini-3.8-flash",
  ];
  const list = configured ? [configured, ...defaults] : defaults;
  return Array.from(new Set(list));
}

export async function generateWithFallbackModels(
  ai: GoogleGenAI,
  contents: string,
  config: GenerateContentConfig
): Promise<{ text: string; model: string }> {
  let lastError: unknown;
  for (const model of getCandidateModels()) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents,
        config,
      });
      const text = response.text ?? "";
      if (text.trim()) {
        return { text, model };
      }
    } catch (err) {
      lastError = err;
      console.warn(`[gemini] model ${model} failed, trying next:`, err);
    }
  }
  throw lastError ?? new Error("All Gemini models failed");
}

export async function generateStreamWithFallbackModels(
  ai: GoogleGenAI,
  contents: string,
  config: GenerateContentConfig
) {
  let lastError: unknown;
  for (const model of getCandidateModels()) {
    try {
      const stream = await ai.models.generateContentStream({
        model,
        contents,
        config,
      });
      return { stream, model };
    } catch (err) {
      lastError = err;
      console.warn(`[gemini-stream] model ${model} failed, trying next:`, err);
    }
  }
  throw lastError ?? new Error("All Gemini stream models failed");
}
