import { Link } from 'react-router-dom';

// Master Service Agreement from a security and compliance view: the contract stack, key clauses,
// what to check, red flags, and vendor vs customer positions. Generic, no company names.
const CARD = 'rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 mb-6 scroll-mt-24';
const P = 'text-sm leading-relaxed text-gray-700 dark:text-gray-300';
const H3 = 'font-semibold text-base mt-5 mb-1 text-gray-900 dark:text-white';
const TH = 'text-left font-semibold px-3 py-2 text-gray-900 dark:text-white';
const TD = 'align-top px-3 py-2 text-gray-700 dark:text-gray-300';

function Table({ head, rows }) {
  return (
    <div className="overflow-x-auto -mx-1 my-2">
      <table className="min-w-full text-sm border-collapse">
        <thead className="bg-gray-50 dark:bg-gray-900/40"><tr>{head.map((h) => <th key={h} className={TH}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]} className="border-t border-gray-100 dark:border-gray-700">{r.map((c, i) => <td key={i} className={TD}>{i === 0 ? <b>{c}</b> : c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

const STACK = [
  ['NDA', 'Confidentiality before and during the deal.', 'Signed first, often before security documents are shared.'],
  ['Master Service Agreement (MSA)', 'The umbrella contract: general legal and commercial terms that apply to every service bought under it.', 'Signed once; lasts for years.'],
  ['Order form or Statement of Work (SOW)', 'What is bought this time: products, volumes, price, term, sometimes hosting region and tenancy.', 'One per purchase or project, under the MSA.'],
  ['Data Processing Agreement (DPA)', 'Privacy terms where the vendor processes personal data for the customer: purpose, sub-processors, transfers, breach notice, deletion.', 'Usually an annex or separate signed document.'],
  ['Security schedule or information security addendum', 'Specific security controls the vendor commits to: certifications, encryption, testing, logging, incident handling.', 'Annex to the MSA.'],
  ['Service Level Agreement (SLA)', 'Availability, support response times, service credits.', 'Annex or part of the order form.'],
  ['Acceptable use policy and product terms', 'Rules on how the service may be used, for example messaging consent and anti-spam rules.', 'Referenced by the MSA.'],
];
const CLAUSES = [
  ['Scope and order of precedence', 'Which document wins if they conflict (for example DPA over MSA for privacy, order form over MSA for commercial terms).', 'No precedence clause, or the customer\'s purchase order terms overriding everything.'],
  ['Confidentiality', 'Definition of confidential information, permitted disclosure, duration after termination.', 'Confidentiality ending at termination; no carve-out for regulators.'],
  ['Data protection', 'Reference to the DPA, roles (controller or processor), compliance with applicable law such as DPDP Act or GDPR.', 'Vendor named controller of customer data, or no DPA for personal data.'],
  ['Information security', 'Commitment to maintain a security programme, certifications (ISO 27001, SOC 2), minimum controls, notice of material changes.', 'Customer\'s full security policy attached as binding, which the vendor cannot meet in every detail.'],
  ['Security incident notification', 'Timeline to notify the customer, content of the notice, cooperation.', 'Very short deadlines (for example 2 to 6 hours from occurrence) that the process cannot meet; triggers on "suspected" events with no definition.'],
  ['Audit and inspection rights', 'How the customer can assess the vendor: reports first, questionnaires, onsite audits with notice, frequency limits, costs. Regulators\' right to inspect.', 'Unlimited onsite audits at any time; or no audit right at all for a regulated customer.'],
  ['Sub-contracting and sub-processors', 'Approval or notice for sub-processors, flow-down of obligations, liability for sub-contractors.', 'Prior written consent for every sub-processor change in a multi-tenant service.'],
  ['Data location and transfer', 'Where data is stored and processed, rules for cross-border transfer, localisation duties.', 'Commitments to a region the service does not offer for that product.'],
  ['Business continuity and DR', 'BCP and DR plans, testing, RTO and RPO commitments.', 'RTO or RPO promised that the architecture cannot achieve.'],
  ['Service levels', 'Availability target, measurement, exclusions, service credits as sole remedy or not.', 'Uncapped credits or termination for a single breach.'],
  ['Liability and indemnity', 'Overall cap (often a multiple of annual fees), exclusions, separate higher cap for data breach, IP indemnity.', 'Unlimited liability for any data breach; or a cap too low to be meaningful.'],
  ['Insurance', 'Cyber and professional liability insurance and minimum cover.', 'Cover amounts the vendor does not hold.'],
  ['Term, termination and exit', 'Duration, renewal, termination for cause, transition assistance, data return and deletion with certificate.', 'No exit support; deletion including backups immediately rather than on the backup cycle.'],
  ['Compliance with laws and regulator requirements', 'Applicable laws, regulator directions passed down by regulated customers (for example banking outsourcing rules).', 'Open-ended obligation to comply with any future customer policy.'],
  ['Governing law and disputes', 'Jurisdiction, arbitration seat, escalation path.', 'Jurisdiction that makes enforcement impractical.'],
];
const GRC_ROLE = [
  'Keep a security schedule and DPA template, and a clause playbook of acceptable, fallback and unacceptable positions, agreed with legal.',
  'Review security, incident, audit, sub-processor, data location, BCP and liability clauses in every customer redline before signature.',
  'Confirm each commitment against reality with engineering and operations: hosting region, tenancy, notification timeline, RTO and RPO.',
  'Record every non-standard commitment in a contractual obligations register with owner and due date, and track it through the contract term.',
  'Check the MSA, order form and DPA are signed and in date before sharing restricted documents such as SOC 2 reports.',
];
const POSITIONS = [
  ['Incident notification', 'Notify without undue delay, within a fixed number of hours of confirming an incident affecting the customer\'s data.', 'Notify within a short fixed time from detection, including suspected incidents, to meet their own regulator deadline.'],
  ['Audit rights', 'Annual questionnaire plus SOC 2 or ISO reports; onsite audit only after a material incident, with notice, at the customer\'s cost.', 'Annual onsite audit right plus regulator access to premises, data and logs.'],
  ['Sub-processors', 'Published list with advance notice of changes and a right to object.', 'Prior written approval for every new sub-processor.'],
  ['Liability', 'Cap at 12 months\' fees, with a higher separate cap for data breach.', 'Unlimited liability for data and confidentiality breaches.'],
];

const PURGE = [
  ['What triggers it', 'Contract end or termination, a customer request during the term, end of the retention period in the DPA, or a data subject erasure request passed on by the customer.'],
  ['What the contract should say', 'Deletion within a set period after termination (often 30 to 90 days); an optional export window first; backups deleted on their normal rotation and kept protected until then; a certificate on request; legal hold exceptions.'],
  ['What is in scope', 'Production databases, file and object storage, logs and analytics copies, caches, search indexes, support tickets with customer data, sub-processor copies, and backups.'],
  ['Multi-tenant specifics', 'Delete only that tenant\'s rows, files and keys; verify no other tenant is affected; where per-tenant keys exist, destroying the key (crypto-shredding) makes remaining copies unreadable.'],
  ['Dedicated environments', 'Delete or decommission the whole stack: databases, volumes, snapshots, accounts, and confirm the cloud resources are gone.'],
  ['Exceptions to state openly', 'Data the vendor must keep by law (for example billing records or logs under regulator retention rules), aggregated or anonymised statistics, and backups until they expire.'],
  ['Purging certificate contents', 'Customer and contract reference, data categories and systems covered, method (deletion, crypto-shredding), date completed, backup expiry date, sub-processor confirmations, exceptions retained and why, name and role of performer and approver.'],
  ['Evidence for auditors', 'The customer request or termination notice, the deletion ticket with approvals, system logs or screenshots showing deletion, sub-processor confirmations, the certificate sent, and the date it was sent against the contractual deadline.'],
  ['Common red flags', 'Promising immediate deletion of backups, no inventory of where a customer\'s data lives, forgetting logs and support tickets, no sub-processor confirmation, certificates issued before deletion actually finished.'],
];

const RETENTION = [
  ['DPDP Rules 2025, Rule 8(3)', 'Personal data, related traffic data and processing logs', 'At least 1 year from processing, then erase unless another law requires longer', 'All data fiduciaries (and their processors); retention and erasure provisions apply from 13 May 2027'],
  ['DPDP Rules 2025, Third Schedule', 'Personal data of users of large e-commerce, online gaming and social media platforms', 'Erase after 3 years of user inactivity, with 48 hours\' notice', 'Only the platform classes and user thresholds listed'],
  ['CERT-In directions, April 2022', 'Logs of all ICT systems', '180 days, kept within India', 'Service providers, intermediaries, data centres and body corporates'],
  ['DoT licence conditions (amended Dec 2021)', 'Commercial records, CDR, EDR and IPDR', 'At least 2 years', 'Telecom licence holders; may flow down to messaging or voice partners by contract'],
  ['TRAI TCCCPR 2018 and directions', 'Consent records for commercial communication', 'Keep complete and accurate records; no single fixed period in the regulation, so follow operator and DLT terms', 'Senders, telemarketers and access providers'],
  ['PMLA, Section 12', 'Transaction records; client identity and due diligence records', '5 years from the transaction; 5 years after the relationship ends', 'Reporting entities such as banks and intermediaries; banks may require vendors holding these records to match'],
  ['CGST Act, Section 36', 'Books of account, invoices and related records', '72 months from the due date of the annual return', 'Every GST-registered business, including the vendor\'s own billing'],
];

export default function MsaGuide() {
  return (
    <section id="ca-msa" className={CARD}>
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Master Service Agreement (MSA): what GRC needs to check</h2>
      <p className={P}>The MSA is the umbrella contract between a vendor and a customer. It sets the legal and commercial terms once, so later purchases only need a short order form or statement of work. Many security commitments live in the MSA or its annexes, so GRC reviews them before signature and tracks them afterwards. Privacy clause wording in detail is in the DPA clause library in the Third-Party Risk Management section.</p>
      <h3 className={H3}>The contract stack</h3>
      <Table head={['Document', 'What it covers', 'How it is used']} rows={STACK} />
      <h3 className={H3}>Key clauses, what to check and red flags</h3>
      <Table head={['Clause', 'What to check', 'Red flag']} rows={CLAUSES} />
      <h3 className={H3}>Vendor and customer positions on the most negotiated clauses</h3>
      <Table head={['Clause', 'Typical vendor position', 'Typical regulated customer position']} rows={POSITIONS} />
      <h3 className={H3}>Data purging at contract end and on request</h3>
      <p className={P}>Customers, especially banks, ask how their data is purged and expect a purging certificate. The MSA or DPA should set the rules; operations must be able to deliver them. Technical sanitisation methods are in the <Link className="ui-link" to="/knowledge?topic=data-protection#dp-purging">Data Protection topic</Link>.</p>
      <div className="overflow-x-auto -mx-1 my-2">
        <table className="min-w-full text-sm border-collapse">
          <tbody>{PURGE.map((r) => <tr key={r[0]} className="border-t border-gray-100 dark:border-gray-700"><th scope="row" className={`${TH} w-48 bg-gray-50 dark:bg-gray-900/40`}>{r[0]}</th><td className={TD}>{r[1]}</td></tr>)}</tbody>
        </table>
      </div>
      <h3 className={H3}>Regulatory minimum retention (India) to check before purging</h3>
      <p className={P}>Purging cannot happen before a legal minimum retention period ends. List these as exceptions in the contract and the purging certificate, keep the retained data restricted, then delete it when the period ends.</p>
      <Table head={['Source', 'What must be kept', 'Minimum period', 'Who it applies to']} rows={RETENTION} />
      <p className={P}>Periods change; confirm against the current official text and with legal counsel before relying on them.</p>
      <h3 className={H3}>GRC's role in the MSA</h3>
      <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{GRC_ROLE.map((t) => <li key={t}>{t}</li>)}</ul>
      <p className={`${P} mt-3`}>Mapping: ISO 27001 A.5.20 security in supplier agreements, A.5.31 legal and contractual requirements; SOC 2 CC9.2; DPDP Act and GDPR Article 28 for processor contracts. This is general guidance, not legal advice; final wording is for legal counsel.</p>
    </section>
  );
}
