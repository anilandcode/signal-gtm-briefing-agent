import PageHeader from "@/components/layout/PageHeader";
import SourcesClient from "./SourcesClient";

export default function SourcesPage() {
  return (
    <div>
      <PageHeader
        title="Source Ledger"
        subtitle="All source records backing the HarborLoop briefing"
        badge="13 records"
      />
      <SourcesClient />
    </div>
  );
}
