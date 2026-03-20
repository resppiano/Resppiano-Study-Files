export interface DecoderInput {
  letterText: string;
}

export interface DecodedSection {
  originalText: string;
  plainEnglish: string;
  category: "favorable" | "unfavorable" | "neutral" | "action_required";
  tip: string;
}

export interface DecodedLetter {
  summary: string;
  overallOutcome: "granted" | "denied" | "partial" | "deferred";
  sections: DecodedSection[];
  nextSteps: string[];
  deadlines: string[];
}
