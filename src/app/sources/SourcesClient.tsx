"use client";

import { useState } from "react";
import { harborloopSources } from "@/data/signal/sources";
import { harborloopClaims } from "@/data/signal/briefing";
import { harborloopEvidence } from "@/data/signal/evidence";
import type { SourceRecord, SourceType } from "@/data/signal/types";
import FreshnessTag from "@/components/shared/FreshnessTag";
import ConfidenceTag from "@/components/shared/ConfidenceTag";
import SourceTypeIcon, { SourceTypeLabel } from "@/components/shared/SourceTypeIcon";

const filterOptions: { label: string; value: SourceType | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Web", value: "web" },
  { label: "Job Signal", value: "job_signal" },
  { label: "News", value: "news_signal" },
  { label: "CRM", value: "crm" },
  { label: "Support", value: "support" },
  { label: "Internal", value: "internal_note" },
  { label: "Meeting", value: "meeting" },
];

function getClaimsForSource(sourceId: string) {
  const evIds = harborloopEvidence
    .filter((e) => e.sourceId === sourceId)
    .map((e) => e.id);
  return harborloopClaims.filter((c) =>
    c.evidenceIds.some((id) => evIds.includes(id))
  );
}

function getRelationshipForSource(sourceId: string) {
  const ev = harborloopEvidence.find((e) => e.sourceId === sourceId);
  return ev?.relationship ?? null;
}

const relationshipColors = {
  supports: "text-evidence-supports",
  weak_signal: "text-evidence-weak",
  contradicts: "text-red-600",
  assumption: "text-evidence-assumption",
  missing: "text-evidence-missing",
};

const relationshipLabels = {
  supports: "Supports claims",
  weak_signal: "Weak signal",
  contradicts: "Contradicts",
  assumption: "Assumption basis",
  missing: "Missing evidence",
};

export default function SourcesClient() {
  const [filter, setFilter] = useState<SourceType | "all">("all");
  const [selected, setSelected] = useState<SourceRecord | null>(null);

  const filtered =
    filter === "all"
      ? harborloopSources
      : harborloopSources.filter((s) => s.type === filter);

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-6">
      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-5">
        {filterOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setFilter(opt.value)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              filter === opt.value
                ? "bg-signal-blue text-white border-signal-blue"
                : "bg-white text-text-secondary border-border hover:border-signal-blue hover:text-signal-blue"
            }`}
          >
            {opt.label}
            <span className="ml-1.5 opacity-60">
              {opt.value === "all"
                ? harborloopSources.length
                : harborloopSources.filter((s) => s.type === opt.value).length}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        {/* Source list */}
        <div className="space-y-2">
          {filtered.map((src) => {
            const linkedClaims = getClaimsForSource(src.id);
            const relationship = getRelationshipForSource(src.id);
            const isSelected = selected?.id === src.id;

            return (
              <button
                key={src.id}
                onClick={() => setSelected(isSelected ? null : src)}
                className={`w-full text-left card-section transition-all hover:shadow-md ${
                  isSelected ? "ring-2 ring-signal-blue" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <SourceTypeIcon type={src.type} className="mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="text-sm font-medium text-text-primary line-clamp-1">
                        {src.title}
                      </p>
                      <span className="text-xs text-text-caption shrink-0">{src.id}</span>
                    </div>
                    <p className="text-xs text-text-secondary line-clamp-2 mb-2">
                      {src.excerpt}
                    </p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <FreshnessTag freshness={src.freshness} />
                      <ConfidenceTag confidence={src.confidence} />
                      {relationship && (
                        <span
                          className={`text-xs font-medium ${
                            relationshipColors[relationship] ?? "text-text-caption"
                          }`}
                        >
                          {relationshipLabels[relationship]}
                        </span>
                      )}
                      {linkedClaims.length > 0 && (
                        <span className="text-xs text-text-caption">
                          {linkedClaims.length} claim{linkedClaims.length > 1 ? "s" : ""}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Source detail panel */}
        <div className="card-section self-start sticky top-20">
          <h3 className="text-xs font-semibold text-text-caption uppercase tracking-wider mb-3">
            Source Inspector
          </h3>
          {selected ? (
            <div>
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <SourceTypeLabel type={selected.type} />
                <FreshnessTag freshness={selected.freshness} />
                <ConfidenceTag confidence={selected.confidence} />
              </div>
              <p className="text-sm font-semibold text-text-primary mb-1">
                {selected.title}
              </p>
              <p className="text-xs text-text-caption font-mono mb-3">
                {selected.id} &middot; {selected.date}
              </p>
              <blockquote className="text-sm text-text-secondary leading-relaxed border-l-2 border-signal-blue pl-3 mb-4">
                {selected.excerpt}
              </blockquote>

              {selected.freshness === "stale" && (
                <div className="mb-3 p-2.5 rounded bg-amber-50 border border-amber-200">
                  <p className="text-xs font-medium text-amber-800">⚠ Stale source</p>
                  <p className="text-xs text-amber-700 mt-0.5">
                    This record may not reflect current state. Verify before citing in outreach.
                  </p>
                </div>
              )}

              {(() => {
                const relationship = getRelationshipForSource(selected.id);
                if (!relationship) return null;
                return (
                  <div className="mb-3">
                    <p className="text-xs font-semibold text-text-caption uppercase tracking-wider mb-1">
                      Claim Relationship
                    </p>
                    <span
                      className={`text-sm font-medium ${
                        relationshipColors[relationship] ?? "text-text-secondary"
                      }`}
                    >
                      {relationshipLabels[relationship]}
                    </span>
                  </div>
                );
              })()}

              {(() => {
                const claims = getClaimsForSource(selected.id);
                if (claims.length === 0) return null;
                return (
                  <div>
                    <p className="text-xs font-semibold text-text-caption uppercase tracking-wider mb-2">
                      Linked Claims
                    </p>
                    <div className="space-y-1.5">
                      {claims.map((c) => (
                        <div
                          key={c.id}
                          className="text-xs p-2 rounded bg-surface border border-border"
                        >
                          <p className="font-medium text-text-primary">{c.title}</p>
                          <p className="text-text-caption capitalize">{c.category.replace("_", " ")}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          ) : (
            <p className="text-xs text-text-caption">
              Click a source row to inspect its full record, claim relationships, and freshness details.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
