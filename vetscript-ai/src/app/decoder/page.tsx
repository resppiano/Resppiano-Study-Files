"use client";

import { useState } from "react";
import type { DecodedLetter } from "@/types/decoder";

export default function DecoderPage() {
  const [letterText, setLetterText] = useState("");
  const [result, setResult] = useState<DecodedLetter | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDecode() {
    if (letterText.trim().length < 50) {
      setError("Please paste at least 50 characters of your decision letter.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/decode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ letterText }),
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || `Server error ${res.status}`);
      }
      const data: DecodedLetter = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Decode failed");
    } finally {
      setLoading(false);
    }
  }

  const outcomeColors = {
    granted: "bg-green-100 text-green-800",
    denied: "bg-red-100 text-red-800",
    partial: "bg-yellow-100 text-yellow-800",
    deferred: "bg-blue-100 text-blue-800",
  };

  const categoryColors = {
    favorable: "border-l-va-green",
    unfavorable: "border-l-va-red",
    neutral: "border-l-gray-400",
    action_required: "border-l-va-gold",
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-3xl font-bold text-va-blue">
          Decision Letter Decoder
        </h1>
        <p className="text-gray-600">
          Paste your VA decision letter below and we&apos;ll translate it into
          plain English with actionable next steps.
        </p>
      </div>

      {!result ? (
        <div className="card">
          <label className="label">Paste your decision letter</label>
          <textarea
            className="input-field min-h-[250px] font-mono text-sm"
            placeholder="Paste the full text of your VA decision letter here..."
            value={letterText}
            onChange={(e) => setLetterText(e.target.value)}
          />

          <div className="mt-6 flex items-center justify-between">
            <p className="text-xs text-gray-400">
              Your letter is processed securely and never stored permanently.
            </p>
            <button
              className="btn-primary flex items-center gap-2"
              onClick={handleDecode}
              disabled={loading}
            >
              {loading ? "Decoding..." : "Decode My Letter"}
            </button>
          </div>

          {error && (
            <div className="mt-4 rounded-md bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}
        </div>
      ) : (
        <div>
          {/* Summary */}
          <div className="card mb-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">Summary</h2>
              <span
                className={`rounded-full px-3 py-1 text-sm font-semibold capitalize ${
                  outcomeColors[result.overallOutcome]
                }`}
              >
                {result.overallOutcome}
              </span>
            </div>
            <p className="text-gray-700">{result.summary}</p>
          </div>

          {/* Decoded sections */}
          <h3 className="mb-3 text-lg font-semibold">Section Breakdown</h3>
          <div className="space-y-4">
            {result.sections.map((section, i) => (
              <div
                key={i}
                className={`card border-l-4 ${categoryColors[section.category]}`}
              >
                <div className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-400">
                  {section.category.replace("_", " ")}
                </div>
                <blockquote className="mb-3 border-l-2 border-gray-200 pl-3 text-sm italic text-gray-500">
                  {section.originalText}
                </blockquote>
                <p className="mb-2 text-sm text-gray-800">
                  {section.plainEnglish}
                </p>
                <p className="rounded bg-blue-50 p-2 text-xs text-blue-700">
                  Tip: {section.tip}
                </p>
              </div>
            ))}
          </div>

          {/* Next steps */}
          {result.nextSteps.length > 0 && (
            <div className="card mt-6">
              <h3 className="mb-3 text-lg font-semibold text-va-blue">
                Recommended Next Steps
              </h3>
              <ol className="list-inside list-decimal space-y-2 text-sm text-gray-700">
                {result.nextSteps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
          )}

          {/* Deadlines */}
          {result.deadlines.length > 0 && (
            <div className="mt-4 rounded-md bg-red-50 p-4">
              <h4 className="mb-2 font-semibold text-red-800">
                Important Deadlines
              </h4>
              <ul className="list-inside list-disc space-y-1 text-sm text-red-700">
                {result.deadlines.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 flex gap-3">
            <button
              onClick={() => {
                setResult(null);
                setLetterText("");
              }}
              className="btn-secondary"
            >
              Decode Another Letter
            </button>
          </div>

          <p className="mt-4 text-xs text-gray-400">
            This analysis is AI-generated and does not constitute legal advice.
          </p>
        </div>
      )}
    </div>
  );
}
