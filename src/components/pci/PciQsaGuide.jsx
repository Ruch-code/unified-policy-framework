// PCI DSS assessor roles: what a QSA is, how the roles differ, how to qualify, and how a QSA engagement runs.
const ROLES = [
  ['QSA (Qualified Security Assessor)', 'Individual employed by a QSA company approved by the PCI Security Standards Council (PCI SSC).', 'Performs PCI DSS assessments, completes the Report on Compliance (ROC) and signs the Attestation of Compliance (AOC).'],
  ['QSA company (QSAC)', 'Firm qualified and listed by PCI SSC.', 'Employs QSAs, runs quality assurance on reports and is accountable to the Council for their work.'],
  ['AQSA (Associate QSA)', 'Junior assessor at a QSA company, developed under an experienced mentor.', 'Supports assessments; moves to full QSA once the full qualification requirements are met, without retaking the exam.'],
  ['ISA (Internal Security Assessor)', 'Employee of a merchant or service provider trained by PCI SSC.', 'Performs internal assessments for their own organisation and can complete a ROC where the acquirer or brand accepts it.'],
  ['ASV (Approved Scanning Vendor)', 'Company approved to run external vulnerability scans.', 'Performs the quarterly external scans required by Requirement 11.3.2.'],
  ['PFI (PCI Forensic Investigator)', 'Firm approved to investigate card data breaches.', 'Investigates suspected compromises and reports to the card brands.'],
];
const QUALIFY = [
  ['Employer', 'Must work for a listed QSA company, and only one QSA company at a time.'],
  ['Information security experience', 'At least one year in each of application security, information systems security and network security. Experience can overlap.'],
  ['Audit experience', 'At least one year in each of IT security auditing and information security risk assessment or risk management.'],
  ['Certifications, list A', 'At least one of CISSP, CISM, ISO 27001 Lead Implementer or METI RISS.'],
  ['Certifications, list B', 'At least one of CISA, GSNA, ISO 27001 Lead Auditor or Internal Auditor, IRCA ISMS Auditor or higher, or IIA CIA.'],
  ['Training and exam', 'Pass the PCI SSC QSA training course and exam.'],
  ['Annual requalification', 'Complete annual QSA training and exams. Someone who fails cannot lead an assessment until they pass. Conflicts of interest are disclosed at hire and every year.'],
];
const STAGES = [
  ['Scoping', 'Confirm the cardholder data environment, connected systems and segmentation; agree whether a ROC or an SAQ is needed.', 'Data flow diagrams, network diagrams, system inventory.'],
  ['Gap assessment', 'Optional pre-assessment to find weaknesses before formal testing.', 'Gap report and remediation plan.'],
  ['Testing', 'Interviews, observation, configuration review and sampling for every applicable requirement.', 'Policies, configurations, logs, screenshots, samples.'],
  ['Reporting', 'QSA writes the ROC; the QSA company runs quality assurance.', 'Draft ROC, remediation evidence.'],
  ['Attestation', 'Final ROC and AOC are signed and sent to the acquirer or card brands.', 'Signed ROC and AOC.'],
];
const TIPS = [
  'Reduce scope first: tokenisation, point-to-point encryption and good segmentation shrink what the QSA has to test.',
  'Keep evidence current for the whole year, because PCI DSS v4.0 expects controls to operate continuously.',
  'For the customised approach, prepare a controls matrix and targeted risk analysis for each customised control.',
  'Check the QSA is listed on the PCI SSC website before signing.',
  'Ask your QSA early how they will treat compensating controls.',
];

const th = 'p-2 text-left font-semibold text-gray-900 dark:text-white';
const td = 'p-2 align-top text-gray-700 dark:text-gray-300';
function Table({ head, rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm border-collapse">
        <thead><tr className="border-b border-gray-200 dark:border-gray-700">{head.map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]} className="border-b border-gray-100 dark:border-gray-800">{r.map((c, i) => <td key={i} className={`${td} ${i === 0 ? 'font-semibold text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function PciQsaGuide() {
  return (
    <div className="max-w-6xl mx-auto px-4">
      <details id="pci-qsa" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
        <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">PCI DSS QSA: roles, how to qualify and how an assessment runs</summary>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">A Qualified Security Assessor (QSA) is the independent assessor who validates PCI DSS compliance. Level 1 merchants and service providers usually need a ROC signed by a QSA; smaller entities may self-assess with an SAQ unless their acquirer says otherwise.</p>

        <h3 className="mt-4 mb-2 font-semibold text-gray-900 dark:text-white">PCI assessor roles compared</h3>
        <Table head={['Role', 'Who', 'What they do']} rows={ROLES} />

        <h3 className="mt-4 mb-2 font-semibold text-gray-900 dark:text-white">How an individual qualifies as a QSA</h3>
        <p className="text-sm text-gray-700 dark:text-gray-300">Based on the PCI SSC QSA Qualification Requirements v4.0.</p>
        <Table head={['Requirement', 'Detail']} rows={QUALIFY} />

        <h3 className="mt-4 mb-2 font-semibold text-gray-900 dark:text-white">How a QSA engagement runs</h3>
        <Table head={['Stage', 'What happens', 'Typical evidence']} rows={STAGES} />
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">Typical timings for each stage are in the report timelines on this site.</p>

        <h3 className="mt-4 mb-2 font-semibold text-gray-900 dark:text-white">Tips for working with a QSA</h3>
        <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{TIPS.map((t) => <li key={t}>{t}</li>)}</ul>
        <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">Source: <a className="underline" href="https://www.pcisecuritystandards.org/assessors_and_solutions/become_qsa/" target="_blank" rel="noopener noreferrer">PCI SSC, Become a QSA</a>.</p>
      </details>
    </div>
  );
}
