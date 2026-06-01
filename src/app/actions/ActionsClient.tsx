"use client";

import { useState } from "react";
import { harborloopActions } from "@/data/signal/actions";
import type { ActionProposal, ActionStatus } from "@/data/signal/types";
import StatusBadge from "@/components/shared/StatusBadge";
import SectionCard from "@/components/shared/SectionCard";

const typeLabel: Record<ActionProposal["type"], string> = {
  crm_note: "CRM Note",
  email_draft: "Email Draft",
  task: "Task",
  call_agenda: "Call Agenda",
  blocked_claim: "Blocked Claim",
};

export default function ActionsClient() {
  const [reviewedIds, setReviewedIds] = useState<Set<string>>(new Set());

  function markReviewed(id: string) {
    setReviewedIds((prev) => new Set([...prev, id]));
  }

  const actions = harborloopActions.map((a) =>
    reviewedIds.has(a.id) && a.status === "REVIEW_REQUIRED"
      ? { ...a, status: "DRAFT_READY" as ActionStatus }
      : a
  );

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">
        <div className="space-y-4">
          {actions.map((action) => (
            <SectionCard key={action.id}>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-text-caption uppercase tracking-wider">
                      {typeLabel[action.type]}
                    </span>
                    <span className="text-xs text-text-caption font-mono">{action.id}</span>
                  </div>
                  <h3 className="text-base font-semibold text-text-primary">{action.title}</h3>
                </div>
                <StatusBadge status={action.status} />
              </div>

              <p className="text-sm text-text-secondary leading-relaxed mb-3">{action.reason}</p>

              {action.requiredEvidenceIds.length > 0 && (
                <div className="mb-3">
                  <p className="text-xs font-medium text-text-caption mb-1">Required evidence</p>
                  <div className="flex flex-wrap gap-1.5">
                    {action.requiredEvidenceIds.map((id) => (
                      <span key={id} className="chip-citation">{id}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3">
                {action.status === "REVIEW_REQUIRED" && (
                  <button
                    onClick={() => markReviewed(action.id)}
                    className="px-3 py-1.5 rounded text-sm font-medium bg-signal-blue text-white hover:bg-signal-blue-hover transition-colors"
                  >
                    Mark reviewed
                  </button>
                )}
                {action.status === "DRAFT_READY" && action.type !== "blocked_claim" && (
                  <button
                    disabled
                    className="px-3 py-1.5 rounded text-sm font-medium bg-green-100 text-green-700 cursor-not-allowed"
                    title="Simulated — no real action taken"
                  >
                    Simulated ✓
                  </button>
                )}
                {action.status === "BLOCKED" && (
                  <span className="text-xs text-red-600 font-medium">Action blocked — no output generated</span>
                )}
                <span className="text-xs text-text-caption">Simulated · No real {action.type === "email_draft" ? "email sent" : "action taken"}</span>
              </div>
            </SectionCard>
          ))}
        </div>

        {/* Audit log */}
        <div>
          <SectionCard>
            <h3 className="text-sm font-semibold text-text-primary mb-3">Audit Event Log</h3>
            <div className="space-y-3">
              {harborloopActions.flatMap((a) =>
                (a.auditLog ?? []).map((ev) => ({
                  actionTitle: a.title,
                  ...ev,
                }))
              ).map((ev, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-signal-blue mt-1.5 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-text-secondary">{ev.event}</p>
                    <p className="text-xs text-text-caption font-mono">{ev.timestamp.replace("T", " ").replace("Z", " UTC")}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-text-caption mt-4 italic">
              All events are simulated. No real CRM writes, email sends, or external actions occur.
            </p>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
