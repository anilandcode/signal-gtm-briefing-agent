interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
}

export default function PageHeader({ title, subtitle, badge }: PageHeaderProps) {
  return (
    <div className="border-b border-border bg-white px-6 py-5">
      <div className="max-w-screen-xl mx-auto flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-text-primary">{title}</h1>
          {subtitle && (
            <p className="text-sm text-text-secondary mt-0.5">{subtitle}</p>
          )}
        </div>
        {badge && (
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-signal-blue-lt text-signal-blue border border-signal-blue/20">
            {badge}
          </span>
        )}
      </div>
    </div>
  );
}
