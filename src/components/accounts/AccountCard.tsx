import Link from "next/link";
import type { Account } from "@/data/signal/types";
import FitPostureTag from "@/components/shared/FitPostureTag";
import EmptyState from "@/components/shared/EmptyState";

interface AccountCardProps {
  account: Account;
  isActive?: boolean;
}

function countIds(ids: string[], prefix: string) {
  return ids.filter((id) => id.startsWith(prefix)).length;
}

export default function AccountCard({ account, isActive }: AccountCardProps) {
  const isStub = account.sourceIds.length === 0;
  const href = isActive ? "/briefing" : "#";

  const webCount = countIds(account.sourceIds, "web");
  const crmCount = countIds(account.sourceIds, "crm");
  const supCount = countIds(account.sourceIds, "sup");
  const intCount = countIds(account.sourceIds, "int");
  const meetCount = countIds(account.sourceIds, "meet");

  return (
    <Link
      href={href}
      className={`block card-section transition-shadow hover:shadow-md ${
        isActive ? "cursor-pointer" : "cursor-default opacity-60"
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-base font-semibold text-text-primary">{account.name}</h3>
          <p className="text-xs text-text-caption mt-0.5">
            {account.industry} &middot; {account.segment}
          </p>
        </div>
        <FitPostureTag posture={account.posture} />
      </div>

      {isStub ? (
        <EmptyState
          title="Research pending"
          description="Source records have not yet been collected for this account."
        />
      ) : (
        <>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            {account.summary}
          </p>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {webCount > 0 && (
              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                Web ×{webCount}
              </span>
            )}
            {crmCount > 0 && (
              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-purple-50 text-purple-700">
                CRM ×{crmCount}
              </span>
            )}
            {supCount > 0 && (
              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-orange-50 text-orange-700">
                Support ×{supCount}
              </span>
            )}
            {intCount > 0 && (
              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-teal-50 text-teal-700">
                Internal ×{intCount}
              </span>
            )}
            {meetCount > 0 && (
              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-pink-50 text-pink-700">
                Meeting ×{meetCount}
              </span>
            )}
          </div>
          <div className="flex items-center justify-between text-xs text-text-caption">
            <span>{account.sourceIds.length} sources</span>
            <span>Updated {account.updatedAt}</span>
          </div>
        </>
      )}
    </Link>
  );
}
