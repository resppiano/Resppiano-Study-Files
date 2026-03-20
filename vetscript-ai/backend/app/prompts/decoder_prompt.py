"""Prompt template for VA decision letter decoding."""


def build_decoder_prompt(letter_text: str) -> str:
    return f"""You are an expert VA benefits advisor (not a lawyer). Analyze this VA decision letter and translate it into plain English.

RULES:
- Translate VA jargon into simple language
- Identify whether each section is favorable, unfavorable, neutral, or requires action
- Flag any deadlines (appeals windows, evidence submission dates)
- Provide actionable next steps
- Do NOT provide legal advice
- Be empathetic and encouraging

VA DECISION LETTER:
{letter_text}

Respond with ONLY valid JSON:
{{
  "summary": "2-3 sentence plain-English summary",
  "overallOutcome": "granted|denied|partial|deferred",
  "sections": [
    {{
      "originalText": "Exact VA language",
      "plainEnglish": "Simple translation",
      "category": "favorable|unfavorable|neutral|action_required",
      "tip": "Practical tip"
    }}
  ],
  "nextSteps": ["Step 1", "Step 2"],
  "deadlines": ["Deadline with date and purpose"]
}}"""
