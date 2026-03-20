"use client";

import type { ServiceInfo } from "@/types/statement";

const BRANCHES = [
  { value: "army", label: "Army" },
  { value: "navy", label: "Navy" },
  { value: "air_force", label: "Air Force" },
  { value: "marines", label: "Marines" },
  { value: "coast_guard", label: "Coast Guard" },
  { value: "space_force", label: "Space Force" },
] as const;

interface Props {
  data: ServiceInfo;
  onChange: (d: Partial<ServiceInfo>) => void;
  onNext: () => void;
}

export function StepServiceInfo({ data, onChange, onNext }: Props) {
  return (
    <div>
      <h2 className="mb-1 text-xl font-bold">Step 1: Service Information</h2>
      <p className="mb-6 text-sm text-gray-500">
        Tell us about your military service. This forms the foundation of your
        statement.
      </p>

      <div className="space-y-4">
        <div>
          <label className="label">Branch of Service</label>
          <select
            className="input-field"
            value={data.branch}
            onChange={(e) => onChange({ branch: e.target.value as ServiceInfo["branch"] })}
          >
            {BRANCHES.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Service Start Date</label>
            <input
              type="date"
              className="input-field"
              value={data.startDate}
              onChange={(e) => onChange({ startDate: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Service End Date</label>
            <input
              type="date"
              className="input-field"
              value={data.endDate}
              onChange={(e) => onChange({ endDate: e.target.value })}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Rank at Separation</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. SGT, E-5"
              value={data.rank}
              onChange={(e) => onChange({ rank: e.target.value })}
            />
          </div>
          <div>
            <label className="label">MOS / Rate (optional)</label>
            <input
              type="text"
              className="input-field"
              placeholder="e.g. 11B, HM"
              value={data.mos}
              onChange={(e) => onChange({ mos: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="label">Duty Stations</label>
          <input
            type="text"
            className="input-field"
            placeholder="e.g. Fort Bragg, Camp Lejeune, Ramstein AB"
            value={data.dutyStations}
            onChange={(e) => onChange({ dutyStations: e.target.value })}
          />
        </div>

        <div>
          <label className="label">Deployments (optional)</label>
          <input
            type="text"
            className="input-field"
            placeholder="e.g. OEF Afghanistan 2011-2012"
            value={data.deployments}
            onChange={(e) => onChange({ deployments: e.target.value })}
          />
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button className="btn-primary" onClick={onNext}>
          Next: Condition Info
        </button>
      </div>
    </div>
  );
}
