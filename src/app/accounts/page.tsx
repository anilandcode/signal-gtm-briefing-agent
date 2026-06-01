import PageHeader from "@/components/layout/PageHeader";
import AccountCard from "@/components/accounts/AccountCard";
import { allAccounts } from "@/data/signal/accounts";

export default function AccountsPage() {
  const [harborloop, ...stubs] = allAccounts;

  return (
    <div>
      <PageHeader
        title="Account Queue"
        subtitle="Target accounts for GTM research and briefing"
        badge={`${allAccounts.length} accounts`}
      />
      <div className="max-w-screen-xl mx-auto px-6 py-8">
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">
            Active Research
          </h2>
          <AccountCard account={harborloop} isActive={true} />
        </div>

        <div>
          <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">
            Pipeline — Research Pending
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stubs.map((account) => (
              <AccountCard key={account.id} account={account} isActive={false} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
