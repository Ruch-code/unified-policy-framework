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
const TYPES = [
  ['Data security', 'Training, fine-tuning and RAG data', 'Data poisoning, personal data leakage', 'LLM02, LLM04, LLM08', 'AML.T0020 Poison Training Data', 'Presidio (PII detection), cleanlab (data quality)'],
  ['Model security', 'Model weights and predictions', 'Evasion, model extraction, model inversion', 'NIST AI 100-2 E2025 (evasion, poisoning, privacy attacks)', 'AML.T0043 Craft Adversarial Data; AML.T0024 Exfiltration via AI Inference API', 'Adversarial Robustness Toolbox (ART), TextAttack'],
  ['LLM application security', 'Chatbots, copilots and RAG apps', 'Direct and indirect prompt injection, jailbreaks', 'LLM01, LLM05, LLM07', 'AML.T0051 LLM Prompt Injection; AML.T0054 LLM Jailbreak', 'NeMo Guardrails, Guardrails AI, promptfoo'],
  ['Agent security', 'Agents, tools, memory and MCP servers', 'Goal hijack, tool misuse, memory poisoning', 'LLM06; OWASP Top 10 for Agentic Applications', 'Agent-specific techniques (check the current ATLAS matrix)', 'Agent policy and tool-scanning tools (market still maturing)'],
  ['Supply chain security', 'Models, datasets, libraries and plugins', 'Malicious model files (for example pickle), poisoned packages', 'LLM03', 'AML.T0010 AI Supply Chain Compromise', 'ModelScan, Sigstore model signing, CycloneDX for an AI-BOM'],
  ['Runtime security', 'Inference APIs, GPUs, keys and budgets', 'Unbounded consumption, key theft, abuse', 'LLM10', 'AML.T0029 Denial of AI Service', 'LiteLLM (budgets and limits), Langfuse (tracing)'],
];
const TYPE_CONTROLS = [
  ['Data security', 'Corrupt what the model learns', 'Collection, training, retrieval', 'Track data provenance; redact personal data before training; lock down vector database access; validate and de-duplicate datasets'],
  ['Model security', 'Fool, copy or reverse the model', 'Training and inference', 'Adversarial training; rate-limit and watch query patterns; encrypt and restrict access to weights; return labels rather than raw scores'],
  ['LLM application security', 'Override the app\'s instructions', 'Every request, at runtime', 'Input and output guardrails; treat model output as untrusted; keep secrets out of prompts; red-team before every release'],
  ['Agent security', 'Make the agent act for them', 'Planning and every tool call', 'Least privilege per tool; human approval for risky actions; sandboxed code execution; log every tool call'],
  ['Supply chain security', 'Ship malware inside a model', 'Download, build and deploy', 'Prefer safetensors over pickle; verify model signatures; keep an AI bill of materials (for example CycloneDX); pin and scan dependencies'],
  ['Runtime security', 'Burn your budget or take you down', 'Production, around the clock', 'Rate limits and token quotas; authentication on every endpoint; monitor cost and anomalies; an AI incident playbook'],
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
      <h3 className="mt-4 mb-1 font-semibold text-gray-900 dark:text-white">Six types of AI security, mapped to frameworks and tools</h3>
      <p className="text-sm text-gray-700 dark:text-gray-300">A way to split ownership: each type protects a different asset. The controls for each are in the guardrails and AI security layers sections; this table adds the attack references and open-source tools that teams commonly start with.</p>
      <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-label="Six types of AI security">
        <table className="w-full text-sm" style={{ minWidth: 1000 }}>
          <thead><tr>{['Type', 'Protects', 'Main attacks', 'OWASP LLM Top 10 (2025) or NIST', 'MITRE ATLAS', 'Open-source tools'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{TYPES.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${td} ${i === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <h3 className="mt-4 mb-1 font-semibold text-gray-900 dark:text-white">Attacker goal and key controls by type</h3>
      <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-label="Key controls by AI security type">
        <table className="w-full text-sm" style={{ minWidth: 860 }}>
          <thead><tr>{['Type', 'Attacker goal', 'When in the lifecycle', 'Key controls'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{TYPE_CONTROLS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${td} ${i === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Tool names are examples, not endorsements. ATLAS technique IDs change between releases; confirm against the current matrix.</p>
      <p className="mt-3 text-sm text-gray-700 dark:text-gray-300"><strong>Reference frameworks:</strong> OWASP Top 10 for LLM Applications (2025), MITRE ATLAS and the NIST AI RMF. The guardrails, risk periodic table and agentic sections on this page cover the controls in more depth.</p>
    </details>
  );
}
