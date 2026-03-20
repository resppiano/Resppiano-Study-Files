"use client";

import type { StatementFormData, AdditionalInfo } from "@/types/statement";

interface Props {
  data: StatementFormData;
  additionalInfo: AdditionalInfo;
  onChangeAdditional: (d: Partial<AdditionalInfo>) => void;
  onBack: () => void;
  onGenerate: () => void;
  loading: boolean;
}

export function StepReview({
  data,
  additionalInfo,
  onChangeAdditional,
  onBack,
  onGenerate,
  loading,
}: Props) {
  return (
    <div>
      <h2 className="mb-1 text-xl font-bold">Step 6: Review &amp; Generate</h2>
      <p className="mb-6 text-sm text-gray-500">
        Review your answers below, add any extra context, and hit Generate.
      </p>

      {/* Summary */}
      <div className="mb-6 space-y-3 rounded-md bg-gray-50 p-4 text-sm">
        <SummaryRow label="Branch" value={data.serviceInfo.branch.replace("_", " ")} />
        <SummaryRow
          label="Service"
          value={`${data.serviceInfo.startDate} – ${data.serviceInfo.endDate}`}
        />
        <SummaryRow label="Rank" value={data.serviceInfo.rank} />
        <SummaryRow label="Condition" value={data.condition.conditionName} />
        <SummaryRow label="Severity" value={data.condition.currentSeverity} />
        <SummaryRow
          label="Event"
          value={data.inServiceEvent.eventDescription.slice(0, 120) + "..."}
        />
        <SummaryRow
          label="In records?"
          value={data.inServiceEvent.documentedInRecords ? "Yes" : "No"}
        />
      </div>

      {/* Additional options */}
      <div className="space-y-4">
        <div>
          <label className="label">Anything else we should include? (optional)</label>
          <textarea
            className="input-field min-h-[80px]"
            placeholder="Any additional context, awards, or details..."
            value={additionalInfo.additionalContext}
            onChange={(e) =>
              onChangeAdditional({ additionalContext: e.target.value })
            }
          />
        </div>

        <div>
          <label className="label">Statement Tone</label>
          <select
            className="input-field"
            value={additionalInfo.tone}
            onChange={(e) =>
              onChangeAdditional({ tone: e.target.value as AdditionalInfo["tone"] })
            }
          >
            <option value="direct">Direct — clear and to the point</option>
            <option value="formal">Formal — professional tone</option>
            <option value="conversational">Conversational — in my own voice</option>
          </select>
        </div>
      </div>

      <div className="mt-8 flex justify-between">
        <button className="btn-secondary" onClick={onBack}>
          Back
        </button>
        <button
          className="btn-primary flex items-center gap-2"
          onClick={onGenerate}
          disabled={loading}
        >
          {loading ? (
            <>
              <Spinner />
              Generating...
            </>
          ) : (
            "Generate My Statement"
          )}
        </button>
      </div>

      <p className="mt-4 text-xs text-gray-400">
        By clicking Generate, you agree that this tool does not constitute legal
        advice. Always review the output before submitting to the VA.
      </p>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <span className="w-24 shrink-0 font-medium text-gray-500">{label}:</span>
      <span className="capitalize text-gray-800">{value}</span>
    </div>
  );
}

function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}
