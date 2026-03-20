"""Anthropic Claude integration for statement generation and letter decoding."""

import json
import os

import anthropic

_client: anthropic.AsyncAnthropic | None = None


def _get_client() -> anthropic.AsyncAnthropic:
    global _client
    if _client is None:
        api_key = os.environ.get("ANTHROPIC_API_KEY")
        if not api_key:
            raise RuntimeError("ANTHROPIC_API_KEY not set")
        _client = anthropic.AsyncAnthropic(api_key=api_key)
    return _client


async def generate_statement(data: dict) -> dict:
    """Generate a VA personal statement from structured intake data."""
    from app.prompts.statement_prompt import build_statement_prompt

    prompt = build_statement_prompt(data)
    client = _get_client()

    message = await client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=2048,
        messages=[{"role": "user", "content": prompt}],
    )

    raw = message.content[0].text
    return _parse_json_response(raw, fallback_type="statement")


async def decode_letter(letter_text: str) -> dict:
    """Decode a VA decision letter into plain English."""
    from app.prompts.decoder_prompt import build_decoder_prompt

    prompt = build_decoder_prompt(letter_text)
    client = _get_client()

    message = await client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=4096,
        messages=[{"role": "user", "content": prompt}],
    )

    raw = message.content[0].text
    return _parse_json_response(raw, fallback_type="decoder")


def _parse_json_response(raw: str, fallback_type: str) -> dict:
    """Extract JSON from model response, with fallback handling."""
    # Try markdown-wrapped JSON
    import re

    json_match = re.search(r"```json\s*([\s\S]*?)```", raw)
    json_str = json_match.group(1) if json_match else raw

    try:
        return json.loads(json_str)
    except json.JSONDecodeError:
        if fallback_type == "statement":
            words = len(raw.split())
            return {
                "content": raw,
                "wordCount": words,
                "readabilityScore": 8,
                "suggestions": [
                    "Consider adding specific dates to strengthen your timeline.",
                    "Ask a buddy who served with you to write a supporting statement.",
                ],
            }
        return {
            "summary": raw[:500],
            "overallOutcome": "partial",
            "sections": [],
            "nextSteps": ["Contact your local VSO for help interpreting this letter."],
            "deadlines": [],
        }
