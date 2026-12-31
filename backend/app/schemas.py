from typing import Literal, Optional
from pydantic import BaseModel, Field


VerificationStatus = Literal["verified", "unverified", "not_applicable"]
RequirementStatus = Literal["confirmed", "unclear", "missing", "needs_review"]


class AnalyzeRequest(BaseModel):
    client_request: str = Field(..., description="Raw client project request text")


class RequirementItem(BaseModel):
    id: str
    title: str
    description: str
    status: RequirementStatus
    source_quote: Optional[str] = None
    verification_status: VerificationStatus = "not_applicable"
    clarification_question: Optional[str] = None


class ClarificationQuestion(BaseModel):
    id: str
    question: str
    impact_area: Literal[
        "scope", "timeline", "features", "deliverables", "content", "budget", "other"
    ] = "scope"
    priority: Literal["high", "medium", "low"] = "medium"
    related_requirement_id: Optional[str] = None


class DeliverableItem(BaseModel):
    id: str
    title: str
    completed: bool = False


class GeneratedBrief(BaseModel):
    project_overview: str
    confirmed_summary: list[str] = Field(default_factory=list)
    unclear_summary: list[str] = Field(default_factory=list)
    missing_summary: list[str] = Field(default_factory=list)
    unresolved_notes: str = "To be confirmed."


class AnalyzeResponse(BaseModel):
    request_summary: str
    confirmed_requirements: list[RequirementItem] = Field(default_factory=list)
    unclear_requirements: list[RequirementItem] = Field(default_factory=list)
    missing_information: list[RequirementItem] = Field(default_factory=list)
    needs_review_requirements: list[RequirementItem] = Field(default_factory=list)
    clarification_questions: list[ClarificationQuestion] = Field(default_factory=list)
    deliverables: list[DeliverableItem] = Field(default_factory=list)
    generated_brief: GeneratedBrief
    verification_warnings: list[str] = Field(default_factory=list)
