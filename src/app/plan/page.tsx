import PageHeader from "@/components/layout/PageHeader";
import { harborloopOutreachPlan } from "@/data/signal/briefing";
import CitationChip from "@/components/shared/CitationChip";
import SectionCard from "@/components/shared/SectionCard";

export default function PlanPage() {
  const plan = harborloopOutreachPlan;

  return (
    <div>
      <PageHeader
        title="First-Contact Plan — HarborLoop Manufacturing"
        subtitle="Responsible, source-backed outreach strategy"
        badge="HarborLoop"
      />
      <div className="max-w-screen-xl mx-auto px-6 py-8 space-y-6">
        {/* Responsible outreach checks */}
        <SectionCard className="border-l-4 border-l-green-500">
          <h2 className="text-sm font-semibold text-text-primary mb-3">Responsible Outreach Checks</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {[
              "No unsupported claims about buying intent",
              "No sensitive personal inference from profiles",
              "No fake urgency language",
              "All claims backed by cited source records",
            ].map((check) => (
              <div key={check} className="flex items-center gap-2">
                <span className="text-green-600 font-bold text-sm">✓</span>
                <span className="text-sm text-text-secondary">{check}</span>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Outreach thesis */}
        <SectionCard>
          <h2 className="text-base font-semibold text-text-primary mb-2">Outreach Thesis</h2>
          <p className="text-sm text-text-secondary leading-relaxed mb-3">{plan.thesis}</p>
          <div className="flex flex-wrap gap-1.5">
            {plan.citationIds.map((id) => (
              <CitationChip key={id} sourceId={id} />
            ))}
          </div>
        </SectionCard>

        {/* Lead with / Avoid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SectionCard>
            <h2 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs font-bold">✓</span>
              What to Lead With
            </h2>
            <ul className="space-y-2">
              {plan.leadWith.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" />
                  <span className="text-sm text-text-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard>
            <h2 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 flex items-center justify-center text-xs font-bold">✕</span>
              What to Avoid
            </h2>
            <ul className="space-y-2">
              {plan.avoid.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                  <span className="text-sm text-text-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>

        {/* Discovery questions */}
        <SectionCard>
          <h2 className="text-base font-semibold text-text-primary mb-3">Discovery Questions</h2>
          <ol className="space-y-2">
            {plan.discoveryQuestions.map((q, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-xs font-mono text-text-caption mt-0.5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm text-text-secondary">{q}</span>
              </li>
            ))}
          </ol>
        </SectionCard>

        {/* Email draft */}
        <SectionCard>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-text-primary">Email Draft</h2>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 font-medium">
              Review before sending
            </span>
          </div>
          <pre className="text-sm text-text-secondary whitespace-pre-wrap leading-relaxed font-sans bg-surface rounded p-4 border border-border">
            {plan.emailDraft}
          </pre>
        </SectionCard>

        {/* LinkedIn draft */}
        <SectionCard>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-text-primary">LinkedIn Message</h2>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 font-medium">
              Review before sending
            </span>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed bg-surface rounded p-4 border border-border">
            {plan.linkedinDraft}
          </p>
        </SectionCard>

        {/* Call agenda */}
        <SectionCard>
          <h2 className="text-base font-semibold text-text-primary mb-3">Call Agenda</h2>
          <ol className="space-y-2">
            {plan.callAgenda.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-xs font-mono text-text-caption mt-0.5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm text-text-secondary">{item}</span>
              </li>
            ))}
          </ol>
        </SectionCard>

        {/* Follow-up sequence */}
        <SectionCard>
          <h2 className="text-base font-semibold text-text-primary mb-3">7-Day Follow-Up Sequence</h2>
          <div className="space-y-3">
            {plan.followUpSequence.map(({ day, action, note }) => (
              <div key={day} className="flex items-start gap-4">
                <div className="text-center shrink-0">
                  <span className="block text-xs font-bold text-signal-blue">Day</span>
                  <span className="block text-lg font-bold text-signal-blue">{day}</span>
                </div>
                <div className="border-l border-border pl-4">
                  <p className="text-sm font-medium text-text-primary">{action}</p>
                  <p className="text-xs text-text-secondary mt-0.5">{note}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
