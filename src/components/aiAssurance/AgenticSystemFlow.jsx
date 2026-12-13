// How an agentic AI system runs from trigger to action: reason, check, act, remember, improve.
const STAGES = [
  ['1. Inputs and triggers', 'Work arrives from chat and voice, APIs and webhooks, email and documents, schedules, and events such as database changes or alerts.', 'Slack or Teams, REST webhooks, n8n or Zapier, cron jobs, Kafka or Pub/Sub', 'Which trigger sources are live and healthy', 'Every trigger source is inventoried and authenticated; untrusted documents are treated as data, not instructions.'],
  ['2. Orchestrator', 'The model reasons and picks the next action, a planner splits the goal into steps, a router sends each step to the right tool or sub-agent, and a loop runs until the goal is met.', 'LLMs (GPT, Claude, Gemini); ReAct and plan-and-execute patterns; LangGraph, Google ADK, CrewAI', 'Active agents, plan steps, tokens used, loop status', 'Loop and token limits so a stuck agent cannot run forever or overspend.'],
  ['3. Guardrail gates', 'Every step is checked in parallel before it runs: injection check, personal data redaction, policy and access, schema check on tool arguments, and human approval for risky steps.', 'Llama Guard, Presidio, RBAC and OAuth, Pydantic, LangGraph interrupts', 'Pass, redact, retry or pending approval per gate', 'Gate decisions are logged; failed checks retry or stop, never silently pass.'],
  ['4. Tool execution and queues', 'Passed steps run as tool calls (search, SQL, APIs, often through MCP). Failures go to a retry queue with backoff; risky actions such as payments, emails or deletions wait in an approval queue.', 'MCP servers, search APIs, browser automation, sandboxes such as E2B', 'Tool calls, retries, items awaiting a human, average latency', 'Least privilege per tool; approval queue for irreversible actions; retry limits.'],
  ['5. Memory and knowledge', 'Results are stored and recalled: short-term chat context, long-term facts and preferences, a vector database for retrieval, a knowledge graph of entities, and checkpoints to resume runs.', 'Mem0, Letta, Zep; Pinecone, Qdrant; Neo4j; Postgres or Redis checkpoints', 'Context window use, stored facts, vector chunks, checkpoints', 'Retention and deletion rules for memory; no secrets or unneeded personal data stored; memory poisoning checks.'],
  ['6. Outputs and observability', 'Answers, actions (tickets, emails, CRM updates), dashboards, traces and evaluations, and a feedback loop that improves prompts and models.', 'LangSmith, Langfuse, Phoenix, LLM-as-judge evaluations', 'Task success, evaluation score, p95 latency, cost per run', 'Every run traced end to end; evaluation results reviewed before changes go live.'],
];
const th = 'p-2 text-left font-semibold text-gray-900 dark:text-white align-top bg-gray-50 dark:bg-gray-900';
const td = 'p-2 align-top text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700';

export default function AgenticSystemFlow() {
  return (
    <details id="agentic-system-flow" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
      <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">How an agentic AI system works: from trigger to action</summary>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">The runtime flow in six stages: reason, check, act, remember, improve. The harness layers below describe the components; this shows how a single piece of work moves through them, what to monitor at each stage, and the GRC check that matters most. Feedback from outputs flows back to improve the agent over time.</p>
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="Agentic system flow">
        <table className="w-full text-sm" style={{ minWidth: 1080 }}>
          <thead><tr>{['Stage', 'What happens', 'Typical tools', 'What to monitor', 'GRC check'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{STAGES.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${td} ${i === 0 ? 'font-medium text-gray-900 dark:text-white whitespace-nowrap' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Tool names are examples, not endorsements.</p>
    </details>
  );
}
