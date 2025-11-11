"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles, SendHorizonal } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

export default function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hey, I’m Harshali – your closet BFF! Tell me your mood + event and I’ll style you ✨",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(e?: React.FormEvent) {
    e?.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { role: "assistant", content: data.reply || "Hmm, try again?" }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "Network error. Try again 😿" }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl p-4 space-y-4">
      {/* Header */}
      <header className="mb-2 flex items-center gap-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Sparkles />
        </div>
        <h1 className="font-heading text-3xl">AI Fashion Assistant</h1>
      </header>

      {/* Chat window */}
      <div
        ref={scroller}
        className="rounded-2xl bg-bubble-pink/70 backdrop-blur p-4 h-[62vh] overflow-y-auto border border-border"
      >
        {messages.map((m, i) => (
          <div
            key={i}
            className={`mb-3 flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 leading-relaxed shadow
                ${m.role === "user" ? "bg-lavender text-dark-text" : "bg-primary text-primary-foreground"}
              `}
            >
              {m.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-primary text-primary-foreground rounded-2xl px-4 py-3 shadow animate-pulse">
              thinking…
            </div>
          </div>
        )}
      </div>

      {/* Composer */}
      <form onSubmit={sendMessage} className="mt-2 flex gap-2">
        <input
          className="flex-1 rounded-xl border border-border bg-white/90 px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
          placeholder="Tell me your mood + event…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" disabled={loading} className="btn-primary inline-flex items-center gap-2 disabled:opacity-60">
          <SendHorizonal className="w-5 h-5" />
          Send
        </button>
      </form>
    </main>
  );
}
