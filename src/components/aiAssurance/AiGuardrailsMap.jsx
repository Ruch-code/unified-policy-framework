import { useEffect } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

// Where guardrails sit on an LLM or agent request path, by stage, with example tools.
const PATH = ['User prompt', 'Input guardrails', 'LLM or agent', 'Tool guardrails (for each tool call)', 'Output guardrails', 'Response'];
const STAGES = [
  ['Input: before the model', 'border-emerald-300 dark:border-emerald-800', [
    ['Prompt injection detection', 'Finds hidden instructions in prompts and in retrieved documents', 'Lakera Guard'],
    ['Jailbreak detection', 'Flags role-play, encoding and other tricks used to get around rules', 'Llama Prompt Guard'],
    ['PII redaction', 'Masks emails, phone numbers and IDs before the model sees them', 'Microsoft Presidio'],
    ['Topic and scope filter', 'Rejects off-topic or disallowed requests before processing', 'NeMo Guardrails'],
  ]],
  ['Tool: during actions', 'border-sky-300 dark:border-sky-800', [
    ['Least-privilege access', 'Narrowly scoped credentials and a strict allow-list of callable tools', 'OAuth scopes'],
    ['Argument validation', 'Checks every tool call against a schema before it runs', 'Pydantic'],
    ['Sandboxed execution', 'Runs generated code in isolated containers with limited network access', 'gVisor, Firecracker'],
    ['Human approval', 'Requires sign-off for payments, deletions and outbound emails', 'LangGraph interrupts'],
  ]],
  ['Output: before the user', 'border-amber-300 dark:border-amber-800', [
    ['Content moderation', 'Screens responses for hate, violence and self-harm content', 'Llama Guard'],
    ['Grounding check', 'Compares answers with retrieved sources to catch hallucinations', 'Amazon Bedrock Guardrails'],
    ['Leak prevention', 'Blocks API keys, secrets and personal data in replies', 'DLP and secret scanners'],
    ['Format validation', 'Enforces output schemas such as JSON so downstream systems do not break', 'Guardrails AI'],
  ]],
  ['Policy: across everything', 'border-violet-300 dark:border-violet-800', [
    ['Policy as code', 'One central rulebook enforced across every agent and model', 'Open Policy Agent'],
    ['Audit logging', 'Records every prompt, tool call and decision for review', 'Langfuse'],
    ['Red teaming', 'Regularly attacks your own system to find weak spots', 'garak, PyRIT'],
    ['Compliance mapping', 'Maps guardrails to regulations and AI risk frameworks', 'EU AI Act, NIST AI RMF, ISO 42001'],
  ]],
];

const CHOOSER = [
  ['Input content filter', 'Input', 'Public chat apps that accept open, untrusted input', ['User prompt', 'Classify for harm', 'Score against a threshold', 'Block or warn', 'Pass to the model']],
  ['Prompt injection detection', 'Input', 'The model reads web pages, emails, files or tool output', ['Prompt and documents', 'Scan for instruction overrides', 'Flag injections', 'Strip or quarantine', 'Pass safe context']],
  ['PII redaction', 'Input', 'Prompts, logs or answers may contain personal data', ['Text in', 'Detect entities', 'Mask or tokenise', 'Model sees masked text', 'Restore only where allowed']],
  ['Denied topics', 'Input', 'The assistant must stay in its lane, for example no legal or medical advice', ['User request', 'Match against policy', 'In scope?', 'Polite refusal', 'Offer an alternative']],
  ['Grounding check', 'Output', 'Answers must come only from your own documents (RAG)', ['Draft answer', 'Split into claims', 'Compare with sources', 'Score support', 'Cite or regenerate']],
  ['Schema validation', 'Output', 'Output feeds code, APIs, forms or databases', ['Model output', 'Parse', 'Validate against schema', 'Retry with the error', 'Typed result']],
  ['Output moderation', 'Output', 'Replies go straight to customers or the public', ['Model reply', 'Toxicity check', 'Rewrite or mask', 'Log the decision', 'Deliver']],
  ['Tool permissions', 'Action', 'Agents call APIs, run code or touch production data', ['Agent picks a tool', 'Check allow-list', 'Scope arguments', 'Least privilege', 'Execute and log']],
  ['Human approval gate', 'Action', 'Actions cannot be undone: payments, emails, deletions', ['Agent plans', 'Risk check', 'Pause and notify', 'Human approves', 'Resume or cancel']],
  ['Rate and cost limits', 'Platform', 'Public endpoints, runaway agent loops, unexpected bills', ['Request in', 'Identify caller', 'Check quota', 'Throttle or queue', 'Alert on spikes']],
];

const LAYERS = [
  ['Before the model', 'User input layer', 'Captures what comes in and sets the context of the request.', 'User prompt, uploaded files, API request, session context'],
  ['Before the model', 'Input security checks', 'Catches malicious instructions, sensitive data and harmful payloads before the model sees them.', 'Injection scan, jailbreak detection, PII detection, malware pattern check'],
  ['Before the model', 'Context and retrieval control', 'Limits what information the model can draw on, so it only sees data the user is allowed to see.', 'Document filtering, access control on retrieved content, source validation, context isolation between users or tenants'],
  ['Around the model', 'Model behaviour guardrails', 'Keeps the model within the organisation\'s policy and compliance limits.', 'System policy rules, output boundaries, refusal logic, limits on reasoning steps'],
  ['Around the model', 'Tool and agent security', 'Controls which external actions an agent can take, and when.', 'Tool allow-listing, permission checks, human approval, action logging'],
  ['After the model', 'Output security checks', 'Checks what leaves the system before the user receives it.', 'Sensitive data redaction, hallucination review, policy compliance check, citation validation'],
  ['After the model', 'Monitoring and threat detection', 'Spots suspicious behaviour and keeps evidence for investigation.', 'Prompt logs, attack pattern tracking, anomaly detection, security alerts'],
  ['After the model', 'Feedback and improvement', 'Uses human review and evaluation tests to make the system stronger over time.', 'Human review feedback, policy updates, evaluation tests, guardrail tuning'],
];

const FOUR = [
  ['Stops what', 'Prompt injection, jailbreaks, personal data going in', 'Harmful or off-policy requests', 'Hallucinations, leaks, broken or toxic output', 'Unauthorised or irreversible actions'],
  ['Where it runs', 'Before the model call', 'Inside the model: training and system prompt', 'After generation, before the user', 'Between the agent and its tools'],
  ['Example', '"Ignore previous instructions" blocked', 'Refuses to write malware', 'Strips a leaked API key, fixes invalid JSON', 'A large refund waits for human approval'],
  ['Tools and methods', 'Prompt Guard, Presidio, Azure Prompt Shields', 'RLHF, Constitutional AI, red-teaming (PyRIT, Garak)', 'Guardrails AI, NeMo Guardrails, Llama Guard', 'OPA policies, sandboxes such as E2B, LangGraph interrupts'],
  ['Improvement loop', 'Every logged attack becomes a new filter rule', 'Red-team, then retrain or patch the prompt', 'Regenerate, redact or fall back when a check fails', 'Audit trails used to revoke or narrow risky scopes'],
  ['Cost of failure', 'Hijacked agent, data exposed', 'Harmful content produced', 'Wrong or unsafe answer reaches users', 'Real damage: data deleted, money moved'],
];

export default function AiGuardrailsMap() {
  useEffect(() => {
    if (typeof window === 'undefined' || window.location.hash !== '#ai-guardrails-map') return undefined;
    const t = setTimeout(() => { const el = document.getElementById('ai-guardrails-map'); if (el) { el.open = true; el.scrollIntoView({ behavior: 'smooth' }); } }, 400);
    return () => clearTimeout(t);
  }, []);
  return (
    <details id="ai-guardrails-map" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 scroll-mt-24">
      <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">AI guardrails: where they sit and how to choose them</summary>
      <ol className="mt-3 flex flex-col md:flex-row md:flex-wrap md:items-center gap-2" aria-label="Request path">
        {PATH.map((s, i) => (
          <li key={s} className="flex items-center gap-2 text-sm">
            <span className={`rounded-lg border px-2.5 py-1.5 ${s.includes('guardrails') ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/20' : 'border-gray-300 dark:border-gray-600'} text-gray-800 dark:text-gray-200`}>
              {s.includes('guardrails') && <ShieldCheck className="inline w-4 h-4 mr-1" aria-hidden="true" />}{s}
            </span>
            {i < PATH.length - 1 && <ArrowRight className="hidden md:block w-4 h-4 text-gray-400" aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">The policy layer governs the whole path. Tools named are examples of each control type, not endorsements; the wider tool landscape is in the AI ecosystem map below.</p>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {STAGES.map(([title, border, items]) => (
          <div key={title} className={`rounded-xl border-2 ${border} p-3`}>
            <p className="font-bold text-gray-900 dark:text-white mb-2">{title}</p>
            <ul className="space-y-2">
              {items.map(([c, d, tool]) => (
                <li key={c} className="text-sm">
                  <span className="font-semibold text-gray-900 dark:text-white">{c}:</span> <span className="text-gray-700 dark:text-gray-300">{d}</span>
                  <span className="ml-1 inline-block rounded bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 text-[11px] text-gray-600 dark:text-gray-300">e.g. {tool}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <h3 className="mt-5 mb-1 text-base font-semibold text-gray-900 dark:text-white">Choosing guardrails: when to use each and how it works</h3>
      <p className="text-sm text-gray-700 dark:text-gray-300">Layer them in order: input, output, action, then platform. Start with the ones whose trigger matches your system.</p>
      <div className="overflow-x-auto mt-2" tabIndex={0} role="region" aria-label="Choosing guardrails">
        <table className="w-full text-sm min-w-[900px]">
          <thead><tr>{['Guardrail', 'Layer', 'Use when', 'How it works'].map((h) => <th key={h} scope="col" className="p-2 text-left font-semibold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900">{h}</th>)}</tr></thead>
          <tbody>{CHOOSER.map((r) => <tr key={r[0]}>{r.map((c, j) => <td key={j} className={`p-2 align-top border-t border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-300 ${j === 0 ? 'font-medium' : ''}`}>{j === 3 ? c.join(' → ') : c}</td>)}</tr>)}</tbody>
        </table>
      </div>

      <h3 className="mt-5 mb-1 text-base font-semibold text-gray-900 dark:text-white">Four layers of agent guardrails compared</h3>
      <p className="text-sm text-gray-700 dark:text-gray-300">Adds model alignment, the layer inside the model itself, and the feedback loop that keeps each layer improving.</p>
      <div className="overflow-x-auto mt-2" tabIndex={0} role="region" aria-label="Four guardrail layers">
        <table className="w-full text-sm min-w-[900px]">
          <thead><tr>{['Aspect', 'Input guardrails', 'Model alignment', 'Output guardrails', 'Action guardrails'].map((h) => <th key={h} scope="col" className="p-2 text-left font-semibold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900">{h}</th>)}</tr></thead>
          <tbody>{FOUR.map((r) => <tr key={r[0]}>{r.map((c, j) => <td key={j} className={`p-2 align-top border-t border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-300 ${j === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>

      <h3 className="mt-5 mb-1 text-base font-semibold text-gray-900 dark:text-white">AI security layers: before, around and after the model</h3>
      <p className="text-sm text-gray-700 dark:text-gray-300">Another way to read the same picture: group controls by where they act relative to the model. Useful when walking an auditor or a board through defence in depth.</p>
      <div className="overflow-x-auto mt-2" tabIndex={0} role="region" aria-label="AI security layers">
        <table className="w-full text-sm min-w-[820px]">
          <thead><tr>{['Stage', 'Layer', 'Purpose', 'Typical controls'].map((h) => <th key={h} scope="col" className="p-2 text-left font-semibold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900">{h}</th>)}</tr></thead>
          <tbody>{LAYERS.map((r) => <tr key={r[1]}>{r.map((c, j) => <td key={j} className={`p-2 align-top border-t border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-300 ${j === 1 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>

      <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">Audit check: each guardrail has an owner, is tested against known attacks, logs its decisions, and fails safe (blocks rather than allows) when it cannot run.</p>
    </details>
  );
}
