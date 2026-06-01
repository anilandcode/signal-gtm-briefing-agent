import PageHeader from "@/components/layout/PageHeader";
import BriefingClient from "./BriefingClient";

export default function BriefingPage() {
  return (
    <div>
      <PageHeader
        title="Account Briefing — HarborLoop Manufacturing"
        subtitle='Primary question: "Is HarborLoop a good-fit account, what signals support outreach now, what pains should we lead with, and what should our first-contact plan be?"'
        badge="Strong signal"
      />
      <BriefingClient />
    </div>
  );
}
