export type VerificationStatus = "verified" | "unverified" | "not_applicable";
export type RequirementStatus = "confirmed" | "unclear" | "missing" | "needs_review";
export type ImpactArea =
  | "scope"
  | "timeline"
  | "features"
  | "deliverables"
  | "content"
  | "budget"
  | "other";
export type PriorityLevel = "high" | "medium" | "low";

export interface RequirementItem {
  id: string;
  title: string;
  description: string;
  status: RequirementStatus;
  source_quote: string | null;
  verification_status: VerificationStatus;
  clarification_question: string | null;
}

export interface ClarificationQuestion {
  id: string;
  question: string;
  impact_area: ImpactArea;
  priority: PriorityLevel;
  related_requirement_id: string | null;
}

export interface DeliverableItem {
  id: string;
  title: string;
  completed: boolean;
}

export interface GeneratedBrief {
  project_overview: string;
  confirmed_summary: string[];
  unclear_summary: string[];
  missing_summary: string[];
  unresolved_notes: string;
}

export interface AnalyzeResponse {
  request_summary: string;
  confirmed_requirements: RequirementItem[];
  unclear_requirements: RequirementItem[];
  missing_information: RequirementItem[];
  needs_review_requirements?: RequirementItem[];
  clarification_questions: ClarificationQuestion[];
  deliverables: DeliverableItem[];
  generated_brief: GeneratedBrief;
  verification_warnings: string[];
}
