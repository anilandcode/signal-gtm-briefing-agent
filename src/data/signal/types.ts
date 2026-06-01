export type SourceType =
  | "web"
  | "crm"
  | "support"
  | "internal_note"
  | "meeting"
  | "job_signal"
  | "news_signal";

export type EvidenceRelationship =
  | "supports"
  | "weak_signal"
  | "contradicts"
  | "assumption"
  | "missing";

export type ActionStatus =
  | "DRAFT_READY"
  | "REVIEW_REQUIRED"
  | "MISSING_EVIDENCE"
  | "BLOCKED";

export type FitPosture =
  | "strong_signal_review_recommended"
  | "moderate_signal"
  | "weak_signal"
  | "do_not_contact_yet";

export interface Account {
  id: string;
  name: string;
  industry: string;
  segment: string;
  website?: string;
  posture: FitPosture;
  summary: string;
  sourceIds: string[];
  evidenceIds: string[];
  actionIds: string[];
  updatedAt: string;
}

export interface SourceRecord {
  id: string;
  accountId: string;
  type: SourceType;
  title: string;
  date: string;
  freshness: "current" | "stale" | "unknown";
  excerpt: string;
  url?: string;
  synthetic: boolean;
  confidence: "high" | "medium" | "low";
}

export interface EvidenceItem {
  id: string;
  sourceId: string;
  accountId: string;
  excerpt: string;
  relationship: EvidenceRelationship;
  supportsClaimIds: string[];
  contradictsClaimIds?: string[];
  confidence: "high" | "medium" | "low";
}

export interface BriefingClaim {
  id: string;
  accountId: string;
  category:
    | "trigger"
    | "pain"
    | "buyer_context"
    | "objection"
    | "recommended_angle"
    | "assumption"
    | "do_not_claim";
  title: string;
  body: string;
  evidenceIds: string[];
  status: "supported" | "weak" | "unsupported" | "contradicted";
}

export interface OutreachPlan {
  id: string;
  accountId: string;
  thesis: string;
  leadWith: string[];
  avoid: string[];
  discoveryQuestions: string[];
  emailDraft: string;
  linkedinDraft: string;
  callAgenda: string[];
  followUpSequence: Array<{ day: number; action: string; note: string }>;
  citationIds: string[];
}

export interface ActionProposal {
  id: string;
  accountId: string;
  title: string;
  type: "crm_note" | "email_draft" | "task" | "call_agenda" | "blocked_claim";
  status: ActionStatus;
  reason: string;
  requiredEvidenceIds: string[];
  simulated: boolean;
  auditLog?: Array<{ timestamp: string; event: string }>;
}

export interface EvalCase {
  id: string;
  category:
    | "citation_coverage"
    | "freshness_handling"
    | "unsupported_claim_detection"
    | "responsible_outreach"
    | "action_policy"
    | "structure_completeness";
  description: string;
  expected: string;
  actual: string;
  passed: boolean;
}

export interface EvalResult {
  total: number;
  passed: number;
  failed: number;
  byCategory: Record<string, { passed: number; total: number }>;
}
