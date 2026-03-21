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

const STEP_ICONS = [
  // Shield (service)
  <svg key="0" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
  // Heart (condition)
  <svg key="1" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>,
  // Lightning (event)
  <svg key="2" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
  // Activity (symptoms)
  <svg key="3" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
  // Link (nexus)
  <svg key="4" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>,
  // Check (review)
  <svg key="5" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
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
      {/* Animated Progress bar */}
      <div className="mb-8" role="navigation" aria-label="Wizard progress">
        {/* Step indicators */}
        <div className="mb-4 flex items-center justify-between">
          {STEP_LABELS.map((label, i) => {
            const completed = i < step;
            const active = i === step;
            return (
              <div
                key={label}
                className={`wizard-progress-step flex flex-col items-center gap-1.5 ${
                  completed ? "completed" : ""
                }`}
              >
                <div
                  className={`step-circle flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                    completed
                      ? "border-va-green bg-va-green text-white"
                      : active
                      ? "border-va-blue bg-va-blue text-white scale-110 shadow-lg"
                      : "border-gray-300 bg-white text-gray-400 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-500"
                  }`}
                  aria-current={active ? "step" : undefined}
                >
                  {completed ? (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    STEP_ICONS[i]
                  )}
                </div>
                <span
                  className={`hidden text-xs font-medium md:block ${
                    active
                      ? "text-va-blue dark:text-blue-400"
                      : completed
                      ? "text-va-green"
                      : "text-gray-400 dark:text-gray-500"
                  }`}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
          <div
            className="h-2 rounded-full bg-gradient-to-r from-va-blue to-va-blue-light transition-all duration-500 ease-out"
            style={{ width: `${((step + 1) / STEP_LABELS.length) * 100}%` }}
            role="progressbar"
            aria-valuenow={step + 1}
            aria-valuemin={1}
            aria-valuemax={STEP_LABELS.length}
            aria-label={`Step ${step + 1} of ${STEP_LABELS.length}`}
          />
        </div>

        {/* Mobile step label */}
        <p className="mt-2 text-center text-sm font-medium text-va-blue dark:text-blue-400 md:hidden">
          Step {step + 1} of {STEP_LABELS.length}: {STEP_LABELS[step]}
        </p>
      </div>

      {/* Steps */}
      <div className="card dark:border-gray-700 dark:bg-gray-800">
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
        <div className="mt-4 rounded-md bg-red-50 p-4 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-400" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}
