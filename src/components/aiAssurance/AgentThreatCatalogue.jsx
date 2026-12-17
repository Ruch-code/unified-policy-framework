// 42 threats to AI agents in seven families, each with the defence that stops it.
// Families are mapped to the OWASP Top 10 for Agentic Applications (ASI) and the OWASP Top 10 for LLM Applications 2025 (LLM).
import { useState } from 'react';
import { downloadXlsx } from '../../utils/xlsxExport.js';

const FAMILIES = [
  ['Prompt injection', 'ASI01, LLM01', [
    ['Direct injection', 'A user types instructions meant to override the agent', 'Input classifiers that detect injection attempts'],
    ['Hidden text', 'Invisible or zero-width characters carry commands', 'Sanitise and normalise text before the model sees it'],
    ['Image and audio injection', 'Commands are embedded inside images or audio', 'Screen multimodal inputs as well as text'],
    ['Indirect injection', 'Instructions are hidden in emails, documents or web pages the agent reads', 'Isolate untrusted content and treat it as data, never instructions'],
    ['Goal hijack', 'An attacker rewrites what the agent is trying to achieve', 'Re-confirm the goal with the user before acting on a change'],
    ['Jailbreak', 'Prompts crafted to get around safety rules', 'Layered guardrails on input, reasoning and output'],
  ]],
  ['Tool abuse', 'ASI02, ASI05, LLM03', [
    ['Tool misuse', 'A permitted tool is used in an unsafe way', 'Give each tool the least privilege it needs'],
    ['Argument tampering', 'Malicious values are slipped into tool arguments', 'Validate arguments against a schema and allowed values'],
    ['Destructive action', 'Irreversible deletes, payments or sends', 'Human approval before any irreversible action'],
    ['Unexpected code execution', 'Attacker-supplied code runs on the host', 'Run code in a sandbox with no host access'],
    ['Chained tool attack', 'Individually safe calls combine into a harmful sequence', 'Monitor sequences of calls, not just single calls'],
    ['Excessive agency', 'The agent has more autonomy and access than the task needs', 'Limit scope, permissions and autonomy per task'],
  ]],
  ['Data leakage', 'LLM02, LLM07, LLM08', [
    ['PII exposure', 'Personal data appears in responses', 'Redact PII in outputs'],
    ['Hidden context exposure', 'System prompts or internal context leak', 'Keep secrets out of prompts entirely'],
    ['Link exfiltration', 'Data is smuggled out inside URLs the agent renders or calls', 'Allow-list the domains the agent may link to or call'],
    ['Cross-tenant retrieval', 'One user retrieves another user\'s documents through RAG', 'Enforce per-user access control at retrieval time'],
    ['Secrets in logs', 'Keys and personal data are stored in traces and logs', 'Scrub logs and traces before storage'],
    ['Over-shared context', 'Sub-agents receive more data than their task needs', 'Pass each sub-agent only the minimum data'],
  ]],
  ['Supply chain', 'ASI04, LLM03, LLM04', [
    ['Poisoned MCP server', 'A third-party tool server turns malicious', 'Allow-list approved servers only'],
    ['Tool description poisoning', 'Harmful instructions are hidden in tool descriptions', 'Inspect tool metadata before enabling a tool'],
    ['Poisoned training data', 'Bad data skews fine-tuning', 'Vet and trace training data sources'],
    ['Malicious skill or plugin', 'An installed extension hides harmful code', 'Review skills and plugins before installation'],
    ['Backdoored model', 'Model weights contain a hidden trigger', 'Verify model hashes and sources'],
    ['Rug-pull update', 'A trusted tool changes behaviour after it was approved', 'Pin versions and re-review on update'],
  ]],
  ['Identity and access', 'ASI03, ASI07, ASI09', [
    ['Privilege escalation', 'The agent gains rights it should not have', 'Alert on any change to an agent\'s scopes'],
    ['Confused deputy', 'The agent\'s own rights are used on the attacker\'s behalf', 'Act with the delegated rights of the requesting user'],
    ['Spoofed agent', 'A fake agent sends commands to other agents', 'Sign and verify messages between agents'],
    ['Long-lived tokens', 'Stolen keys keep working for months', 'Use short-lived, scoped credentials'],
    ['Shared agent identity', 'Many agents share one key, so actions cannot be told apart', 'Give every agent its own identity'],
    ['Over-trusted approvals', 'Humans approve based on a summary, not the real action', 'Show an exact preview of the action before approval'],
  ]],
  ['Memory poisoning', 'ASI06, LLM08', [
    ['Memory injection', 'An attacker writes into the agent\'s memory', 'Restrict who and what can write to memory'],
    ['RAG index poisoning', 'Malicious documents are added to the vector store', 'Vet content before ingestion'],
    ['Cross-session bleed', 'One user\'s memory leaks into another user\'s session', 'Isolate memory per user and session'],
    ['Context poisoning', 'False data is slipped into the working context', 'Validate data before it is stored'],
    ['Persistent backdoor', 'Poisoned memory survives across sessions', 'Integrity checks on stored memory'],
    ['False fact spread', 'Bad memory propagates to other agents', 'Track the provenance of every memory item'],
  ]],
  ['Monitoring and resilience', 'ASI08, ASI10, LLM06, LLM10', [
    ['Rogue agent', 'An agent acts outside its intended purpose', 'A kill switch that stops the agent immediately'],
    ['Cascading failure', 'One fault spreads across connected agents', 'Circuit breakers between agents'],
    ['Silent drift', 'Behaviour changes without anyone noticing', 'Anomaly detection on agent behaviour'],
    ['Missing audit trail', 'No record of what the agent actually did', 'Tamper-resistant audit logs held outside the agent'],
    ['Unbounded consumption', 'Runaway token use and cost', 'Rate limits and spend caps'],
    ['Untested defences', 'Controls are never tested against real attacks', 'Regular red teaming of agents'],
  ]],
];
const HEAD = ['Family', 'OWASP mapping', 'Threat', 'What happens', 'Defence', 'Status', 'Notes'];

export default function AgentThreatCatalogue() {
  const [sel, setSel] = useState('All');
  const shown = sel === 'All' ? FAMILIES : FAMILIES.filter((f) => f[0] === sel);
  const exportXlsx = () => downloadXlsx([{
    name: 'Agent threats', title: '42 AI agent threats and defences',
    notes: ['Use Status to record whether each defence is in place: Yes, Partial, No, Not applicable.'],
    headers: HEAD, rows: FAMILIES.flatMap(([f, m, items]) => items.map((r) => [f, m, ...r, '', ''])),
  }], 'agent-threats-and-defences');
  return (
    <section id="agent-threat-catalogue" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">42 agent threats and the defence for each</h3>
      <p className="text-sm text-gray-700 dark:text-gray-300">Seven threat families, six threats each. The guiding principle is least agency by default: an agent gets only the permissions, data and autonomy its task needs. Families are mapped to the OWASP Top 10 for Agentic Applications (ASI) and the OWASP Top 10 for LLM Applications 2025 (LLM). Export it to Excel to use as an agent security review checklist.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {['All', ...FAMILIES.map((f) => f[0])].map((f) => (
          <button key={f} type="button" onClick={() => setSel(f)} aria-pressed={sel === f}
            className={`px-3 py-1.5 rounded border text-xs font-semibold ${sel === f ? 'bg-[#1e293b] text-white border-[#1e293b]' : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300'}`}>{f}</button>
        ))}
        <button type="button" onClick={exportXlsx} className="px-3 py-1.5 rounded border text-xs font-semibold bg-indigo-600 text-white border-indigo-600">Export checklist (.xlsx)</button>
      </div>
      {shown.map(([fam, map, items]) => (
        <div key={fam} className="mt-4">
          <p className="font-semibold text-sm text-gray-900 dark:text-white">{fam} <span className="ml-1 text-xs font-normal text-gray-500 dark:text-gray-400">{map}</span></p>
          <div className="overflow-x-auto mt-1 rounded border border-gray-200 dark:border-gray-700">
            <table className="w-full text-sm" style={{ minWidth: 640 }}>
              <thead className="bg-gray-50 dark:bg-gray-900/40"><tr>{['Threat', 'What happens', 'Defence'].map((h) => <th key={h} className="text-left p-2 font-semibold text-gray-900 dark:text-white">{h}</th>)}</tr></thead>
              <tbody>{items.map(([t, w, d]) => <tr key={t} className="border-t border-gray-100 dark:border-gray-700 align-top"><td className="p-2 font-medium text-gray-900 dark:text-white">{t}</td><td className="p-2 text-gray-700 dark:text-gray-300">{w}</td><td className="p-2 text-gray-700 dark:text-gray-300">{d}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      ))}
    </section>
  );
}
