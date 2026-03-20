"use client";

import type { ConditionInfo } from "@/types/statement";

interface Props {
  data: ConditionInfo;
  onChange: (d: Partial<ConditionInfo>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepCondition({ data, onChange, onNext, onBack }: Props) {
  return (
    <div>
      <h2 className="mb-1 text-xl font-bold">Step 2: Condition Details</h2>
      <p className="mb-6 text-sm text-gray-500">
        Describe the condition you are claiming. Be as specific as possible.
      </p>

      <div className="space-y-4">
        <div>
          <label className="label">Condition Name</label>
          <input
            type="text"
            className="input-field"
            placeholder="e.g. PTSD, Lumbar Strain, Tinnitus"
            value={data.conditionName}
            onChange={(e) => onChange({ conditionName: e.target.value })}
          />
        </div>

        <div>
          <label className="label">Current Diagnosis (if you have one)</label>
          <input
            type="text"
            className="input-field"
            placeholder="e.g. PTSD with chronic insomnia"
            value={data.currentDiagnosis}
            onChange={(e) => onChange({ currentDiagnosis: e.target.value })}
          />
        </div>

        <div>
          <label className="label">When did you first notice symptoms?</label>
          <input
            type="text"
            className="input-field"
            placeholder="e.g. During deployment in 2012, or 3 months after separation"
            value={data.dateFirstNoticed}
            onChange={(e) => onChange({ dateFirstNoticed: e.target.value })}
          />
        </div>

        <div>
          <label className="label">Current Severity</label>
          <select
            className="input-field"
            value={data.currentSeverity}
            onChange={(e) =>
              onChange({ currentSeverity: e.target.value as ConditionInfo["currentSeverity"] })
            }
          >
            <option value="mild">Mild — noticeable but manageable</option>
            <option value="moderate">Moderate — affects daily functioning</option>
            <option value="severe">Severe — significantly limits activities</option>
            <option value="total">Total — unable to perform most activities</option>
          </select>
        </div>
      </div>

      <div className="mt-8 flex justify-between">
        <button className="btn-secondary" onClick={onBack}>
          Back
        </button>
        <button className="btn-primary" onClick={onNext}>
          Next: In-Service Event
        </button>
      </div>
    </div>
  );
}
