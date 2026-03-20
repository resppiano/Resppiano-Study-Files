"use client";

import type { Symptoms } from "@/types/statement";

interface Props {
  data: Symptoms;
  onChange: (d: Partial<Symptoms>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepSymptoms({ data, onChange, onNext, onBack }: Props) {
  return (
    <div>
      <h2 className="mb-1 text-xl font-bold">Step 4: Symptoms &amp; Impact</h2>
      <p className="mb-6 text-sm text-gray-500">
        The VA rates based on how your condition affects your life. Be honest
        and specific&mdash;this is the heart of your statement.
      </p>

      <div className="space-y-4">
        <div>
          <label className="label">Current Symptoms</label>
          <textarea
            className="input-field min-h-[100px]"
            placeholder="Describe your symptoms. Example: constant ringing in both ears, difficulty sleeping, chronic lower back pain that worsens with standing..."
            value={data.currentSymptoms}
            onChange={(e) => onChange({ currentSymptoms: e.target.value })}
          />
        </div>

        <div>
          <label className="label">How does this affect your daily life?</label>
          <textarea
            className="input-field min-h-[80px]"
            placeholder="Example: I can't sit for more than 30 minutes, I avoid social situations, I have trouble concentrating..."
            value={data.dailyLifeImpact}
            onChange={(e) => onChange({ dailyLifeImpact: e.target.value })}
          />
        </div>

        <div>
          <label className="label">How does this affect your ability to work?</label>
          <textarea
            className="input-field min-h-[80px]"
            placeholder="Example: I had to leave my construction job because I couldn't lift more than 20 lbs, I miss work 3-4 days per month..."
            value={data.workImpact}
            onChange={(e) => onChange({ workImpact: e.target.value })}
          />
        </div>

        <div>
          <label className="label">Impact on relationships (optional)</label>
          <textarea
            className="input-field min-h-[60px]"
            placeholder="Example: My spouse says I'm irritable, I've withdrawn from friends and family..."
            value={data.relationshipImpact}
            onChange={(e) => onChange({ relationshipImpact: e.target.value })}
          />
        </div>

        <div>
          <label className="label">Treatment history (optional)</label>
          <textarea
            className="input-field min-h-[60px]"
            placeholder="Example: VA physical therapy since 2018, prescribed gabapentin, seeing a counselor at Vet Center..."
            value={data.treatmentHistory}
            onChange={(e) => onChange({ treatmentHistory: e.target.value })}
          />
        </div>
      </div>

      <div className="mt-8 flex justify-between">
        <button className="btn-secondary" onClick={onBack}>
          Back
        </button>
        <button className="btn-primary" onClick={onNext}>
          Next: Nexus
        </button>
      </div>
    </div>
  );
}
