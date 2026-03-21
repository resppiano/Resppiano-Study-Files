export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
      {/* Flag stripe */}
      <div className="flag-stripe-bar" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} VetScript.AI. All rights reserved.
          </p>
          <p className="max-w-md text-center text-xs text-gray-400 dark:text-gray-500">
            VetScript.AI is <strong>not</strong> a law firm and does not provide
            legal advice. This tool assists with personal-statement drafting only.
            Always consult a VSO or accredited attorney for legal matters.
          </p>
        </div>
      </div>
    </footer>
  );
}
