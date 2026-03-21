"use client";

import { useState } from "react";

const BEFORE_TEXT = `I hurt my back in the Army. It happened when I was deployed and I had to carry heavy stuff all the time. My back still hurts a lot and I can't do things I used to do. I went to sick call a few times. I think my back problems are from the military. Please give me disability for my back.`;

const AFTER_TEXT = `During my deployment to Kandahar Province, Afghanistan (2017–2018) as an Infantry Squad Leader (11B), I sustained a lumbar spine injury while conducting mounted patrol operations. On approximately 15 March 2018, our MRAP struck an IED, and the blast impact compressed my L4–L5 vertebrae. I was treated at the Forward Operating Base aid station and placed on a 72-hour profile.

Since separation, my chronic lower back pain has progressively worsened. I experience daily radiating pain (6–8/10) that limits my ability to sit for more than 30 minutes, bend to pick up my children, or perform my duties as a warehouse supervisor—resulting in 12 missed workdays in 2025.

My VA orthopedic provider, Dr. Martinez, has documented degenerative disc disease at L4–L5 consistent with blast-related compression injury, establishing a direct nexus between my current condition and in-service trauma.`;

export function BeforeAfter() {
  const [active, setActive] = useState<"before" | "after">("before");

  return (
    <section className="pb-20" aria-label="Before and after example">
      <h2 className="mb-2 text-center text-3xl font-bold text-va-blue dark:text-blue-300">
        See the Difference
      </h2>
      <p className="mb-8 text-center text-gray-500 dark:text-gray-400">
        A real example of how VetScript.AI transforms your statement
      </p>

      {/* Toggle */}
      <div className="mx-auto mb-6 flex max-w-md overflow-hidden rounded-lg border border-gray-300 dark:border-gray-600">
        <button
          onClick={() => setActive("before")}
          className={`flex-1 px-6 py-3 text-sm font-semibold transition-colors touch-target ${
            active === "before"
              ? "bg-va-red text-white"
              : "bg-white text-gray-600 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300"
          }`}
          aria-pressed={active === "before"}
        >
          Before VetScript
        </button>
        <button
          onClick={() => setActive("after")}
          className={`flex-1 px-6 py-3 text-sm font-semibold transition-colors touch-target ${
            active === "after"
              ? "bg-va-green text-white"
              : "bg-white text-gray-600 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300"
          }`}
          aria-pressed={active === "after"}
        >
          After VetScript
        </button>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-3xl">
        <div
          className={`card relative overflow-hidden transition-all duration-300 ${
            active === "before"
              ? "border-va-red/30"
              : "border-va-green/30"
          }`}
        >
          <div
            className={`absolute left-0 top-0 h-full w-1 ${
              active === "before" ? "bg-va-red" : "bg-va-green"
            }`}
          />
          <div className="mb-3 flex items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold text-white ${
                active === "before" ? "bg-va-red" : "bg-va-green"
              }`}
            >
              {active === "before" ? "WEAK" : "STRONG"}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {active === "before" ? "62 words \u00b7 Vague \u00b7 No evidence" : "148 words \u00b7 Specific \u00b7 Medical nexus"}
            </span>
          </div>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-gray-700 dark:text-gray-300">
            {active === "before" ? BEFORE_TEXT : AFTER_TEXT}
          </p>
        </div>
      </div>
    </section>
  );
}
