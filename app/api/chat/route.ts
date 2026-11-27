import { GoogleGenAI } from "@google/genai";
import { generateFallbackChatReply } from "@/lib/fallback";
import { generateStreamWithFallbackModels } from "@/lib/gemini";
import { buildChatSystemPrompt, isAirQualityTopic } from "@/lib/prompts";
import type { AqiData, HouseholdProfile, Language } from "@/lib/types";

interface ChatRequestBody {
  message: string;
  history?: Array<{ role: "user" | "assistant"; content: string }>;
  profile: HouseholdProfile;
  aqiData: AqiData;
  planSummary: string;
  language?: Language;
}

function streamText(text: string, mode: "gemini" | "offline") {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(encoder.encode(text));
      controller.close();
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-SmogShield-Mode": mode,
    },
  });
}

export async function POST(request: Request) {
  let body: ChatRequestBody;
  try {
    body = (await request.json()) as ChatRequestBody;
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const {
    message,
    history = [],
    profile,
    aqiData,
    planSummary = "",
    language = "en",
  } = body;

  if (!message?.trim()) {
    return new Response("Message required", { status: 400 });
  }

  if (!isAirQualityTopic(message)) {
    return streamText(
      generateFallbackChatReply(message, profile, aqiData, language, true),
      "offline"
    );
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    return streamText(
      generateFallbackChatReply(message, profile, aqiData, language, false),
      "offline"
    );
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const systemPrompt = buildChatSystemPrompt(
      profile,
      aqiData,
      planSummary,
      language
    );

    const conversation = [
      ...history.slice(-6).map((h) => `${h.role.toUpperCase()}: ${h.content}`),
      `USER: ${message}`,
    ].join("\n");

    const { stream: responseStream } = await generateStreamWithFallbackModels(
      ai,
      `${systemPrompt}\n\nConversation:\n${conversation}\n\nASSISTANT:`,
      { temperature: 0.2 }
    );

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of responseStream) {
            const text = chunk.text;
            if (text) controller.enqueue(encoder.encode(text));
          }
          controller.close();
        } catch (err) {
          console.error("[/api/chat] stream error:", err);
          controller.enqueue(
            encoder.encode(
              "\n\n" +
                generateFallbackChatReply(
                  message,
                  profile,
                  aqiData,
                  language,
                  false
                )
            )
          );
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-SmogShield-Mode": "gemini",
      },
    });
  } catch (err) {
    console.error("[/api/chat] Gemini error:", err);
    return streamText(
      generateFallbackChatReply(message, profile, aqiData, language, false),
      "offline"
    );
  }
}
