// Policy library: one card per core security policy with purpose, required contents, owner, review cycle, mappings and common findings.
// Complements the Policies to Controls matrix (audit actions and evidence per document) without repeating it.
import { useState } from 'react';
import { ISP_SECTIONS } from '../../data/infosecPolicySections.js';

const POLICIES = [
  { id: 'pl-infosec', name: 'Information security policy', type: 'Policy',
    purpose: 'Top-level statement of management\'s commitment, security objectives and how security is organised. Every other policy hangs off it.',
    contents: ['Scope and objectives', 'Roles and responsibilities, including the security owner', 'Commitment to legal, regulatory and contractual requirements', 'Framework of supporting policies', 'Exceptions process', 'Consequences of non-compliance'],
    owner: 'CISO or head of security; approved by top management', review: 'Yearly and after major change',
    iso: 'Clause 5.2, A.5.1', soc2: 'CC1.1, CC2.2, CC5.3',
    findings: ['Not approved or signed by top management', 'Not communicated or acknowledged by staff', 'Review date long passed'] },
  { id: 'pl-aup', name: 'Acceptable use policy', type: 'Policy',
    purpose: 'Tells staff and contractors what they may and may not do with company devices, systems, data and AI tools.',
    contents: ['Use of devices, email and internet', 'Approved and banned software and AI tools', 'Handling of confidential and personal data', 'Personal use and monitoring notice', 'Reporting lost devices and incidents', 'Signed acknowledgement'],
    owner: 'Security with HR', review: 'Yearly',
    iso: 'A.5.10, A.6.2', soc2: 'CC1.4, CC2.2',
    findings: ['No acknowledgement from new joiners', 'Silent on generative AI tools', 'Contractors not covered'] },
  { id: 'pl-access', name: 'Access control policy', type: 'Policy',
    purpose: 'Sets how access is requested, approved, reviewed and removed so people only have what their role needs.',
    contents: ['Least privilege and need to know', 'Joiner, mover and leaver process with timelines', 'MFA and password or passkey requirements', 'Privileged access rules', 'Periodic user access reviews', 'Service and shared accounts'],
    owner: 'Security with IT', review: 'Yearly',
    iso: 'A.5.15 to A.5.18, A.8.2, A.8.5', soc2: 'CC6.1 to CC6.3',
    findings: ['Leavers not removed on time', 'Access reviews not evidenced', 'Shared admin accounts'] },
  { id: 'pl-change', name: 'Change management policy', type: 'Policy and procedure',
    purpose: 'Makes sure every change to production, whether code, infrastructure, configuration or vendor update, is assessed, approved, tested and reversible.',
    contents: ['What counts as a change and change types (standard, normal, emergency)', 'Ticket, impact and risk assessment', 'Approval rules and segregation of duties', 'Testing and rollback plan', 'Emergency change with after-the-fact approval', 'Post-implementation review'],
    owner: 'Engineering or IT operations', review: 'Yearly',
    iso: 'A.8.32', soc2: 'CC8.1',
    findings: ['Changes deployed without tickets', 'Developer approves own change', 'Emergency changes never retrospectively approved'] },
  { id: 'pl-sdlc', name: 'Secure SDLC policy', type: 'Policy',
    purpose: 'Builds security into how software is planned, designed, built, tested and released. Different from change management: SDLC covers how software is made; change management covers how any change goes live.',
    contents: ['Security requirements and threat modelling', 'Peer code review', 'Security testing (SAST, dependency scanning, DAST)', 'Separation of development, test and production', 'Test data rules', 'Release criteria'],
    owner: 'Engineering leadership with security', review: 'Yearly',
    iso: 'A.8.25 to A.8.31', soc2: 'CC8.1, CC7.1',
    findings: ['No evidence of threat modelling', 'Scans run but findings never fixed', 'Production data used in test'] },
  { id: 'pl-secure-coding', name: 'Secure coding standard', type: 'Standard (under the SDLC policy)',
    purpose: 'The specific rules developers follow when writing code. Smaller companies fold it into the SDLC policy, but auditors still expect the rules written down.',
    contents: ['Input validation and output encoding', 'Parameterised queries', 'No hard-coded secrets; use a secrets manager', 'Authentication, session and error handling rules', 'Approved libraries and dependency updates', 'Mapping to the OWASP Top 10 and ASVS'],
    owner: 'Engineering leadership', review: 'Yearly and when the stack changes',
    iso: 'A.8.28', soc2: 'CC8.1',
    findings: ['Standard exists but developers never trained on it', 'Secrets found in repositories', 'No link between scan rules and the standard'] },
  { id: 'pl-privacy', name: 'Data privacy policy', type: 'Policy (internal) plus privacy notice (external)',
    purpose: 'Sets how the organisation collects, uses, shares, retains and deletes personal data lawfully. The internal policy guides staff; the external privacy notice tells customers.',
    contents: ['Lawful basis or consent and purpose limitation', 'Data minimisation and retention', 'Data subject rights handling', 'Sharing with processors and cross-border transfers', 'Breach notification', 'Privacy by design and DPIAs'],
    owner: 'DPO or privacy lead', review: 'Yearly and when laws change',
    iso: 'A.5.34; ISO 27701', soc2: 'P1 to P8 (Privacy criteria)',
    findings: ['External notice does not match actual practice', 'No retention schedule', 'Rights requests not logged'] },
  { id: 'pl-secops', name: 'Security operations procedures', type: 'Standard operating procedures',
    purpose: 'Step-by-step instructions for the daily work of security operations, so it is done the same way every time and can be audited.',
    contents: ['Log sources and alert triage steps', 'Severity levels and escalation paths', 'Vulnerability scanning and patching cadence', 'Malware and phishing response steps', 'Shift handover and on-call', 'Metrics (time to detect, time to respond)'],
    owner: 'Security operations lead', review: 'Every six to twelve months',
    iso: 'A.5.24 to A.5.26, A.8.8, A.8.15, A.8.16', soc2: 'CC7.1 to CC7.4',
    findings: ['Alerts with no documented triage', 'Procedures out of date with the tools in use', 'No evidence the procedure was followed'] },
];

const P = 'text-sm leading-relaxed text-gray-700 dark:text-gray-300';

export default function PolicyLibrary() {
  const [open, setOpen] = useState(null);
  const [q, setQ] = useState('');
  const secs = ISP_SECTIONS.filter((r) => !q || r.join(' ').toLowerCase().includes(q.toLowerCase()));
  return (
    <section id="policy-library" className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 mb-6 scroll-mt-24">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Policy Library</h2>
      <p className={P}>One card per core security policy: what it is for, what it must contain, who owns it, how often it is reviewed, how it maps to ISO 27001 and SOC 2, and what auditors commonly find. For audit actions, testing plans and evidence packages per document, see Policies → Controls; for how policies, standards and procedures differ, see Policy Lifecycle.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {POLICIES.map((p) => <button key={p.id} type="button" onClick={() => { setOpen(p.id); setTimeout(() => document.getElementById(p.id)?.scrollIntoView({ behavior: 'smooth' }), 50); }} className="rounded-full border border-indigo-200 dark:border-indigo-800 px-3 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300">{p.name}</button>)}
      </div>
      <div className="mt-4 space-y-2">
        {POLICIES.map((p) => (
          <details key={p.id} id={p.id} open={open === p.id} className="rounded-xl border border-gray-200 dark:border-gray-700 p-3 scroll-mt-24">
            <summary className="cursor-pointer font-semibold text-gray-900 dark:text-white">{p.name} <span className="ml-1 text-xs font-normal text-gray-500 dark:text-gray-400">{p.type}</span></summary>
            <p className={`${P} mt-2`}><strong>Purpose:</strong> {p.purpose}</p>
            <p className={`${P} mt-2 font-semibold`}>What it must contain</p>
            <ul className={`list-disc pl-5 space-y-0.5 ${P}`}>{p.contents.map((c) => <li key={c}>{c}</li>)}</ul>
            <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4 text-sm">
              {[['Owner', p.owner], ['Review cycle', p.review], ['ISO 27001:2022', p.iso], ['SOC 2', p.soc2]].map(([k, v]) => (
                <div key={k} className="rounded-lg bg-gray-50 dark:bg-gray-900 p-2"><p className="text-xs font-semibold text-gray-500 dark:text-gray-400">{k}</p><p className="text-gray-800 dark:text-gray-200">{v}</p></div>
              ))}
            </div>
            {p.id === 'pl-infosec' && (
              <div className="mt-3">
                <p className={`${P} font-semibold`}>Sections inside a full information security policy ({ISP_SECTIONS.length})</p>
                <p className={P}>Together these sections map to all 93 ISO 27001:2022 Annex A controls. Many organisations keep one combined policy with these sections; others split them into separate policies. Either works if each topic is covered, approved and reviewed.</p>
                <input aria-label="Filter sections" placeholder="Filter sections, for example backup or A.8.8" value={q} onChange={(e) => setQ(e.target.value)} className="mt-2 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-gray-100 px-2 py-1" />
                <div className="mt-2 overflow-x-auto max-h-[32rem] overflow-y-auto" tabIndex={0} role="region" aria-label="Information security policy sections">
                  <table className="w-full text-sm" style={{ minWidth: 760 }}>
                    <thead className="sticky top-0"><tr>{['No.', 'Section', 'What it should require', 'ISO 27001:2022'].map((h) => <th key={h} className="p-2 text-left font-semibold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900 align-top">{h}</th>)}</tr></thead>
                    <tbody>{secs.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`p-2 align-top border-t border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 ${i === 1 ? 'font-medium text-gray-900 dark:text-white' : ''} ${i === 0 || i === 3 ? 'whitespace-nowrap' : ''}`}>{c}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              </div>
            )}
            <p className={`${P} mt-2 font-semibold`}>Common audit findings</p>
            <ul className={`list-disc pl-5 space-y-0.5 ${P}`}>{p.findings.map((c) => <li key={c}>{c}</li>)}</ul>
          </details>
        ))}
      </div>
    </section>
  );
}
