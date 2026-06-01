interface FreshnessTagProps {
  freshness: "current" | "stale" | "unknown";
}

const config = {
  current: { label: "Current", classes: "text-freshness-current", dot: "bg-freshness-current" },
  stale: { label: "Stale", classes: "text-freshness-stale", dot: "bg-freshness-stale" },
  unknown: { label: "Unknown", classes: "text-freshness-unknown", dot: "bg-freshness-unknown" },
};

export default function FreshnessTag({ freshness }: FreshnessTagProps) {
  const { label, classes, dot } = config[freshness];
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${classes}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}
