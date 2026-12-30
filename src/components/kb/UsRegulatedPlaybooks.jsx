// US federal, public sector and regulated compliance playbooks: FISMA, NIST RMF, SP 800-53, FedRAMP, HIPAA,
// CJIS, state requirements, SP 800-171 and CMMC. Links to the deeper standard pages where they exist.
import { Link } from 'react-router-dom';

const CARD = 'rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 mb-6 scroll-mt-24';
const P = 'text-sm leading-relaxed text-gray-700 dark:text-gray-300';
const H3 = 'font-semibold text-sm mt-4 mb-1 text-gray-900 dark:text-white';
const TH = 'text-left font-semibold px-3 py-2 text-gray-900 dark:text-white';
const TD = 'align-top px-3 py-2 text-gray-700 dark:text-gray-300';

function Steps({ items }) {
  return (
    <ol className="my-2 space-y-1">
      {items.map((t, i) => (
        <li key={t}>
          <div className="rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-2 text-sm text-indigo-900 dark:text-indigo-100"><b>{i + 1}.</b> {t}</div>
          {i < items.length - 1 && <div aria-hidden="true" className="text-center text-gray-400 leading-none py-0.5">↓</div>}
        </li>
      ))}
    </ol>
  );
}
function Facts({ rows }) {
  return (
    <div className="overflow-x-auto -mx-1 my-2">
      <table className="min-w-full text-sm border-collapse">
        <tbody>{rows.map((r) => <tr key={r[0]} className="border-t border-gray-100 dark:border-gray-700"><th scope="row" className={`${TH} w-40 bg-gray-50 dark:bg-gray-900/40`}>{r[0]}</th><td className={TD}>{r[1]}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
function Bullets({ items }) {
  return <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}

const SECTIONS = [
  {
    id: 'us-fisma', title: 'FISMA (Federal Information Security Modernization Act)',
    facts: [
      ['What it is', 'US law (2002, modernised 2014) requiring every federal agency to run an agency-wide information security programme, with oversight by OMB and operational direction from CISA.'],
      ['Who it applies to', 'Federal agencies, and contractors or service providers operating systems or handling information on an agency\'s behalf, through contract clauses.'],
      ['How it is met', 'Through NIST standards: FIPS 199 categorisation, FIPS 200 minimum requirements, SP 800-53 controls and the Risk Management Framework (SP 800-37).'],
      ['Reporting', 'Agencies report annually on programme effectiveness using FISMA metrics; Inspectors General audit them.'],
    ],
    steps: ['Confirm whether the contract makes you a FISMA system or provider', 'Categorise the system (FIPS 199: low, moderate, high)', 'Follow the RMF to select and implement SP 800-53 controls', 'Get an Authority to Operate (ATO) from the agency', 'Continuous monitoring and annual reporting inputs to the agency'],
    evidence: ['System Security Plan (SSP)', 'Security assessment report', 'Plan of Action and Milestones (POA&M)', 'ATO letter', 'Continuous monitoring reports'],
  },
  {
    id: 'us-rmf', title: 'NIST Risk Management Framework (RMF, SP 800-37 Rev. 2)',
    facts: [
      ['What it is', 'The seven-step process federal systems use to manage security and privacy risk and reach an authorisation decision.'],
      ['Related documents', 'FIPS 199 and SP 800-60 (categorise), SP 800-53 and 800-53B (select), SP 800-53A (assess), SP 800-137 (continuous monitoring).'],
      ['Outcome', 'An authorising official accepts the residual risk and grants an ATO.'],
    ],
    steps: ['Prepare: roles, risk strategy, common controls', 'Categorise: impact level of the system and its information', 'Select: baseline controls from SP 800-53B, tailored', 'Implement: put controls in place and document them in the SSP', 'Assess: independent assessor tests controls (SP 800-53A)', 'Authorise: authorising official reviews the package and decides', 'Monitor: ongoing assessment, change control and reporting'],
    evidence: ['Categorisation memo', 'Tailored control baseline', 'SSP', 'Security assessment plan and report', 'POA&M', 'Authorisation decision', 'Continuous monitoring strategy'],
  },
  {
    id: 'us-80053', title: 'NIST SP 800-53 Rev. 5 (security and privacy controls)',
    facts: [
      ['What it is', 'The catalogue of security and privacy controls used by FISMA, FedRAMP and many other programmes, in 20 control families such as AC (access control), AU (audit), CM (configuration), IR (incident response), SC (system and communications protection), SI (system integrity), PT (privacy) and SR (supply chain).'],
      ['Baselines', 'Low, moderate and high security baselines, plus a privacy baseline, are in the separate SP 800-53B.'],
      ['Latest release', 'Release 5.2.0 (August 2025) added controls focused on secure software updates and patching; the baselines did not change.'],
      ['Assessment', 'SP 800-53A gives the assessment procedures for each control.'],
    ],
    steps: ['Pick the baseline matching the system impact level', 'Tailor: scope out, add compensating controls, set organisation-defined parameters', 'Map to other frameworks you already hold (ISO 27001, SOC 2) to reuse evidence', 'Implement and document each control with its responsible role', 'Assess with SP 800-53A procedures and track gaps in a POA&M'],
    evidence: ['Control implementation statements', 'Parameter values', 'Crosswalk to ISO 27001 or SOC 2', 'Assessment results'],
    link: ['/nist', 'NIST CSF and 800-53 page'],
  },
  {
    id: 'us-fedramp', title: 'FedRAMP (cloud services for federal agencies)',
    facts: [
      ['What it is', 'The government-wide programme for authorising cloud services used by federal agencies, built on SP 800-53 baselines.'],
      ['Current change', 'FedRAMP 20x is replacing the traditional Rev5 path. FedRAMP\'s Consolidated Rules for 2026 opened 20x certification pipelines in 2026, and FedRAMP has said it will stop accepting new Rev5 certifications on 11 June 2027, with existing Rev5 certifications active until at least 31 December 2028.'],
      ['What 20x changes', 'More automated, machine-readable evidence and continuous validation instead of large static document packages.'],
    ],
    steps: ['Decide the impact level and whether to pursue 20x or a remaining Rev5 path', 'Read the current Consolidated Rules on fedramp.gov', 'Build controls and machine-readable evidence; engage a 3PAO', 'Submit through the open certification pipeline', 'Continuous monitoring, significant change notifications and annual assessment'],
    evidence: ['Authorisation package or 20x evidence data', '3PAO assessment', 'Continuous monitoring deliverables', 'Marketplace listing'],
    link: ['/fedramp', 'FedRAMP page'],
  },
  {
    id: 'us-hipaa', title: 'HIPAA (health information)',
    facts: [
      ['What it is', 'US law protecting protected health information (PHI), through the Privacy, Security and Breach Notification Rules, enforced by HHS Office for Civil Rights.'],
      ['Who it applies to', 'Covered entities (health plans, providers, clearinghouses) and business associates that handle PHI for them, under a Business Associate Agreement (BAA).'],
      ['Security Rule', 'Administrative, physical and technical safeguards, starting with a documented risk analysis.'],
    ],
    steps: ['Confirm role: covered entity or business associate; sign BAAs', 'Map where PHI is created, stored and sent', 'Run and document a risk analysis', 'Implement safeguards and policies; train staff', 'Breach response process meeting notification rules', 'Review annually and after major change'],
    evidence: ['Risk analysis', 'BAAs', 'Policies and training records', 'Access and audit log reviews', 'Breach log'],
    link: ['/hipaa', 'HIPAA page'],
  },
  {
    id: 'us-cjis', title: 'CJIS Security Policy (criminal justice information)',
    facts: [
      ['What it is', 'The FBI CJIS Division\'s security baseline for any agency, contractor or partner that accesses, processes, stores or transmits criminal justice information (CJI).'],
      ['Versions', 'Version 6.0 (27 December 2024) completed the modernisation to a control-based structure aligned with NIST SP 800-53; version 6.1 (25 June 2026) is a corrections and additions update.'],
      ['Key requirements', 'Multi-factor authentication for access to CJI, encryption, audit logging at user level, personnel security (fingerprint background checks), security awareness training, incident response and supply chain controls.'],
      ['Timelines', 'Modernised controls have phased audit and sanction dates; agencies widely cite October 2027 for full compliance. Confirm with your state CJIS Systems Agency (CSA).'],
      ['Vendors', 'Cloud and software vendors sign the CJIS Security Addendum and staff with CJI access undergo screening.'],
    ],
    steps: ['Identify where CJI is accessed, stored or transmitted', 'Contact the state CJIS Systems Agency for local requirements and audit cycle', 'Gap assess against the current policy and its requirements companion document', 'Implement MFA, encryption, logging and personnel screening', 'Sign the CJIS Security Addendum for vendors and contractors', 'Prepare for CSA and FBI audits'],
    evidence: ['CJI data flow diagram', 'MFA and encryption configuration', 'Personnel screening records', 'Signed Security Addendums', 'Training records', 'Audit logs and review records'],
  },
  {
    id: 'us-state', title: 'State-specific cybersecurity and privacy requirements',
    facts: [
      ['Breach notification', 'Every US state has its own data breach notification law, with different definitions, timelines and regulator notice rules; track the strictest that applies to your residents.'],
      ['New York DFS Part 500', 'Cybersecurity regulation for financial services firms licensed by NYDFS: CISO, risk assessment, MFA, asset inventory, incident notice to DFS and annual compliance certification.'],
      ['California CCPA / CPRA', 'Consumer privacy rights and business duties, including reasonable security; enforced by the California Privacy Protection Agency and Attorney General.'],
      ['Massachusetts 201 CMR 17.00', 'Written information security programme required for anyone holding personal information of Massachusetts residents.'],
      ['New York SHIELD Act', 'Reasonable safeguards and breach notification for private information of New York residents.'],
      ['State cloud programmes', 'Some states run their own cloud authorisation, for example TX-RAMP in Texas for state agency cloud vendors.'],
      ['Comprehensive privacy laws', 'A growing number of states have comprehensive consumer privacy laws; check each state where you have customers.'],
    ],
    steps: ['List the states where you have customers, employees or data', 'Map which laws apply by sector and data type', 'Build a controls baseline that meets the strictest common requirements', 'Keep a breach notification matrix by state', 'Track new laws and amendments each quarter'],
    evidence: ['State applicability register', 'Breach notification matrix', 'Written information security programme', 'Annual certifications where required (for example NYDFS)'],
  },
  {
    id: 'us-800171', title: 'NIST SP 800-171 and CMMC (controlled unclassified information)',
    facts: [
      ['What it is', 'Security requirements for protecting controlled unclassified information (CUI) in non-federal systems, used by defence and other federal contractors.'],
      ['Revisions', 'Rev. 2 has 110 requirements in 14 families; Rev. 3 (May 2024) has 97 requirements in 17 families aligned to SP 800-53 Rev. 5.'],
      ['CMMC', 'The DoD CMMC programme verifies implementation. CMMC Level 2 is still assessed against Rev. 2. Phase 1 of contract requirements began on 10 November 2025 with self-assessments; later phases add third-party (C3PAO) assessments. Check the current DoD position on phase timing.'],
      ['DFARS', 'Clause 252.204-7012 requires CUI protection and cyber incident reporting; self-assessment scores (maximum 110) are submitted to SPRS.'],
    ],
    steps: ['Identify CUI and scope the systems that touch it', 'Write the SSP and gap assess against Rev. 2 (plan for Rev. 3)', 'Remediate and track gaps in a POA&M', 'Submit the self-assessment score to SPRS', 'Prepare for the CMMC level required in solicitations (self or C3PAO)', 'Maintain annual affirmations and continuous compliance'],
    evidence: ['CUI scoping diagram', 'SSP', 'POA&M', 'SPRS score', 'CMMC assessment results', 'Incident reporting procedure'],
    link: ['/cmmc', 'NIST 800-171 and CMMC page'],
  },
];
const COMPARE = [
  ['FISMA', 'Federal agencies and their system operators', 'Law', 'ATO via RMF'],
  ['NIST RMF', 'Federal systems', 'Process', 'ATO decision'],
  ['SP 800-53', 'Federal systems, FedRAMP, CJIS alignment', 'Control catalogue', 'Assessed within RMF or FedRAMP'],
  ['FedRAMP', 'Cloud services for federal agencies', 'Programme', 'FedRAMP certification (20x or Rev5)'],
  ['HIPAA', 'Covered entities and business associates', 'Law and rules', 'No certificate; OCR enforcement'],
  ['CJIS', 'Anyone handling criminal justice information', 'FBI policy', 'CSA and FBI audits'],
  ['State laws', 'Businesses with residents\' data or state licences', 'Laws and regulations', 'Regulator enforcement, certifications for some'],
  ['SP 800-171 / CMMC', 'Contractors handling CUI', 'Requirements and certification', 'SPRS score, CMMC assessment'],
];

export default function UsRegulatedPlaybooks() {
  return (
    <div>
      <section id="us-overview" className={CARD}>
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">US federal, public sector and regulated compliance playbooks</h2>
        <p className={P}>How FISMA, the NIST RMF, SP 800-53, FedRAMP, HIPAA, CJIS, state laws and SP 800-171 fit together, with a step-by-step playbook and evidence list for each. Most of them build on the same SP 800-53 control language, so one well-mapped control set can serve several.</p>
        <div className="overflow-x-auto -mx-1 my-2">
          <table className="min-w-full text-sm border-collapse">
            <thead className="bg-gray-50 dark:bg-gray-900/40"><tr>{['Framework', 'Applies to', 'Type', 'How compliance is shown'].map((h) => <th key={h} className={TH}>{h}</th>)}</tr></thead>
            <tbody>{COMPARE.map((r) => <tr key={r[0]} className="border-t border-gray-100 dark:border-gray-700">{r.map((c, i) => <td key={i} className={TD}>{i === 0 ? <b>{c}</b> : c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </section>
      {SECTIONS.map((s) => (
        <section key={s.id} id={s.id} className={CARD}>
          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">{s.title}</h2>
          <Facts rows={s.facts} />
          <h3 className={H3}>Playbook</h3>
          <Steps items={s.steps} />
          <h3 className={H3}>Evidence to keep</h3>
          <Bullets items={s.evidence} />
          {s.link && <p className={`${P} mt-2`}>More detail: <Link className="ui-link" to={s.link[0]}>{s.link[1]}</Link></p>}
        </section>
      ))}
      <p className="text-xs text-gray-500 dark:text-gray-400">Requirements and dates change; confirm against the official source (fedramp.gov, csrc.nist.gov, fbi.gov, hhs.gov, state regulators) before relying on them.</p>
    </div>
  );
}
