"""Decision letter decoder endpoint."""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, field_validator

from app.services.ai_service import decode_letter

router = APIRouter()


class DecodeRequest(BaseModel):
    letterText: str

    @field_validator("letterText")
    @classmethod
    def must_have_content(cls, v: str) -> str:
        if len(v.strip()) < 50:
            raise ValueError("Letter text must be at least 50 characters")
        return v


@router.post("/decode")
async def decode_endpoint(req: DecodeRequest):
    try:
        result = await decode_letter(req.letterText)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
