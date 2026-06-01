import type { BriefingClaim, EvidenceItem, SourceRecord } from "@/data/signal/types";

export function getCitationsForClaim(
  claim: BriefingClaim,
  evidence: EvidenceItem[],
  sources: SourceRecord[]
): SourceRecord[] {
  const evidenceMap = new Map(evidence.map((e) => [e.id, e]));
  const sourceMap = new Map(sources.map((s) => [s.id, s]));
  const result: SourceRecord[] = [];
  for (const evId of claim.evidenceIds) {
    const ev = evidenceMap.get(evId);
    if (ev) {
      const src = sourceMap.get(ev.sourceId);
      if (src && !result.find((r) => r.id === src.id)) {
        result.push(src);
      }
    }
  }
  return result;
}

export function isClaimSupported(claim: BriefingClaim): boolean {
  return claim.status === "supported";
}

export function isClaimWeak(claim: BriefingClaim): boolean {
  return claim.status === "weak";
}

export function isClaimUnsupported(claim: BriefingClaim): boolean {
  return claim.status === "unsupported" || claim.status === "contradicted";
}

export function getStaleSourceWarnings(sources: SourceRecord[]): SourceRecord[] {
  return sources.filter((s) => s.freshness === "stale");
}

export function getSourcesByType(
  sources: SourceRecord[],
  type: SourceRecord["type"]
): SourceRecord[] {
  return sources.filter((s) => s.type === type);
}

export function countSourcesByType(
  sources: SourceRecord[]
): Record<string, number> {
  return sources.reduce(
    (acc, s) => {
      acc[s.type] = (acc[s.type] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );
}
