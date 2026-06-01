import type { FitPosture } from "@/data/signal/types";

interface FitPostureTagProps {
  posture: FitPosture;
  size?: "sm" | "md";
}

const config: Record<FitPosture, { label: string; classes: string }> = {
  strong_signal_review_recommended: {
    label: "Strong signal, review recommended",
    classes: "bg-green-50 text-green-800 border-green-200",
  },
  moderate_signal: {
    label: "Moderate signal",
    classes: "bg-amber-50 text-amber-800 border-amber-200",
  },
  weak_signal: {
    label: "Weak signal",
    classes: "bg-gray-50 text-gray-600 border-gray-200",
  },
  do_not_contact_yet: {
    label: "Do not contact yet",
    classes: "bg-red-50 text-red-700 border-red-200",
  },
};

export default function FitPostureTag({ posture, size = "sm" }: FitPostureTagProps) {
  const { label, classes } = config[posture];
  const sizeClasses = size === "md" ? "text-sm px-3 py-1" : "text-xs px-2.5 py-0.5";
  return (
    <span
      className={`inline-flex items-center rounded-full font-medium border ${sizeClasses} ${classes}`}
    >
      {label}
    </span>
  );
}
