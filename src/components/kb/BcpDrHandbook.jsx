// BCP and DR handbook: BIA, RTO/RPO, plan structure, DR strategies, testing, roles, evidence,
// framework mapping and a fictional worked example. Complements the ISO 22301 standard page.
import { Link } from 'react-router-dom';

const CARD = 'rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 mb-6 scroll-mt-24';
const P = 'text-sm leading-relaxed text-gray-700 dark:text-gray-300';
const H2 = 'text-lg font-bold text-gray-900 dark:text-white mb-2';
const TH = 'text-left font-semibold px-3 py-2 text-gray-900 dark:text-white';
const TD = 'align-top px-3 py-2 text-gray-700 dark:text-gray-300';

function Flow({ steps }) {
  return (
    <ol className="flex flex-col sm:flex-row sm:flex-wrap gap-2 my-3">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2 text-xs sm:text-sm">
          <span className="rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-2 text-indigo-900 dark:text-indigo-100">
            <b>{i + 1}.</b> {s}
          </span>
          {i < steps.length - 1 && <span aria-hidden className="text-gray-400 hidden sm:inline">→</span>}
        </li>
      ))}
    </ol>
  );
}
function Bullets({ items }) {
  return <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}
function Table({ head, rows }) {
  return (
    <div className="overflow-x-auto -mx-1 my-3">
      <table className="min-w-full text-sm border-collapse">
        <thead className="bg-gray-50 dark:bg-gray-900/40"><tr>{head.map((h) => <th key={h} className={TH}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]} className="border-t border-gray-100 dark:border-gray-700">{r.map((c, i) => <td key={i} className={TD}>{i === 0 ? <b>{c}</b> : c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

const TERMS = [
  ['BCP (business continuity plan)', 'Keeps the business running: people, sites, suppliers, manual workarounds, communications.', 'Business owners, BCM coordinator'],
  ['DRP (disaster recovery plan)', 'Restores technology: systems, data, networks, cloud regions.', 'IT, SRE, cloud and DBA teams'],
  ['IRP (incident response plan)', 'Detects, contains and investigates security incidents. Often the trigger for BCP or DR.', 'Security operations'],
  ['Crisis management plan', 'Executive decisions, media, regulators, customers during a major event.', 'Crisis management team'],
];
const METRICS = [
  ['MTPD (maximum tolerable period of disruption)', 'Longest the activity can be down before the damage is unacceptable.', 'Set by the business in the BIA.'],
  ['RTO (recovery time objective)', 'Target time to restore the activity or system. Must be shorter than MTPD.', 'Payments API: 1 hour.'],
  ['RPO (recovery point objective)', 'Maximum data loss, measured as time back to the last good copy.', 'Ledger: 5 minutes; reports: 24 hours.'],
  ['MBCO (minimum business continuity objective)', 'Minimum level of service acceptable during disruption.', '60 percent of normal transaction volume.'],
  ['WRT (work recovery time)', 'Time after systems are back to verify data and clear backlog.', 'Reconcile transactions: 2 hours.'],
];
const STRATEGIES = [
  ['Backup and restore', 'Hours to days', 'Hours', 'Lowest', 'Internal tools, reporting, archives'],
  ['Pilot light', 'Tens of minutes to hours', 'Minutes', 'Low', 'Core databases replicated, app servers off until needed'],
  ['Warm standby', 'Minutes', 'Seconds to minutes', 'Medium', 'Scaled-down full copy running in a second region'],
  ['Active-active (multi-site)', 'Near zero', 'Near zero', 'Highest', 'Customer-facing, revenue-critical services'],
];
const TESTS = [
  ['Plan walkthrough', 'Owners read the plan together and fix gaps.', 'Every update, at least yearly'],
  ['Tabletop exercise', 'Facilitated scenario discussion, no systems touched.', 'At least yearly; twice for critical services'],
  ['Component test', 'Restore a backup, fail over one database, test call tree.', 'Quarterly for critical systems'],
  ['Simulation or parallel test', 'Bring up DR environment alongside production and validate.', 'Yearly'],
  ['Full failover (cutover)', 'Run production from DR site, then fail back.', 'Yearly for top tier, if risk is acceptable'],
];
const ROLES = [
  ['Executive sponsor', 'Approves policy, risk appetite, budget; declares a disaster.'],
  ['BCM coordinator', 'Owns the programme, BIA, plan register, test calendar, reporting.'],
  ['Crisis management team', 'Decisions, priorities, external and regulator communications.'],
  ['Business continuity owners', 'Maintain the plan for their function, including manual workarounds.'],
  ['DR technical leads', 'Execute runbooks, failover, restore and failback.'],
  ['Communications lead', 'Staff, customer, status page and media messages.'],
  ['Internal audit or GRC', 'Independent review of tests, evidence and gaps.'],
];
const EVIDENCE = [
  'Approved BCM policy and scope statement',
  'BIA with MTPD, RTO, RPO per activity and the systems and suppliers each depends on',
  'Risk assessment for disruption scenarios (site loss, cloud region outage, ransomware, key supplier failure, pandemic)',
  'BCP and DRP documents with owners, version and approval date',
  'Runbooks per critical system with step-by-step recovery and failback',
  'Backup configuration, job success reports and restore test records',
  'Test plans, results, actual RTO and RPO achieved versus target, lessons learned, tracked actions',
  'Call tree and contact list tested in the last period',
  'Supplier continuity evidence (SOC 2 A1, provider status history, contract SLAs)',
  'Management review minutes covering BCM performance',
];
const MAPPING = [
  ['ISO 22301', 'Clause 8.2 BIA and risk assessment, 8.3 strategies, 8.4 plans, 8.5 exercise programme, 9 evaluation'],
  ['ISO 27001:2022', 'A.5.29 security during disruption, A.5.30 ICT readiness for business continuity, A.8.13 backup, A.8.14 redundancy'],
  ['SOC 2', 'Availability criteria A1.1 capacity, A1.2 backup and recovery infrastructure, A1.3 recovery plan testing; CC7.5 recovery from incidents'],
  ['NIST', 'SP 800-34 contingency planning; CSF 2.0 Recover function (RC)'],
  ['India financial sector', 'RBI and SEBI expect board-approved BCP and DR, periodic DR drills, and reporting of drill results for regulated entities. Check the current master direction or circular for your entity type.'],
  ['DORA (EU financial)', 'ICT business continuity policy, response and recovery plans, backup policy, and testing as part of digital operational resilience'],
];
const PITFALLS = [
  'RTOs set by IT alone, not by the business through the BIA.',
  'Backups that run but are never restored, so nobody knows if they work.',
  'Backups reachable with the same admin credentials as production, so ransomware encrypts both.',
  'DR region depends on the same identity provider, DNS or secrets store that failed.',
  'Plans stored only on the system that is down.',
  'Tests scripted to pass; no surprise injects, no timing recorded.',
  'Suppliers left out: the critical SaaS or carrier has no tested continuity.',
  'Lessons learned written but actions never closed.',
];
const QUESTIONS = [
  'Show me the BIA. Who in the business signed off the RTO and RPO?',
  'When was the last restore test, and how long did it take versus the RTO?',
  'Are backups immutable or offline? Which credentials can delete them?',
  'What does the DR region share with production (identity, DNS, keys, CI/CD)?',
  'Which critical suppliers have you assessed for continuity, and how?',
  'Show the last test report and the status of every action from it.',
];

export default function BcpDrHandbook() {
  return (
    <div>
      <section id="bcdr-overview" className={CARD}>
        <h2 className={H2}>Business continuity and disaster recovery handbook</h2>
        <p className={P}>A practical guide to building, testing and evidencing BCP and DR, with a worked example at the end. For the standard itself see the <Link className="ui-link" to="/iso/22301">ISO 22301</Link> page. Infrastructure review checks for BC/DR are in the <Link className="ui-link" to="/knowledge?topic=infra-review">Infrastructure Review</Link> topic.</p>
        <Flow steps={['Policy and scope', 'Business impact analysis', 'Risk assessment', 'Strategies', 'Plans and runbooks', 'Test and exercise', 'Review and improve']} />
      </section>

      <section id="bcdr-terms" className={CARD}>
        <h2 className={H2}>BCP, DRP and related plans</h2>
        <Table head={['Plan', 'Purpose', 'Owned by']} rows={TERMS} />
        <p className={P}>Simple rule: BCP keeps the business working, DRP brings the technology back. An incident can trigger either or both.</p>
      </section>

      <section id="bcdr-bia" className={CARD}>
        <h2 className={H2}>Business impact analysis and recovery metrics</h2>
        <Flow steps={['List activities and products', 'Rate impact over time (financial, customer, legal, reputation)', 'Set MTPD', 'Derive RTO and RPO', 'Map dependencies (systems, people, sites, suppliers)', 'Tier the services']} />
        <Table head={['Metric', 'Meaning', 'Example']} rows={METRICS} />
        <Bullets items={['RTO must be less than MTPD, and RTO plus WRT should fit inside MTPD.', 'A system inherits the shortest RTO of any activity that depends on it.', 'Review the BIA yearly and after major change such as a new product, acquisition or cloud migration.']} />
      </section>

      <section id="bcdr-strategies" className={CARD}>
        <h2 className={H2}>DR strategies compared</h2>
        <Table head={['Strategy', 'Typical RTO', 'Typical RPO', 'Cost', 'Fits']} rows={STRATEGIES} />
        <Bullets items={['Pick the cheapest strategy that meets the RTO and RPO from the BIA.', 'Protect backups: immutable or offline copy, separate account and credentials, encryption.', 'Remove shared dependencies: identity, DNS, secrets, CI/CD and monitoring must work in the DR site.', 'Plan failback as carefully as failover.']} />
      </section>

      <section id="bcdr-plan" className={CARD}>
        <h2 className={H2}>What goes in the plan</h2>
        <Bullets items={['Scope, objectives and activation criteria (who can declare, on what triggers)', 'Roles, deputies and contact list or call tree', 'Recovery priorities and tiers from the BIA', 'Step-by-step runbooks per critical system with expected timings', 'Manual workarounds for the business while systems are down', 'Communication templates: staff, customers, regulators, status page', 'Supplier contacts and escalation routes', 'Stand-down, failback and post-incident review steps', 'Offline copy location so the plan is reachable during the outage']} />
        <Flow steps={['Detect and assess', 'Declare (crisis team)', 'Communicate', 'Invoke BCP workarounds', 'Execute DR runbooks', 'Validate data and service', 'Resume and fail back', 'Lessons learned']} />
      </section>

      <section id="bcdr-roles" className={CARD}>
        <h2 className={H2}>Roles</h2>
        <Table head={['Role', 'Responsibility']} rows={ROLES} />
      </section>

      <section id="bcdr-testing" className={CARD}>
        <h2 className={H2}>Testing and exercising</h2>
        <Table head={['Type', 'What happens', 'Suggested frequency']} rows={TESTS} />
        <Bullets items={['Record actual recovery time and data loss against RTO and RPO.', 'Use realistic scenarios: ransomware, cloud region loss, key person unavailable, supplier outage.', 'Every gap becomes a tracked action with owner and date.']} />
      </section>

      <section id="bcdr-evidence" className={CARD}>
        <h2 className={H2}>Audit evidence checklist</h2>
        <Bullets items={EVIDENCE} />
      </section>

      <section id="bcdr-mapping" className={CARD}>
        <h2 className={H2}>Framework mapping</h2>
        <Table head={['Framework', 'Where BC/DR sits']} rows={MAPPING} />
      </section>

      <section id="bcdr-example" className={CARD}>
        <h2 className={H2}>Worked example: a fictional payments platform</h2>
        <p className={P}><b>Setting.</b> A mid-size payments company runs a payments API, a merchant dashboard, a settlement batch and internal reporting, hosted in one cloud region with three availability zones.</p>
        <Table head={['Service', 'MTPD', 'RTO', 'RPO', 'Strategy chosen']} rows={[
          ['Payments API', '4 hours', '1 hour', '5 minutes', 'Warm standby in a second region, database replication'],
          ['Merchant dashboard', '24 hours', '8 hours', '1 hour', 'Pilot light'],
          ['Settlement batch', '1 business day', '6 hours', '15 minutes', 'Pilot light plus rerun from last checkpoint'],
          ['Internal reporting', '5 days', '72 hours', '24 hours', 'Backup and restore'],
        ]} />
        <p className={P}><b>Scenario.</b> At 10:00 the primary region suffers a major outage. Ransomware is ruled out by security within 20 minutes.</p>
        <Flow steps={['10:05 alert and triage', '10:20 crisis team declares DR', '10:25 status page and merchant notice', '10:30 promote replica database', '10:45 switch DNS to DR region', '10:55 smoke tests pass', '11:10 settlement checkpoint verified', 'Failback after region recovers']} />
        <Bullets items={['Result: payments API back in 50 minutes against a 1 hour RTO; 2 minutes of data in flight, reconciled from the processor log, within the 5 minute RPO.', 'BCP side: support used prepared customer scripts; finance ran manual exception checks for the settlement window.', 'Gap found: the DR region relied on the primary region secrets store. Action: replicate secrets, retest within 30 days.', 'Evidence filed: timeline, screenshots, achieved RTO/RPO, communications sent, action log, management review note.']} />
      </section>

      <section id="bcdr-pitfalls" className={CARD}>
        <h2 className={H2}>Common pitfalls</h2>
        <Bullets items={PITFALLS} />
      </section>

      <section id="bcdr-questions" className={CARD}>
        <h2 className={H2}>Questions to ask in an audit or vendor review</h2>
        <Bullets items={QUESTIONS} />
      </section>
    </div>
  );
}
