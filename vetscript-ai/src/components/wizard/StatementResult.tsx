"use client";

import { useState } from "react";
import type { GeneratedStatement } from "@/types/statement";

interface Props {
  result: GeneratedStatement;
  onStartOver: () => void;
}

export function StatementResult({ result, onStartOver }: Props) {
  const [copied, setCopied] = useState(false);

  async function copyToClipboard() {
    await navigator.clipboard.writeText(result.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-va-blue">Your Statement</h2>
        <div className="flex gap-2">
          <button onClick={copyToClipboard} className="btn-secondary text-sm">
            {copied ? "Copied!" : "Copy to Clipboard"}
          </button>
          <button onClick={onStartOver} className="btn-secondary text-sm">
            Start Over
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <div className="mb-4 flex gap-6 text-sm text-gray-500">
        <span>{result.wordCount} words</span>
        <span>Readability: Grade {result.readabilityScore}</span>
      </div>

      {/* Statement body */}
      <div className="card">
        <div className="whitespace-pre-wrap leading-relaxed text-gray-800">
          {result.content}
        </div>
      </div>

      {/* AI suggestions */}
      {result.suggestions.length > 0 && (
        <div className="mt-6">
          <h3 className="mb-2 text-lg font-semibold text-va-blue">
            Suggestions to Strengthen Your Claim
          </h3>
          <ul className="space-y-2">
            {result.suggestions.map((s, i) => (
              <li
                key={i}
                className="rounded-md bg-blue-50 p-3 text-sm text-blue-800"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-6 text-xs text-gray-400">
        This statement was AI-generated and should be reviewed before submission.
        VetScript.AI does not provide legal advice.
      </p>
    </div>
  );
}
