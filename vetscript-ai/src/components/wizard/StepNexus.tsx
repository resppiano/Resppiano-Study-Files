"use client";

import type { NexusInfo } from "@/types/statement";

interface Props {
  data: NexusInfo;
  onChange: (d: Partial<NexusInfo>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepNexus({ data, onChange, onNext, onBack }: Props) {
  return (
    <div>
      <h2 className="mb-1 text-xl font-bold">Step 5: Service Connection (Nexus)</h2>
      <p className="mb-6 text-sm text-gray-500">
        The &ldquo;nexus&rdquo; is the link between your service and your
        condition. This is the #1 reason claims get denied&mdash;we&apos;ll help you
        make it airtight.
      </p>

      <div className="space-y-4">
        <div>
          <label className="label">
            How is your condition connected to your military service?
          </label>
          <textarea
            className="input-field min-h-[120px]"
            placeholder="Example: My hearing loss began after repeated exposure to weapons fire during infantry training and combat operations. I did not have hearing problems before enlistment, as documented in my entrance physical..."
            value={data.connectionExplanation}
            onChange={(e) => onChange({ connectionExplanation: e.target.value })}
          />
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="continuity"
            className="h-4 w-4 rounded border-gray-300 text-va-blue focus:ring-va-blue-light"
            checked={data.continuityOfSymptoms}
            onChange={(e) => onChange({ continuityOfSymptoms: e.target.checked })}
          />
          <label htmlFor="continuity" className="text-sm text-gray-700">
            My symptoms have been continuous since service (no long gaps)
          </label>
        </div>

        <div>
          <label className="label">Medical opinions or buddy statements (optional)</label>
          <textarea
            className="input-field min-h-[80px]"
            placeholder="Example: My VA doctor stated in my treatment notes that my condition is 'at least as likely as not' related to my service..."
            value={data.medicalOpinions}
            onChange={(e) => onChange({ medicalOpinions: e.target.value })}
          />
        </div>
      </div>

      <div className="mt-8 flex justify-between">
        <button className="btn-secondary" onClick={onBack}>
          Back
        </button>
        <button className="btn-primary" onClick={onNext}>
          Next: Review
        </button>
      </div>
    </div>
  );
}
