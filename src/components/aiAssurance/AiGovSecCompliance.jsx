// AI governance vs AI security vs AI compliance: direction, protection and proof, and where they overlap.
const PILLARS = [
  ['AI governance', 'Direction, not control', 'Decides how AI should be used, who owns which decision, and what "responsible" means inside the organisation.', ['Set strategy and objectives', 'Define policies and principles', 'Assign roles and accountability', 'Oversee performance and risk', 'Drive culture and responsible use'], 'border-orange-300 dark:border-orange-800'],
  ['AI security', 'Protection, not paperwork', 'Protects models, data and infrastructure against threats such as prompt injection, data poisoning and model theft.', ['Secure systems and access', 'Protect data and models', 'Detect threats and anomalies', 'Respond and recover quickly', 'Build resilience by design'], 'border-sky-300 dark:border-sky-800'],
  ['AI compliance', 'Proof, not promises', 'Shows that AI meets legal and regulatory requirements, with audit trails and conformity checks.', ['Understand laws and standards', 'Map requirements to AI systems', 'Maintain evidence and documentation', 'Monitor and audit continuously', 'Pass audits and assessments'], 'border-emerald-300 dark:border-emerald-800'],
];
const OVERLAPS = [
  ['Governance and security', 'Risk-aware oversight: leaders set risk appetite and security controls deliver it.'],
  ['Governance and compliance', 'Policies mapped to regulation, so every rule traces to a requirement.'],
  ['Security and compliance', 'Controls that prove compliance: the same evidence satisfies auditors and defends systems.'],
  ['All three: responsible and trusted AI', 'Safe, protected and provable, aligned with business goals.'],
];

export default function AiGovSecCompliance() {
  return (
    <details id="ai-gov-sec-compliance" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
      <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">AI governance vs AI security vs AI compliance</summary>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">Three pillars of a trustworthy AI system: governance gives direction, security gives protection, compliance gives proof. Each needs the other two.</p>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {PILLARS.map(([t, tag, d, items, border]) => (
          <div key={t} className={`rounded-xl border-2 ${border} p-3 break-words`}>
            <p className="font-bold text-gray-900 dark:text-white">{t}</p>
            <p className="text-xs italic text-gray-500 dark:text-gray-400">{tag}</p>
            <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{d}</p>
            <ul className="mt-2 list-disc pl-5 space-y-0.5 text-sm text-gray-700 dark:text-gray-300">{items.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </div>
      <h3 className="mt-4 mb-2 font-semibold text-gray-900 dark:text-white">Where they overlap</h3>
      <div className="grid gap-2 sm:grid-cols-2">
        {OVERLAPS.map(([t, d]) => <div key={t} className="rounded-lg border border-gray-200 dark:border-gray-700 p-3 text-sm break-words"><p className="font-semibold text-gray-900 dark:text-white">{t}</p><p className="text-gray-700 dark:text-gray-300">{d}</p></div>)}
      </div>
      <p className="mt-3 text-sm text-gray-700 dark:text-gray-300"><strong>Typical anchors:</strong> governance in ISO/IEC 42001 and the NIST AI RMF Govern function; security in the OWASP Top 10 for LLM Applications and the AI guardrails section on this page; compliance in the EU AI Act, GDPR and DPDP, with evidence kept for audits.</p>
    </details>
  );
}
