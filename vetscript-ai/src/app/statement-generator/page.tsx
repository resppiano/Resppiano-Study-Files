import { WizardShell } from "@/components/wizard/WizardShell";

export default function StatementGeneratorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-3xl font-bold text-va-blue">
          VA Personal Statement Generator
        </h1>
        <p className="text-gray-600">
          Answer 6 questions and get a professionally written statement in
          minutes.
        </p>
      </div>
      <WizardShell />
    </div>
  );
}
