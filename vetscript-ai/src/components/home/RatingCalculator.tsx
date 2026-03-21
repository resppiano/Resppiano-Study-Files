"use client";

import { useState } from "react";

const CONDITIONS = [
  { name: "PTSD", ratings: [0, 10, 30, 50, 70, 100] },
  { name: "Tinnitus", ratings: [0, 10] },
  { name: "Lower Back", ratings: [0, 10, 20, 40, 60, 100] },
  { name: "Migraines", ratings: [0, 10, 30, 50] },
  { name: "Knee", ratings: [0, 10, 20, 30, 40, 50, 60] },
  { name: "Sleep Apnea", ratings: [0, 30, 50, 100] },
];

function combinedRating(ratings: number[]): number {
  const sorted = ratings.filter((r) => r > 0).sort((a, b) => b - a);
  if (sorted.length === 0) return 0;
  let remaining = 100;
  for (const r of sorted) {
    remaining -= (remaining * r) / 100;
  }
  const combined = Math.round((100 - remaining) / 10) * 10;
  return Math.min(combined, 100);
}

function monthlyPay(rating: number): number {
  const payTable: Record<number, number> = {
    0: 0, 10: 171, 20: 338, 30: 524, 40: 755,
    50: 1075, 60: 1361, 70: 1716, 80: 1995, 90: 2241, 100: 3737,
  };
  return payTable[rating] ?? 0;
}

export function RatingCalculator() {
  const [selected, setSelected] = useState<Record<string, number>>({});

  const ratings = Object.values(selected);
  const combined = combinedRating(ratings);
  const monthly = monthlyPay(combined);

  return (
    <section className="pb-20" aria-label="VA rating calculator">
      <h2 className="mb-2 text-center text-3xl font-bold text-va-blue dark:text-blue-300">
        Estimate Your VA Rating
      </h2>
      <p className="mb-8 text-center text-gray-500 dark:text-gray-400">
        Select your conditions and ratings to see estimated combined disability
      </p>

      <div className="mx-auto max-w-2xl">
        <div className="card dark:border-gray-700 dark:bg-gray-800">
          <div className="grid gap-4 md:grid-cols-2">
            {CONDITIONS.map((cond) => (
              <div key={cond.name} className="flex items-center justify-between gap-4">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {cond.name}
                </label>
                <select
                  value={selected[cond.name] ?? 0}
                  onChange={(e) =>
                    setSelected((prev) => ({
                      ...prev,
                      [cond.name]: Number(e.target.value),
                    }))
                  }
                  className="input-field w-24 touch-target"
                  aria-label={`${cond.name} rating`}
                >
                  {cond.ratings.map((r) => (
                    <option key={r} value={r}>
                      {r}%
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          {/* Results */}
          <div className="mt-6 rounded-lg bg-gray-50 p-4 dark:bg-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Combined Rating</p>
                <p className="text-4xl font-bold text-va-blue dark:text-blue-300">{combined}%</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 dark:text-gray-400">Est. Monthly (2025)</p>
                <p className="text-4xl font-bold text-va-green">${monthly.toLocaleString()}</p>
              </div>
            </div>
            {combined > 0 && (
              <p className="mt-3 text-xs text-gray-400">
                Estimated based on single veteran rates without dependents.
                Actual compensation may vary. This is not a guarantee.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
