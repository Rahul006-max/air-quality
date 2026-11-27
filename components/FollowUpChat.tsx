"use client";

import { Send } from "lucide-react";
import { useRef, useState } from "react";
import { UI_COPY } from "@/lib/i18n";
import type {
  AirPlan,
  AqiData,
  ChatMessage,
  HouseholdProfile,
  Language,
} from "@/lib/types";

interface FollowUpChatProps {
  profile: HouseholdProfile;
  aqiData: AqiData;
  plan: AirPlan | null;
  language: Language;
}

const SUGGESTIONS: Record<Language, string[]> = {
  en: [
    "Is it safe for my 5-year-old to go to school today?",
    "Which purifier under ₹8,000 or DIY option?",
  ],
  hi: [
    "क्या आज मेरे 5 साल के बच्चे का स्कूल जाना सुरक्षित है?",
    "₹8,000 से कम में कौन सा प्यूरीफायर या DIY उपाय बेहतर है?",
  ],
  kn: [
    "ಇಂದು ನನ್ನ 5 ವರ್ಷದ ಮಗು ಶಾಲೆಗೆ ಹೋಗುವುದು ಸುರಕ್ಷಿತವೇ?",
    "₹8,000 ಒಳಗೆ ಯಾವ ಪ್ಯೂರಿಫೈಯರ್ ಅಥವಾ DIY ಉತ್ತಮ?",
  ],
};

export function FollowUpChat({
  profile,
  aqiData,
  plan,
  language,
}: FollowUpChatProps) {
  const t = UI_COPY[language];
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const nextIdRef = useRef(0);

  const canSend = !streaming && input.trim().length > 0;

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || streaming) return;

    nextIdRef.current += 1;
    const seq = nextIdRef.current;
    const userMsg: ChatMessage = {
      id: `msg-${seq}-u`,
      role: "user",
      content: trimmed,
    };
    const assistantId = `msg-${seq}-a`;
    setMessages((prev) => [
      ...prev,
      userMsg,
      { id: assistantId, role: "assistant", content: "" },
    ]);
    setInput("");
    setStreaming(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: messages.map((m) => ({ role: m.role, content: m.content })),
          profile,
          aqiData,
          planSummary: plan?.riskSummary || "No plan generated yet.",
          language,
        }),
      });

      if (!res.body) throw new Error("No stream body");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: m.content + chunk } : m
          )
        );
      }
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                content:
                  "Sorry, I could not reach the chat service right now. Please try again.",
              }
            : m
        )
      );
    } finally {
      setStreaming(false);
    }
  };

  return (
    <section
      aria-labelledby="chat-heading"
      className="no-print ss-card p-6 space-y-4"
    >
      <h2 id="chat-heading" className="text-xl font-bold text-[var(--ink)]">
        {t.chatTitle}
      </h2>

      <div className="flex flex-wrap gap-2">
        {SUGGESTIONS[language].map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => sendMessage(q)}
            disabled={streaming}
            className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-3.5 py-1.5 text-sm font-medium text-[var(--ink)] cursor-pointer text-left"
          >
            {q}
          </button>
        ))}
      </div>

      {messages.length > 0 && (
        <div
          className="max-h-72 overflow-y-auto space-y-2.5 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] p-3.5"
          aria-live="polite"
        >
          {messages.map((m) => (
            <div
              key={m.id}
              className={`rounded-[12px] px-3.5 py-2.5 text-sm leading-relaxed ${
                m.role === "user"
                  ? "ml-8 bg-[var(--ink)] text-[var(--surface)]"
                  : "mr-4 bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)]"
              }`}
            >
              {m.content || (streaming ? t.chatTyping : "…")}
            </div>
          ))}
        </div>
      )}

      {streaming && (
        <p className="text-sm text-[var(--muted)]" aria-live="polite">
          {t.chatTyping}
        </p>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex gap-2.5"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.chatPlaceholder}
          aria-label={t.chatPlaceholder}
          className="flex-1 rounded-[12px] border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)]"
        />
        <button
          type="submit"
          disabled={!canSend}
          aria-label={t.send}
          className={`inline-flex items-center gap-1.5 rounded-[12px] px-4 py-2.5 text-sm font-semibold ${
            canSend
              ? "bg-[var(--ink)] text-[var(--surface)] cursor-pointer"
              : "bg-[var(--line)] text-[var(--muted)] opacity-60 cursor-not-allowed"
          }`}
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">{t.send}</span>
        </button>
      </form>
    </section>
  );
}
