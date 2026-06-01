import Link from "next/link";
import GTMTrace from "@/components/briefing/GTMTrace";
import FitPostureTag from "@/components/shared/FitPostureTag";
import CitationChip from "@/components/shared/CitationChip";
import StatusBadge from "@/components/shared/StatusBadge";

export default function HomePage() {
  return (
    <div className="max-w-screen-xl mx-auto px-6 py-12 space-y-16">
      {/* Hero */}
      <section className="max-w-2xl">
        <div className="mb-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-signal-blue">
            Portfolio Demo — AI Systems
          </span>
        </div>
        <h1 className="text-4xl font-bold text-text-primary leading-tight mb-4">
          Signal
          <span className="block text-2xl font-semibold text-text-secondary mt-1">
            GTM Account Briefing Agent
          </span>
        </h1>
        <p className="text-lg text-text-secondary leading-relaxed mb-8">
          Turn scattered account signals into a cited buyer briefing and first-contact plan.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/briefing"
            className="px-5 py-2.5 rounded-lg bg-signal-blue text-white text-sm font-semibold hover:bg-signal-blue-hover transition-colors"
          >
            Run HarborLoop Briefing
          </Link>
          <Link
            href="/sources"
            className="px-5 py-2.5 rounded-lg border border-border bg-white text-text-primary text-sm font-semibold hover:bg-surface transition-colors"
          >
            View Source Ledger
          </Link>
        </div>
      </section>

      {/* Preview panel */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          {/* Account preview */}
          <div className="card-section">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-xs text-text-caption uppercase tracking-wider mb-1">Target Account</p>
                <p className="text-base font-semibold text-text-primary">HarborLoop Manufacturing</p>
                <p className="text-xs text-text-caption">Industrial Logistics / Mid-Market</p>
              </div>
              <FitPostureTag posture="strong_signal_review_recommended" />
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Mid-market industrial logistics company modernizing operations. Active hiring signal for automation. Documented pain around manual handoffs and account-risk visibility.
            </p>
          </div>

          {/* Trigger signals preview */}
          <div className="card-section">
            <p className="text-xs text-text-caption uppercase tracking-wider mb-3">Trigger Signals</p>
            <ul className="space-y-2">
              {[
                { text: "Active job post: Operations Automation Engineer (May 2025)", id: "web-003" },
                { text: "68% of escalated tickets involve manual handoff delays >4 hrs", id: "sup-002" },
                { text: "Internal audit surfaced account handoff friction", id: "web-004" },
                { text: "Prior discovery call: ops + support pain confirmed", id: "crm-001" },
              ].map(({ text, id }) => (
                <li key={id} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" />
                  <span className="text-sm text-text-secondary flex-1">{text}</span>
                  <CitationChip sourceId={id} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <GTMTrace compact />

          {/* Recommended angles */}
          <div className="card-section">
            <p className="text-xs text-text-caption uppercase tracking-wider mb-3">Recommended Angles</p>
            <ul className="space-y-2">
              {[
                "Lead with operational AI for support triage and account-risk visibility",
                "Do not pitch AI transformation — pitch a faster operations team",
                "Delivery credibility: 8–12 week integration-first system",
              ].map((angle, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-signal-blue font-bold mt-0.5 shrink-0">→</span>
                  <span className="text-sm text-text-secondary">{angle}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Assumptions */}
          <div className="card-section border-l-4 border-l-amber-400">
            <p className="text-xs text-text-caption uppercase tracking-wider mb-2">Assumptions & Limits</p>
            <ul className="space-y-1.5">
              {[
                "Budget cycle status unknown — treat as assumption only",
                "Prior champion (Lisa Torres) has departed — re-qualify",
                "Do not claim they are actively buying AI automation",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-amber-500 font-bold mt-0.5 shrink-0">⚠</span>
                  <span className="text-xs text-text-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Sources preview */}
      <section>
        <p className="text-xs text-text-caption uppercase tracking-wider mb-3">5 Cited Sources (of 13)</p>
        <div className="flex flex-wrap gap-2 items-center">
          {["web-003", "sup-002", "crm-001", "crm-002", "int-001"].map((id) => (
            <Link key={id} href="/sources">
              <CitationChip sourceId={id} />
            </Link>
          ))}
          <Link href="/sources" className="text-xs text-signal-blue hover:underline">
            View all 13 sources →
          </Link>
        </div>
      </section>

      {/* Suggested actions */}
      <section>
        <p className="text-xs text-text-caption uppercase tracking-wider mb-3">Suggested Next Steps</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { title: "Create CRM account note", status: "DRAFT_READY" as const },
            { title: "Create outreach task", status: "DRAFT_READY" as const },
            { title: "Draft first email", status: "REVIEW_REQUIRED" as const },
            { title: "Block: 'actively buying' claim", status: "BLOCKED" as const },
          ].map(({ title, status }) => (
            <div key={title} className="card-section">
              <StatusBadge status={status} />
              <p className="text-sm text-text-secondary mt-2">{title}</p>
            </div>
          ))}
        </div>
        <div className="mt-3">
          <Link href="/actions" className="text-xs text-signal-blue hover:underline">
            View all actions →
          </Link>
        </div>
      </section>

      {/* Bottom nav */}
      <section className="border-t border-border pt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { href: "/briefing", label: "Briefing", desc: "Full buyer briefing with citations" },
            { href: "/sources", label: "Sources", desc: "Source ledger — all 13 records" },
            { href: "/plan", label: "Plan", desc: "First-contact plan and outreach drafts" },
            { href: "/evals", label: "Evals", desc: "52 deterministic test cases" },
          ].map(({ href, label, desc }) => (
            <Link key={href} href={href} className="group">
              <div className="card-section hover:shadow-md transition-shadow">
                <p className="text-sm font-semibold text-signal-blue group-hover:underline">{label}</p>
                <p className="text-xs text-text-caption mt-0.5">{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
