interface GTMTraceProps {
  compact?: boolean;
}

const traceSteps = [
  { step: "01", label: "Account selected", value: "HarborLoop Manufacturing" },
  { step: "02", label: "Source families loaded", value: "Web, CRM, Support, Internal Notes, Meeting" },
  { step: "03", label: "Source records scanned", value: "13 records" },
  { step: "04", label: "Evidence items mapped", value: "13 items" },
  { step: "05", label: "Pain hypotheses generated", value: "2 pain claims" },
  { step: "06", label: "Unsupported assumptions flagged", value: "2 assumptions, 2 do-not-claim items" },
  { step: "07", label: "Next actions proposed", value: "5 actions (2 ready, 2 review, 1 blocked)" },
];

export default function GTMTrace({ compact = false }: GTMTraceProps) {
  const steps = compact ? traceSteps.slice(0, 4) : traceSteps;

  return (
    <div className="bg-gray-950 rounded-lg p-4 font-mono">
      <div className="text-xs text-gray-400 mb-2 uppercase tracking-wider">GTM Trace Log</div>
      <div className="space-y-1">
        {steps.map(({ step, label, value }) => (
          <div key={step} className="flex items-baseline gap-3 text-xs">
            <span className="text-gray-500 shrink-0">{step}</span>
            <span className="text-gray-300">{label}:</span>
            <span className="text-green-400">{value}</span>
          </div>
        ))}
        {compact && (
          <div className="text-xs text-gray-600 mt-2">
            + {traceSteps.length - steps.length} more steps — view full briefing
          </div>
        )}
      </div>
    </div>
  );
}
