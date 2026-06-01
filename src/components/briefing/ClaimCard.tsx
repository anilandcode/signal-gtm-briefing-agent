"use client";

import type { BriefingClaim, SourceRecord } from "@/data/signal/types";
import CitationChip from "@/components/shared/CitationChip";
import UnsupportedFlag from "@/components/shared/UnsupportedFlag";

interface ClaimCardProps {
  claim: BriefingClaim;
  citations: SourceRecord[];
  onCitationClick?: (sourceId: string) => void;
}

const categoryLabel: Record<BriefingClaim["category"], string> = {
  trigger: "Trigger Signal",
  pain: "Pain Hypothesis",
  buyer_context: "Buying Context",
  objection: "Objection / Risk",
  recommended_angle: "Recommended Angle",
  assumption: "Assumption",
  do_not_claim: "Do Not Claim",
};

const categoryColors: Record<BriefingClaim["category"], string> = {
  trigger: "border-l-green-500",
  pain: "border-l-orange-500",
  buyer_context: "border-l-blue-500",
  objection: "border-l-amber-500",
  recommended_angle: "border-l-signal-blue",
  assumption: "border-l-purple-400",
  do_not_claim: "border-l-red-500",
};

export default function ClaimCard({ claim, citations, onCitationClick }: ClaimCardProps) {
  const isWarning =
    claim.status === "weak" ||
    claim.status === "unsupported" ||
    claim.status === "contradicted";

  return (
    <div
      className={`bg-white border border-border rounded-lg p-4 border-l-4 ${categoryColors[claim.category]} ${
        isWarning ? "opacity-90" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-medium text-text-caption uppercase tracking-wider">
            {categoryLabel[claim.category]}
          </span>
          <UnsupportedFlag status={claim.status} category={claim.category} />
        </div>
      </div>
      <h4 className="text-sm font-semibold text-text-primary mb-1.5">{claim.title}</h4>
      <p className="text-sm text-text-secondary leading-relaxed mb-3">{claim.body}</p>
      {citations.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {citations.map((src) => (
            <CitationChip
              key={src.id}
              sourceId={src.id}
              onClick={onCitationClick ? () => onCitationClick(src.id) : undefined}
            />
          ))}
        </div>
      )}
      {citations.length === 0 && claim.status !== "unsupported" && (
        <p className="text-xs text-text-caption italic">No direct citations</p>
      )}
    </div>
  );
}
