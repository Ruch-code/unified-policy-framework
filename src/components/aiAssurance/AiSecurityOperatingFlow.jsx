// AI security operating flow: how an AI security programme runs from inputs to board reporting.
const STAGES = [
  ['1. Inputs', 'Threat intelligence (MITRE ATLAS, CVEs in AI libraries), an AI asset map (models, agents, data) and a security policy (acceptable use, access).', 'Threat intel log, AI inventory, approved AI policy'],
  ['2. AI security programme', 'Named owners, a control set and remediation SLAs for AI systems.', 'RACI, control register, SLA definitions'],
  ['3. Secure AI lifecycle', 'A repeating loop: threat model the attack surface, red team the model, harden it with guardrails and scoped permissions, pass a release gate with security sign-off, then run with runtime defences (filters, limits) and monitoring for anomalies.', 'Threat models, red-team reports, release approvals, guardrail configuration'],
  ['4. AI telemetry hub', 'One place for prompts, tool calls, outputs and guardrail blocks, fed by every system in the inventory.', 'Logging standard, data sources list, retention settings'],
  ['5. AI security operations (SOC)', 'Detects, triages and responds using AI signals: prompt logs, tool-call traces, guardrail blocks, model API logs and bug bounty reports.', 'Detection rules, triage tickets, playbooks'],
  ['6. AI risk pack', 'Regular summary of open findings, red-team results, incident mean time to resolve (MTTR) and residual risk.', 'Monthly risk pack'],
  ['7. Governance cadence', 'Weekly security review with named fix owners; CISO review to accept or reduce risk; board brief on exposure and investment.', 'Meeting minutes, risk acceptances, board papers'],
];
const RISKS = [
  ['Prompt injection, direct and indirect', 'LLM01'], ['Sensitive information disclosure (personal data, secrets)', 'LLM02'], ['Supply chain (models, packages)', 'LLM03'],
  ['Data and model poisoning (training and RAG data)', 'LLM04'], ['Improper output handling', 'LLM05'], ['Excessive agency (over-scoped agent tools)', 'LLM06'],
  ['Unbounded consumption (token floods, cost)', 'LLM10'], ['Identity and access: keys and scoped tokens with least privilege', 'Access control'],
];
const IR = [
  ['Contain', 'Block the attack path, for example disable the affected tool or tighten the filter.'],
  ['Investigate', 'Use the telemetry to find the injected source, scope and impact.'],
  ['Patch', 'Fix the guardrail, prompt, permission or data source.'],
  ['Re-test', 'Replay the original attack. Close the incident only when the replay fails.'],
];
const th = 'p-2 text-left font-semibold text-gray-900 dark:text-white align-top';
const td = 'p-2 align-top text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700';

export default function AiSecurityOperatingFlow() {
  return (
    <details id="ai-security-operating-flow" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
      <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">AI security operating flow: from threat intel to board brief</summary>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">How the pieces of AI security run together as an operating model, from threat intelligence and red teaming through guardrails and AI SOC response to risk decisions.</p>
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="AI security operating flow">
        <table className="w-full text-sm" style={{ minWidth: 720 }}>
          <thead><tr>{['Stage', 'What happens', 'Evidence'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{STAGES.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${td} ${i === 0 ? 'font-medium text-gray-900 dark:text-white whitespace-nowrap' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <h3 className="mt-4 mb-1 font-semibold text-gray-900 dark:text-white">Risks that feed the telemetry hub</h3>
      <div className="grid gap-2 sm:grid-cols-2">
        {RISKS.map(([r, ref]) => <div key={r} className="rounded-lg border border-gray-200 dark:border-gray-700 p-2 text-sm flex justify-between gap-2"><span className="text-gray-800 dark:text-gray-200">{r}</span><span className="shrink-0 font-mono text-xs text-gray-500 dark:text-gray-400">{ref}</span></div>)}
      </div>
      <h3 className="mt-4 mb-1 font-semibold text-gray-900 dark:text-white">Example: prompt injection detected</h3>
      <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{IR.map(([s, d]) => <li key={s}><strong>{s}:</strong> {d}</li>)}</ol>
      <p className="mt-3 text-sm text-gray-700 dark:text-gray-300"><strong>Reference frameworks:</strong> OWASP Top 10 for LLM Applications (2025), MITRE ATLAS and the NIST AI RMF. The guardrails, risk periodic table and agentic sections on this page cover the controls in more depth.</p>
    </details>
  );
}
