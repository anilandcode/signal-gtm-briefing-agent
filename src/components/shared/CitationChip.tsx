interface CitationChipProps {
  sourceId: string;
  onClick?: () => void;
}

export default function CitationChip({ sourceId, onClick }: CitationChipProps) {
  if (onClick) {
    return (
      <button
        onClick={onClick}
        className="chip-citation cursor-pointer"
        title={`View source ${sourceId}`}
      >
        {sourceId}
      </button>
    );
  }
  return (
    <span className="chip-citation" title={`Source: ${sourceId}`}>
      {sourceId}
    </span>
  );
}
