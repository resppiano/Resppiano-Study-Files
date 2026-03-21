export function AccessibilityBadge() {
  return (
    <section className="pb-16" aria-label="Accessibility commitment">
      <div className="mx-auto max-w-3xl">
        <div className="card flex flex-col items-center gap-4 border-va-blue/20 bg-blue-50/50 text-center dark:border-blue-800/30 dark:bg-blue-950/20 md:flex-row md:text-left">
          {/* Accessibility icon */}
          <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-va-blue text-white">
            <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <circle cx="12" cy="4" r="2" />
              <path d="M19 13v-2c-1.54.02-3.09-.75-4.07-1.83l-1.29-1.43c-.17-.19-.38-.34-.61-.45-.01 0-.01-.01-.02-.01H13c-.35-.2-.75-.3-1.19-.26C10.76 7.11 10 8.04 10 9.09V15c0 1.1.9 2 2 2h5v5h2v-5.5c0-1.1-.9-2-2-2h-3v-3.45c1.29 1.07 3.25 1.94 5 1.95zm-6.17 5c-.41 1.16-1.52 2-2.83 2-1.66 0-3-1.34-3-3 0-1.31.84-2.41 2-2.83V12.1c-2.28.46-4 2.48-4 4.9 0 2.76 2.24 5 5 5 2.42 0 4.44-1.72 4.9-4h-2.07z" />
            </svg>
          </div>
          <div>
            <h3 className="mb-1 text-lg font-bold text-va-blue dark:text-blue-300">
              Accessibility First
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              VetScript.AI is designed with WCAG 2.1 AA standards in mind.
              Screen-reader compatible, keyboard navigable, and built to serve
              veterans of all abilities. High contrast mode available via dark theme.
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2 md:justify-start">
              <span className="rounded-full bg-va-blue/10 px-3 py-1 text-xs font-semibold text-va-blue dark:bg-blue-900/30 dark:text-blue-300">
                WCAG 2.1 AA
              </span>
              <span className="rounded-full bg-va-blue/10 px-3 py-1 text-xs font-semibold text-va-blue dark:bg-blue-900/30 dark:text-blue-300">
                Screen Reader
              </span>
              <span className="rounded-full bg-va-blue/10 px-3 py-1 text-xs font-semibold text-va-blue dark:bg-blue-900/30 dark:text-blue-300">
                Keyboard Nav
              </span>
              <span className="rounded-full bg-va-blue/10 px-3 py-1 text-xs font-semibold text-va-blue dark:bg-blue-900/30 dark:text-blue-300">
                High Contrast
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
