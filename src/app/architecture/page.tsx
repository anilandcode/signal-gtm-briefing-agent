import PageHeader from "@/components/layout/PageHeader";
import SectionCard from "@/components/shared/SectionCard";

const pipelineSteps = [
  {
    step: "Account Workspace",
    description: "Target account selected from account queue. Metadata, source families, and context loaded.",
    status: "implemented",
    statusLabel: "Implemented",
  },
  {
    step: "Source Records",
    description: "13 synthetic source records loaded (Web, CRM, Support, Internal Notes, Meeting). Freshness and confidence assessed.",
    status: "deterministic",
    statusLabel: "Deterministic",
  },
  {
    step: "Evidence Extraction",
    description: "Relevant excerpts extracted from source records and tagged with relationship type (supports, weak signal, assumption, missing).",
    status: "deterministic",
    statusLabel: "Deterministic",
  },
  {
    step: "Claim Mapping",
    description: "Evidence items mapped to briefing claims. Each claim links to its evidence IDs and has a computed support status.",
    status: "deterministic",
    statusLabel: "Deterministic",
  },
  {
    step: "Pain / Trigger Classification",
    description: "Claims categorized: trigger, pain, buyer context, objection, recommended angle, assumption, do-not-claim.",
    status: "deterministic",
    statusLabel: "Deterministic",
  },
  {
    step: "Buyer Briefing",
    description: "Structured briefing assembled from classified claims. Every claim surfaces its source citations. Unsupported claims are flagged.",
    status: "implemented",
    statusLabel: "Implemented",
  },
  {
    step: "First-Contact Plan",
    description: "Outreach thesis, lead-with / avoid list, discovery questions, email draft, LinkedIn draft, call agenda, follow-up sequence.",
    status: "implemented",
    statusLabel: "Implemented",
  },
  {
    step: "Policy-Gated Actions",
    description: "Actions evaluated against evidence and policy. Statuses: DRAFT_READY, REVIEW_REQUIRED, MISSING_EVIDENCE, BLOCKED. No real sends.",
    status: "simulated",
    statusLabel: "Simulated",
  },
  {
    step: "Eval Harness",
    description: "50 deterministic test cases validate citation coverage, freshness handling, unsupported claim detection, responsible outreach, action policy, structure completeness.",
    status: "implemented",
    statusLabel: "Implemented",
  },
  {
    step: "Live Web Search",
    description: "Future / protected mode only. Would pull real company pages, job postings, and news signals via web search API.",
    status: "future",
    statusLabel: "Future / Protected",
  },
  {
    step: "Live CRM Integration",
    description: "Future / protected mode only. Would read real CRM records, opportunity notes, and contact data.",
    status: "future",
    statusLabel: "Future / Protected",
  },
  {
    step: "Email / CRM Writeback",
    description: "Future / protected mode only. Would draft and route real emails; create CRM notes. Not implemented in public demo.",
    status: "future",
    statusLabel: "Future / Protected",
  },
];

const statusStyles = {
  implemented: "bg-green-50 text-green-700 border-green-200",
  deterministic: "bg-blue-50 text-blue-700 border-blue-200",
  simulated: "bg-amber-50 text-amber-700 border-amber-200",
  future: "bg-gray-100 text-gray-400 border-gray-200",
};

export default function ArchitecturePage() {
  return (
    <div>
      <PageHeader
        title="System Architecture"
        subtitle="How Signal turns account signals into a cited briefing and first-contact plan"
      />
      <div className="max-w-screen-xl mx-auto px-6 py-8 space-y-6">
        {/* Honest callout */}
        <SectionCard className="border-l-4 border-l-signal-blue">
          <h2 className="text-sm font-semibold text-text-primary mb-2">Public Demo — No Live Integrations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { label: "No live CRM", desc: "All CRM records are synthetic" },
              { label: "No live email", desc: "No emails sent in public demo" },
              { label: "No live web scraping", desc: "Web signals are seeded data" },
            ].map(({ label, desc }) => (
              <div key={label} className="flex items-start gap-2">
                <span className="text-green-600 font-bold mt-0.5">✓</span>
                <div>
                  <p className="text-sm font-medium text-text-primary">{label}</p>
                  <p className="text-xs text-text-caption">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Legend */}
        <div className="flex flex-wrap gap-3">
          {Object.entries(statusStyles).map(([key, classes]) => (
            <span key={key} className={`px-2.5 py-1 rounded text-xs font-medium border ${classes}`}>
              {key.charAt(0).toUpperCase() + key.slice(1).replace("_", " / ")}
            </span>
          ))}
        </div>

        {/* Pipeline */}
        <div className="space-y-2">
          {pipelineSteps.map((step, i) => (
            <div key={step.step} className="flex items-start gap-4">
              {/* connector */}
              <div className="flex flex-col items-center shrink-0">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border ${
                  step.status === "future"
                    ? "bg-gray-50 text-gray-400 border-gray-200"
                    : "bg-signal-blue-lt text-signal-blue border-signal-blue/20"
                }`}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                {i < pipelineSteps.length - 1 && (
                  <div className={`w-0.5 h-6 mt-1 ${step.status === "future" ? "bg-gray-200" : "bg-border"}`} />
                )}
              </div>

              {/* content */}
              <div className={`flex-1 card-section mb-2 ${step.status === "future" ? "opacity-50" : ""}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-text-primary">{step.step}</p>
                    <p className="text-sm text-text-secondary mt-0.5 leading-relaxed">{step.description}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium border shrink-0 ${statusStyles[step.status as keyof typeof statusStyles]}`}>
                    {step.statusLabel}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Data model summary */}
        <SectionCard>
          <h2 className="text-base font-semibold text-text-primary mb-4">Data Model</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { name: "Account", desc: "4 accounts (1 full, 3 stubs)" },
              { name: "SourceRecord", desc: "13 records for HarborLoop" },
              { name: "EvidenceItem", desc: "13 items (supports / weak / assumption / missing)" },
              { name: "BriefingClaim", desc: "11 claims across 7 categories" },
              { name: "OutreachPlan", desc: "1 full plan with thesis, drafts, agenda" },
              { name: "ActionProposal", desc: "5 actions across 4 status types" },
              { name: "EvalCase", desc: "52 deterministic tests" },
            ].map(({ name, desc }) => (
              <div key={name} className="p-3 rounded bg-surface border border-border">
                <p className="text-xs font-mono font-semibold text-signal-blue">{name}</p>
                <p className="text-xs text-text-caption mt-0.5">{desc}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
