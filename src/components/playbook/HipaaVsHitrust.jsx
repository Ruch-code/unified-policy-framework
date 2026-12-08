// HIPAA vs HITRUST: comparison, key differences and how they work together.
import { Link } from 'react-router-dom';

const ROWS = [
  ['What it is', 'A US federal law (1996) with the Privacy, Security and Breach Notification Rules.', 'A private, certifiable security and privacy framework (the HITRUST CSF) run by the HITRUST Alliance.'],
  ['Mandatory?', 'Yes, for covered entities and their business associates.', 'No. Voluntary, but often asked for by health systems and payers in vendor contracts.'],
  ['Who sets and enforces it', 'HHS; the Office for Civil Rights (OCR) investigates complaints and breaches, and state attorneys general can also act.', 'HITRUST Alliance sets the framework; authorised external assessors test it and HITRUST quality-reviews and issues the certification.'],
  ['Scope', 'Protected health information (PHI) and ePHI, plus privacy rights and breach notification.', 'Information security and privacy controls for any sector, built by harmonising many sources, including HIPAA, NIST, ISO 27001 and PCI DSS.'],
  ['How detailed', 'Principle-based standards with required and addressable specifications, so each organisation decides how to meet them.', 'Prescriptive control requirements, scaled to the organisation through risk factors.'],
  ['Certification', 'None. There is no official HIPAA certification; compliance is self-assessed and shown through risk analysis, policies and evidence.', 'Yes. e1 (foundational, one year), i1 (leading practices, one year) and r2 (risk-based, two years with an interim review).'],
  ['Assurance for customers', 'Your own attestation, risk analysis and policies, or a third-party HIPAA gap assessment.', 'A report and certificate issued by HITRUST after an independent assessment.'],
  ['Consequence of failure', 'Civil money penalties, corrective action plans, and possible criminal penalties for wrongful disclosure.', 'Certification not granted or not renewed; contractual consequences with customers.'],
];
const DIFFS = [
  'HIPAA is the law you must follow; HITRUST is one way to prove you have strong controls.',
  'HITRUST certification does not equal HIPAA compliance. HIPAA privacy duties, such as patient rights, minimum necessary and breach notification, still need their own processes.',
  'HIPAA lets you choose how to implement controls; HITRUST tells you which control to implement and tests its maturity.',
  'A HIPAA risk analysis is required by law (45 CFR 164.308(a)(1)); HITRUST r2 uses risk factors to tailor which requirements apply.',
];
const th = 'p-2 text-left font-semibold text-gray-900 dark:text-white align-top';
const td = 'p-2 align-top text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700';

export default function HipaaVsHitrust() {
  return (
    <div className="max-w-6xl mx-auto px-4">
      <details id="hipaa-vs-hitrust" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
        <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">HIPAA vs HITRUST: comparison and key differences</summary>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">People often treat them as the same thing. They are not: one is a law, the other is a certifiable framework that can help show you meet it. Full HITRUST learning path: <Link className="ui-link" to="/hitrust">HITRUST CSF</Link>.</p>
        <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="HIPAA vs HITRUST">
          <table className="w-full text-sm" style={{ minWidth: 720 }}>
            <thead><tr>{['Aspect', 'HIPAA', 'HITRUST'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
            <tbody>{ROWS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${td} ${i === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <h3 className="mt-4 mb-1 font-semibold text-gray-900 dark:text-white">Key differences in one line each</h3>
        <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{DIFFS.map((d) => <li key={d}>{d}</li>)}</ul>
        <h3 className="mt-4 mb-1 font-semibold text-gray-900 dark:text-white">How they work together</h3>
        <p className="text-sm text-gray-700 dark:text-gray-300">A health-tech vendor usually starts with HIPAA (risk analysis, policies, business associate agreements), then pursues HITRUST e1 or i1 when customers ask for independent assurance, and r2 for large health systems. A HITRUST assessment reuses most HIPAA Security Rule evidence, so build one control set and map it to both. Under the 2021 HITECH amendment, HHS must also consider whether recognised security practices were in place for the previous 12 months when it decides penalties.</p>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">Sources: <a className="ui-link" href="https://www.hhs.gov/hipaa/for-professionals/security/index.html" target="_blank" rel="noopener noreferrer">HHS HIPAA Security Rule</a>, <a className="ui-link" href="https://hitrustalliance.net/" target="_blank" rel="noopener noreferrer">HITRUST Alliance</a>.</p>
      </details>
    </div>
  );
}
