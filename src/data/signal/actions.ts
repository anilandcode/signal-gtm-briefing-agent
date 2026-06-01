import type { ActionProposal } from "./types";

export const harborloopActions: ActionProposal[] = [
  {
    id: "act-001",
    accountId: "harborloop",
    title: "Create CRM Account Note",
    type: "crm_note",
    status: "DRAFT_READY",
    reason:
      "Evidence is sufficient to create an internal account note summarizing current signals, buying committee, and recommended approach.",
    requiredEvidenceIds: ["ev-001", "ev-002", "ev-005"],
    simulated: true,
    auditLog: [
      {
        timestamp: "2025-05-20T09:00:00Z",
        event: "Action proposed by Signal briefing engine",
      },
      {
        timestamp: "2025-05-20T09:01:00Z",
        event: "Evidence check passed: 3 required evidence items present",
      },
      {
        timestamp: "2025-05-20T09:01:00Z",
        event: "Status set to DRAFT_READY",
      },
    ],
  },
  {
    id: "act-002",
    accountId: "harborloop",
    title: "Create Outreach Task",
    type: "task",
    status: "DRAFT_READY",
    reason:
      "Trigger signals and buying committee are sufficiently documented to create a follow-up task for the account owner.",
    requiredEvidenceIds: ["ev-001", "ev-005"],
    simulated: true,
    auditLog: [
      {
        timestamp: "2025-05-20T09:00:00Z",
        event: "Action proposed by Signal briefing engine",
      },
      {
        timestamp: "2025-05-20T09:01:00Z",
        event: "Evidence check passed",
      },
      {
        timestamp: "2025-05-20T09:01:00Z",
        event: "Status set to DRAFT_READY",
      },
    ],
  },
  {
    id: "act-003",
    accountId: "harborloop",
    title: "Prepare Discovery-Call Agenda",
    type: "call_agenda",
    status: "REVIEW_REQUIRED",
    reason:
      "Discovery agenda requires review before use. Multi-stakeholder involvement (Operations + CS + IT) means agenda framing must be confirmed by account owner.",
    requiredEvidenceIds: ["ev-005", "ev-003"],
    simulated: true,
    auditLog: [
      {
        timestamp: "2025-05-20T09:00:00Z",
        event: "Action proposed by Signal briefing engine",
      },
      {
        timestamp: "2025-05-20T09:01:00Z",
        event: "Policy check: multi-stakeholder meeting — REVIEW_REQUIRED",
      },
    ],
  },
  {
    id: "act-004",
    accountId: "harborloop",
    title: "Draft First Outreach Email",
    type: "email_draft",
    status: "REVIEW_REQUIRED",
    reason:
      "External communication policy requires review before sending. Email draft is ready but must be reviewed and approved by account owner before dispatch.",
    requiredEvidenceIds: ["ev-001", "ev-002", "ev-003"],
    simulated: true,
    auditLog: [
      {
        timestamp: "2025-05-20T09:00:00Z",
        event: "Action proposed by Signal briefing engine",
      },
      {
        timestamp: "2025-05-20T09:01:00Z",
        event: "Policy check: external communication — REVIEW_REQUIRED",
      },
    ],
  },
  {
    id: "act-005",
    accountId: "harborloop",
    title: "Block: 'Actively buying AI automation' claim",
    type: "blocked_claim",
    status: "BLOCKED",
    reason:
      "No source supports a claim that HarborLoop has confirmed budget or is in an active buying cycle. Operational modernization signals exist but confirmed buying intent does not. This claim must not appear in outreach.",
    requiredEvidenceIds: [],
    simulated: true,
    auditLog: [
      {
        timestamp: "2025-05-20T09:00:00Z",
        event: "Claim flagged as unsupported by briefing engine",
      },
      {
        timestamp: "2025-05-20T09:01:00Z",
        event:
          "Policy check: unsupported buying intent claim — status set to BLOCKED",
      },
    ],
  },
];

export const allActions = harborloopActions;
