// Network Security topic: intro, version upgrade checks and network interview questions.
import { Link } from 'react-router-dom';
import interviewData from '../../data/interview-roles.json';
import { buildDomainRoles } from '../../data/interviewDomains.js';

const NET = buildDomainRoles(interviewData.roles).find((d) => d.id === 'domain-network');
const NET_QS = NET ? [...NET.questions, ...NET.also] : [];

const CARD = 'rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 mb-6 scroll-mt-24';
const H2 = 'text-lg font-bold text-gray-900 dark:text-white mb-2';
const P = 'text-sm text-gray-700 dark:text-gray-300';
const th = 'p-2 text-left font-semibold text-gray-900 dark:text-white align-top';
const td = 'p-2 align-top text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700';

const UPGRADE = [
  ['Before', 'Release notes and security advisories', 'Confirms what the new version fixes, what changes in behaviour and any known issues.', 'Vendor release notes and advisory references in the change ticket'],
  ['Before', 'Support and end-of-life status', 'Avoids upgrading to a version that is about to lose support.', 'Vendor lifecycle page or support status'],
  ['Before', 'Compatibility', 'Hardware model, licences, modules and connected systems must support the new version.', 'Compatibility matrix check'],
  ['Before', 'Approved change', 'The upgrade goes through change management with risk, impact and a maintenance window agreed.', 'Approved change ticket and CAB record'],
  ['Before', 'Configuration backup', 'Lets you restore the exact running configuration if something breaks.', 'Backup file with date and device name'],
  ['Before', 'Verified image', 'The software comes from the vendor and has not been tampered with.', 'Hash or signature check output'],
  ['Before', 'Tested rollback plan', 'Says how and when you go back, and who decides.', 'Rollback steps in the ticket, lab or staging test result'],
  ['Before', 'High availability and access', 'Upgrade one node of a pair at a time and keep out-of-band access in case the device drops off the network.', 'HA upgrade sequence, console or out-of-band access confirmed'],
  ['Before', 'Stakeholder notice', 'Users and dependent teams know about any expected outage.', 'Notification email or calendar entry'],
  ['During', 'Follow the runbook', 'Reduces mistakes and keeps a record of each step.', 'Runbook with timestamps or session log'],
  ['After', 'Version confirmed', 'The device is running the intended version.', 'Show-version output'],
  ['After', 'Configuration unchanged', 'The upgrade has not silently changed or dropped settings.', 'Before and after configuration comparison'],
  ['After', 'Services working', 'Firewall rules, NAT, VPN tunnels, routing neighbours and HA sync all behave as before.', 'Test results and monitoring screenshots'],
  ['After', 'Authentication and logging', 'Admin login through TACACS+ or RADIUS still works and logs still reach the SIEM.', 'Successful admin login, recent log events in the SIEM'],
  ['After', 'Vulnerability rescan', 'Confirms the targeted vulnerabilities are closed and nothing new is exposed.', 'Rescan report'],
  ['After', 'Inventory and closure', 'Asset inventory or CMDB shows the new version and the change is closed with evidence.', 'CMDB record, closed ticket, post-implementation review if issues occurred'],
];

export function NetworkSecurityIntro() {
  return (
    <section className={CARD} id="network-security">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Network Security</h2>
      <p className={P}>Everything on network security in one place: firewall rule reviews and port tables, VPN and segmentation, device upgrades, the network audit checklist, networking fundamentals and interview questions. Linux servers and MySQL are covered in the <Link className="ui-link" to="/knowledge?topic=infra-review#linux-server-audit">Linux server audit</Link>. Cloud and legacy infrastructure is in the <Link className="ui-link" to="/knowledge?topic=cloud-testing">Cloud Control Testing Guide</Link>, and Cisco and Fortinet posture reviews are in <Link className="ui-link" to="/knowledge?topic=infra-consulting">Infrastructure Management Consulting</Link>.</p>
      <ul className={`mt-2 list-disc pl-5 space-y-0.5 ${P}`}>
        <li><a className="ui-link" href="#irp-firewall">Firewall rule review register and ports</a></li>
        <li><a className="ui-link" href="#irp-network-basics">VPN, allow-lists, ingress, egress and default deny</a></li>
        <li><a className="ui-link" href="#ns-version-upgrade">What to check in a version upgrade</a></li>
        <li><a className="ui-link" href="#ns-infrastructure">Switching, VPNs, device admin (TACACS+, RADIUS), DNS/DHCP, monitoring and cabling</a></li>
        <li><a className="ui-link" href="#irp-network-upgrade-case">Making the case to upgrade outdated network devices</a></li>
        <li><a className="ui-link" href="#infra-network-audit">Infrastructure and network security audit</a></li>
        <li><a className="ui-link" href="#ns-interview">Network security interview questions</a></li>
      </ul>
    </section>
  );
}

export function VersionUpgradeChecks() {
  return (
    <details open id="ns-version-upgrade" className={CARD}>
      <summary className="cursor-pointer list-none"><h2 className={`${H2} inline`}>What to check when there is a version upgrade</h2></summary>
      <p className={P}>Applies to firewalls, routers, switches, VPN gateways and other network devices, and works for most infrastructure software. An auditor will usually pick a sample of upgrades and ask for the evidence in the last column.</p>
      <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-label="Version upgrade checks">
        <table className="w-full text-sm" style={{ minWidth: 760 }}>
          <thead><tr>{['Stage', 'Check', 'Why it matters', 'Evidence'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{UPGRADE.map((r) => <tr key={r[1]}>{r.map((c, i) => <td key={i} className={`${td} ${i === 1 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className={`mt-2 ${P}`}><strong>Common findings:</strong> upgrade done outside the approved window, no configuration backup, rollback never tested, no post-upgrade rescan, and the inventory still showing the old version.</p>
    </details>
  );
}

export function NetworkInterviewQuestions() {
  return (
    <details id="ns-interview" className={CARD}>
      <summary className="cursor-pointer list-none"><h2 className={`${H2} inline`}>Network security interview questions</h2></summary>
      <p className={P}>Also listed under Network Security in the <Link className="ui-link" to="/#interview-prep">Interview Prep</Link> domain view.</p>
      <div className="mt-2 space-y-3">
        {NET_QS.map((x) => (
          <div key={x.q} className="rounded-lg border border-gray-200 dark:border-gray-700 p-3 break-words">
            <p className="font-semibold text-sm text-gray-900 dark:text-white">{x.q}</p>
            <p className={`mt-1 whitespace-pre-wrap ${P}`}>{x.a}</p>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Source: {x.set}</p>
          </div>
        ))}
      </div>
    </details>
  );
}
