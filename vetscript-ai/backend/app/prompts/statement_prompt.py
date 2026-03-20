"""Prompt template for VA personal statement generation."""


def build_statement_prompt(data: dict) -> str:
    si = data["serviceInfo"]
    cond = data["condition"]
    event = data["inServiceEvent"]
    symp = data["symptoms"]
    nexus = data["nexus"]
    add = data["additionalInfo"]

    tone_map = {
        "formal": "Use a professional, formal tone throughout.",
        "conversational": "Write in a natural, first-person conversational tone.",
        "direct": "Use a clear, direct tone. Be factual and concise.",
    }

    return f"""You are an expert VA disability claims writer. Generate a personal statement (VA Form 21-4138 style) for a veteran's disability claim.

RULES:
- Write in first person from the veteran's perspective
- Keep under 750 words
- Write at an 8th-grade reading level (Flesch-Kincaid)
- Include specific dates, locations, and details provided
- Clearly establish the nexus between service and condition
- Do NOT include legal advice or fabricate details
- {tone_map.get(add.get("tone", "direct"), tone_map["direct"])}

SERVICE:
- Branch: {si["branch"].replace("_", " ")}
- Dates: {si["startDate"]} to {si["endDate"]}
- Rank: {si["rank"]}
- MOS: {si.get("mos") or "Not specified"}
- Duty Stations: {si["dutyStations"]}
- Deployments: {si.get("deployments") or "None listed"}

CONDITION:
- Name: {cond["conditionName"]}
- Diagnosis: {cond.get("currentDiagnosis") or "Not yet diagnosed"}
- First noticed: {cond["dateFirstNoticed"]}
- Severity: {cond["currentSeverity"]}

IN-SERVICE EVENT:
- Description: {event["eventDescription"]}
- Date: {event.get("eventDate") or "Not specified"}
- Witnesses: {event.get("witnesses") or "None listed"}
- Documented: {"Yes" if event.get("documentedInRecords") else "No"}

SYMPTOMS: {symp["currentSymptoms"]}
DAILY IMPACT: {symp["dailyLifeImpact"]}
WORK IMPACT: {symp["workImpact"]}
RELATIONSHIP IMPACT: {symp.get("relationshipImpact") or "Not specified"}
TREATMENT: {symp.get("treatmentHistory") or "Not specified"}

NEXUS: {nexus["connectionExplanation"]}
- Continuous symptoms: {"Yes" if nexus.get("continuityOfSymptoms") else "No"}
- Medical opinions: {nexus.get("medicalOpinions") or "None"}

ADDITIONAL: {add.get("additionalContext") or "None"}

Respond with ONLY valid JSON:
{{
  "content": "The full personal statement text...",
  "wordCount": <number>,
  "readabilityScore": <number>,
  "suggestions": ["suggestion1", "suggestion2", "suggestion3"]
}}"""
