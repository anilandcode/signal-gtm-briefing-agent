interface SectionCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionCard({ children, className = "" }: SectionCardProps) {
  return (
    <div className={`card-section ${className}`}>
      {children}
    </div>
  );
}
