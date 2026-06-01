import type { SourceType } from "@/data/signal/types";

interface SourceTypeIconProps {
  type: SourceType;
  className?: string;
}

const labels: Record<SourceType, { icon: string; label: string; classes: string }> = {
  web: { icon: "W", label: "Web", classes: "bg-blue-50 text-blue-700" },
  crm: { icon: "C", label: "CRM", classes: "bg-purple-50 text-purple-700" },
  support: { icon: "S", label: "Support", classes: "bg-orange-50 text-orange-700" },
  internal_note: { icon: "I", label: "Internal", classes: "bg-teal-50 text-teal-700" },
  meeting: { icon: "M", label: "Meeting", classes: "bg-pink-50 text-pink-700" },
  job_signal: { icon: "J", label: "Job", classes: "bg-green-50 text-green-700" },
  news_signal: { icon: "N", label: "News", classes: "bg-yellow-50 text-yellow-700" },
};

export default function SourceTypeIcon({ type, className = "" }: SourceTypeIconProps) {
  const { icon, label, classes } = labels[type];
  return (
    <span
      className={`inline-flex items-center justify-center w-6 h-6 rounded text-xs font-bold ${classes} ${className}`}
      title={label}
    >
      {icon}
    </span>
  );
}

export function SourceTypeLabel({ type }: { type: SourceType }) {
  const { label, classes } = labels[type];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${classes}`}>
      {label}
    </span>
  );
}
