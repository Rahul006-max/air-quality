"use client";

import { MessageSquare, Send } from "lucide-react";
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
      className="no-print brutal-card bg-white dark:bg-[#140e24] p-5 space-y-3"
    >
      <div className="flex items-center justify-between border-b-2 border-zinc-950 dark:border-purple-500 pb-2">
        <h3
          id="chat-heading"
          className="text-sm font-black uppercase tracking-wider font-mono text-zinc-950 dark:text-[#39ff14] flex items-center gap-2"
        >
          <MessageSquare className="w-4 h-4 text-purple-700 dark:text-[#39ff14]" aria-hidden="true" />
          [CHAT] {t.chatTitle}
        </h3>
        <span className="text-[10px] font-mono font-black bg-purple-700 text-[#39ff14] px-1.5 py-0.5 border border-zinc-950">
          AIR_ONLY
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {SUGGESTIONS[language].map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => sendMessage(q)}
            disabled={streaming}
            className="border-2 border-zinc-950 dark:border-purple-500 bg-[#39ff14]/25 dark:bg-zinc-900 px-3 py-1 text-xs font-bold font-mono text-zinc-950 dark:text-[#39ff14] hover:bg-[#39ff14] hover:text-zinc-950 cursor-pointer text-left transition-colors"
          >
            &gt; {q}
          </button>
        ))}
      </div>

      {messages.length > 0 && (
        <div
          className="max-h-72 overflow-y-auto space-y-2.5 border-2 border-zinc-950 dark:border-purple-500 bg-zinc-100 dark:bg-zinc-950 p-3"
          aria-live="polite"
        >
          {messages.map((m) => (
            <div
              key={m.id}
              className={`border-2 border-zinc-950 px-3 py-2 text-xs leading-relaxed ${
                m.role === "user"
                  ? "ml-8 bg-purple-700 text-[#39ff14] font-bold shadow-[2px_2px_0px_#09090b]"
                  : "mr-4 bg-white dark:bg-zinc-900 text-zinc-950 dark:text-zinc-100 dark:border-[#39ff14] shadow-[2px_2px_0px_#9333ea]"
              }`}
            >
              {m.content || "..."}
            </div>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.chatPlaceholder}
          aria-label={t.chatPlaceholder}
          className="flex-1 border-2 border-zinc-950 dark:border-purple-500 bg-white dark:bg-zinc-900 px-3 py-2 text-sm font-medium text-zinc-950 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-[#39ff14]"
        />
        <button
          type="submit"
          disabled={streaming || !input.trim()}
          aria-label={t.send}
          className="brutal-btn inline-flex items-center gap-1.5 bg-[#39ff14] text-zinc-950 px-4 py-2 text-sm font-black uppercase font-mono disabled:opacity-50 cursor-pointer"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">{t.send}</span>
        </button>
      </form>
    </section>
  );
}
