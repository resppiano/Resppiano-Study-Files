export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} VetScript.AI. All rights reserved.
          </p>
          <p className="max-w-md text-center text-xs text-gray-400">
            VetScript.AI is <strong>not</strong> a law firm and does not provide
            legal advice. This tool assists with personal-statement drafting only.
            Always consult a VSO or accredited attorney for legal matters.
          </p>
        </div>
      </div>
    </footer>
  );
}
