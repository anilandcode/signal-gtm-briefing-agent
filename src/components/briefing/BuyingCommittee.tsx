import CitationChip from "@/components/shared/CitationChip";

const personas = [
  {
    name: "James Whitfield",
    role: "VP of Operations",
    note: "Primary decision-maker. Owns the operational pain. Likely to lead evaluation.",
    sourceId: "crm-002",
  },
  {
    name: "Priya Nair",
    role: "Head of Customer Success",
    note: "Owns the outcome — customer experience and escalation resolution. Key stakeholder.",
    sourceId: "crm-002",
  },
  {
    name: "Marcus Chen",
    role: "Director of Operations",
    note: "Prior contact from Q4 2024 discovery. Still in role (assumed — verify at first contact).",
    sourceId: "crm-001",
  },
  {
    name: "IT Leadership",
    role: "IT (unnamed)",
    note: "Expected involvement for any platform evaluation. Integration constraints apply.",
    sourceId: "crm-002",
  },
];

interface BuyingCommitteeProps {
  onCitationClick?: (sourceId: string) => void;
}

export default function BuyingCommittee({ onCitationClick }: BuyingCommitteeProps) {
  return (
    <div className="space-y-3">
      {personas.map((p) => (
        <div
          key={p.name}
          className="flex items-start gap-3 p-3 rounded-lg bg-surface border border-border"
        >
          <div className="w-8 h-8 rounded-full bg-signal-blue-lt text-signal-blue flex items-center justify-center text-xs font-bold shrink-0">
            {p.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-text-primary">{p.name}</span>
              <span className="text-xs text-text-caption">{p.role}</span>
              <CitationChip
                sourceId={p.sourceId}
                onClick={onCitationClick ? () => onCitationClick(p.sourceId) : undefined}
              />
            </div>
            <p className="text-xs text-text-secondary mt-0.5">{p.note}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
