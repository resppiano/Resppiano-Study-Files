"""Basic tests for prompt builders."""

from app.prompts.statement_prompt import build_statement_prompt
from app.prompts.decoder_prompt import build_decoder_prompt


def test_statement_prompt_contains_branch():
    data = {
        "serviceInfo": {
            "branch": "army",
            "startDate": "2010-01-01",
            "endDate": "2014-01-01",
            "rank": "SGT",
            "mos": "11B",
            "dutyStations": "Fort Bragg",
            "deployments": "OEF 2012",
        },
        "condition": {
            "conditionName": "PTSD",
            "currentDiagnosis": "PTSD",
            "dateFirstNoticed": "2012",
            "currentSeverity": "severe",
        },
        "inServiceEvent": {
            "eventDescription": "IED blast during convoy operations",
            "eventDate": "July 2012",
            "witnesses": "SSG Smith",
            "documentedInRecords": True,
        },
        "symptoms": {
            "currentSymptoms": "Nightmares, hypervigilance",
            "dailyLifeImpact": "Cannot sleep, avoid crowds",
            "workImpact": "Missed 10 days last month",
            "relationshipImpact": "Withdrew from family",
            "treatmentHistory": "VA counseling since 2015",
        },
        "nexus": {
            "connectionExplanation": "Symptoms began after IED blast in Afghanistan",
            "continuityOfSymptoms": True,
            "medicalOpinions": "VA doctor noted service connection",
        },
        "additionalInfo": {
            "additionalContext": "",
            "tone": "direct",
        },
    }

    prompt = build_statement_prompt(data)
    assert "army" in prompt
    assert "PTSD" in prompt
    assert "IED" in prompt
    assert "750 words" in prompt


def test_decoder_prompt_contains_letter():
    letter = "The Department of Veterans Affairs has determined..."
    prompt = build_decoder_prompt(letter)
    assert letter in prompt
    assert "plain English" in prompt.lower() or "plain-English" in prompt
