import PageHeader from "@/components/layout/PageHeader";
import { runEvals, evalCases } from "@/data/signal/evals";
import SectionCard from "@/components/shared/SectionCard";

const categoryLabels: Record<string, string> = {
  citation_coverage: "Citation Coverage",
  freshness_handling: "Freshness Handling",
  unsupported_claim_detection: "Unsupported Claim Detection",
  responsible_outreach: "Responsible Outreach",
  action_policy: "Action Policy",
  structure_completeness: "Structure Completeness",
};

export default function EvalsPage() {
  const results = runEvals();
  const passRate = Math.round((results.passed / results.total) * 100);

  return (
    <div>
      <PageHeader
        title="Evaluation Dashboard"
        subtitle="Deterministic behaviour tests for the Signal GTM demo"
        badge={`${results.passed}/${results.total} passed`}
      />
      <div className="max-w-screen-xl mx-auto px-6 py-8 space-y-6">
        {/* Summary */}
        <div className="grid grid-cols-3 gap-4">
          <SectionCard className="text-center">
            <p className="text-3xl font-bold text-text-primary">{results.total}</p>
            <p className="text-sm text-text-secondary mt-1">Total Tests</p>
          </SectionCard>
          <SectionCard className="text-center">
            <p className="text-3xl font-bold text-green-700">{results.passed}</p>
            <p className="text-sm text-text-secondary mt-1">Passed</p>
          </SectionCard>
          <SectionCard className="text-center">
            <p className={`text-3xl font-bold ${results.failed > 0 ? "text-red-600" : "text-green-700"}`}>
              {results.failed}
            </p>
            <p className="text-sm text-text-secondary mt-1">Failed</p>
          </SectionCard>
        </div>

        {/* Pass rate bar */}
        <SectionCard>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text-primary">Overall Pass Rate</span>
            <span className="text-sm font-bold text-text-primary">{passRate}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2.5">
            <div
              className="bg-green-500 h-2.5 rounded-full transition-all"
              style={{ width: `${passRate}%` }}
            />
          </div>
        </SectionCard>

        {/* Category breakdown */}
        <SectionCard>
          <h2 className="text-base font-semibold text-text-primary mb-4">Results by Category</h2>
          <div className="space-y-4">
            {Object.entries(results.byCategory).map(([cat, { passed, total }]) => {
              const rate = Math.round((passed / total) * 100);
              return (
                <div key={cat}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-text-secondary">{categoryLabels[cat] ?? cat}</span>
                    <span className="text-xs font-mono text-text-caption">
                      {passed}/{total} ({rate}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full ${rate === 100 ? "bg-green-500" : rate >= 75 ? "bg-amber-400" : "bg-red-400"}`}
                      style={{ width: `${rate}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </SectionCard>

        {/* Individual test cases */}
        <SectionCard>
          <h2 className="text-base font-semibold text-text-primary mb-4">Individual Test Cases</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 pr-4 text-text-caption font-medium w-24">ID</th>
                  <th className="text-left py-2 pr-4 text-text-caption font-medium">Category</th>
                  <th className="text-left py-2 pr-4 text-text-caption font-medium">Description</th>
                  <th className="text-left py-2 text-text-caption font-medium w-16">Result</th>
                </tr>
              </thead>
              <tbody>
                {evalCases.map((c) => (
                  <tr key={c.id} className="border-b border-border last:border-0">
                    <td className="py-2 pr-4 font-mono text-text-caption">{c.id}</td>
                    <td className="py-2 pr-4 text-text-secondary">
                      {categoryLabels[c.category] ?? c.category}
                    </td>
                    <td className="py-2 pr-4 text-text-secondary">{c.description}</td>
                    <td className="py-2">
                      <span
                        className={`inline-flex items-center px-1.5 py-0.5 rounded font-semibold ${
                          c.passed
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {c.passed ? "PASS" : "FAIL"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>

        {/* Disclaimer */}
        <SectionCard className="border-l-4 border-l-amber-400">
          <h3 className="text-sm font-semibold text-text-primary mb-2">Benchmark Disclaimer</h3>
          <p className="text-sm text-text-secondary leading-relaxed">
            These tests validate deterministic behaviours in a synthetic GTM demo. All test data is hardcoded and evaluated at build time. Signal does not verify live buying intent or provide guaranteed sales outcomes. Pass/fail counts are derived directly from <code className="font-mono bg-surface px-1 rounded">runEvals()</code> — no numbers are hardcoded in the dashboard UI.
          </p>
        </SectionCard>
      </div>
    </div>
  );
}
