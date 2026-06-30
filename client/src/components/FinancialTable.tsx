import type { FinancialScenario } from '../types';

interface FinancialTableProps {
  scenarios: FinancialScenario[];
}

export default function FinancialTable({ scenarios }: FinancialTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-surface/80">
            <th className="px-4 py-3 font-medium text-text-secondary">Scenario</th>
            <th className="px-4 py-3 font-medium text-text-secondary">Investment</th>
            <th className="px-4 py-3 font-medium text-text-secondary">Year 1 ROI</th>
            <th className="px-4 py-3 font-medium text-text-secondary">Year 2 ROI</th>
            <th className="px-4 py-3 font-medium text-text-secondary">Year 3 ROI</th>
            <th className="px-4 py-3 font-medium text-text-secondary">Payback</th>
          </tr>
        </thead>
        <tbody>
          {scenarios.map((scenario, index) => (
            <tr
              key={scenario.name}
              className={`border-b border-border/50 ${
                index === 1 ? 'bg-primary/5' : 'bg-surface/40'
              }`}
            >
              <td className="px-4 py-3 font-semibold text-text-primary">{scenario.name}</td>
              <td className="px-4 py-3 text-text-primary">{scenario.investment}</td>
              <td className="px-4 py-3 text-accent">{scenario.year1ROI}</td>
              <td className="px-4 py-3 text-accent">{scenario.year2ROI}</td>
              <td className="px-4 py-3 text-accent">{scenario.year3ROI}</td>
              <td className="px-4 py-3 text-text-primary">{scenario.payback}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
