import { NextRequest, NextResponse } from "next/server";
import type { DecodedLetter } from "@/types/decoder";
import { buildDecoderPrompt } from "@/lib/prompts";

export async function POST(req: NextRequest) {
  try {
    const { letterText } = await req.json();

    if (!letterText || letterText.trim().length < 50) {
      return NextResponse.json(
        { error: "Letter text must be at least 50 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Server misconfigured: missing API key" },
        { status: 500 }
      );
    }

    const prompt = buildDecoderPrompt(letterText);

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4096,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Anthropic API error:", errText);
      return NextResponse.json(
        { error: "AI decoding failed. Please try again." },
        { status: 502 }
      );
    }

    const aiResponse = await response.json();
    const rawContent =
      aiResponse.content?.[0]?.text ?? "{}";

    const result = parseDecoderResponse(rawContent);
    return NextResponse.json(result);
  } catch (err) {
    console.error("Decode error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

function parseDecoderResponse(raw: string): DecodedLetter {
  // Extract JSON from possible markdown code block
  const jsonMatch = raw.match(/```json\s*([\s\S]*?)```/);
  const jsonStr = jsonMatch ? jsonMatch[1] : raw;

  try {
    const parsed = JSON.parse(jsonStr);
    return {
      summary: parsed.summary ?? "Could not generate summary.",
      overallOutcome: parsed.overallOutcome ?? "partial",
      sections: parsed.sections ?? [],
      nextSteps: parsed.nextSteps ?? [],
      deadlines: parsed.deadlines ?? [],
    };
  } catch {
    return {
      summary: raw.slice(0, 500),
      overallOutcome: "partial",
      sections: [],
      nextSteps: ["Contact your local VSO for help interpreting this letter."],
      deadlines: [],
    };
  }
}
