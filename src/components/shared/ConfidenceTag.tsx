interface ConfidenceTagProps {
  confidence: "high" | "medium" | "low";
}

const config = {
  high: { label: "High confidence", classes: "text-green-700 bg-green-50" },
  medium: { label: "Medium confidence", classes: "text-amber-700 bg-amber-50" },
  low: { label: "Low confidence", classes: "text-gray-500 bg-gray-50" },
};

export default function ConfidenceTag({ confidence }: ConfidenceTagProps) {
  const { label, classes } = config[confidence];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${classes}`}>
      {label}
    </span>
  );
}
