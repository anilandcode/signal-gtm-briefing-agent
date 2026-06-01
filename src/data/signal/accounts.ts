import type { Account } from "./types";

export const harborloopAccount: Account = {
  id: "harborloop",
  name: "HarborLoop Manufacturing",
  industry: "Industrial Logistics / Supply Chain",
  segment: "Mid-Market",
  website: "https://harborloop.example.com",
  posture: "strong_signal_review_recommended",
  summary:
    "Mid-market industrial logistics company modernizing operations and customer support. Active hiring signal for operations automation. Documented pain around manual handoffs and account-risk visibility. Prior discovery relationship exists. Previous deal lost on pricing — repositioning required.",
  sourceIds: [
    "web-001",
    "web-002",
    "web-003",
    "web-004",
    "crm-001",
    "crm-002",
    "crm-003",
    "crm-004",
    "sup-001",
    "sup-002",
    "int-001",
    "int-002",
    "meet-001",
  ],
  evidenceIds: [
    "ev-001",
    "ev-002",
    "ev-003",
    "ev-004",
    "ev-005",
    "ev-006",
    "ev-007",
    "ev-008",
    "ev-009",
    "ev-010",
    "ev-011",
    "ev-012",
    "ev-013",
  ],
  actionIds: ["act-001", "act-002", "act-003", "act-004", "act-005"],
  updatedAt: "2025-05-20",
};

export const stubAccounts: Account[] = [
  {
    id: "northstar-freight",
    name: "Northstar Freight",
    industry: "Freight / Logistics",
    segment: "Mid-Market",
    posture: "moderate_signal",
    summary:
      "Regional freight brokerage showing moderate modernization signals. Source research not yet complete.",
    sourceIds: [],
    evidenceIds: [],
    actionIds: [],
    updatedAt: "2025-05-01",
  },
  {
    id: "meridian-healthops",
    name: "Meridian HealthOps",
    industry: "Healthcare Operations",
    segment: "Mid-Market",
    posture: "weak_signal",
    summary:
      "Healthcare operations company. Initial signals are weak — insufficient source coverage to brief.",
    sourceIds: [],
    evidenceIds: [],
    actionIds: [],
    updatedAt: "2025-04-15",
  },
  {
    id: "astercloud-security",
    name: "AsterCloud Security",
    industry: "Cybersecurity / Cloud",
    segment: "SMB",
    posture: "do_not_contact_yet",
    summary:
      "Security software company. Signals suggest recent leadership change — not the right time to reach out.",
    sourceIds: [],
    evidenceIds: [],
    actionIds: [],
    updatedAt: "2025-03-30",
  },
];

export const allAccounts: Account[] = [harborloopAccount, ...stubAccounts];
