import { sectionCls, h3Cls, leadCls } from './riskUtils.jsx';
import GrcAngle from '../kb/GrcAngle.jsx';

// End-to-end worked example: unpatched systems and ransomware, from risk statement to residual risk and register entry.
const P = 'text-sm text-navy-700 dark:text-text-dark-secondary';
const H4 = 'mt-5 mb-2 font-semibold text-navy-900 dark:text-text-dark-primary';
const Card = ({ title, children, tone = 'border-surface-200 dark:border-surface-dark-200' }) => (
  <div className={`rounded-xl border-2 ${tone} p-3 break-words`}>
    <p className="font-semibold text-navy-900 dark:text-text-dark-primary mb-1">{title}</p>
    <div className={P}>{children}</div>
  </div>
);
const Pairs = ({ rows }) => (
  <dl className="grid gap-2 sm:grid-cols-2">
    {rows.map(([k, v]) => <div key={k} className="rounded-lg border border-surface-200 dark:border-surface-dark-200 p-2.5 text-sm"><dt className="font-semibold text-navy-900 dark:text-text-dark-primary">{k}</dt><dd className="text-navy-700 dark:text-text-dark-secondary">{v}</dd></div>)}
  </dl>
);
const Ol = ({ items }) => <ol className={`list-decimal pl-5 space-y-1 ${P}`}>{items.map((x) => <li key={x}>{x}</li>)}</ol>;

export default function RansomwareWorkedExample() {
  return (
    <section id="ra-ransomware-example" className={`${sectionCls} scroll-mt-24`}>
      <h3 className={h3Cls}>Real-world example: ransomware through unpatched systems</h3>
      <p className={leadCls}>One risk taken from statement to residual score, showing how patching and EDR change likelihood and impact.</p>

      <h4 className={H4}>1. Risk statement</h4>
      <p className={P}>Because critical servers and laptops are not patched on time (cause), attackers could exploit a known vulnerability and deploy ransomware (event), encrypting systems and halting operations for several days at a cost of about $500K in downtime, recovery and lost revenue (consequence).</p>
      <div className="mt-2"><Pairs rows={[['Asset', 'File servers, ERP, endpoints'], ['Threat', 'Ransomware operators'], ['Vulnerability', 'Missing patches on internet-facing and internal systems'], ['Owner', 'Head of IT Operations']]} /></div>

      <h4 className={H4}>2. Inherent risk (before controls)</h4>
      <Pairs rows={[
        ['Likelihood: High (4 of 5)', 'Ransomware groups exploit known vulnerabilities within days of disclosure; patching currently runs more than 60 days behind.'],
        ['Impact: Severe (5 of 5)', 'About $500K: five days of downtime, incident response fees, overtime, lost sales and possible regulatory notification.'],
        ['Score: 20 of 25, Critical', 'Above risk appetite, so it must be treated.'],
        ['Response chosen', 'Treat (mitigate). Patching lowers likelihood; EDR lowers impact.'],
      ]} />

      <h4 className={H4}>3. How to apply the response</h4>
      <div className="grid gap-3 lg:grid-cols-2">
        <Card title="Patch management (reduces likelihood)" tone="border-sky-300 dark:border-sky-800">
          <Ol items={[
            'Know what you have: a complete asset inventory of servers, laptops, network devices and applications.',
            'Find what is missing: weekly vulnerability scans matched to the inventory.',
            'Prioritise by risk, not CVSS alone: anything on the CISA Known Exploited Vulnerabilities catalogue, internet-facing systems (VPNs, firewalls, email) and flaws used in ransomware campaigns go first.',
            'Set SLAs: critical internet-facing 24 to 72 hours; critical internal 7 to 14 days; high 30 days; medium 60 to 90 days.',
            'Test on a pilot group, then deploy automatically through the endpoint management tool, with a rollback plan.',
            'Exceptions: if a system cannot be patched, record a time-limited risk acceptance with compensating controls such as isolation, extra monitoring or virtual patching on the WAF or IPS.',
            'Verify by rescanning and report SLA compliance monthly.',
          ]} />
        </Card>
        <Card title="EDR (reduces impact)" tone="border-rose-300 dark:border-rose-800">
          <Ol items={[
            'Deploy the EDR agent to every endpoint and server through MDM or a deployment tool.',
            'Check coverage weekly against the asset inventory; a device without an agent is a blind spot.',
            'Run in prevention mode, not alert-only, with tamper protection on.',
            'Enable ransomware protections: behaviour detection (mass encryption, shadow copy deletion), automatic process kill and quarantine, and rollback where supported.',
            'Send alerts to the SOC or SIEM with a playbook: isolate the host automatically, then investigate.',
            'Test with a safe attack simulation and confirm detection, isolation and alerting work.',
          ]} />
        </Card>
      </div>
      <p className={`mt-3 ${P}`}><strong>Supporting controls:</strong> immutable or offline backups with restore tests, MFA on remote access and admin accounts, network segmentation, no daily use of admin rights, phishing awareness training, and a ransomware tabletop exercise in the incident response plan.</p>

      <h4 className={H4}>4. Residual risk (after controls)</h4>
      <Pairs rows={[
        ['Likelihood: 4 → 2', 'Known vulnerabilities are closed within SLA and EDR blocks known ransomware.'],
        ['Impact: 5 → 3', 'EDR isolates infected devices early and tested backups cut recovery from days to hours.'],
        ['Score: 20 → 6, Medium', 'Within appetite; the risk owner formally accepts the residual risk.'],
        ['Why not zero', 'Zero-day exploits and phishing remain, so backups and incident response stay in place.'],
      ]} />

      <h4 className={H4}>5. Register entry and monitoring</h4>
      <Pairs rows={[
        ['Risk ID', 'R-012'],
        ['Treatment', 'Patch management SLAs; EDR on all endpoints; immutable backups'],
        ['Target date', '90 days'],
        ['Key risk indicators', '% critical vulnerabilities past SLA; % devices with an active EDR agent; days since last successful restore test'],
        ['Review', 'Quarterly, and after any ransomware incident in the sector'],
        ['Evidence for auditors', 'Scan reports with SLA metrics, approved exceptions, EDR coverage report, a sample ransomware alert and how it was handled, backup restore results'],
      ]} />

      <GrcAngle>ISO 27001:2022 A.8.8 (technical vulnerabilities), A.8.7 (protection against malware), A.8.13 (backup), A.5.24 to A.5.26 (incident management); SOC 2 CC7.1 (vulnerability detection), CC6.8 (malicious software), CC7.3 and CC7.4 (incident response), A1.2 and A1.3 (recovery).</GrcAngle>
      <p className={`mt-3 ${P}`}><strong>One-line interview answer:</strong> Unpatched systems make ransomware likely and severe, a Critical 20 of 25. We treat it with risk-based patch SLAs to cut likelihood and EDR in prevention mode to cut impact, backed by immutable backups, bringing residual risk to Medium and within appetite, tracked by KRIs on patch SLA breaches and EDR coverage.</p>
    </section>
  );
}
