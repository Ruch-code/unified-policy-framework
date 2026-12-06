// ISO/IEC 42001 informative Annexes C and D, paraphrased: objectives, risk sources and integration with other standards.
const ANNEXES = [
  ['Annex A', 'Normative', 'The reference list of AI control objectives and controls, used to build the Statement of Applicability.'],
  ['Annex B', 'Normative', 'Implementation guidance for each Annex A control.'],
  ['Annex C', 'Informative', 'Example organisational objectives and risk sources to consider in AI risk assessment.'],
  ['Annex D', 'Informative', 'How the AI management system applies across sectors and fits with other management system standards.'],
];
const OBJECTIVES = [
  ['C.2.1', 'Accountability', 'AI can blur who is answerable when decisions are made or supported by a system.', 'Named owner for each AI system and each decision it supports.'],
  ['C.2.2', 'AI expertise', 'Assessing, building and running AI needs specialists from several disciplines.', 'Competence matrix and training records for AI roles.'],
  ['C.2.3', 'Training and test data', 'Machine learning systems depend on adequate training, validation and test data.', 'Data quality checks and dataset documentation.'],
  ['C.2.4', 'Environmental impact', 'AI can help or harm the environment, for example through energy use.', 'Energy or compute tracking where material.'],
  ['C.2.5', 'Fairness', 'Automated decisions applied badly can treat people or groups unfairly.', 'Bias testing before release and after major changes.'],
  ['C.2.6', 'Maintainability', 'The organisation must be able to fix defects and adapt the system to new requirements.', 'Change management and version control for models.'],
  ['C.2.7', 'Privacy', 'Misuse or disclosure of personal or sensitive data can harm the people it describes.', 'DPIA or privacy review for AI processing personal data.'],
  ['C.2.8', 'Robustness', 'The system should perform as well on new data as on its training or usual operating data.', 'Robustness and out-of-distribution testing.'],
  ['C.2.9', 'Safety', 'Under defined conditions the system should not endanger life, health, property or the environment.', 'Safety cases and fail-safe design for high-impact uses.'],
  ['C.2.10', 'Security', 'Machine learning brings new security issues beyond classic information security, such as poisoning or model theft.', 'AI threat modelling alongside normal security testing.'],
  ['C.2.11', 'Transparency and explainability', 'The organisation and its systems should be open about how they work, and explain key factors behind results in plain terms.', 'User notices, model documentation and explanation methods.'],
];
const SOURCES = [
  ['C.3.1', 'Complex environment', 'A wide range of possible situations makes performance hard to predict.', 'Autonomous driving.'],
  ['C.3.2', 'Lack of transparency and explainability', 'Being unable to give stakeholders the right information damages trust and accountability.', 'A credit decision that cannot be explained to the applicant.'],
  ['C.3.3', 'Level of automation', 'More automation can affect safety, fairness and security.', 'An agent that acts without human approval.'],
  ['C.3.4', 'Machine learning', 'Poor data quality or poor collection processes can undermine safety and robustness.', 'Data poisoning or unrepresentative training data.'],
  ['C.3.5', 'Hardware issues', 'Faulty components, or moving trained models between different systems, can cause errors.', 'A model behaving differently on new hardware.'],
  ['C.3.6', 'Life cycle issues', 'Risk can arise at any stage from design to retirement.', 'Weak deployment, no maintenance or careless decommissioning.'],
  ['C.3.7', 'Technology readiness', 'Immature technology has unknown limits and drift; mature technology invites complacency.', 'Assuming a well-known model needs no monitoring.'],
];
const INTEGRATION = [
  ['ISO/IEC 27001', 'Security', 'Shared management system structure, so AI security controls can run through the existing ISMS.'],
  ['ISO/IEC 27701', 'Privacy', 'AI privacy objectives and impact assessment can plug into the privacy information management system.'],
  ['ISO 9001', 'Quality', 'Complements quality requirements such as risk management, software development and supply chain consistency.'],
  ['ISO 22000', 'Food safety', 'Relevant where AI supports food production, preparation or logistics.'],
  ['ISO 13485 and IEC 62304', 'Medical devices', 'Supports requirements for medical device software.'],
];

const th = 'p-2 text-left font-semibold text-gray-900 dark:text-white';
const td = 'p-2 align-top text-gray-700 dark:text-gray-300';
function Table({ head, rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm border-collapse">
        <thead><tr className="border-b border-gray-200 dark:border-gray-700">{head.map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0] + r[1]} className="border-b border-gray-100 dark:border-gray-800">{r.map((c, i) => <td key={i} className={`${td} ${i === 1 ? 'font-semibold text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function Iso42001AnnexCD() {
  return (
    <details id="iso42001-annex-c-d" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
      <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">Annexes C and D: AI objectives, risk sources and integration</summary>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">The clauses and Annex A controls are covered above. This section summarises the two informative annexes, which help set AI objectives, feed the AI risk assessment and fit the AIMS alongside other management systems. Wording is paraphrased; refer to the purchased standard for the exact text.</p>

      <h3 className="mt-4 mb-2 font-semibold text-gray-900 dark:text-white">How the four annexes fit together</h3>
      <Table head={['Annex', 'Status', 'Purpose']} rows={ANNEXES} />

      <h3 className="mt-4 mb-2 font-semibold text-gray-900 dark:text-white">Annex C.2: potential AI objectives</h3>
      <p className="text-sm text-gray-700 dark:text-gray-300">Pick the objectives relevant to your context (Clause 6.2) and evaluate AI systems against them at launch, regularly and when needed. ISO/IEC 23894 gives more detail.</p>
      <Table head={['Ref', 'Objective', 'Why it matters', 'Example evidence']} rows={OBJECTIVES} />

      <h3 className="mt-4 mb-2 font-semibold text-gray-900 dark:text-white">Annex C.3: AI risk sources</h3>
      <p className="text-sm text-gray-700 dark:text-gray-300">Use these as prompts when identifying risks under Clause 6.1.2. The list is not exhaustive.</p>
      <Table head={['Ref', 'Risk source', 'What it means', 'Example']} rows={SOURCES} />

      <h3 className="mt-4 mb-2 font-semibold text-gray-900 dark:text-white">Annex D: sectors and integration with other standards</h3>
      <p className="text-sm text-gray-700 dark:text-gray-300">The AIMS applies to any organisation that develops, provides or uses AI, in sectors such as health, defence, transport, finance, employment and energy. An AI system includes non-AI components too, so safety, security, privacy and environmental objectives should be managed for the whole system, not separately for the AI part. That makes integration with other management systems essential.</p>
      <Table head={['Standard', 'Topic', 'How it combines with ISO/IEC 42001']} rows={INTEGRATION} />
    </details>
  );
}
