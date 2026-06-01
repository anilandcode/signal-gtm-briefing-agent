interface EmptyStateProps {
  title?: string;
  description?: string;
}

export default function EmptyState({
  title = "No data available",
  description = "This section is a stub for the demo.",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center mb-3 border border-border">
        <span className="text-text-caption text-lg">·</span>
      </div>
      <p className="text-sm font-medium text-text-secondary">{title}</p>
      <p className="text-xs text-text-caption mt-1 max-w-xs">{description}</p>
    </div>
  );
}
