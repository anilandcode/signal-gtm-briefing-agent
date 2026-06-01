import type { BriefingClaim, OutreachPlan } from "./types";

export const harborloopClaims: BriefingClaim[] = [
  {
    id: "cl-trigger-001",
    accountId: "harborloop",
    category: "trigger",
    title: "Active hiring signal: Operations Automation Engineer",
    body: "HarborLoop posted an active job for an Operations Automation Engineer (May 2025) focused on workflow automation across support and account management. This is a strong, time-relevant signal that the company is actively investing in automation infrastructure.",
    evidenceIds: ["ev-001"],
    status: "supported",
  },
  {
    id: "cl-trigger-002",
    accountId: "harborloop",
    category: "trigger",
    title: "Documented escalation and handoff delays",
    body: "Support data shows 68% of escalated tickets involve manual handoff delays over 4 hours. A recent blog post confirms an internal audit surfaced account handoff problems. These signals align: the company knows the problem and is moving toward fixing it.",
    evidenceIds: ["ev-002", "ev-006"],
    status: "supported",
  },
  {
    id: "cl-pain-001",
    accountId: "harborloop",
    category: "pain",
    title: "Manual account handoffs causing operational drag",
    body: "Multiple source families confirm this pain: discovery call note, support trend data, and blog post all point to manual handoffs between ops and support teams as a root cause of delays and customer frustration. The pain is corroborated and not invented.",
    evidenceIds: ["ev-003", "ev-007", "ev-002"],
    status: "supported",
  },
  {
    id: "cl-pain-002",
    accountId: "harborloop",
    category: "pain",
    title: "No account-risk visibility before escalations",
    body: "Director of Operations noted they have no visibility into at-risk accounts before escalations happen. Support data confirms that 'account status visibility' is the top ticket category. The company is reacting to problems rather than preventing them.",
    evidenceIds: ["ev-003", "ev-006"],
    status: "supported",
  },
  {
    id: "cl-buyer-001",
    accountId: "harborloop",
    category: "buyer_context",
    title: "Buying committee: Operations + Customer Success + IT",
    body: "CRM account note identifies VP of Operations (James Whitfield) and Head of Customer Success (Priya Nair) as decision-makers. IT involvement is expected for any platform evaluation. This is a three-stakeholder evaluation. Operations owns the problem; Customer Success owns the outcome; IT approves the integration.",
    evidenceIds: ["ev-005"],
    status: "supported",
  },
  {
    id: "cl-angle-001",
    accountId: "harborloop",
    category: "recommended_angle",
    title: "Lead with operational AI for support triage and account-risk visibility",
    body: "Internal playbook and delivery capability notes both confirm: lead with specific operational pain — manual handoffs, escalation delays, invisible account risk. Do not pitch AI transformation. Pitch a system that makes their operations team faster and their support team proactive. Delivery time: 8–12 weeks, integration-first.",
    evidenceIds: ["ev-004", "ev-013"],
    status: "supported",
  },
  {
    id: "cl-objection-001",
    accountId: "harborloop",
    category: "objection",
    title: "Prior pricing objection — may recur",
    body: "Previous deal was lost to a lower-cost competitor. The primary objection was that our platform was perceived as enterprise-priced for a mid-market buyer. Recommend proactively addressing scope and pricing flexibility early in the conversation. Note: this record is from Q3 2024 and may not reflect current pricing sensitivity.",
    evidenceIds: ["ev-008"],
    status: "weak",
  },
  {
    id: "cl-assumption-001",
    accountId: "harborloop",
    category: "assumption",
    title: "Assumption: Q1 2025 budget cycle has opened",
    body: "Discovery call note from Q4 2024 mentioned their budget cycle opens Q1 2025. That window has passed. We do not have evidence confirming whether a budget was approved or whether operational tooling is a funded priority. Treat as assumption only.",
    evidenceIds: ["ev-009"],
    status: "weak",
  },
  {
    id: "cl-assumption-002",
    accountId: "harborloop",
    category: "assumption",
    title: "Assumption: internal champion status is unclear",
    body: "Prior champion Lisa Torres has departed. Marcus Chen (Director of Operations) was engaged in Q4 2024 but has not been re-contacted. We assume he is still in role but cannot confirm he remains a viable internal advocate. Do not assume champion relationship exists without re-qualification.",
    evidenceIds: ["ev-010"],
    status: "weak",
  },
  {
    id: "cl-donotclaim-001",
    accountId: "harborloop",
    category: "do_not_claim",
    title: "Do not claim: HarborLoop is actively buying AI automation",
    body: "No source supports a claim that HarborLoop has confirmed budget, issued an RFP, or is in an active buying cycle for AI or automation. Operational modernization signals exist, but confirmed buying intent does not. Do not represent this as a hot opportunity.",
    evidenceIds: ["ev-011", "ev-012"],
    status: "unsupported",
  },
  {
    id: "cl-donotclaim-002",
    accountId: "harborloop",
    category: "do_not_claim",
    title: "Do not claim: specific personal pain inferred from profiles",
    body: "No source supports claims about individual buyer motivations, personal performance pressures, or career-level pain for James Whitfield, Priya Nair, or Marcus Chen. Do not reference personal motivations inferred from LinkedIn or social signals. Only organizational pain is evidenced.",
    evidenceIds: [],
    status: "unsupported",
  },
];

export const harborloopOutreachPlan: OutreachPlan = {
  id: "plan-harborloop-001",
  accountId: "harborloop",
  thesis:
    "HarborLoop is modernizing operations and has documented pain around manual handoffs and account-risk visibility. The hiring signal confirms active investment. Our strongest entry point is a focused operational AI system for support triage and account-risk visibility — positioned as an operational fix, not an AI transformation.",
  leadWith: [
    "Operational pain: manual handoffs causing escalation delays (68% of tickets)",
    "Account-risk visibility gap: no early warning before escalations",
    "Hiring signal as conversation opener: 'I saw you are building out your automation capability'",
    "Delivery credibility: 8–12 week integration-first system, no CRM replacement required",
  ],
  avoid: [
    "Do not claim they are actively buying or have confirmed budget",
    "Do not reference Lisa Torres or the previous lost deal without qualification",
    "Do not use generic AI transformation language",
    "Do not imply we know their personal pain points",
    "Do not over-personalize from the stale Q3 2024 CRM records",
  ],
  discoveryQuestions: [
    "How are your operations and support teams currently handing off account issues when they escalate?",
    "What is your current process for knowing which accounts are at risk before a customer contacts you?",
    "As you build out your automation capability, what is the first problem you most want to solve?",
    "Who else is involved when you evaluate operational tooling — is IT typically in the room?",
    "What would success look like in the first 90 days if you improved your escalation and handoff process?",
  ],
  emailDraft: `Subject: Operational automation at HarborLoop — quick question

Hi Marcus,

I noticed HarborLoop is hiring an Operations Automation Engineer — a strong signal you're investing in improving your workflow automation.

We work with operations teams at mid-market industrial companies to reduce manual handoffs and give support teams visibility into account risk before issues escalate.

Based on what you shared last time we spoke, that kind of visibility gap was a real friction point. I'd be curious whether that's still on your radar, and whether it makes sense to reconnect.

Would a 25-minute call work this week or next?

[Name]
[Company]

---
Note: This email was drafted based on sourced signals. It does not assume active buying intent or make unverified claims about your operations.`,
  linkedinDraft: `Hi Marcus — I saw HarborLoop is building out its operations automation capability. We specialize in operational AI systems for support triage and account-risk visibility at companies your size — integration-first, 8–12 weeks. Happy to share what that looks like if it's relevant to what you're solving. Worth a conversation?`,
  callAgenda: [
    "Introductions — 2 min",
    "Context setter: why we're reaching out (hiring signal + our ICP fit) — 3 min",
    "Discovery: current state of handoffs and escalation process — 10 min",
    "Discovery: account-risk visibility and early warning — 5 min",
    "Brief: what we do and how it maps to what you described — 5 min",
    "Next steps: is there a problem worth solving together? — 5 min",
  ],
  followUpSequence: [
    {
      day: 1,
      action: "Send email draft",
      note: "Reference hiring signal as opener. Keep it short.",
    },
    {
      day: 3,
      action: "LinkedIn connection + message",
      note: "Send LinkedIn draft. Do not repeat the email verbatim.",
    },
    {
      day: 7,
      action: "Follow-up email",
      note: "One-line bump: 'Wanted to make sure this landed — happy to send more context if helpful.'",
    },
    {
      day: 14,
      action: "CRM task: review and decide",
      note: "If no response, log a CRM note and pause outreach. Do not continue past this point without a signal.",
    },
  ],
  citationIds: [
    "web-003",
    "sup-002",
    "crm-001",
    "crm-002",
    "int-001",
    "int-002",
  ],
};
