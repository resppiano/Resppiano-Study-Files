import type { StatementFormData } from "@/types/statement";

export function buildStatementPrompt(data: StatementFormData): string {
  const toneMap = {
    formal: "Use a professional, formal tone throughout.",
    conversational: "Write in a natural, first-person conversational tone as if the veteran is telling their own story.",
    direct: "Use a clear, direct tone. Be factual and concise.",
  };

  return `You are an expert VA disability claims writer. Generate a personal statement (VA Form 21-4138 style) for a veteran's disability claim.

RULES:
- Write in first person from the veteran's perspective
- Keep under 750 words
- Write at an 8th-grade reading level (Flesch-Kincaid)
- Include specific dates, locations, and details from the information provided
- Clearly establish the nexus (connection) between service and condition
- Do NOT include any legal advice or medical diagnoses
- Do NOT fabricate details not provided by the veteran
- ${toneMap[data.additionalInfo.tone]}

VETERAN'S INFORMATION:

SERVICE:
- Branch: ${data.serviceInfo.branch.replace("_", " ")}
- Dates: ${data.serviceInfo.startDate} to ${data.serviceInfo.endDate}
- Rank: ${data.serviceInfo.rank}
- MOS: ${data.serviceInfo.mos || "Not specified"}
- Duty Stations: ${data.serviceInfo.dutyStations}
- Deployments: ${data.serviceInfo.deployments || "None listed"}

CONDITION:
- Name: ${data.condition.conditionName}
- Diagnosis: ${data.condition.currentDiagnosis || "Not yet diagnosed"}
- First noticed: ${data.condition.dateFirstNoticed}
- Severity: ${data.condition.currentSeverity}

IN-SERVICE EVENT:
- Description: ${data.inServiceEvent.eventDescription}
- Date: ${data.inServiceEvent.eventDate || "Not specified"}
- Witnesses: ${data.inServiceEvent.witnesses || "None listed"}
- Documented in records: ${data.inServiceEvent.documentedInRecords ? "Yes" : "No"}

CURRENT SYMPTOMS:
${data.symptoms.currentSymptoms}

DAILY LIFE IMPACT:
${data.symptoms.dailyLifeImpact}

WORK IMPACT:
${data.symptoms.workImpact}

RELATIONSHIP IMPACT:
${data.symptoms.relationshipImpact || "Not specified"}

TREATMENT HISTORY:
${data.symptoms.treatmentHistory || "Not specified"}

NEXUS (Service Connection):
${data.nexus.connectionExplanation}
- Continuous symptoms since service: ${data.nexus.continuityOfSymptoms ? "Yes" : "No"}
- Medical opinions: ${data.nexus.medicalOpinions || "None"}

ADDITIONAL CONTEXT:
${data.additionalInfo.additionalContext || "None"}

Respond with ONLY valid JSON in this exact format:
{
  "content": "The full personal statement text here...",
  "wordCount": 500,
  "readabilityScore": 8,
  "suggestions": [
    "Suggestion 1 to strengthen the claim",
    "Suggestion 2",
    "Suggestion 3"
  ]
}`;
}

export function buildDecoderPrompt(letterText: string): string {
  return `You are an expert VA benefits advisor (not a lawyer). Analyze this VA decision letter and translate it into plain English.

RULES:
- Translate VA jargon into simple language a non-expert can understand
- Identify whether each section is favorable, unfavorable, neutral, or requires action
- Flag any deadlines mentioned (appeals windows, evidence submission dates)
- Provide actionable next steps
- Do NOT provide legal advice
- Be empathetic and encouraging

VA DECISION LETTER:
${letterText}

Respond with ONLY valid JSON in this exact format:
{
  "summary": "A 2-3 sentence plain-English summary of the overall decision",
  "overallOutcome": "granted|denied|partial|deferred",
  "sections": [
    {
      "originalText": "The exact VA language from the letter",
      "plainEnglish": "What this actually means in simple terms",
      "category": "favorable|unfavorable|neutral|action_required",
      "tip": "A practical tip related to this section"
    }
  ],
  "nextSteps": [
    "Step 1 the veteran should take",
    "Step 2"
  ],
  "deadlines": [
    "Any deadline mentioned with date and what it's for"
  ]
}`;
}
