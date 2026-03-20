"use client";

import type { InServiceEvent } from "@/types/statement";

interface Props {
  data: InServiceEvent;
  onChange: (d: Partial<InServiceEvent>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepInServiceEvent({ data, onChange, onNext, onBack }: Props) {
  return (
    <div>
      <h2 className="mb-1 text-xl font-bold">Step 3: In-Service Event</h2>
      <p className="mb-6 text-sm text-gray-500">
        Describe the event, injury, or exposure during service that caused or
        contributed to your condition. This is the &ldquo;stressor&rdquo; or
        &ldquo;incident.&rdquo;
      </p>

      <div className="space-y-4">
        <div>
          <label className="label">What happened?</label>
          <textarea
            className="input-field min-h-[120px]"
            placeholder="Describe the event in your own words. Example: During a convoy in Helmand Province in July 2012, our vehicle was struck by an IED. I was the driver and sustained a concussion and back injury..."
            value={data.eventDescription}
            onChange={(e) => onChange({ eventDescription: e.target.value })}
          />
        </div>

        <div>
          <label className="label">Approximate Date (optional)</label>
          <input
            type="text"
            className="input-field"
            placeholder="e.g. July 2012, or Summer 2011"
            value={data.eventDate}
            onChange={(e) => onChange({ eventDate: e.target.value })}
          />
        </div>

        <div>
          <label className="label">Witnesses (optional)</label>
          <input
            type="text"
            className="input-field"
            placeholder="Names of anyone who witnessed the event"
            value={data.witnesses}
            onChange={(e) => onChange({ witnesses: e.target.value })}
          />
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="documented"
            className="h-4 w-4 rounded border-gray-300 text-va-blue focus:ring-va-blue-light"
            checked={data.documentedInRecords}
            onChange={(e) => onChange({ documentedInRecords: e.target.checked })}
          />
          <label htmlFor="documented" className="text-sm text-gray-700">
            This event is documented in my service records (STRs, incident
            reports, etc.)
          </label>
        </div>
      </div>

      <div className="mt-8 flex justify-between">
        <button className="btn-secondary" onClick={onBack}>
          Back
        </button>
        <button className="btn-primary" onClick={onNext}>
          Next: Symptoms
        </button>
      </div>
    </div>
  );
}
