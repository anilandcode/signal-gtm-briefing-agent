interface UnsupportedFlagProps {
  status: "supported" | "weak" | "unsupported" | "contradicted";
  category?: string;
}

export default function UnsupportedFlag({ status, category }: UnsupportedFlagProps) {
  if (status === "supported") return null;

  if (status === "weak") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
        <span>⚠</span>
        Weak signal
      </span>
    );
  }

  if (status === "unsupported") {
    if (category === "do_not_claim") {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
          <span>✕</span>
          Do not claim
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-red-50 text-red-700 border border-red-200">
        <span>✕</span>
        Unsupported
      </span>
    );
  }

  if (status === "contradicted") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium bg-red-50 text-red-700 border border-red-200">
        <span>⊘</span>
        Contradicted
      </span>
    );
  }

  return null;
}
