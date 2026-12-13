// 42 AI risks grouped into six domains (seven each), for banks and other regulated firms.
import { useState } from 'react';

const DOMAINS = [
  ['Data', 'border-sky-300 dark:border-sky-800', [
    ['DQ', 'Data quality', 'Source data is inaccurate or incomplete'],
    ['DL', 'Data lineage', 'Where the data came from is unclear'],
    ['DP', 'Data poisoning', 'Training or reference data is deliberately tampered with'],
    ['PX', 'Privacy exposure', 'Personal data is revealed without authorisation'],
    ['VE', 'Vector and embedding weaknesses', 'Retrieval stores are not secured'],
    ['DD', 'Data drift', 'Real-world data patterns move away from training data'],
    ['SD', 'Sensitive disclosure', 'Confidential information leaks through outputs'],
  ]],
  ['Model', 'border-amber-300 dark:border-amber-800', [
    ['HL', 'Hallucination', 'Outputs are wrong but sound confident'],
    ['BI', 'Model bias', 'Decisions treat groups unequally'],
    ['MD', 'Model drift', 'Performance degrades over time'],
    ['EX', 'Explainability gap', 'Decisions cannot be explained'],
    ['RB', 'Robustness gap', 'Behaviour breaks under unusual inputs'],
    ['EV', 'Evaluation gap', 'Testing before and after release is too thin'],
    ['OH', 'Output handling', 'Outputs are used without validation'],
  ]],
  ['Agent', 'border-sky-300 dark:border-sky-800', [
    ['PG', 'Prompt injection and goal hijack', 'An agent’s objectives are taken over'],
    ['TM', 'Tool misuse and execution', 'Tools are run unsafely'],
    ['EA', 'Excessive agency', 'Autonomous actions go beyond what is controlled'],
    ['IA', 'Identity and privilege abuse', 'Agents gain access they should not have'],
    ['MP', 'Memory poisoning', 'Agent context or memory is corrupted'],
    ['RA', 'Rogue agents', 'Autonomous behaviour no longer matches intent'],
    ['HT', 'Human-agent trust exploitation', 'People over-trust what agents produce'],
  ]],
  ['Security', 'border-amber-300 dark:border-amber-800', [
    ['AP', 'API abuse', 'Interfaces are used without authorisation'],
    ['TT', 'Token theft', 'Access credentials are compromised'],
    ['SE', 'Secret exposure', 'Keys and other secrets are leaked'],
    ['SC', 'Supply-chain risk', 'External models, libraries or data are compromised'],
    ['ME', 'Model extraction', 'The model is copied through repeated queries'],
    ['SL', 'System prompt leakage', 'Hidden system instructions are exposed'],
    ['IC', 'Inter-agent insecurity', 'Messages between agents are spoofed'],
  ]],
  ['Operations', 'border-sky-300 dark:border-sky-800', [
    ['LA', 'Latency risk', 'Responses are too slow for the business process'],
    ['UC', 'Unbounded consumption', 'Inference spend is not capped'],
    ['MG', 'Monitoring gap', 'Production failures go unnoticed'],
    ['TG', 'Traceability gap', 'No evidence of what was executed'],
    ['CF', 'Cascade failure', 'One agent failure spreads to others'],
    ['RG', 'Rollback gap', 'Agent actions cannot be reversed'],
    ['TP', 'Third-party concentration', 'Too much dependence on one vendor'],
  ]],
  ['Governance', 'border-amber-300 dark:border-amber-800', [
    ['DO', 'Decision ownership', 'Accountability boundaries are unclear'],
    ['HO', 'Human oversight', 'Human review is insufficient'],
    ['CR', 'Compliance risk', 'Regulatory requirements are breached'],
    ['AG', 'Audit gap', 'Evidence for decisions is missing'],
    ['IP', 'IP and copyright', 'Ownership rights over inputs or outputs are unclear'],
    ['PD', 'Policy drift', 'Governance controls fall out of date'],
    ['SA', 'Shadow AI', 'AI systems are in use but not registered'],
  ]],
];

const THREATS = [
  ['Prompt injection', 'Malicious instructions in user input or retrieved content', 'Sensitive data exposure and unauthorised system actions', 'Input validation, isolation of untrusted content, strict instruction boundaries'],
  ['Data poisoning', 'Compromised training or retrieval data corrupts outputs', 'Biased, harmful or manipulated responses', 'Dataset validation pipelines and continuous integrity monitoring'],
  ['Model inversion', 'Attackers reconstruct sensitive data from model outputs', 'Leakage of proprietary or personal information', 'Output filtering and differential privacy'],
  ['Sensitive data leakage', 'Poor context handling exposes confidential information', 'Regulatory breaches and loss of intellectual property', 'Strict access control and segmentation of context data'],
  ['API key and credential theft', 'Stolen keys allow unauthorised model or service use', 'Financial loss and unauthorised system manipulation', 'Secret rotation and secure vault storage'],
  ['Unauthorised tool invocation', 'Agents call unintended APIs or system actions', 'Harmful or non-compliant operations', 'Tool allow-listing and permission-based execution'],
  ['Supply chain vulnerabilities', 'Third-party models or libraries carry hidden risks', 'Backdoors, malware or compromised dependencies', 'Vendor audits and dependency scanning'],
  ['Model drift and behaviour change', 'Performance degrades as the environment changes', 'Inconsistent decisions and unreliable automation', 'Continuous monitoring with retraining governance'],
  ['Excessive autonomy', 'Agents act beyond approved boundaries', 'Unintended financial, operational or reputational damage', 'Human-in-the-loop controls and escalation'],
  ['Compliance violations', 'Outputs breach sector-specific rules', 'Legal penalties and loss of trust', 'Policy enforcement layers and audit logging'],
];

const ECOSYSTEM = [
  ['Users and identity', 'Employees, customers, partners', 'SSO, MFA, role-based access', 'Account takeover leading to misuse of AI tools'],
  ['AI application', 'Chat and copilots, assistants, business apps', 'Input validation and guardrails', 'Prompt injection, jailbreaks'],
  ['AI core', 'Models, RAG pipeline, agents and tools (including MCP servers)', 'Secure orchestration with policies and controls', 'RAG poisoning, excessive agency, MCP tool abuse, model and supply chain risks'],
  ['Data and knowledge', 'Enterprise data, vector databases, knowledge bases', 'Data protection and privacy controls', 'Sensitive data exposure, poisoned knowledge'],
  ['Enterprise systems', 'APIs, business applications, cloud services', 'API security and least privilege', 'Unauthorised actions through agent tool calls'],
];
const TM_STEPS = [
  ['Identify assets and data flows', 'Draw the system from user to enterprise systems: models, prompts, retrieval sources, tools, memory and where data crosses trust boundaries.', 'Data flow diagram with trust boundaries'],
  ['Analyse threats', 'Walk each component and boundary against OWASP LLM and agentic risks and MITRE ATLAS techniques.', 'Threat list per component'],
  ['Assess risk', 'Rate likelihood and impact, considering who can reach the component and what the agent can do.', 'Rated risk register entries'],
  ['Mitigate with controls', 'Choose controls per layer: guardrails, least privilege, data protection, approval gates, policy as code.', 'Treatment plan with owners'],
  ['Validate', 'Red-team and test that controls actually stop the threats.', 'Red-team and test results'],
  ['Monitor continuously', 'Observe runtime behaviour and re-run the model when components, tools or data sources change.', 'Monitoring alerts, review dates'],
];

export default function AiRiskPeriodicTable() {
  const [domain, setDomain] = useState('All');
  let n = 0;
  return (
    <details id="ai-risk-periodic-table" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
      <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">AI risk periodic table: 42 risks in six domains</summary>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">A checklist of AI risks that banks and other regulated firms should have controls for, grouped into data, model, agent, security, operations and governance. Use it to test whether an AI risk register is complete.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {['All', ...DOMAINS.map((d) => d[0])].map((d) => (
          <button key={d} type="button" onClick={() => setDomain(d)} className={`rounded-full px-3 py-1 text-xs font-semibold border ${domain === d ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900' : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300'}`}>{d}</button>
        ))}
      </div>
      {DOMAINS.map(([name, border, risks]) => {
        const start = n + 1; n += risks.length;
        if (domain !== 'All' && domain !== name) return null;
        return (
          <div key={name} className="mt-4">
            <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">{name} risks <span className="text-xs font-normal text-gray-500 dark:text-gray-400">({start} to {start + risks.length - 1})</span></h3>
            <div className="grid gap-2 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {risks.map(([code, title, desc], i) => (
                <div key={code} className={`rounded-lg border-2 ${border} p-3 break-words`}>
                  <p className="text-xs font-mono text-gray-500 dark:text-gray-400">{start + i}. {code}</p>
                  <p className="font-semibold text-sm text-gray-900 dark:text-white">{title}</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
      <h3 className="mt-5 mb-2 font-semibold text-gray-900 dark:text-white">Threat model view: the ten most common, with vector, impact and mitigation</h3>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="AI threat model">
        <table className="w-full text-sm" style={{ minWidth: 820 }}>
          <thead><tr>{['Threat', 'Attack vector', 'Risk impact', 'Mitigation'].map((h) => <th key={h} className="p-2 text-left font-semibold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900">{h}</th>)}</tr></thead>
          <tbody>{THREATS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`p-2 align-top border-t border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 ${i === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <h3 className="mt-5 mb-2 font-semibold text-gray-900 dark:text-white">Threat modelling the whole AI ecosystem, not just the model</h3>
      <p className="text-sm text-gray-700 dark:text-gray-300">Threats land on different layers, so each layer needs its own control.</p>
      <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-label="AI ecosystem layers">
        <table className="w-full text-sm" style={{ minWidth: 820 }}>
          <thead><tr>{['Layer', 'Components', 'Key control', 'Threats that land here'].map((h) => <th key={h} className="p-2 text-left font-semibold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900">{h}</th>)}</tr></thead>
          <tbody>{ECOSYSTEM.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`p-2 align-top border-t border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 ${i === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <h3 className="mt-4 mb-2 font-semibold text-gray-900 dark:text-white">Running an AI threat model in six steps</h3>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="AI threat modelling steps">
        <table className="w-full text-sm" style={{ minWidth: 720 }}>
          <thead><tr>{['Step', 'What to do', 'Output'].map((h) => <th key={h} className="p-2 text-left font-semibold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900">{h}</th>)}</tr></thead>
          <tbody>{TM_STEPS.map((r, i) => <tr key={r[0]}><td className="p-2 align-top border-t border-gray-200 dark:border-gray-700 font-medium text-gray-900 dark:text-white">{i + 1}. {r[0]}</td><td className="p-2 align-top border-t border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300">{r[1]}</td><td className="p-2 align-top border-t border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300">{r[2]}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">Reference frameworks: NIST AI RMF, MITRE ATLAS and the OWASP GenAI Security Project.</p>
      <p className="mt-4 text-sm text-gray-700 dark:text-gray-300"><strong>Related:</strong> agent and security risks line up with the OWASP Top 10 for LLM Applications and the AI guardrails section on this page; shadow AI has its own section on this page.</p>
    </details>
  );
}
