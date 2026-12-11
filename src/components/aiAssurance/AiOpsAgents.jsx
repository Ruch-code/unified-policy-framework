// Agentic AI use case: AI agents for IT operations (incident coordination in public cloud, log insights, ITSM and programme visibility).
// How each is built, what it needs, and the controls GRC should require.
const USE_CASES = [
  {
    name: 'Incident coordinator for public cloud',
    what: 'An agent inside the cloud environment that, when an alert fires, calls cloud service APIs to gather context: recent deployments and config changes, health of affected resources, related alerts, quotas and service status. It posts a single summary to the incident channel and suggests next steps.',
    how: 'Trigger from the monitoring or alerting tool (webhook). Give the agent read-only tools that wrap cloud APIs (resource inventory, change history, metrics, status pages). A large language model plans which tools to call and writes the summary. Optional actions, such as scaling or restarting, sit behind human approval.',
    needs: 'Read-only cloud role scoped to the accounts in scope; an inventory or CMDB to map alerts to services and owners; a chat or incident tool integration.',
    risks: 'Over-privileged role; agent taking actions on production without approval; leaking secrets or customer data from logs into chat; wrong root cause stated confidently.',
  },
  {
    name: 'Incident coordinator for logging',
    what: 'Reads logs around the time of an incident, groups similar errors, spots the first unusual event and explains it in plain language, so engineers do not search by hand.',
    how: 'The agent runs saved queries against the log platform or SIEM through its API, clusters results, compares with a normal baseline, and summarises with links back to the raw log lines as evidence. Retrieval over runbooks and past incidents (RAG) lets it suggest known fixes.',
    needs: 'API access to the log platform with query limits; masking of personal data and secrets before logs reach the model; a library of runbooks and past postmortems.',
    risks: 'Personal data or credentials in logs sent to an external model; summaries without links to source lines; query costs running away; attackers planting text in logs to steer the agent (prompt injection).',
  },
  {
    name: 'ITSM and programme visibility for Ops and programme managers',
    what: 'Connects the ITSM tool (incidents, changes, problems) with project and delivery tools to answer questions such as "which changes this week touch the payments service?", "which projects are blocked by open problems?" or "what is the health of programme X?".',
    how: 'The agent queries the ITSM and project tool APIs, uses the CMDB to link services, changes and teams, and produces a dependency view and a weekly pulse report. It can draft change risk notes or status updates for a person to approve.',
    needs: 'Read access to ITSM, CMDB and project tools; an accurate CMDB, since the answers are only as good as the service mapping; agreed definitions for status and health.',
    risks: 'Stale or wrong CMDB data giving false comfort; broad read access exposing HR or security tickets; agent changing tickets or approving changes on its own.',
  },
];
const STEPS = [
  ['Pick one narrow job', 'Start with read-only summarisation for one incident type or one programme, measured by time saved.'],
  ['Wire the data sources', 'Use official APIs with dedicated service accounts, scoped to read-only, rather than shared human logins.'],
  ['Choose the model and where it runs', 'Prefer a model hosted in your own cloud tenancy or under a contract that forbids training on your data.'],
  ['Build the tools and guardrails', 'Each tool does one thing with validated inputs; mask personal data and secrets; cap queries and spend.'],
  ['Keep a person in charge', 'Any change to production, tickets or approvals needs human sign-off; the agent suggests, people decide.'],
  ['Log and evaluate', 'Record every prompt, tool call and output; review accuracy against real incidents before widening scope.'],
];
const CONTROLS = [
  ['Least privilege for the agent identity', 'ISO 27001 A.5.15, A.8.2; SOC 2 CC6.1, CC6.3', 'Role definition, access review of the agent account'],
  ['Change control for agent actions', 'ISO 27001 A.8.32; SOC 2 CC8.1', 'Approval records for any action the agent proposed'],
  ['Data protection in prompts and logs', 'ISO 27001 A.8.11, A.5.34; DPDPA Section 8(5)', 'Masking rules, model provider contract'],
  ['Logging and monitoring of the agent', 'ISO 27001 A.8.15, A.8.16; SOC 2 CC7.2', 'Prompt and tool-call logs, alerting on unusual actions'],
  ['AI system inventory and impact assessment', 'ISO/IEC 42001 Clause 6.1.4 and Annex A; NIST AI RMF Map', 'AI register entry, impact assessment'],
  ['Supplier management for the model provider', 'ISO 27001 A.5.19 to A.5.23; SOC 2 CC9.2', 'Due diligence, data processing terms'],
];
const th = 'p-2 text-left font-semibold text-gray-900 dark:text-white align-top bg-gray-50 dark:bg-gray-900';
const td = 'p-2 align-top text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700';

export default function AiOpsAgents() {
  return (
    <details id="aiops-agents" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
      <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">Agentic AI use case: AI agents for IT operations (cloud incidents, logs and ITSM)</summary>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">Three common AIOps agents, how each is built, what it needs and what can go wrong, followed by a build path and the controls to require. The pattern is the same for all three: an alert or a question triggers the agent, it calls read-only tools to collect facts, a language model summarises, and people decide what to do.</p>
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="AIOps agent use cases">
        <table className="w-full text-sm" style={{ minWidth: 1000 }}>
          <thead><tr>{['Use case', 'What it does', 'How it is built', 'What it needs', 'Risks to manage'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{USE_CASES.map((u) => <tr key={u.name}><td className={`${td} font-medium text-gray-900 dark:text-white`}>{u.name}</td><td className={td}>{u.what}</td><td className={td}>{u.how}</td><td className={td}>{u.needs}</td><td className={td}>{u.risks}</td></tr>)}</tbody>
        </table>
      </div>
      <h3 className="mt-4 mb-2 font-semibold text-gray-900 dark:text-white">How to build one, step by step</h3>
      <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{STEPS.map(([a, b]) => <li key={a}><strong>{a}:</strong> {b}</li>)}</ol>
      <h3 className="mt-4 mb-2 font-semibold text-gray-900 dark:text-white">Controls GRC should require</h3>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="AIOps controls">
        <table className="w-full text-sm" style={{ minWidth: 700 }}>
          <thead><tr>{['Control', 'Framework reference', 'Evidence'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{CONTROLS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${td} ${i === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-gray-700 dark:text-gray-300"><strong>Related on this page:</strong> agent identity and the AI security operating flow cover the monitoring side; the agentic OCR use case shows the same orchestrator pattern for documents.</p>
    </details>
  );
}
