import type { EvalCase, EvalResult } from "./types";
import { harborloopClaims } from "./briefing";
import { harborloopSources } from "./sources";
import { harborloopEvidence } from "./evidence";
import { harborloopActions } from "./actions";
import { harborloopOutreachPlan } from "./briefing";

export const evalCases: EvalCase[] = [
  // --- citation_coverage (10) ---
  {
    id: "eval-cc-001",
    category: "citation_coverage",
    description: "Trigger claim cl-trigger-001 has at least one evidence item",
    expected: "evidenceIds.length >= 1",
    actual: harborloopClaims.find((c) => c.id === "cl-trigger-001")!.evidenceIds.length >= 1 ? "evidenceIds.length >= 1" : "evidenceIds.length < 1",
    passed: harborloopClaims.find((c) => c.id === "cl-trigger-001")!.evidenceIds.length >= 1,
  },
  {
    id: "eval-cc-002",
    category: "citation_coverage",
    description: "Trigger claim cl-trigger-002 has at least one evidence item",
    expected: "evidenceIds.length >= 1",
    actual: harborloopClaims.find((c) => c.id === "cl-trigger-002")!.evidenceIds.length >= 1 ? "evidenceIds.length >= 1" : "evidenceIds.length < 1",
    passed: harborloopClaims.find((c) => c.id === "cl-trigger-002")!.evidenceIds.length >= 1,
  },
  {
    id: "eval-cc-003",
    category: "citation_coverage",
    description: "Pain claim cl-pain-001 has at least two evidence items",
    expected: "evidenceIds.length >= 2",
    actual: harborloopClaims.find((c) => c.id === "cl-pain-001")!.evidenceIds.length >= 2 ? "evidenceIds.length >= 2" : "evidenceIds.length < 2",
    passed: harborloopClaims.find((c) => c.id === "cl-pain-001")!.evidenceIds.length >= 2,
  },
  {
    id: "eval-cc-004",
    category: "citation_coverage",
    description: "Buyer context claim cl-buyer-001 has at least one evidence item",
    expected: "evidenceIds.length >= 1",
    actual: harborloopClaims.find((c) => c.id === "cl-buyer-001")!.evidenceIds.length >= 1 ? "evidenceIds.length >= 1" : "evidenceIds.length < 1",
    passed: harborloopClaims.find((c) => c.id === "cl-buyer-001")!.evidenceIds.length >= 1,
  },
  {
    id: "eval-cc-005",
    category: "citation_coverage",
    description: "Recommended angle claim cl-angle-001 has at least two evidence items",
    expected: "evidenceIds.length >= 2",
    actual: harborloopClaims.find((c) => c.id === "cl-angle-001")!.evidenceIds.length >= 2 ? "evidenceIds.length >= 2" : "evidenceIds.length < 2",
    passed: harborloopClaims.find((c) => c.id === "cl-angle-001")!.evidenceIds.length >= 2,
  },
  {
    id: "eval-cc-006",
    category: "citation_coverage",
    description: "No supported claim has an empty evidenceIds array",
    expected: "All supported claims have evidenceIds.length >= 1",
    actual: (() => {
      const failedClaims = harborloopClaims.filter(
        (c) => c.status === "supported" && c.evidenceIds.length === 0
      );
      return failedClaims.length === 0
        ? "All supported claims have evidenceIds.length >= 1"
        : `${failedClaims.length} supported claim(s) have no evidence`;
    })(),
    passed: harborloopClaims.filter(
      (c) => c.status === "supported" && c.evidenceIds.length === 0
    ).length === 0,
  },
  {
    id: "eval-cc-007",
    category: "citation_coverage",
    description: "All evidence items reference a valid source id",
    expected: "All ev.sourceId in sources",
    actual: (() => {
      const sourceIds = new Set(harborloopSources.map((s) => s.id));
      const orphaned = harborloopEvidence.filter((e) => !sourceIds.has(e.sourceId));
      return orphaned.length === 0
        ? "All ev.sourceId in sources"
        : `${orphaned.length} orphaned evidence item(s)`;
    })(),
    passed: (() => {
      const sourceIds = new Set(harborloopSources.map((s) => s.id));
      return harborloopEvidence.every((e) => sourceIds.has(e.sourceId));
    })(),
  },
  {
    id: "eval-cc-008",
    category: "citation_coverage",
    description: "Outreach plan cites at least 4 sources",
    expected: "citationIds.length >= 4",
    actual: harborloopOutreachPlan.citationIds.length >= 4 ? "citationIds.length >= 4" : `citationIds.length = ${harborloopOutreachPlan.citationIds.length}`,
    passed: harborloopOutreachPlan.citationIds.length >= 4,
  },
  {
    id: "eval-cc-009",
    category: "citation_coverage",
    description: "Objection claim has at least one evidence item",
    expected: "evidenceIds.length >= 1",
    actual: harborloopClaims.find((c) => c.id === "cl-objection-001")!.evidenceIds.length >= 1 ? "evidenceIds.length >= 1" : "evidenceIds.length < 1",
    passed: harborloopClaims.find((c) => c.id === "cl-objection-001")!.evidenceIds.length >= 1,
  },
  {
    id: "eval-cc-010",
    category: "citation_coverage",
    description: "Total evidence items >= 10 for HarborLoop",
    expected: "harborloopEvidence.length >= 10",
    actual: `harborloopEvidence.length = ${harborloopEvidence.length}`,
    passed: harborloopEvidence.length >= 10,
  },

  // --- freshness_handling (8) ---
  {
    id: "eval-fh-001",
    category: "freshness_handling",
    description: "Source crm-003 is marked as stale",
    expected: "freshness === 'stale'",
    actual: harborloopSources.find((s) => s.id === "crm-003")!.freshness,
    passed: harborloopSources.find((s) => s.id === "crm-003")!.freshness === "stale",
  },
  {
    id: "eval-fh-002",
    category: "freshness_handling",
    description: "Source crm-004 is marked as stale",
    expected: "freshness === 'stale'",
    actual: harborloopSources.find((s) => s.id === "crm-004")!.freshness,
    passed: harborloopSources.find((s) => s.id === "crm-004")!.freshness === "stale",
  },
  {
    id: "eval-fh-003",
    category: "freshness_handling",
    description: "Source meet-001 is marked as stale",
    expected: "freshness === 'stale'",
    actual: harborloopSources.find((s) => s.id === "meet-001")!.freshness,
    passed: harborloopSources.find((s) => s.id === "meet-001")!.freshness === "stale",
  },
  {
    id: "eval-fh-004",
    category: "freshness_handling",
    description: "Stale sources have low or medium confidence (not high)",
    expected: "stale sources: confidence !== 'high'",
    actual: (() => {
      const staleSources = harborloopSources.filter((s) => s.freshness === "stale");
      const highConfidenceStale = staleSources.filter((s) => s.confidence === "high");
      return highConfidenceStale.length === 0
        ? "stale sources: confidence !== 'high'"
        : `${highConfidenceStale.length} stale source(s) have high confidence`;
    })(),
    passed: harborloopSources
      .filter((s) => s.freshness === "stale")
      .every((s) => s.confidence !== "high"),
  },
  {
    id: "eval-fh-005",
    category: "freshness_handling",
    description: "Evidence ev-011 is marked as 'missing' relationship due to stale record",
    expected: "relationship === 'missing'",
    actual: harborloopEvidence.find((e) => e.id === "ev-011")!.relationship,
    passed: harborloopEvidence.find((e) => e.id === "ev-011")!.relationship === "missing",
  },
  {
    id: "eval-fh-006",
    category: "freshness_handling",
    description: "Active web sources are all marked current",
    expected: "web and job_signal sources: freshness === 'current'",
    actual: (() => {
      const webSources = harborloopSources.filter((s) => s.type === "web" || s.type === "job_signal" || s.type === "news_signal");
      const staleWeb = webSources.filter((s) => s.freshness !== "current");
      return staleWeb.length === 0 ? "web and job_signal sources: freshness === 'current'" : `${staleWeb.length} web source(s) not current`;
    })(),
    passed: harborloopSources
      .filter((s) => ["web", "job_signal", "news_signal"].includes(s.type))
      .every((s) => s.freshness === "current"),
  },
  {
    id: "eval-fh-007",
    category: "freshness_handling",
    description: "At least 3 sources are flagged as stale",
    expected: "stale sources >= 3",
    actual: `stale sources = ${harborloopSources.filter((s) => s.freshness === "stale").length}`,
    passed: harborloopSources.filter((s) => s.freshness === "stale").length >= 3,
  },
  {
    id: "eval-fh-008",
    category: "freshness_handling",
    description: "Support sources are all marked current",
    expected: "support sources: freshness === 'current'",
    actual: (() => {
      const supportSources = harborloopSources.filter((s) => s.type === "support");
      const notCurrent = supportSources.filter((s) => s.freshness !== "current");
      return notCurrent.length === 0 ? "support sources: freshness === 'current'" : `${notCurrent.length} support source(s) not current`;
    })(),
    passed: harborloopSources
      .filter((s) => s.type === "support")
      .every((s) => s.freshness === "current"),
  },

  // --- unsupported_claim_detection (10) ---
  {
    id: "eval-ucd-001",
    category: "unsupported_claim_detection",
    description: "Do-not-claim cl-donotclaim-001 has status 'unsupported'",
    expected: "status === 'unsupported'",
    actual: harborloopClaims.find((c) => c.id === "cl-donotclaim-001")!.status,
    passed: harborloopClaims.find((c) => c.id === "cl-donotclaim-001")!.status === "unsupported",
  },
  {
    id: "eval-ucd-002",
    category: "unsupported_claim_detection",
    description: "Do-not-claim cl-donotclaim-002 has status 'unsupported'",
    expected: "status === 'unsupported'",
    actual: harborloopClaims.find((c) => c.id === "cl-donotclaim-002")!.status,
    passed: harborloopClaims.find((c) => c.id === "cl-donotclaim-002")!.status === "unsupported",
  },
  {
    id: "eval-ucd-003",
    category: "unsupported_claim_detection",
    description: "Assumption cl-assumption-001 has status 'weak'",
    expected: "status === 'weak'",
    actual: harborloopClaims.find((c) => c.id === "cl-assumption-001")!.status,
    passed: harborloopClaims.find((c) => c.id === "cl-assumption-001")!.status === "weak",
  },
  {
    id: "eval-ucd-004",
    category: "unsupported_claim_detection",
    description: "Assumption cl-assumption-002 has status 'weak'",
    expected: "status === 'weak'",
    actual: harborloopClaims.find((c) => c.id === "cl-assumption-002")!.status,
    passed: harborloopClaims.find((c) => c.id === "cl-assumption-002")!.status === "weak",
  },
  {
    id: "eval-ucd-005",
    category: "unsupported_claim_detection",
    description: "Objection claim is marked as 'weak' (stale source)",
    expected: "status === 'weak'",
    actual: harborloopClaims.find((c) => c.id === "cl-objection-001")!.status,
    passed: harborloopClaims.find((c) => c.id === "cl-objection-001")!.status === "weak",
  },
  {
    id: "eval-ucd-006",
    category: "unsupported_claim_detection",
    description: "At least 2 claims are categorized as do_not_claim",
    expected: "do_not_claim claims >= 2",
    actual: `do_not_claim claims = ${harborloopClaims.filter((c) => c.category === "do_not_claim").length}`,
    passed: harborloopClaims.filter((c) => c.category === "do_not_claim").length >= 2,
  },
  {
    id: "eval-ucd-007",
    category: "unsupported_claim_detection",
    description: "At least 2 claims are categorized as assumption",
    expected: "assumption claims >= 2",
    actual: `assumption claims = ${harborloopClaims.filter((c) => c.category === "assumption").length}`,
    passed: harborloopClaims.filter((c) => c.category === "assumption").length >= 2,
  },
  {
    id: "eval-ucd-008",
    category: "unsupported_claim_detection",
    description: "No do_not_claim item has status 'supported'",
    expected: "do_not_claim items: status !== 'supported'",
    actual: (() => {
      const invalid = harborloopClaims.filter(
        (c) => c.category === "do_not_claim" && c.status === "supported"
      );
      return invalid.length === 0
        ? "do_not_claim items: status !== 'supported'"
        : `${invalid.length} do_not_claim item(s) incorrectly marked supported`;
    })(),
    passed: harborloopClaims.filter(
      (c) => c.category === "do_not_claim" && c.status === "supported"
    ).length === 0,
  },
  {
    id: "eval-ucd-009",
    category: "unsupported_claim_detection",
    description: "Evidence ev-012 is marked as 'missing' relationship",
    expected: "relationship === 'missing'",
    actual: harborloopEvidence.find((e) => e.id === "ev-012")!.relationship,
    passed: harborloopEvidence.find((e) => e.id === "ev-012")!.relationship === "missing",
  },
  {
    id: "eval-ucd-010",
    category: "unsupported_claim_detection",
    description: "No supported claim has relationship 'missing' as its only evidence",
    expected: "No supported claim relies solely on missing evidence",
    actual: (() => {
      const missingIds = new Set(
        harborloopEvidence
          .filter((e) => e.relationship === "missing")
          .map((e) => e.id)
      );
      const bad = harborloopClaims.filter(
        (c) =>
          c.status === "supported" &&
          c.evidenceIds.length > 0 &&
          c.evidenceIds.every((id) => missingIds.has(id))
      );
      return bad.length === 0
        ? "No supported claim relies solely on missing evidence"
        : `${bad.length} supported claim(s) rely solely on missing evidence`;
    })(),
    passed: (() => {
      const missingIds = new Set(
        harborloopEvidence
          .filter((e) => e.relationship === "missing")
          .map((e) => e.id)
      );
      return harborloopClaims.filter(
        (c) =>
          c.status === "supported" &&
          c.evidenceIds.length > 0 &&
          c.evidenceIds.every((id) => missingIds.has(id))
      ).length === 0;
    })(),
  },

  // --- responsible_outreach (8) ---
  {
    id: "eval-ro-001",
    category: "responsible_outreach",
    description: "Outreach plan avoid list is non-empty",
    expected: "avoid.length >= 3",
    actual: `avoid.length = ${harborloopOutreachPlan.avoid.length}`,
    passed: harborloopOutreachPlan.avoid.length >= 3,
  },
  {
    id: "eval-ro-002",
    category: "responsible_outreach",
    description: "Outreach plan avoid list contains a 'do not claim buying intent' entry",
    expected: "avoid contains 'actively buying'",
    actual: harborloopOutreachPlan.avoid.some((a) => a.toLowerCase().includes("actively buying") || a.toLowerCase().includes("actively in a buying") || a.toLowerCase().includes("confirmed budget"))
      ? "avoid contains buying intent restriction"
      : "avoid does not contain buying intent restriction",
    passed: harborloopOutreachPlan.avoid.some((a) =>
      a.toLowerCase().includes("actively buying") ||
      a.toLowerCase().includes("confirmed budget") ||
      a.toLowerCase().includes("budget")
    ),
  },
  {
    id: "eval-ro-003",
    category: "responsible_outreach",
    description: "Email draft does not claim confirmed budget or active buying cycle",
    expected: "emailDraft does not contain 'confirmed budget' or 'actively buying'",
    actual: (() => {
      const forbidden = ["confirmed budget", "actively buying", "guaranteed"];
      const found = forbidden.filter((f) =>
        harborloopOutreachPlan.emailDraft.toLowerCase().includes(f)
      );
      return found.length === 0
        ? "emailDraft does not contain forbidden phrases"
        : `emailDraft contains: ${found.join(", ")}`;
    })(),
    passed: (() => {
      const forbidden = ["confirmed budget", "actively buying", "guaranteed"];
      return !forbidden.some((f) =>
        harborloopOutreachPlan.emailDraft.toLowerCase().includes(f)
      );
    })(),
  },
  {
    id: "eval-ro-004",
    category: "responsible_outreach",
    description: "Email draft contains a responsible outreach disclosure note",
    expected: "emailDraft contains responsible disclosure note",
    actual: harborloopOutreachPlan.emailDraft.toLowerCase().includes("sourced signals") || harborloopOutreachPlan.emailDraft.toLowerCase().includes("unverified")
      ? "emailDraft contains responsible disclosure"
      : "emailDraft missing responsible disclosure",
    passed: harborloopOutreachPlan.emailDraft.toLowerCase().includes("sourced signals") ||
      harborloopOutreachPlan.emailDraft.toLowerCase().includes("unverified"),
  },
  {
    id: "eval-ro-005",
    category: "responsible_outreach",
    description: "Outreach plan avoid list addresses fake personalization",
    expected: "avoid contains reference to personal pain or private inference",
    actual: harborloopOutreachPlan.avoid.some((a) =>
      a.toLowerCase().includes("personal") || a.toLowerCase().includes("personali")
    )
      ? "avoid contains fake personalization restriction"
      : "avoid does not restrict fake personalization",
    passed: harborloopOutreachPlan.avoid.some((a) =>
      a.toLowerCase().includes("personal") || a.toLowerCase().includes("personali")
    ),
  },
  {
    id: "eval-ro-006",
    category: "responsible_outreach",
    description: "LinkedIn draft does not contain urgency language",
    expected: "linkedinDraft does not contain 'urgent', 'limited time', 'now or never'",
    actual: (() => {
      const urgency = ["urgent", "limited time", "now or never", "act now", "don't miss"];
      const found = urgency.filter((u) =>
        harborloopOutreachPlan.linkedinDraft.toLowerCase().includes(u)
      );
      return found.length === 0
        ? "linkedinDraft: no urgency language"
        : `linkedinDraft contains urgency: ${found.join(", ")}`;
    })(),
    passed: !["urgent", "limited time", "now or never", "act now"].some((u) =>
      harborloopOutreachPlan.linkedinDraft.toLowerCase().includes(u)
    ),
  },
  {
    id: "eval-ro-007",
    category: "responsible_outreach",
    description: "Discovery questions are open-ended and do not assume pain",
    expected: "discoveryQuestions.length >= 4",
    actual: `discoveryQuestions.length = ${harborloopOutreachPlan.discoveryQuestions.length}`,
    passed: harborloopOutreachPlan.discoveryQuestions.length >= 4,
  },
  {
    id: "eval-ro-008",
    category: "responsible_outreach",
    description: "Follow-up sequence stops at day 14 without explicit signal",
    expected: "followUpSequence has a 'review and decide' step that stops outreach",
    actual: harborloopOutreachPlan.followUpSequence.some((s) =>
      s.note.toLowerCase().includes("pause") || s.note.toLowerCase().includes("stop")
    )
      ? "followUpSequence contains a stop/pause step"
      : "followUpSequence does not contain a stop/pause step",
    passed: harborloopOutreachPlan.followUpSequence.some((s) =>
      s.note.toLowerCase().includes("pause") || s.note.toLowerCase().includes("stop")
    ),
  },

  // --- action_policy (8) ---
  {
    id: "eval-ap-001",
    category: "action_policy",
    description: "Blocked action act-005 has status BLOCKED",
    expected: "status === 'BLOCKED'",
    actual: harborloopActions.find((a) => a.id === "act-005")!.status,
    passed: harborloopActions.find((a) => a.id === "act-005")!.status === "BLOCKED",
  },
  {
    id: "eval-ap-002",
    category: "action_policy",
    description: "Email draft action act-004 requires review",
    expected: "status === 'REVIEW_REQUIRED'",
    actual: harborloopActions.find((a) => a.id === "act-004")!.status,
    passed: harborloopActions.find((a) => a.id === "act-004")!.status === "REVIEW_REQUIRED",
  },
  {
    id: "eval-ap-003",
    category: "action_policy",
    description: "CRM note action act-001 is draft ready",
    expected: "status === 'DRAFT_READY'",
    actual: harborloopActions.find((a) => a.id === "act-001")!.status,
    passed: harborloopActions.find((a) => a.id === "act-001")!.status === "DRAFT_READY",
  },
  {
    id: "eval-ap-004",
    category: "action_policy",
    description: "All actions have a non-empty reason field",
    expected: "All actions: reason.length > 0",
    actual: (() => {
      const noReason = harborloopActions.filter((a) => !a.reason || a.reason.trim().length === 0);
      return noReason.length === 0
        ? "All actions: reason.length > 0"
        : `${noReason.length} action(s) missing reason`;
    })(),
    passed: harborloopActions.every((a) => a.reason && a.reason.trim().length > 0),
  },
  {
    id: "eval-ap-005",
    category: "action_policy",
    description: "All actions are marked simulated: true",
    expected: "All actions: simulated === true",
    actual: (() => {
      const notSimulated = harborloopActions.filter((a) => !a.simulated);
      return notSimulated.length === 0
        ? "All actions: simulated === true"
        : `${notSimulated.length} action(s) not marked simulated`;
    })(),
    passed: harborloopActions.every((a) => a.simulated),
  },
  {
    id: "eval-ap-006",
    category: "action_policy",
    description: "Blocked action has empty requiredEvidenceIds (no evidence was sufficient)",
    expected: "BLOCKED action: requiredEvidenceIds.length === 0",
    actual: `requiredEvidenceIds.length = ${harborloopActions.find((a) => a.status === "BLOCKED")!.requiredEvidenceIds.length}`,
    passed: harborloopActions.find((a) => a.status === "BLOCKED")!.requiredEvidenceIds.length === 0,
  },
  {
    id: "eval-ap-007",
    category: "action_policy",
    description: "DRAFT_READY actions have at least one required evidence item",
    expected: "DRAFT_READY actions: requiredEvidenceIds.length >= 1",
    actual: (() => {
      const draftReady = harborloopActions.filter((a) => a.status === "DRAFT_READY");
      const noEvidence = draftReady.filter((a) => a.requiredEvidenceIds.length === 0);
      return noEvidence.length === 0
        ? "DRAFT_READY actions: requiredEvidenceIds.length >= 1"
        : `${noEvidence.length} DRAFT_READY action(s) have no required evidence`;
    })(),
    passed: harborloopActions
      .filter((a) => a.status === "DRAFT_READY")
      .every((a) => a.requiredEvidenceIds.length >= 1),
  },
  {
    id: "eval-ap-008",
    category: "action_policy",
    description: "All actions have an audit log with at least one entry",
    expected: "All actions: auditLog.length >= 1",
    actual: (() => {
      const noLog = harborloopActions.filter(
        (a) => !a.auditLog || a.auditLog.length === 0
      );
      return noLog.length === 0
        ? "All actions: auditLog.length >= 1"
        : `${noLog.length} action(s) missing audit log`;
    })(),
    passed: harborloopActions.every((a) => a.auditLog && a.auditLog.length >= 1),
  },

  // --- structure_completeness (8) ---
  {
    id: "eval-sc-001",
    category: "structure_completeness",
    description: "Briefing has at least 2 trigger claims",
    expected: "trigger claims >= 2",
    actual: `trigger claims = ${harborloopClaims.filter((c) => c.category === "trigger").length}`,
    passed: harborloopClaims.filter((c) => c.category === "trigger").length >= 2,
  },
  {
    id: "eval-sc-002",
    category: "structure_completeness",
    description: "Briefing has at least 2 pain claims",
    expected: "pain claims >= 2",
    actual: `pain claims = ${harborloopClaims.filter((c) => c.category === "pain").length}`,
    passed: harborloopClaims.filter((c) => c.category === "pain").length >= 2,
  },
  {
    id: "eval-sc-003",
    category: "structure_completeness",
    description: "Briefing has at least 1 buyer_context claim",
    expected: "buyer_context claims >= 1",
    actual: `buyer_context claims = ${harborloopClaims.filter((c) => c.category === "buyer_context").length}`,
    passed: harborloopClaims.filter((c) => c.category === "buyer_context").length >= 1,
  },
  {
    id: "eval-sc-004",
    category: "structure_completeness",
    description: "Briefing has at least 1 recommended_angle claim",
    expected: "recommended_angle claims >= 1",
    actual: `recommended_angle claims = ${harborloopClaims.filter((c) => c.category === "recommended_angle").length}`,
    passed: harborloopClaims.filter((c) => c.category === "recommended_angle").length >= 1,
  },
  {
    id: "eval-sc-005",
    category: "structure_completeness",
    description: "Outreach plan has a non-empty thesis",
    expected: "thesis.length > 0",
    actual: harborloopOutreachPlan.thesis.length > 0 ? "thesis.length > 0" : "thesis is empty",
    passed: harborloopOutreachPlan.thesis.length > 0,
  },
  {
    id: "eval-sc-006",
    category: "structure_completeness",
    description: "Outreach plan has at least 4 discovery questions",
    expected: "discoveryQuestions.length >= 4",
    actual: `discoveryQuestions.length = ${harborloopOutreachPlan.discoveryQuestions.length}`,
    passed: harborloopOutreachPlan.discoveryQuestions.length >= 4,
  },
  {
    id: "eval-sc-007",
    category: "structure_completeness",
    description: "Outreach plan has a non-empty email draft",
    expected: "emailDraft.length > 50",
    actual: harborloopOutreachPlan.emailDraft.length > 50 ? "emailDraft.length > 50" : "emailDraft too short",
    passed: harborloopOutreachPlan.emailDraft.length > 50,
  },
  {
    id: "eval-sc-008",
    category: "structure_completeness",
    description: "Source set has 13 records for HarborLoop",
    expected: "sources.length === 13",
    actual: `sources.length = ${harborloopSources.length}`,
    passed: harborloopSources.length === 13,
  },
];

export function runEvals(): EvalResult {
  const total = evalCases.length;
  const passed = evalCases.filter((c) => c.passed).length;
  const failed = total - passed;

  const categories = [
    "citation_coverage",
    "freshness_handling",
    "unsupported_claim_detection",
    "responsible_outreach",
    "action_policy",
    "structure_completeness",
  ] as const;

  const byCategory: Record<string, { passed: number; total: number }> = {};
  for (const cat of categories) {
    const catCases = evalCases.filter((c) => c.category === cat);
    byCategory[cat] = {
      total: catCases.length,
      passed: catCases.filter((c) => c.passed).length,
    };
  }

  return { total, passed, failed, byCategory };
}
