"use client";

import { useState } from "react";
import type { StatementFormData, GeneratedStatement } from "@/types/statement";
import { StepServiceInfo } from "./StepServiceInfo";
import { StepCondition } from "./StepCondition";
import { StepInServiceEvent } from "./StepInServiceEvent";
import { StepSymptoms } from "./StepSymptoms";
import { StepNexus } from "./StepNexus";
import { StepReview } from "./StepReview";
import { StatementResult } from "./StatementResult";

const STEP_LABELS = [
  "Service Info",
  "Condition",
  "In-Service Event",
  "Symptoms & Impact",
  "Nexus",
  "Review & Generate",
];

const EMPTY_FORM: StatementFormData = {
  serviceInfo: {
    branch: "army",
    startDate: "",
    endDate: "",
    rank: "",
    mos: "",
    dutyStations: "",
    deployments: "",
  },
  condition: {
    conditionName: "",
    currentDiagnosis: "",
    dateFirstNoticed: "",
    currentSeverity: "moderate",
  },
  inServiceEvent: {
    eventDescription: "",
    eventDate: "",
    witnesses: "",
    documentedInRecords: false,
  },
  symptoms: {
    currentSymptoms: "",
    dailyLifeImpact: "",
    workImpact: "",
    relationshipImpact: "",
    treatmentHistory: "",
  },
  nexus: {
    connectionExplanation: "",
    continuityOfSymptoms: true,
    medicalOpinions: "",
  },
  additionalInfo: {
    additionalContext: "",
    tone: "direct",
  },
};

export function WizardShell() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<StatementFormData>(EMPTY_FORM);
  const [result, setResult] = useState<GeneratedStatement | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateField<K extends keyof StatementFormData>(
    section: K,
    data: Partial<StatementFormData[K]>
  ) {
    setFormData((prev) => ({
      ...prev,
      [section]: { ...prev[section], ...data },
    }));
  }

  function next() {
    setStep((s) => Math.min(s + 1, STEP_LABELS.length - 1));
  }
  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function generate() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || `Server error ${res.status}`);
      }
      const data: GeneratedStatement = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed");
    } finally {
      setLoading(false);
    }
  }

  if (result) {
    return (
      <StatementResult
        result={result}
        onStartOver={() => {
          setResult(null);
          setStep(0);
          setFormData(EMPTY_FORM);
        }}
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="mb-2 flex justify-between text-xs font-medium text-gray-500">
          {STEP_LABELS.map((label, i) => (
            <span
              key={label}
              className={i <= step ? "text-va-blue" : ""}
            >
              {label}
            </span>
          ))}
        </div>
        <div className="h-2 rounded-full bg-gray-200">
          <div
            className="h-2 rounded-full bg-va-blue transition-all"
            style={{ width: `${((step + 1) / STEP_LABELS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Steps */}
      <div className="card">
        {step === 0 && (
          <StepServiceInfo
            data={formData.serviceInfo}
            onChange={(d) => updateField("serviceInfo", d)}
            onNext={next}
          />
        )}
        {step === 1 && (
          <StepCondition
            data={formData.condition}
            onChange={(d) => updateField("condition", d)}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 2 && (
          <StepInServiceEvent
            data={formData.inServiceEvent}
            onChange={(d) => updateField("inServiceEvent", d)}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 3 && (
          <StepSymptoms
            data={formData.symptoms}
            onChange={(d) => updateField("symptoms", d)}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 4 && (
          <StepNexus
            data={formData.nexus}
            onChange={(d) => updateField("nexus", d)}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 5 && (
          <StepReview
            data={formData}
            additionalInfo={formData.additionalInfo}
            onChangeAdditional={(d) => updateField("additionalInfo", d)}
            onBack={back}
            onGenerate={generate}
            loading={loading}
          />
        )}
      </div>

      {error && (
        <div className="mt-4 rounded-md bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}
    </div>
  );
}
