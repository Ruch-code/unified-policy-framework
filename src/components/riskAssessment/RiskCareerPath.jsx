// Career path of a risk professional, from entry level to Chief Risk Officer. Illustrative; roles and timing vary.
const STAGES = [
  ['Risk assistant', 'Entry / support', '0 to 2 years', 'Logs risk events, keeps risk and control records up to date, tracks actions and due dates, and flags overdue treatments.'],
  ['Risk analyst', 'Analyst', '2 to 5 years', 'Scores impact and likelihood, builds heat maps, tracks key risk indicators (KRIs) and loss trends, and prepares risk dashboards.'],
  ['Risk specialist', 'Specialist', '5 to 8 years', 'Runs risk assessment workshops, models scenarios and dependencies, reviews whether controls work, and raises vendor and cyber risks.'],
  ['Risk manager', 'Manager', '8 to 12 years', 'Leads enterprise risk reviews, sets KRIs and escalation triggers, challenges response plans, and reports exposure against risk appetite.'],
  ['Risk director', 'Director', '12 to 16 years', 'Shapes the risk strategy, builds risk into business plans, oversees emerging risks such as AI and climate, and briefs leaders on geopolitical risk.'],
  ['Chief Risk Officer', 'Executive', '16+ years', 'Advises the board on risk appetite, owns the enterprise risk profile, links strategy to resilience, and builds accountability for risk across the organisation.'],
];
const th = 'p-2 text-left font-semibold text-gray-900 dark:text-white align-top';
const td = 'p-2 align-top text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700';

export default function RiskCareerPath() {
  return (
    <details id="risk-career-path" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
      <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">Career path of a risk professional: from assistant to Chief Risk Officer</summary>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">How the work changes as you move up: from keeping records accurate, to analysing risk, to challenging the business, to advising the board. Years are a rough guide; roles and timing vary by organisation.</p>
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="Risk career path">
        <table className="w-full text-sm" style={{ minWidth: 680 }}>
          <thead><tr>{['Role', 'Stage', 'Typical experience', 'What the job involves'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{STAGES.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${td} ${i === 0 ? 'font-medium text-gray-900 dark:text-white' : ''} ${i === 2 ? 'whitespace-nowrap' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-gray-700 dark:text-gray-300"><strong>The shift to notice:</strong> early roles are about accuracy and follow-up, middle roles about judgement and challenge, and senior roles about appetite, strategy and accountability. Moving up usually means spending less time inside the risk register and more time with the people who own the risks.</p>
    </details>
  );
}
