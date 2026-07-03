import { NextResponse } from "next/server";
import { buildSystemPrompt, ruleBasedAnswer } from "@/lib/conciergeKnowledge";

// POST { messages: [{ role: "user" | "assistant", content: string }] }
// If ANTHROPIC_API_KEY is set, the concierge is powered live by Claude,
// grounded strictly in the project facts in lib/projectData.js.
// If it isn't set, the same endpoint falls back to a fast, deterministic,
// keyword-matched answer - so the assistant is fully functional with zero
// configuration and zero external cost.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const messages = Array.isArray(body?.messages) ? body.messages : [];
  const lastUserMessage = [...messages].reverse().find((m) => m.role === "user");
  const question = lastUserMessage?.content || "";

  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return NextResponse.json({
      reply: ruleBasedAnswer(question),
      mode: "offline",
    });
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 300,
        system: buildSystemPrompt(),
        messages: messages.map((m) => ({
          role: m.role === "assistant" ? "assistant" : "user",
          content: m.content,
        })),
      }),
    });

    if (!response.ok) {
      throw new Error(`Anthropic API responded ${response.status}`);
    }

    const data = await response.json();
    const text = (data.content || [])
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("\n")
      .trim();

    return NextResponse.json({
      reply: text || ruleBasedAnswer(question),
      mode: "live",
    });
  } catch (err) {
    console.error("Concierge live call failed, using fallback:", err);
    return NextResponse.json({
      reply: ruleBasedAnswer(question),
      mode: "offline",
    });
  }
}
