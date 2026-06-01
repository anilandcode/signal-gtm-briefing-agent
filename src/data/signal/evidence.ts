import type { EvidenceItem } from "./types";

export const harborloopEvidence: EvidenceItem[] = [
  {
    id: "ev-001",
    sourceId: "web-003",
    accountId: "harborloop",
    excerpt:
      "Active job post for an Operations Automation Engineer focused on workflow automation across support and account management functions.",
    relationship: "supports",
    supportsClaimIds: ["cl-trigger-001", "cl-pain-001"],
    confidence: "high",
  },
  {
    id: "ev-002",
    sourceId: "sup-002",
    accountId: "harborloop",
    excerpt:
      "68% of escalated tickets involve a manual handoff delay of more than 4 hours — root cause is missing account ownership data at ticket creation.",
    relationship: "supports",
    supportsClaimIds: ["cl-pain-001", "cl-trigger-002"],
    confidence: "high",
  },
  {
    id: "ev-003",
    sourceId: "crm-001",
    accountId: "harborloop",
    excerpt:
      "Director of Operations flagged manual account handoffs and lack of account-risk visibility as two recurring pain points in discovery call.",
    relationship: "supports",
    supportsClaimIds: ["cl-pain-001", "cl-pain-002"],
    confidence: "medium",
  },
  {
    id: "ev-004",
    sourceId: "int-001",
    accountId: "harborloop",
    excerpt:
      "Internal playbook: strongest entry point is operational AI for support triage and account-risk visibility; do not lead with AI transformation messaging.",
    relationship: "supports",
    supportsClaimIds: ["cl-angle-001"],
    confidence: "high",
  },
  {
    id: "ev-005",
    sourceId: "crm-002",
    accountId: "harborloop",
    excerpt:
      "Decision authority: VP of Operations (James Whitfield) and Head of Customer Success (Priya Nair). IT involvement expected for platform evaluation.",
    relationship: "supports",
    supportsClaimIds: ["cl-buyer-001"],
    confidence: "high",
  },
  {
    id: "ev-006",
    sourceId: "web-004",
    accountId: "harborloop",
    excerpt:
      "Internal audit revealed account handoffs between ops and support were causing customer delays; investing in better tooling to surface account risk earlier.",
    relationship: "weak_signal",
    supportsClaimIds: ["cl-trigger-002", "cl-pain-002"],
    confidence: "medium",
  },
  {
    id: "ev-007",
    sourceId: "sup-001",
    accountId: "harborloop",
    excerpt:
      "Top support category is 'account status visibility'; average escalation resolution time is 2.4x longer than peer accounts.",
    relationship: "weak_signal",
    supportsClaimIds: ["cl-pain-001"],
    confidence: "medium",
  },
  {
    id: "ev-008",
    sourceId: "crm-004",
    accountId: "harborloop",
    excerpt:
      "Deal lost to a lower-cost competitor; primary objection was enterprise-level pricing for a mid-market buyer.",
    relationship: "weak_signal",
    supportsClaimIds: ["cl-objection-001"],
    confidence: "medium",
  },
  {
    id: "ev-009",
    sourceId: "crm-001",
    accountId: "harborloop",
    excerpt:
      "Budget cycle opens Q1 2025 — noted during Q4 2024 discovery call. This has passed; current budget status is unknown.",
    relationship: "assumption",
    supportsClaimIds: ["cl-assumption-001"],
    confidence: "low",
  },
  {
    id: "ev-010",
    sourceId: "meet-001",
    accountId: "harborloop",
    excerpt:
      "Prior internal champion Lisa Torres has departed. Internal momentum may have stalled; current champion status unknown.",
    relationship: "assumption",
    supportsClaimIds: ["cl-assumption-002"],
    confidence: "low",
  },
  {
    id: "ev-011",
    sourceId: "crm-003",
    accountId: "harborloop",
    excerpt:
      "STALE RECORD — Opportunity note from August 2024. POC (Lisa Torres) has departed. Do not treat as current buying signal.",
    relationship: "missing",
    supportsClaimIds: [],
    contradictsClaimIds: ["cl-donotclaim-001"],
    confidence: "low",
  },
  {
    id: "ev-012",
    sourceId: "web-001",
    accountId: "harborloop",
    excerpt:
      "No public disclosure of confirmed AI or automation vendor purchase. Modernization signals present but no confirmed budget or active RFP.",
    relationship: "missing",
    supportsClaimIds: [],
    contradictsClaimIds: ["cl-donotclaim-001"],
    confidence: "low",
  },
  {
    id: "ev-013",
    sourceId: "int-002",
    accountId: "harborloop",
    excerpt:
      "Delivery capability confirmed: operational AI at HarborLoop's scale in 8–12 weeks. Integration-first approach appropriate given IT constraints.",
    relationship: "supports",
    supportsClaimIds: ["cl-angle-001"],
    confidence: "high",
  },
];

export const allEvidence = harborloopEvidence;
