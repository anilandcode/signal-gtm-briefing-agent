import PageHeader from "@/components/layout/PageHeader";
import SectionCard from "@/components/shared/SectionCard";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        title="About Signal"
        subtitle="A GTM intelligence system for the AI Engineer portfolio"
      />
      <div className="max-w-3xl mx-auto px-6 py-10 space-y-8">
        <SectionCard>
          <h2 className="text-base font-semibold text-text-primary mb-3">The Problem</h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            Revenue teams spend hours manually researching target accounts before first contact — scrolling LinkedIn, digging through CRM notes, reading support summaries, and trying to synthesize a coherent story before a discovery call. The result is often generic outreach that ignores real signals, or over-personalized messages that invent pain the account never expressed.
          </p>
          <p className="text-sm text-text-secondary leading-relaxed mt-3">
            Neither failure mode is good. Generic outreach gets ignored. Fake personalization damages trust.
          </p>
        </SectionCard>

        <SectionCard>
          <h2 className="text-base font-semibold text-text-primary mb-3">Product Concept</h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            Signal is a GTM intelligence desk: a system that aggregates web, CRM, support, and internal signals for a target account, then produces a cited buyer briefing and first-contact plan. Every major claim is backed by a source record. Unsupported claims are flagged — not silently included. Actions are policy-gated and require human review before any external communication.
          </p>
          <p className="text-sm text-text-secondary leading-relaxed mt-3">
            Signal is not a cold-email generator. It does not claim to know buying intent it cannot evidence.
          </p>
        </SectionCard>

        <SectionCard>
          <h2 className="text-base font-semibold text-text-primary mb-3">Primary Scenario</h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            Target account: <strong className="text-text-primary">HarborLoop Manufacturing</strong> — a mid-market industrial logistics company modernizing operations.
          </p>
          <p className="text-sm text-text-secondary leading-relaxed mt-2">
            Primary question: <em>"Is HarborLoop a good-fit account, what signals support outreach now, what pains should we lead with, and what should our first-contact plan be?"</em>
          </p>
          <p className="text-sm text-text-secondary leading-relaxed mt-2">
            Signal answers this question with a 10-section briefing, 13 cited source records, 11 evidence-linked claims, a full outreach plan, and 5 policy-gated action proposals.
          </p>
        </SectionCard>

        <SectionCard>
          <h2 className="text-base font-semibold text-text-primary mb-3">What I Built</h2>
          <ul className="space-y-2">
            {[
              "Typed synthetic data model: Account, SourceRecord, EvidenceItem, BriefingClaim, OutreachPlan, ActionProposal, EvalCase",
              "13 synthetic source records across 6 source families",
              "Evidence mapping layer: 5 supports, 3 weak signals, 2 assumptions, 2 missing items",
              "Flagship briefing page with 3-column layout, citation chips, and live source inspector",
              "First-contact plan with responsible outreach checks built in",
              "Policy-gated action proposals with DRAFT_READY / REVIEW_REQUIRED / BLOCKED states",
              "52 deterministic evaluation tests across 6 categories",
              "Architecture page with honest status labels for each pipeline component",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-signal-blue font-bold mt-0.5 shrink-0">—</span>
                <span className="text-sm text-text-secondary">{item}</span>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard>
          <h2 className="text-base font-semibold text-text-primary mb-3">How Signal Differs from a Cold-Email Generator</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-2">Signal does</p>
              <ul className="space-y-1.5">
                {[
                  "Cite every major claim to a source",
                  "Flag unsupported claims visually",
                  "Block claims where evidence is absent",
                  "Require review before external communications",
                  "Show the evidence chain transparently",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-green-600 font-bold mt-0.5">✓</span>
                    <span className="text-xs text-text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-red-600 uppercase tracking-wider mb-2">Signal does not</p>
              <ul className="space-y-1.5">
                {[
                  "Invent buying intent without evidence",
                  "Generate personal pain inferences from profiles",
                  "Send emails automatically",
                  "Claim guaranteed conversion outcomes",
                  "Scrape real prospect data in the public demo",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-red-500 font-bold mt-0.5">✕</span>
                    <span className="text-xs text-text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SectionCard>

        <SectionCard>
          <h2 className="text-base font-semibold text-text-primary mb-3">Architecture Challenge</h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            The main challenge was designing a claim-evidence-source graph that supports truthful briefings. A claim is only as strong as its weakest evidence item. Stale CRM records should downgrade confidence; missing evidence should block outreach claims — not just warn about them.
          </p>
          <p className="text-sm text-text-secondary leading-relaxed mt-3">
            The policy-gate layer enforces this: an action with BLOCKED status produces no output. REVIEW_REQUIRED means human judgment is mandatory. The system never silently promotes weak evidence to strong output.
          </p>
        </SectionCard>

        <SectionCard>
          <h2 className="text-base font-semibold text-text-primary mb-3">Evaluation</h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            52 deterministic tests validate: citation coverage, freshness handling, unsupported claim detection, responsible outreach language, action policy correctness, and structure completeness. All numbers on the eval dashboard are computed live from <code className="font-mono text-xs bg-surface px-1 rounded">runEvals()</code> — none are hardcoded in the UI.
          </p>
        </SectionCard>

        <SectionCard>
          <h2 className="text-base font-semibold text-text-primary mb-3">Limitations</h2>
          <ul className="space-y-2">
            {[
              "Public demo uses synthetic data only — no real account intelligence",
              "No live web search, CRM integration, or email sending in public mode",
              "HarborLoop is the only fully briefed account — three others are stubs",
              "Evidence mapping is handcrafted for the demo scenario",
              "Eval cases are deterministic, not ML-based — they test data structure, not language quality",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-text-caption mt-0.5 shrink-0">·</span>
                <span className="text-sm text-text-secondary">{item}</span>
              </li>
            ))}
          </ul>
        </SectionCard>

        {/* CTA */}
        <div className="text-center py-4">
          <p className="text-sm text-text-secondary mb-4">
            Interested in a GTM AI system for your revenue team?
          </p>
          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center px-6 py-3 rounded-lg bg-signal-blue text-white text-sm font-semibold hover:bg-signal-blue-hover transition-colors"
          >
            Discuss a GTM AI system
          </a>
          <p className="text-xs text-text-caption mt-4">
            Or explore the demo: <Link href="/briefing" className="text-signal-blue hover:underline">View HarborLoop Briefing →</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
