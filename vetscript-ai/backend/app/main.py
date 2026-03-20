"""VetScript.AI — FastAPI backend for statement generation and letter decoding."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import generate, decode

app = FastAPI(
    title="VetScript.AI API",
    description="AI co-pilot for VA disability claim statements",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(generate.router, prefix="/api")
app.include_router(decode.router, prefix="/api")


@app.get("/health")
async def health():
    return {"status": "ok", "service": "vetscript-ai"}
