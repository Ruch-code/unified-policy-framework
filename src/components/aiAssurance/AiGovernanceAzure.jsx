// How AI governance maps to cloud platform services, using Microsoft Azure as the worked example.
const ROWS = [
  ['Regulation and policy', 'EU AI Act, ISO/IEC 42001, ISO/IEC 23894, NIST AI RMF and Microsoft\'s six responsible AI principles', 'Microsoft Purview Compliance Manager assessment templates; Microsoft Responsible AI Standard', 'Assessment results, control owners, gap actions'],
  ['Guardrails', 'Harm filters (hate, sexual, violence, self-harm, custom), prompt attacks and indirect attacks', 'Azure AI Content Safety, including Prompt Shields and spotlighting for untrusted content', 'Filter configuration, block logs'],
  ['Output and agent checks', 'Protected text and code, groundedness, personal data; task adherence and tool call checks', 'Azure AI Content Safety detection features', 'Check results per release'],
  ['Agent identity and access', 'Unique agent identities, sign-in and audit logs, conditional access, least privilege', 'Microsoft Entra Agent ID, Conditional Access, ID Governance', 'Agent identity list, access reviews, sign-in logs'],
  ['Agent inventory and risk', 'Agent and tool registry, shadow AI discovery, agent risk scoring', 'Microsoft Agent 365', 'Registry export, discovered unregistered agents'],
  ['Data discovery and protection', 'AI interaction capture, sensitivity labels, data loss prevention', 'Microsoft Purview (DSPM for AI, Information Protection, DLP)', 'Label coverage, DLP incidents on AI prompts'],
  ['Audit and retention', 'Audit, eDiscovery, data lifecycle', 'Microsoft Purview Audit, eDiscovery, Data Lifecycle Management', 'Retention policies, audit search results'],
  ['Threat protection and posture', 'Jailbreak, data leakage, credential theft, poisoning; AI security posture and attack paths', 'Microsoft Defender for Cloud (AI threat protection, AI-SPM), Defender XDR', 'Alerts, posture recommendations, correlated incidents'],
  ['Observability, evaluation and red teaming', 'Tracing, fleet monitoring, continuous and multi-turn evaluation, automated red teaming', 'Azure AI Foundry observability and evaluations; AI Red Teaming Agent built on PyRIT', 'Evaluation runs, red-team reports, traces'],
];
const FOUR_LAYERS = [
  ['Regulation', 'What the rules require', 'EU AI Act (risk tiers, prohibited uses, high-risk rules, GPAI duties), NIST AI RMF (govern, map, measure, manage), ISO/IEC 42001 (management system, impact and risk assessment), sector rules (financial services, healthcare, public sector, data privacy)'],
  ['Organisation', 'Who decides and owns', 'Board (risk appetite, oversight, accountability, policy approval); AI council (use-case intake, risk tiering, policies, exceptions); risk owners (legal and privacy, model risk, compliance); builders (data scientists, ML engineers, product teams, model cards)'],
  ['Lifecycle controls', 'What happens at each stage', 'Data (lineage, consent, quality checks); model (bias and fairness tests, explainability, validation); deployment (approval gates, canary rollout, rollback plan); runtime (drift monitoring, human oversight, incident response)'],
  ['Tooling', 'What enforces and proves it', 'Model registry (version control, lineage, approval status); guardrails (input and output filters, tool permissions); red teaming (jailbreak, prompt injection, data leakage); audit logs (who, what, when, prompt and response logs, audit evidence)'],
];
const GCP = [
  ['Framework and assurance', 'Secure AI Framework (SAIF); Google Cloud holds ISO/IEC 42001 certification for in-scope services', 'SAIF self-assessment, provider certificate in the vendor file'],
  ['Data protection', 'Sensitive Data Protection (discovery, de-identification)', 'Scan results, de-identification templates'],
  ['Model registry and evaluation', 'Vertex AI Model Registry and evaluation services', 'Model versions with approval status, evaluation results'],
  ['Deployment pipelines', 'Vertex AI Pipelines', 'Pipeline runs with approval gates'],
  ['Runtime monitoring', 'Vertex AI Model Monitoring', 'Drift and skew alerts'],
  ['Guardrails', 'Model Armor (prompt and response screening)', 'Policy configuration, blocked prompt logs'],
  ['Threat detection and red teaming', 'Security Command Center (AI protection findings)', 'Findings and remediation tickets'],
  ['Audit logs', 'Cloud Audit Logs', 'Admin and data access logs for AI resources'],
];
const th = 'p-2 text-left font-semibold text-gray-900 dark:text-white align-top bg-gray-50 dark:bg-gray-900';
const td = 'p-2 align-top text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700';

export default function AiGovernanceAzure() {
  return (
    <details id="ai-governance-azure" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
      <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">AI governance on cloud platforms: layers, Azure and Google Cloud</summary>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">Governance works in four layers: regulation, organisation, lifecycle controls and tooling. The tables below show the four layers, then how the tooling maps to native services on Azure and Google Cloud. AWS has comparable services; the layers stay the same, only the product names change, and cloud vendors rename AI products often. Several of these features were in preview at the time of writing, so check their status before relying on them for audit evidence.</p>
      <h3 className="mt-4 mb-1 font-semibold text-gray-900 dark:text-white">The four layers that work together</h3>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Four governance layers">
        <table className="w-full text-sm" style={{ minWidth: 800 }}>
          <thead><tr>{['Layer', 'Question it answers', 'What sits in it'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{FOUR_LAYERS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${td} ${i === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <h3 className="mt-4 mb-1 font-semibold text-gray-900 dark:text-white">Microsoft Azure</h3>
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="AI governance on Azure">
        <table className="w-full text-sm" style={{ minWidth: 960 }}>
          <thead><tr>{['Layer', 'What it covers', 'Azure service', 'Evidence for auditors'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{ROWS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${td} ${i === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <h3 className="mt-4 mb-1 font-semibold text-gray-900 dark:text-white">Google Cloud</h3>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="AI governance on Google Cloud">
        <table className="w-full text-sm" style={{ minWidth: 760 }}>
          <thead><tr>{['Layer', 'Google Cloud service', 'Evidence for auditors'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{GCP.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${td} ${i === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Product names are given for orientation, not as endorsements. Tools support governance; they do not replace the risk assessment, ownership and human review the frameworks require.</p>
    </details>
  );
}
