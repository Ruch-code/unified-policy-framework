// Worked examples of observations a regulated customer raises in its vendor security audit, with how to respond.
// Generic: no company or person names.
const CARD = 'rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 mb-6 scroll-mt-24';
const P = 'text-sm leading-relaxed text-gray-700 dark:text-gray-300';
const TH = 'text-left font-semibold px-3 py-2 text-gray-900 dark:text-white';
const TD = 'align-top px-3 py-2 text-gray-700 dark:text-gray-300';

const OBS = [
  {
    id: 'obs-dam', title: 'Observation 1: Databases not integrated with Database Activity Monitoring',
    rows: [
      ['Requirement cited', 'The customer\'s ISMS standard requires restricted access control and a monitoring mechanism for critical systems and databases using DAM, SIEM or PIM.'],
      ['Observation', 'Database servers and instances supporting the vendor\'s chatbot service were not integrated with a Database Activity Monitoring (DAM) tool.'],
      ['Why it matters', 'Without DAM, privileged queries, bulk data reads and schema changes on databases holding customer data are not independently recorded or alerted, so misuse by an administrator or an attacker with database credentials may go unnoticed.'],
      ['Questions to settle first', 'Which databases are in scope for this customer? Are they shared (multi-tenant) or dedicated? Is the database managed (for example RDS) or self-hosted? What logging exists today (native audit logs, SIEM, PAM session recording)?'],
      ['Remediation options', 'Deploy a DAM tool or agent on the in-scope databases; or enable native database audit logging (for example the database engine\'s audit plugin, or cloud database activity streams) and forward it to the SIEM with alert rules; route all privileged database access through PAM with session recording; alert on bulk exports, privilege grants and access outside change windows.'],
      ['Evidence to close', 'DAM or audit log configuration for each in-scope database, SIEM screenshot showing the database log source, alert rule list, a sample alert with its ticket, PAM access list for databases.'],
      ['Sample management response', 'Agreed. Database activity for the in-scope databases will be captured through [DAM tool / native audit logging] and forwarded to the SIEM with alerting on privileged and bulk activity. Target date: [date]. Owner: [role]. Interim control: privileged database access is restricted to named administrators through PAM with session logging.'],
      ['Mapping', 'ISO 27001 A.8.15 logging, A.8.16 monitoring, A.8.2 privileged access; SOC 2 CC7.2; PCI DSS 10.2.'],
    ],
  },
  {
    id: 'obs-ntp', title: 'Observation 2: NTP not synchronised with NIC or NPL time servers',
    rows: [
      ['Requirement cited', 'The customer\'s regulator advisory, and the CERT-In directions of April 2022, require ICT systems to synchronise their clocks with the NTP servers of the National Informatics Centre (NIC) or the National Physical Laboratory (NPL), or with NTP servers traceable to them. Banks extend this to their third-party service providers.'],
      ['Observation', 'The vendor\'s NTP servers were not configured to synchronise with NIC or NPL time servers, or with servers traceable to them.'],
      ['Why it matters', 'Accurate, consistent time across systems is needed to correlate logs in an investigation and to meet incident reporting timelines. Regulators and CERT-In expect a traceable national time source.'],
      ['Questions to settle first', 'What time source do servers use today (cloud provider time service, public pool, internal NTP)? Is that source traceable to NIC or NPL? Which systems serve this customer, including containers, databases and network devices?'],
      ['Remediation options', 'Point internal NTP servers to NIC or NPL NTP servers (or a source documented as traceable to them) and have all servers and devices sync from those internal servers; restrict NTP to approved sources in firewall rules; monitor clock drift and alert on loss of sync. If a cloud provider\'s time service is kept, obtain and document evidence of traceability or add NIC or NPL as an upstream reference.'],
      ['Evidence to close', 'NTP configuration files or screenshots showing the NIC or NPL servers, output of a time sync status command from a sample of servers, network device NTP configuration, drift monitoring alert rule, updated hardening standard.'],
      ['Sample management response', 'Agreed. Internal NTP servers will synchronise with NIC and NPL NTP servers and all in-scope systems will take time from them. Target date: [date]. Owner: [role]. Evidence of configuration and sync status will be shared on closure.'],
      ['Mapping', 'ISO 27001 A.8.17 clock synchronisation; CERT-In directions 2022; SOC 2 CC7.2.'],
    ],
  },
];

export default function CustomerAuditObservations() {
  return (
    <section id="ca-audit-observations" className={CARD}>
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Customer audit observations: worked examples and how to respond</h2>
      <p className={P}>After an assessment, a regulated customer sends observations, each with the requirement it is based on and what was found. The response should agree or explain, give a remediation plan with owner and date, state any interim control, and list the evidence that will close it. Two common examples follow.</p>
      {OBS.map((o) => (
        <div key={o.id} id={o.id} className="mt-4 scroll-mt-24">
          <h3 className="font-semibold text-base text-gray-900 dark:text-white mb-1">{o.title}</h3>
          <div className="overflow-x-auto -mx-1">
            <table className="min-w-full text-sm border-collapse">
              <tbody>{o.rows.map((r) => <tr key={r[0]} className="border-t border-gray-100 dark:border-gray-700"><th scope="row" className={`${TH} w-44 bg-gray-50 dark:bg-gray-900/40`}>{r[0]}</th><td className={TD}>{r[1]}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      ))}
      <h3 className="font-semibold text-base mt-5 mb-1 text-gray-900 dark:text-white">Responding to any observation</h3>
      <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">
        <li>Confirm scope: which systems and services the observation covers for this customer.</li>
        <li>Agree, partly agree with reasons, or disagree with evidence; never ignore an observation.</li>
        <li>Give a realistic target date and a named owner role; offer an interim control if the fix takes time.</li>
        <li>Track every observation in a register until the customer confirms closure.</li>
        <li>Check whether the same gap applies to other customers and fix it once for all.</li>
      </ul>
    </section>
  );
}
