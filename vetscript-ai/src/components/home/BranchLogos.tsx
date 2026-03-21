"use client";

const BRANCHES = [
  {
    name: "U.S. Army",
    abbr: "USA",
    color: "#4B5320",
    icon: (
      <svg viewBox="0 0 100 100" className="h-12 w-12 md:h-16 md:w-16" aria-hidden="true">
        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="3" />
        <text x="50" y="38" textAnchor="middle" fontSize="10" fill="currentColor" fontWeight="bold">U.S.</text>
        <text x="50" y="55" textAnchor="middle" fontSize="14" fill="currentColor" fontWeight="bold">ARMY</text>
        <path d="M30 65 L50 72 L70 65" fill="none" stroke="currentColor" strokeWidth="2" />
        <polygon points="50,18 53,26 48,26" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "U.S. Navy",
    abbr: "USN",
    color: "#003f72",
    icon: (
      <svg viewBox="0 0 100 100" className="h-12 w-12 md:h-16 md:w-16" aria-hidden="true">
        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="3" />
        <text x="50" y="38" textAnchor="middle" fontSize="10" fill="currentColor" fontWeight="bold">U.S.</text>
        <text x="50" y="55" textAnchor="middle" fontSize="14" fill="currentColor" fontWeight="bold">NAVY</text>
        <path d="M30 68 Q40 60 50 68 Q60 76 70 68" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <line x1="50" y1="20" x2="50" y2="28" stroke="currentColor" strokeWidth="2" />
        <line x1="46" y1="24" x2="54" y2="24" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    name: "U.S. Air Force",
    abbr: "USAF",
    color: "#00308F",
    icon: (
      <svg viewBox="0 0 100 100" className="h-12 w-12 md:h-16 md:w-16" aria-hidden="true">
        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="3" />
        <text x="50" y="34" textAnchor="middle" fontSize="8" fill="currentColor" fontWeight="bold">U.S. AIR</text>
        <text x="50" y="50" textAnchor="middle" fontSize="12" fill="currentColor" fontWeight="bold">FORCE</text>
        <path d="M25 65 L50 58 L75 65" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M35 70 L50 63 L65 70" fill="none" stroke="currentColor" strokeWidth="2" />
        <polygon points="50,18 52,24 48,24" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "U.S. Marine Corps",
    abbr: "USMC",
    color: "#c4262e",
    icon: (
      <svg viewBox="0 0 100 100" className="h-12 w-12 md:h-16 md:w-16" aria-hidden="true">
        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="3" />
        <text x="50" y="34" textAnchor="middle" fontSize="9" fill="currentColor" fontWeight="bold">MARINE</text>
        <text x="50" y="50" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="bold">CORPS</text>
        <line x1="50" y1="56" x2="50" y2="75" stroke="currentColor" strokeWidth="3" />
        <circle cx="50" cy="20" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <line x1="38" y1="68" x2="62" y2="68" stroke="currentColor" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    name: "U.S. Coast Guard",
    abbr: "USCG",
    color: "#f0ab00",
    icon: (
      <svg viewBox="0 0 100 100" className="h-12 w-12 md:h-16 md:w-16" aria-hidden="true">
        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="3" />
        <text x="50" y="34" textAnchor="middle" fontSize="8" fill="currentColor" fontWeight="bold">COAST</text>
        <text x="50" y="50" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="bold">GUARD</text>
        <path d="M35 62 L50 68 L65 62" fill="none" stroke="currentColor" strokeWidth="2" />
        <line x1="50" y1="18" x2="50" y2="25" stroke="currentColor" strokeWidth="2.5" />
        <line x1="43" y1="21" x2="57" y2="21" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    name: "U.S. Space Force",
    abbr: "USSF",
    color: "#0b1c3e",
    icon: (
      <svg viewBox="0 0 100 100" className="h-12 w-12 md:h-16 md:w-16" aria-hidden="true">
        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="3" />
        <text x="50" y="34" textAnchor="middle" fontSize="8" fill="currentColor" fontWeight="bold">SPACE</text>
        <text x="50" y="50" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="bold">FORCE</text>
        <polygon points="50,16 53,24 60,24 54,29 57,37 50,33 43,37 46,29 40,24 47,24" fill="currentColor" opacity="0.8" />
        <path d="M30 65 Q50 72 70 65" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
];

export function BranchLogos() {
  return (
    <section className="pb-16" aria-label="Military branches we serve">
      <h2 className="mb-2 text-center text-3xl font-bold text-va-blue dark:text-blue-300">
        Built for Every Branch
      </h2>
      <p className="mb-10 text-center text-gray-500 dark:text-gray-400">
        Serving those who served — all six branches of the U.S. Armed Forces
      </p>
      <div className="grid grid-cols-3 gap-6 md:grid-cols-6">
        {BRANCHES.map((branch) => (
          <div
            key={branch.abbr}
            className="group flex flex-col items-center gap-2 rounded-xl p-4 transition-all hover:scale-105 hover:bg-white hover:shadow-md dark:hover:bg-gray-800"
          >
            <div
              className="transition-transform group-hover:scale-110"
              style={{ color: branch.color }}
            >
              {branch.icon}
            </div>
            <span className="text-center text-xs font-semibold text-gray-700 dark:text-gray-300 md:text-sm">
              {branch.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
