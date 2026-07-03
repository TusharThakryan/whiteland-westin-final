"use client";

import { useEffect, useRef, useState } from "react";
import { SUGGESTED_PROMPTS } from "@/lib/conciergeKnowledge";

const GREETING = {
  role: "assistant",
  content:
    "Hello, I'm Ava — the concierge for Whiteland Westin Residences. Ask me about pricing, floor plans, amenities, or location, and I'll help right away.",
};

export default function AIConcierge({ onOpenEnquiry }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  async function send(text) {
    const content = text ?? input;
    if (!content.trim() || loading) return;
    const newMessages = [...messages, { role: "user", content }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: "I'm having trouble connecting right now — please try again, or tap below to speak with our team directly.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open AI concierge"
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-ink-900 text-brass-300 shadow-panel transition hover:scale-105 md:bottom-8 md:right-8"
      >
        <span className="absolute inset-0 rounded-full border border-brass-400 animate-pulseRing" />
        {open ? (
          <span className="text-xl">✕</span>
        ) : (
          <span className="font-display text-lg italic">Ava</span>
        )}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[70vh] max-h-[560px] w-[92vw] max-w-sm flex-col overflow-hidden rounded-sm border border-brass-200 bg-parchment-soft shadow-panel md:bottom-28 md:right-8">
          <div className="flex items-center gap-3 bg-ink-900 px-5 py-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brass-500/20 font-display italic text-brass-300">
              A
            </div>
            <div>
              <p className="text-sm font-semibold text-parchment">Ava · AI Concierge</p>
              <p className="text-[11px] text-parchment/50">Usually replies instantly</p>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-sm px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-brass-500 text-ink-900"
                      : "border border-ink-700/10 bg-white text-ink-700"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-sm border border-ink-700/10 bg-white px-4 py-2.5 text-sm text-stone">
                  Ava is typing…
                </div>
              </div>
            )}
          </div>

          {messages.length < 3 && (
            <div className="flex flex-wrap gap-2 px-4 pb-3">
              {SUGGESTED_PROMPTS.map((p) => (
                <button
                  key={p}
                  onClick={() => send(p)}
                  className="rounded-full border border-brass-300 px-3 py-1.5 text-[11px] text-brass-700 transition hover:bg-brass-50"
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          <div className="border-t border-ink-700/10 bg-parchment-soft p-3">
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask about price, amenities, location…"
                className="field !py-2.5 text-sm"
              />
              <button
                onClick={() => send()}
                disabled={loading}
                aria-label="Send"
                className="flex h-10 w-10 flex-none items-center justify-center rounded-sm bg-brass-500 text-ink-900 transition hover:bg-brass-400 disabled:opacity-50"
              >
                →
              </button>
            </div>
            <button
              onClick={onOpenEnquiry}
              className="mt-2 w-full text-center text-[11px] uppercase tracking-widest2 text-stone transition hover:text-brass-600"
            >
              Prefer a callback? Talk to our team →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
