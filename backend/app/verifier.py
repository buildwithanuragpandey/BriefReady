import re
from .schemas import AnalyzeResponse, RequirementItem


def _normalize_text(text: str) -> str:
    """Normalize whitespace and smart quotes for deterministic substring matching."""
    text = text.replace("\u2018", "'").replace("\u2019", "'")
    text = text.replace("\u201c", '"').replace("\u201d", '"')
    text = re.sub(r"\s+", " ", text).strip()
    return text.lower()


def verify_quote_in_source(quote: str | None, source_text: str) -> bool:
    """Check whether a source quote appears in the original client request."""
    if not quote or not quote.strip():
        return False
    norm_quote = _normalize_text(quote)
    norm_source = _normalize_text(source_text)
    if not norm_quote:
        return False
    return norm_quote in norm_source


def verify_analysis_response(
    response: AnalyzeResponse, original_request: str
) -> AnalyzeResponse:
    """
    Deterministically verify source_quote for every Confirmed and Unclear requirement.
    If a quote cannot be verified in the original request, mark verification_status
    as 'unverified', set status to 'needs_review', and add a verification warning.
    Missing information items do not require source quotes.
    """
    warnings: list[str] = list(response.verification_warnings)
    needs_review: list[RequirementItem] = list(response.needs_review_requirements)

    def _verify_list(items: list[RequirementItem]) -> list[RequirementItem]:
        verified_items: list[RequirementItem] = []
        for item in items:
            if verify_quote_in_source(item.source_quote, original_request):
                item.verification_status = "verified"
                verified_items.append(item)
            else:
                item.verification_status = "unverified"
                item.status = "needs_review"
                needs_review.append(item)
                warnings.append(
                    f"Source quote for '{item.title}' could not be verified in the original request and was moved to Needs Review."
                )
        return verified_items

    response.confirmed_requirements = _verify_list(response.confirmed_requirements)
    response.unclear_requirements = _verify_list(response.unclear_requirements)
    response.needs_review_requirements = needs_review

    for missing in response.missing_information:
        missing.status = "missing"
        missing.source_quote = None
        missing.verification_status = "not_applicable"

    response.verification_warnings = warnings
    return response
