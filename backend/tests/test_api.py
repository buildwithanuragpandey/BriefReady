import json
from unittest.mock import MagicMock, patch
from fastapi.testclient import TestClient

from app.main import app
from app.schemas import AnalyzeResponse, GeneratedBrief, RequirementItem
from app.verifier import verify_analysis_response, verify_quote_in_source

client = TestClient(app)


def test_health_check():
    res = client.get("/health")
    assert res.status_code == 200
    assert res.json() == {"status": "ok", "service": "briefready-api"}


def test_empty_and_whitespace_input():
    for bad in ["", "   \n\t  "]:
        res = client.post("/api/analyze", json={"client_request": bad})
        assert res.status_code == 400
        assert "enter a client request" in res.json()["detail"].lower()


def test_too_long_input():
    long_text = "a" * 8001
    res = client.post("/api/analyze", json={"client_request": long_text})
    assert res.status_code == 400
    assert "maximum length" in res.json()["detail"].lower()


def test_missing_api_key_returns_503(monkeypatch):
    monkeypatch.delenv("GROQ_API_KEY", raising=False)
    res = client.post(
        "/api/analyze", json={"client_request": "Build a modern website."}
    )
    assert res.status_code == 503
    assert "not configured" in res.json()["detail"].lower()


def test_verify_quote_in_source_normalization():
    source = "Build a   modern\nwebsite for my business. It’s mobile-friendly."
    assert verify_quote_in_source("modern website for my business", source) is True
    assert verify_quote_in_source("It's mobile-friendly", source) is True
    assert verify_quote_in_source("e-commerce checkout", source) is False
    assert verify_quote_in_source(None, source) is False
    assert verify_quote_in_source("   ", source) is False


def test_verify_analysis_response_flags_unverified_quotes():
    source = "Build a modern website for my business."
    resp = AnalyzeResponse(
        request_summary="Client wants a business website.",
        confirmed_requirements=[
            RequirementItem(
                id="conf-1",
                title="Business website",
                description="Website for business",
                status="confirmed",
                source_quote="website for my business",
            ),
            RequirementItem(
                id="conf-2",
                title="Hallucinated payment",
                description="Stripe checkout",
                status="confirmed",
                source_quote="Stripe checkout integration",
            ),
        ],
        unclear_requirements=[
            RequirementItem(
                id="unc-1",
                title="Modern design",
                description="Subjective term",
                status="unclear",
                source_quote="modern website",
            )
        ],
        missing_information=[
            RequirementItem(
                id="miss-1",
                title="Budget",
                description="No budget stated",
                status="missing",
                source_quote="should be stripped",
            )
        ],
        generated_brief=GeneratedBrief(project_overview="Overview"),
    )

    verified = verify_analysis_response(resp, source)
    assert len(verified.confirmed_requirements) == 1
    assert verified.confirmed_requirements[0].verification_status == "verified"
    assert verified.confirmed_requirements[0].status == "confirmed"

    assert len(verified.needs_review_requirements) == 1
    assert verified.needs_review_requirements[0].id == "conf-2"
    assert verified.needs_review_requirements[0].verification_status == "unverified"
    assert verified.needs_review_requirements[0].status == "needs_review"
    assert len(verified.verification_warnings) == 1

    assert verified.unclear_requirements[0].verification_status == "verified"
    assert verified.missing_information[0].source_quote is None
    assert verified.missing_information[0].verification_status == "not_applicable"


def test_analyze_endpoint_with_mocked_groq(monkeypatch):
    monkeypatch.setenv("GROQ_API_KEY", "gsk_test_dummy_key")
    fake_payload = {
        "request_summary": "A modern mobile-friendly business website.",
        "confirmed_requirements": [
            {
                "id": "conf-1",
                "title": "Mobile-friendly website",
                "description": "The website must work on mobile devices.",
                "status": "confirmed",
                "source_quote": "mobile-friendly",
                "verification_status": "verified",
                "clarification_question": None,
            }
        ],
        "unclear_requirements": [
            {
                "id": "unc-1",
                "title": "Modern & professional look",
                "description": "Subjective aesthetic terms.",
                "status": "unclear",
                "source_quote": "modern website",
                "verification_status": "verified",
                "clarification_question": "Can you share 2-3 reference websites?",
            }
        ],
        "missing_information": [
            {
                "id": "miss-1",
                "title": "Target launch date",
                "description": "No specific deadline provided.",
                "status": "missing",
                "source_quote": None,
                "verification_status": "not_applicable",
                "clarification_question": "What is your target launch date?",
            }
        ],
        "clarification_questions": [
            {
                "id": "q-1",
                "question": "What is your target launch date?",
                "impact_area": "timeline",
                "priority": "high",
                "related_requirement_id": "miss-1",
            }
        ],
        "deliverables": [
            {"id": "del-1", "title": "Responsive business website", "completed": False}
        ],
        "generated_brief": {
            "project_overview": "Build a mobile-friendly business website.",
            "confirmed_summary": ["Mobile-friendly website"],
            "unclear_summary": ["Modern & professional look"],
            "missing_summary": ["Target launch date"],
            "unresolved_notes": "To be confirmed.",
        },
        "verification_warnings": [],
    }

    mock_choice = MagicMock()
    mock_choice.message.content = json.dumps(fake_payload)
    mock_completion = MagicMock()
    mock_completion.choices = [mock_choice]

    with patch("app.analyzer.Groq") as mock_groq_cls:
        mock_groq_cls.return_value.chat.completions.create.return_value = (
            mock_completion
        )
        res = client.post(
            "/api/analyze",
            json={
                "client_request": "Build a modern website for my business. It should be mobile-friendly."
            },
        )

    assert res.status_code == 200
    data = res.json()
    assert data["confirmed_requirements"][0]["verification_status"] == "verified"
    assert data["unclear_requirements"][0]["verification_status"] == "verified"
    assert data["missing_information"][0]["status"] == "missing"


def test_analyze_endpoint_malformed_json_returns_502(monkeypatch):
    monkeypatch.setenv("GROQ_API_KEY", "gsk_test_dummy_key")
    mock_choice = MagicMock()
    mock_choice.message.content = "not valid json"
    mock_completion = MagicMock()
    mock_completion.choices = [mock_choice]

    with patch("app.analyzer.Groq") as mock_groq_cls:
        mock_groq_cls.return_value.chat.completions.create.return_value = (
            mock_completion
        )
        res = client.post(
            "/api/analyze",
            json={"client_request": "Build a modern website for my business."},
        )

    assert res.status_code == 502
    assert "malformed" in res.json()["detail"].lower()
