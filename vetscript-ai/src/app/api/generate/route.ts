import { NextRequest, NextResponse } from "next/server";
import type { StatementFormData, GeneratedStatement } from "@/types/statement";
import { buildStatementPrompt } from "@/lib/prompts";

export async function POST(req: NextRequest) {
  try {
    const body: StatementFormData = await req.json();

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Server misconfigured: missing API key" },
        { status: 500 }
      );
    }

    const prompt = buildStatementPrompt(body);

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2048,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Anthropic API error:", errText);
      return NextResponse.json(
        { error: "AI generation failed. Please try again." },
        { status: 502 }
      );
    }

    const aiResponse = await response.json();
    const rawContent =
      aiResponse.content?.[0]?.text ?? "Generation produced no output.";

    // Parse the structured response
    const result = parseStatementResponse(rawContent);
    return NextResponse.json(result);
  } catch (err) {
    console.error("Generate error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

function parseStatementResponse(raw: string): GeneratedStatement {
  // Try to extract JSON if model wrapped it
  const jsonMatch = raw.match(/```json\s*([\s\S]*?)```/);
  if (jsonMatch) {
    try {
      return JSON.parse(jsonMatch[1]);
    } catch {
      // fall through to plain text handling
    }
  }

  // Try direct JSON parse
  try {
    const parsed = JSON.parse(raw);
    if (parsed.content) return parsed;
  } catch {
    // fall through
  }

  // Plain text fallback
  const words = raw.split(/\s+/).length;
  return {
    content: raw,
    wordCount: words,
    readabilityScore: 8,
    suggestions: [
      "Consider adding specific dates to strengthen your timeline.",
      "Ask a buddy who served with you to write a supporting statement.",
      "Attach any medical records that reference this condition.",
    ],
  };
}
