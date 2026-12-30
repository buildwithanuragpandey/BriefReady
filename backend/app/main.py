import os
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .analyzer import AIAnalysisError, ConfigurationError, analyze_client_request
from .schemas import AnalyzeRequest, AnalyzeResponse

load_dotenv()

MAX_INPUT_LENGTH = int(os.getenv("MAX_INPUT_LENGTH", "8000"))
ALLOWED_ORIGINS = [
    origin.strip()
    for origin in os.getenv(
        "ALLOWED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
    ).split(",")
    if origin.strip()
]

app = FastAPI(
    title="BriefReady API",
    description="Evidence-linked AI workspace for reviewing client project requirements.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok", "service": "briefready-api"}


@app.post("/api/analyze", response_model=AnalyzeResponse)
def analyze_endpoint(payload: AnalyzeRequest) -> AnalyzeResponse:
    cleaned = payload.client_request.strip()
    if not cleaned:
        raise HTTPException(
            status_code=400,
            detail="Please enter a client request before analyzing.",
        )

    if len(cleaned) > MAX_INPUT_LENGTH:
        raise HTTPException(
            status_code=400,
            detail=f"Client request exceeds the maximum length of {MAX_INPUT_LENGTH} characters.",
        )

    try:
        return analyze_client_request(cleaned)
    except ConfigurationError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except AIAnalysisError as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc
