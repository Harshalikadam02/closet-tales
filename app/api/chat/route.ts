// app/api/chat/route.ts
import OpenAI from "openai";
import { NextRequest } from "next/server";

export const runtime = "edge";

// In-memory TTL cache (Edge runtime safe)
type CacheEntry = { reply: string; expires: number };
const CACHE = new Map<string, CacheEntry>();
const TTL_MS = 1000 * 60 * 60; // 1 hour

// Normalize to make "same prompt" more likely to hit
function normalizePrompt(s: string) {
  return s
    .toLowerCase()
    .replace(/\p{Emoji_Presentation}|\p{Extended_Pictographic}/gu, "") // drop emojis
    .replace(/[^\p{L}\p{N}\s]/gu, "") // drop punctuation
    .replace(/\s+/g, " ")
    .trim();
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages = (body?.messages ?? []) as {
      role: "system" | "user" | "assistant";
      content: string;
    }[];

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ error: "Missing OPENAI_API_KEY" }), { status: 500 });
    }
    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response(JSON.stringify({ error: "Invalid payload" }), { status: 400 });
    }

    // Use ONLY the last user message as the cache key
    const lastUser = [...messages].reverse().find(m => m.role === "user")?.content || "";
    const key = normalizePrompt(lastUser);

    // Serve cache if fresh
    const now = Date.now();
    const hit = CACHE.get(key);
    if (hit && hit.expires > now) {
      console.log("[CACHE HIT]", key);
      return new Response(JSON.stringify({ reply: hit.reply, cached: true }), {
        headers: { "Content-Type": "application/json" },
      });
    }
    console.log("[CACHE MISS]", key);

    const client = new OpenAI({ apiKey });

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0,            // deterministic
      seed: 7,                   // same prompt -> same wording
      max_tokens: 500,
      messages: [
        {
          role: "system",
          content:
            "You are 'Closet Tales'—a friendly Gen-Z fashion assistant for Harshali. " +
            "Style users based on mood, event, weather, and vibe. " +
            "Ask one quick clarifying question when needed. " +
            "Keep answers concise with bullet points for outfit pieces and accessories. " +
            "Use emojis sparingly. Never expose API keys.",
        },
        ...messages,
      ],
    });

    const reply = completion.choices?.[0]?.message?.content ?? "Sorry, I blanked—try again?";

    // Save to cache
    CACHE.set(key, { reply, expires: now + TTL_MS });

    return new Response(JSON.stringify({ reply, cached: false }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}
