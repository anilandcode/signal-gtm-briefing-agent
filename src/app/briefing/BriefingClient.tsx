"use client";

import { useState } from "react";
import Link from "next/link";
import { harborloopClaims, harborloopOutreachPlan } from "@/data/signal/briefing";
import { harborloopSources } from "@/data/signal/sources";
import { harborloopEvidence } from "@/data/signal/evidence";
import { harborloopActions } from "@/data/signal/actions";
import { harborloopAccount } from "@/data/signal/accounts";
import { getCitationsForClaim } from "@/lib/claimUtils";
import ClaimCard from "@/components/briefing/ClaimCard";
import GTMTrace from "@/components/briefing/GTMTrace";
import BuyingCommittee from "@/components/briefing/BuyingCommittee";
import FitPostureTag from "@/components/shared/FitPostureTag";
import FreshnessTag from "@/components/shared/FreshnessTag";
import ConfidenceTag from "@/components/shared/ConfidenceTag";
import StatusBadge from "@/components/shared/StatusBadge";
import { SourceTypeLabel } from "@/components/shared/SourceTypeIcon";
import type { SourceRecord } from "@/data/signal/types";

function claimsByCategory(category: string) {
  return harborloopClaims.filter((c) => c.category === category);
}

export default function BriefingClient() {
  const [selectedSource, setSelectedSource] = useState<SourceRecord | null>(null);

  function handleCitationClick(sourceId: string) {
    const src = harborloopSources.find((s) => s.id === sourceId) ?? null;
    setSelectedSource(src);
  }

  const triggers = claimsByCategory("trigger");
  const pains = claimsByCategory("pain");
  const buyerContext = claimsByCategory("buyer_context");
  const angles = claimsByCategory("recommended_angle");
  const objections = claimsByCategory("objection");
  const assumptions = claimsByCategory("assumption");
  const doNotClaim = claimsByCategory("do_not_claim");

  const staleCount = harborloopSources.filter((s) => s.freshness === "stale").length;

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr_280px] gap-6">
        {/* Left sidebar */}
        <aside className="space-y-4">
          <div className="card-section">
            <h3 className="text-xs font-semibold text-text-caption uppercase tracking-wider mb-3">Account</h3>
            <p className="text-sm font-semibold text-text-primary mb-1">{harborloopAccount.name}</p>
            <p className="text-xs text-text-caption mb-3">{harborloopAccount.industry}</p>
            <FitPostureTag posture={harborloopAccount.posture} />
          </div>

          <div className="card-section">
            <h3 className="text-xs font-semibold text-text-caption uppercase tracking-wider mb-3">Source Families</h3>
            <div className="space-y-2">
              {[
                { label: "Web / Job / News", count: harborloopSources.filter((s) => ["web", "job_signal", "news_signal"].includes(s.type)).length, color: "bg-blue-50 text-blue-700" },
                { label: "CRM", count: harborloopSources.filter((s) => s.type === "crm").length, color: "bg-purple-50 text-purple-700" },
                { label: "Support", count: harborloopSources.filter((s) => s.type === "support").length, color: "bg-orange-50 text-orange-700" },
                { label: "Internal Notes", count: harborloopSources.filter((s) => s.type === "internal_note").length, color: "bg-teal-50 text-teal-700" },
                { label: "Meeting", count: harborloopSources.filter((s) => s.type === "meeting").length, color: "bg-pink-50 text-pink-700" },
              ].map(({ label, count, color }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-xs text-text-secondary">{label}</span>
                  <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${color}`}>{count}</span>
                </div>
              ))}
            </div>
            {staleCount > 0 && (
              <div className="mt-3 p-2 rounded bg-amber-50 border border-amber-200">
                <p className="text-xs text-amber-700">⚠ {staleCount} stale sources detected</p>
              </div>
            )}
            <Link href="/sources" className="block mt-3 text-xs text-signal-blue hover:underline">
              View full source ledger →
            </Link>
          </div>

          <div className="card-section">
            <h3 className="text-xs font-semibold text-text-caption uppercase tracking-wider mb-2">Evidence</h3>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between"><span className="text-text-secondary">Supports</span><span className="font-medium text-green-700">{harborloopEvidence.filter(e => e.relationship === "supports").length}</span></div>
              <div className="flex justify-between"><span className="text-text-secondary">Weak signal</span><span className="font-medium text-amber-700">{harborloopEvidence.filter(e => e.relationship === "weak_signal").length}</span></div>
              <div className="flex justify-between"><span className="text-text-secondary">Assumption</span><span className="font-medium text-purple-700">{harborloopEvidence.filter(e => e.relationship === "assumption").length}</span></div>
              <div className="flex justify-between"><span className="text-text-secondary">Missing</span><span className="font-medium text-red-700">{harborloopEvidence.filter(e => e.relationship === "missing").length}</span></div>
            </div>
          </div>
        </aside>

        {/* Center: briefing */}
        <div className="space-y-6 min-w-0">
          {/* GTM Trace */}
          <section>
            <GTMTrace />
          </section>

          {/* Account Posture */}
          <section className="card-section">
            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-base font-semibold text-text-primary">Account Posture</h2>
              <FitPostureTag posture={harborloopAccount.posture} size="md" />
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              {harborloopAccount.summary}
            </p>
            <div className="mt-3 p-3 rounded bg-amber-50 border border-amber-200">
              <p className="text-xs text-amber-800 font-medium">Review recommended before outreach</p>
              <p className="text-xs text-amber-700 mt-0.5">
                Prior champion has departed. Pricing objection from Q3 2024 may recur. Verify Marcus Chen is still in role and re-qualify before sending external communications.
              </p>
            </div>
          </section>

          {/* Trigger Signals */}
          <section>
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Trigger Signals</h2>
            <div className="space-y-3">
              {triggers.map((claim) => (
                <ClaimCard
                  key={claim.id}
                  claim={claim}
                  citations={getCitationsForClaim(claim, harborloopEvidence, harborloopSources)}
                  onCitationClick={handleCitationClick}
                />
              ))}
            </div>
          </section>

          {/* Pain Hypotheses */}
          <section>
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Pain Hypotheses</h2>
            <div className="space-y-3">
              {pains.map((claim) => (
                <ClaimCard
                  key={claim.id}
                  claim={claim}
                  citations={getCitationsForClaim(claim, harborloopEvidence, harborloopSources)}
                  onCitationClick={handleCitationClick}
                />
              ))}
            </div>
          </section>

          {/* Buying Committee */}
          <section>
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Buying Committee</h2>
            {buyerContext.map((claim) => (
              <ClaimCard
                key={claim.id}
                claim={claim}
                citations={getCitationsForClaim(claim, harborloopEvidence, harborloopSources)}
                onCitationClick={handleCitationClick}
              />
            ))}
            <div className="mt-3">
              <BuyingCommittee onCitationClick={handleCitationClick} />
            </div>
          </section>

          {/* Recommended Angle */}
          <section>
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Recommended Outreach Angle</h2>
            {angles.map((claim) => (
              <ClaimCard
                key={claim.id}
                claim={claim}
                citations={getCitationsForClaim(claim, harborloopEvidence, harborloopSources)}
                onCitationClick={handleCitationClick}
              />
            ))}
          </section>

          {/* Objections + Assumptions */}
          <section>
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Objections & Risks</h2>
            <div className="space-y-3">
              {[...objections, ...assumptions].map((claim) => (
                <ClaimCard
                  key={claim.id}
                  claim={claim}
                  citations={getCitationsForClaim(claim, harborloopEvidence, harborloopSources)}
                  onCitationClick={handleCitationClick}
                />
              ))}
            </div>
          </section>

          {/* Do Not Claim */}
          <section>
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Do Not Claim</h2>
            <div className="space-y-3">
              {doNotClaim.map((claim) => (
                <ClaimCard
                  key={claim.id}
                  claim={claim}
                  citations={getCitationsForClaim(claim, harborloopEvidence, harborloopSources)}
                  onCitationClick={handleCitationClick}
                />
              ))}
            </div>
          </section>

          {/* First-contact plan preview */}
          <section className="card-section border-l-4 border-l-signal-blue">
            <h2 className="text-sm font-semibold text-text-primary mb-2">First-Contact Plan Preview</h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-3">
              {harborloopOutreachPlan.thesis}
            </p>
            <Link href="/plan" className="text-sm text-signal-blue font-medium hover:underline">
              View full first-contact plan →
            </Link>
          </section>
        </div>

        {/* Right panel */}
        <aside className="space-y-4">
          {/* Source Inspector */}
          <div className="card-section">
            <h3 className="text-xs font-semibold text-text-caption uppercase tracking-wider mb-3">
              Source Inspector
            </h3>
            {selectedSource ? (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <SourceTypeLabel type={selectedSource.type} />
                  <FreshnessTag freshness={selectedSource.freshness} />
                </div>
                <p className="text-xs font-semibold text-text-primary mb-1">{selectedSource.title}</p>
                <p className="text-xs text-text-caption mb-2">{selectedSource.date}</p>
                <blockquote className="text-xs text-text-secondary leading-relaxed border-l-2 border-border pl-2 mb-2">
                  {selectedSource.excerpt}
                </blockquote>
                <ConfidenceTag confidence={selectedSource.confidence} />
                {selectedSource.freshness === "stale" && (
                  <div className="mt-2 p-2 rounded bg-amber-50 border border-amber-200">
                    <p className="text-xs text-amber-700">⚠ Stale record — treat with caution</p>
                  </div>
                )}
                <button
                  onClick={() => setSelectedSource(null)}
                  className="mt-3 text-xs text-text-caption hover:text-text-secondary"
                >
                  ← Clear
                </button>
              </div>
            ) : (
              <p className="text-xs text-text-caption">
                Click a citation chip to inspect the source record.
              </p>
            )}
          </div>

          {/* Suggested Actions */}
          <div className="card-section">
            <h3 className="text-xs font-semibold text-text-caption uppercase tracking-wider mb-3">
              Suggested Actions
            </h3>
            <div className="space-y-2">
              {harborloopActions.slice(0, 4).map((action) => (
                <div key={action.id} className="flex items-start gap-2">
                  <div className="shrink-0 mt-0.5">
                    <StatusBadge status={action.status} />
                  </div>
                  <p className="text-xs text-text-secondary">{action.title}</p>
                </div>
              ))}
            </div>
            <Link href="/actions" className="block mt-3 text-xs text-signal-blue hover:underline">
              View all actions →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
