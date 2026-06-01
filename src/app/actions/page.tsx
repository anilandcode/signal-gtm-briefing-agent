import PageHeader from "@/components/layout/PageHeader";
import ActionsClient from "./ActionsClient";

export default function ActionsPage() {
  return (
    <div>
      <PageHeader
        title="Suggested Actions"
        subtitle="Policy-gated workflow proposals for HarborLoop"
        badge="5 actions"
      />
      <ActionsClient />
    </div>
  );
}
