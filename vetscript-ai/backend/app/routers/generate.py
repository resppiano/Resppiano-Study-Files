"""Statement generation endpoint."""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.ai_service import generate_statement

router = APIRouter()


class ServiceInfo(BaseModel):
    branch: str
    startDate: str
    endDate: str
    rank: str
    mos: str = ""
    dutyStations: str
    deployments: str = ""


class ConditionInfo(BaseModel):
    conditionName: str
    currentDiagnosis: str = ""
    dateFirstNoticed: str
    currentSeverity: str


class InServiceEvent(BaseModel):
    eventDescription: str
    eventDate: str = ""
    witnesses: str = ""
    documentedInRecords: bool = False


class Symptoms(BaseModel):
    currentSymptoms: str
    dailyLifeImpact: str
    workImpact: str
    relationshipImpact: str = ""
    treatmentHistory: str = ""


class NexusInfo(BaseModel):
    connectionExplanation: str
    continuityOfSymptoms: bool = True
    medicalOpinions: str = ""


class AdditionalInfo(BaseModel):
    additionalContext: str = ""
    tone: str = "direct"


class StatementRequest(BaseModel):
    serviceInfo: ServiceInfo
    condition: ConditionInfo
    inServiceEvent: InServiceEvent
    symptoms: Symptoms
    nexus: NexusInfo
    additionalInfo: AdditionalInfo


@router.post("/generate")
async def generate_endpoint(req: StatementRequest):
    try:
        result = await generate_statement(req.model_dump())
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
