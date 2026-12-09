// Professional certifications for privacy and business continuity: who awards them, what they prove, exam and upkeep.
import { Link } from 'react-router-dom';

const CERTS = [
  {
    name: 'DCPP (DSCI Certified Privacy Professional)', by: 'Data Security Council of India (DSCI), an industry body set up by NASSCOM',
    proves: 'Foundation-level privacy knowledge from an Indian perspective, suited to people entering privacy or adding it to a security, audit, legal or compliance role.',
    covers: 'Privacy concepts and principles, privacy laws and regulations (for example GDPR and HIPAA), privacy in organisations, and privacy tools and technologies.',
    exam: 'Multiple-choice exam with case studies; 65% to pass; no negative marking. Valid for three years, renewed by re-examination or CPD credits. No formal prerequisites.',
    link: ['/dpdpa', 'DPDPA'],
  },
  {
    name: 'ISO 22301 Lead Implementer (BCMS)', by: 'Training and certification bodies such as PECB; course content is based on ISO 22301:2019',
    proves: 'You can plan, build and run a business continuity management system (BCMS) and prepare an organisation for certification.',
    covers: 'Context and scope, business impact analysis, risk assessment, continuity strategies, plans and procedures, exercising and testing, performance evaluation and improvement.',
    exam: 'Usually a five-day course followed by an exam; the credential grade depends on audit and implementation experience. Annual maintenance fee and evidence of continuing activity, depending on the body.',
    link: ['/iso/22301', 'ISO 22301'],
  },
  {
    name: 'ISO 27701 Lead Auditor (PIMS)', by: 'Training and certification bodies such as PECB',
    proves: 'You can plan and lead audits of a privacy information management system (PIMS) using ISO 19011 and ISO/IEC 17021 audit principles.',
    covers: 'PIMS requirements, controller and processor controls, audit planning, evidence gathering, writing nonconformities and audit reports, and follow-up.',
    exam: 'Usually a five-day course and exam; grade depends on audit experience. Note: ISO/IEC 27701:2025 was published on 14 October 2025 as a standalone standard that can be certified on its own, replacing the 2019 extension to ISO 27001, so check which edition the course covers.',
    link: ['/iso-27701', 'ISO 27701'],
  },
  {
    name: 'CIPP/E (Certified Information Privacy Professional / Europe)', by: 'International Association of Privacy Professionals (IAPP)',
    proves: 'In-depth knowledge of European data protection law and how to apply it; widely requested for DPO and privacy counsel roles.',
    covers: 'European privacy law background and institutions, GDPR principles and lawful bases, data subject rights, security and breach notification, international transfers, supervision and enforcement.',
    exam: '90 questions in 2.5 hours, scaled score of 300 out of 500 to pass. Kept current with 20 CPE credits and a maintenance fee every two years.',
    link: ['/cippe/eu', 'CIPP/E'],
  },
];
const th = 'p-2 text-left font-semibold text-gray-900 dark:text-white align-top bg-gray-50 dark:bg-gray-900';
const td = 'p-2 align-top text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700';

export default function ProfessionalCertifications() {
  return (
    <section id="professional-certifications" className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 mb-6 scroll-mt-24">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Privacy and Continuity Certifications</h2>
      <p className="text-sm text-gray-700 dark:text-gray-300">Four professional credentials that pair well with an ISO 27001 background: an Indian privacy foundation (DCPP), a European privacy law credential (CIPP/E), and two ISO roles that extend an ISMS into business continuity and privacy management. The standards themselves are covered on their own pages, linked in the last column.</p>
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="Certifications">
        <table className="w-full text-sm" style={{ minWidth: 980 }}>
          <thead><tr>{['Certification', 'Awarded by', 'What it shows', 'Main topics', 'Exam and upkeep', 'Standard on this site'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{CERTS.map((c) => (
            <tr key={c.name}>
              <td className={`${td} font-medium text-gray-900 dark:text-white`}>{c.name}</td>
              <td className={td}>{c.by}</td><td className={td}>{c.proves}</td><td className={td}>{c.covers}</td><td className={td}>{c.exam}</td>
              <td className={td}><Link className="ui-link" to={c.link[0]}>{c.link[1]}</Link></td>
            </tr>))}</tbody>
        </table>
      </div>
      <h3 className="mt-4 mb-1 font-semibold text-gray-900 dark:text-white">Lead Implementer or Lead Auditor?</h3>
      <p className="text-sm text-gray-700 dark:text-gray-300">A Lead Implementer builds the management system; a Lead Auditor checks it. Implementers fit consulting, programme and in-house GRC roles. Auditors fit certification body, internal audit and assurance roles. Many people hold one for a standard and the other for a related standard.</p>
      <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">Exam details change; confirm with the awarding body before booking. Sources: <a className="ui-link" href="https://dsci.in/content/dsci-certified-privacy-professional-dcpp" target="_blank" rel="noopener noreferrer">DSCI DCPP</a>, <a className="ui-link" href="https://iapp.org/certify/cippe/" target="_blank" rel="noopener noreferrer">IAPP CIPP/E</a>, <a className="ui-link" href="https://www.dnv.com/news/2025/iso-iec-27701-standard-update-release/" target="_blank" rel="noopener noreferrer">DNV on ISO/IEC 27701:2025</a>.</p>
    </section>
  );
}
