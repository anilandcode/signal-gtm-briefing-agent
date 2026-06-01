import type { ActionStatus } from "@/data/signal/types";

interface StatusBadgeProps {
  status: ActionStatus;
}

const config: Record<ActionStatus, { label: string; classes: string }> = {
  DRAFT_READY: {
    label: "Draft Ready",
    classes: "bg-status-ready-bg text-status-ready-text border-green-200",
  },
  REVIEW_REQUIRED: {
    label: "Review Required",
    classes: "bg-status-review-bg text-status-review-text border-amber-200",
  },
  MISSING_EVIDENCE: {
    label: "Missing Evidence",
    classes: "bg-status-missing-bg text-status-missing-text border-blue-200",
  },
  BLOCKED: {
    label: "Blocked",
    classes: "bg-status-blocked-bg text-status-blocked-text border-red-200",
  },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const { label, classes } = config[status];
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${classes}`}
    >
      {label}
    </span>
  );
}
