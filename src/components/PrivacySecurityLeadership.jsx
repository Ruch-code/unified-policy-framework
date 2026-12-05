// DPO vs CISO vs CPO vs CTO: who owns what, and why the DPO stays independent.
const TH = 'p-2 text-left font-semibold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900';
const TD = 'p-2 align-top border-t border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-300';

function Table({ head, rows }) {
  return (
    <div className="overflow-x-auto my-2" tabIndex={0} role="region" aria-label={head.join(', ')}>
      <table className="w-full text-sm" style={{ minWidth: 560 }}>
        <thead><tr>{head.map((h) => <th key={h} scope="col" className={TH}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, j) => <td key={j} className={`${TD} ${j === 0 ? 'font-medium' : ''}`}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function PrivacySecurityLeadership() {
  return (
    <details className="bg-white border border-blue-200 rounded-2xl p-6 mb-8 dark:bg-gray-800 dark:border-blue-800" id="dpo-ciso-cpo-cto">
      <summary className="cursor-pointer text-xl font-bold text-gray-900 dark:text-white">DPO, CISO, CPO and CTO: who owns what</summary>
      <div className="mt-3 text-sm text-gray-700 dark:text-gray-300">
        <p>The DPO is the independent privacy compliance monitor. The CISO owns security. The CPO usually owns privacy strategy. The CTO owns technology and engineering.</p>
        <Table head={['Role', 'Main job', 'Typical reporting line']} rows={[
          ['DPO (Data Protection Officer)', 'Informs and advises on data protection duties, monitors compliance, advises on DPIAs, and is the contact point for the regulator and data subjects', 'Highest management level: CEO, board, or General Counsel with direct board access (GDPR Art. 38(3))'],
          ['CISO (Chief Information Security Officer)', 'Runs the security programme: risk, controls, security operations and incident response', 'CIO, CTO, COO, CEO or the board, varies by company'],
          ['CPO (Chief Privacy Officer)', 'Sets privacy strategy, builds the privacy programme and embeds privacy into products', 'General Counsel, CEO or COO, varies by company'],
          ['CTO (Chief Technology Officer)', 'Owns technology direction, architecture and engineering delivery', 'CEO'],
        ]} />

        <h3 className="mt-5 mb-1 text-base font-semibold text-gray-900 dark:text-white">Why the DPO usually cannot report to the CISO, CPO or CTO</h3>
        <Table head={['If the DPO reports to', 'Why it is a problem']} rows={[
          ['CISO', 'The DPO may need to challenge security decisions about personal data. Reporting to the person being challenged weakens independence.'],
          ['CPO', 'The CPO designs the privacy programme the DPO monitors, so the DPO would be checking their own manager\'s work.'],
          ['CTO', 'The CTO decides how systems process personal data, which is exactly what the DPO must assess. This is a classic conflict of interest.'],
          ['Product or Engineering', 'Product and Engineering decide how data is collected and used. The DPO must review those decisions independently.'],
        ]} />
        <p className="mt-2"><strong>Simple rule:</strong> the DPO should not report to someone whose work they are supposed to audit or challenge, and should not be the person who decides why and how personal data is processed. GDPR Art. 38(3) says the DPO reports directly to the highest management level and must not be dismissed or penalised for doing the job. Art. 38(6) allows other duties only if they do not create a conflict of interest.</p>
        <p className="mt-2">In smaller companies one person may hold the CPO and DPO titles. That can work if they do not also decide the purposes and means of processing, and the arrangement is documented.</p>
        <h3 id="can-ciso-be-dpo" className="mt-5 mb-1 text-base font-semibold text-gray-900 dark:text-white scroll-mt-24">Can the CISO also be the DPO?</h3>
        <p>Legally it is not ruled out, but it is rarely a good idea. India&apos;s DPDP Act (Section 10) does not expressly prohibit dual roles. GDPR Articles 37 to 39 require the DPO to have expertise, adequate resources and functional independence, and any other duties must not create a conflict of interest.</p>
        <Table head={['', 'DPO (privacy oversight)', 'CISO (security execution)']} rows={[
          ['Purpose', 'Protects personal data and oversees privacy compliance', 'Protects critical data and digital infrastructure'],
          ['Core duties', 'Represents the Significant Data Fiduciary under the DPDP Act; point of contact for grievance redressal; advises and monitors compliance', 'Develops and enforces security policies; inventories assets and assesses cyber risk; investigates and responds to incidents; runs awareness and training'],
          ['Accountable to', 'The Board of Directors or similar governing body; under DPDP, based in India', 'Executive management or the board; aligns security strategy with risk appetite'],
          ['Needs', 'Privacy expertise, adequate resources and independent judgement', 'Security expertise, budget and authority to enforce controls'],
        ]} />
        <p className="mt-2"><strong>Why combining the roles creates risk:</strong></p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Self-review:</strong> the DPO would be judging their own security decisions.</li>
          <li><strong>Underreporting:</strong> it is harder to report shortcomings in a programme you run.</li>
          <li><strong>Conflict of interest:</strong> security budget and delivery pressures can outweigh privacy concerns.</li>
          <li><strong>Less independent oversight:</strong> the board loses a second, separate view on personal data risk.</li>
        </ul>
        <p className="mt-2"><strong>Recommended model:</strong> keep the roles separate, both with a line to the board or governing body. The DPO provides privacy oversight and the CISO leads security execution. They collaborate closely: align goals, share critical information, coordinate breach response together and jointly protect personal data. If one person must hold both roles in a small organisation, document the conflict assessment, give the board direct access, and add independent review (for example internal audit) of the security decisions affecting personal data.</p>
        <p className="mt-2 font-semibold">Separate responsibilities. Collaborate closely.</p>
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Under India's DPDP Act, a DPO is required only for a Significant Data Fiduciary, must be based in India and is responsible to the Board of Directors or similar governing body (Section 10(2)(a)).</p>
      </div>
    </details>
  );
}
