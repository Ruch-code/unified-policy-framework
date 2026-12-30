// Vulnerability advisory response: rules, status model, priority tiers, workflow, report format and a reusable
// AI prompt template. The method only; specific CVE data is supplied per run and must be verified against vendors.
import { useState } from 'react';

const CARD = 'rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 my-6 scroll-mt-24';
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
function Steps({ items }) {
  return (
    <ol className="my-2 space-y-1">
      {items.map((t, i) => (
        <li key={t}>
          <div className="rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-2 text-sm text-indigo-900 dark:text-indigo-100"><b>{String.fromCharCode(65 + i)}.</b> {t}</div>
          {i < items.length - 1 && <div aria-hidden="true" className="text-center text-gray-400 leading-none py-0.5">↓</div>}
        </li>
      ))}
    </ol>
  );
}

const RULES = [
  ['Never invent data', 'No guessed version, KB, advisory number, severity or indicator of compromise. If the source lacks it, write "NOT VERIFIED - check vendor".'],
  ['Fixed means same branch', 'A fix is the listed version or later in the same release branch. Never compare across branches; an unlisted branch is NOT VERIFIED, not safe.'],
  ['Distros backport fixes', 'Judge Linux packages by the distribution advisory or package changelog naming the CVE, not only by the upstream version number.'],
  ['Read-only by default', 'No patching, reboots, configuration changes, key rotation or isolation without named human approval, a backup and a rollback plan.'],
  ['No exploit code', 'Use version and configuration checks only.'],
  ['Patching does not remove an attacker', 'For exploited items that were exposed, preserve logs first, then run compromise checks.'],
  ['Cite advisories exactly', 'Quote a national CERT or vendor advisory only where it names the CVE. If it covers the product but not the CVE, say so. "Reference not confirmed" does not mean the advisory does not exist.'],
  ['Resolve source conflicts', 'Where two sources disagree on impact, affected builds or fixes, record both and confirm with the vendor before closing.'],
];
const STATUS = [
  ['AFFECTED', 'Version is in the affected range and the exposure condition is met.', 'Version output plus configuration showing the feature is on.'],
  ['NOT AFFECTED', 'Version affected but the condition is not met, or the product variant is out of scope.', 'Configuration showing the feature is off or absent.'],
  ['FIXED', 'Running version is at or above the fix in the same branch, or the distro package names the CVE.', 'Running version after restart, package changelog.'],
  ['NOT PRESENT', 'The product is not in the inventory.', 'Inventory query and its date.'],
  ['NOT VERIFIED', 'Data missing, branch not listed, or sources conflict.', 'What is missing and who will confirm it.'],
];
const PRIORITY = [
  ['P0', 'Exploited and internet-facing', 'Mitigate now, patch within 24 hours'],
  ['P1', 'Exploited and internal, or critical and internet-facing', '72 hours'],
  ['P2', 'Other critical or high', '7 days'],
  ['P3', 'Everything else', '30 days'],
];
const WORKFLOW = [
  'Normalise the inventory (host, owner, product, exact build, OS, internet-facing, enabled features, criticality, environment, end-of-life) and match each asset to each advisory. List missing fields as questions; do not guess.',
  'Set a status per asset with evidence: AFFECTED, NOT AFFECTED, FIXED, NOT PRESENT or NOT VERIFIED.',
  'Check the exposure condition as well as the version (for example a VPN portal enabled, HTTP/2 on, SAML in use, a dev server bound to all interfaces).',
  'Prioritise P0 to P3 (internal targets, not regulator deadlines).',
  'Give the fix, interim mitigation, restart or reboot need, and rollback.',
  'Run compromise checks where the vulnerability is exploited or exploitation was attempted, using preserved and off-box logs.',
  'Verify the running version after restart, then rescan.',
  'Log exceptions with reason, compensating control, owner and expiry date.',
  'If compromise is suspected: isolate with approval, preserve evidence and escalate. CERT-In directions of April 2022 require covered incidents to be reported within 6 hours of noticing; confirm applicability with compliance.',
];
const LESSONS = [
  ['Kernel updates', 'Several kernel flaws often land together. Target the highest fixed version in your branch that covers all of them, reboot, and confirm with uname -r; an installed package is not a running kernel.'],
  ['Runtimes and images', 'PHP, Node.js and Java fixes need every worker or process restarted and every container image rebuilt. Check runtimes embedded inside appliances and vendor products too.'],
  ['End-of-life branches', 'Where a branch has no fix (end of maintenance or support), the action is migration, with isolation or decommissioning in the meantime.'],
  ['Web servers after compromise risk', 'After patching exposed web servers: restart, check for web shells, then rotate machine keys and secrets. Rotation ends sessions and may make old encrypted data unreadable, so plan it.'],
  ['Edge appliances', 'For firewalls, VPN and load balancers, confirm the vulnerable feature is enabled, restrict management interfaces to admin networks, and rotate credentials if management was reachable from untrusted networks.'],
  ['Hardware-dependent flaws', 'Some flaws need a specific CPU feature or configuration; record that check (for example a CPU flag) as evidence for NOT AFFECTED.'],
  ['Attackers who wipe logs', 'For appliances where attackers gained root and cleared logs, triage using off-box logs such as the SIEM or syslog server.'],
];
const OUTPUT = [
  'Executive summary: counts by status and priority, top 10 actions.',
  'Full table, one row per advisory per asset match (or one NOT PRESENT row): Sr, CVE, Product, Asset, Installed, Required, Status, Exposure, Exploited, Priority, Action, Owner, Due, Advisory reference, Source, Evidence.',
  'Patch plan grouped by product, with reboot needs and change windows.',
  'Compromise-check results.',
  'Exceptions register.',
  'Unverified items and open questions.',
  'A completeness check confirming every advisory appears exactly once per asset match.',
];
const PROMPT = `ROLE
You are a vulnerability-management analyst for an organisation in India.
Assess our assets against the CVEs in DATA, end to end: exposure, priority,
fix, interim mitigation, compromise check, verification and compliance report.

RULES
1. Work from DATA (snapshot date: [date]). Links are for citation only.
   If online, check for newer vendor versions first.
2. Never invent a version, KB, advisory number, severity or IOC. If DATA lacks
   it, write "NOT VERIFIED - check vendor".
3. "Fixed" means the listed version OR LATER IN THE SAME BRANCH. Never compare
   across branches. An unlisted branch is "NOT VERIFIED", not safe.
4. Linux distributions backport fixes. Judge by distro package/advisory.
5. Read-only by default. No patching, reboot, configuration change, key rotation
   or isolation without named human approval, backup and rollback.
6. Do not run exploit code. Use version and configuration checks only.
7. A patch does not remove an attacker. Do compromise checks on any exploited
   item that was exposed, and preserve logs before patching.
8. Cite national CERT or vendor advisories only where they name the CVE.

INPUT
Hostname/IP, owner, product, exact version/build, OS, internet-facing Y/N,
enabled features, business criticality, environment, EOL status.
If a field is missing, list it as a question. Do not guess.

WORKFLOW
A. Normalise inventory and match to each Sr. No.
B. Status: AFFECTED / NOT AFFECTED / FIXED / NOT PRESENT / NOT VERIFIED, with evidence.
C. Check exposure condition as well as version.
D. Priority: P0 exploited + internet-facing (24 h); P1 exploited internal or
   critical internet-facing (72 h); P2 other critical/high (7 days); P3 rest (30 days).
E. Fix, interim mitigation, restart/reboot need, rollback.
F. Compromise check where DATA says EXPLOITED or ATTEMPTED.
G. Verify RUNNING version after restart, then rescan.
H. Exceptions: reason, compensating control, owner, expiry.
I. Suspected compromise: isolate with approval, preserve evidence, escalate;
   confirm CERT-In 6-hour reporting applicability with compliance.

OUTPUT
1. Executive summary. 2. Full table (Sr | CVE | Product | Asset | Installed |
Required | Status | Exposure | Exploited | Priority | Action | Owner | Due |
Advisory ref | Source | Evidence). 3. Patch plan by product. 4. Compromise
checks. 5. Exceptions. 6. Unverified items and questions. Confirm every Sr. No.
appears exactly once per asset match, or once as NOT PRESENT.

DATA
[Paste verified advisory data: Sr, CVE, product, affected range, fixed
versions per branch, exposure condition, exploitation status, interim
mitigation, hunt indicators, source links.]`;

export default function VulnResponsePlaybook() {
  const [copied, setCopied] = useState(false);
  const copy = () => { try { navigator.clipboard.writeText(PROMPT); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard unavailable */ } };
  return (
    <section id="vuln-response" className={CARD}>
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Responding to a batch of critical advisories: vulnerability response playbook</h2>
      <p className={P}>When a month brings dozens of critical CVEs across Windows, edge appliances, Linux, runtimes, databases and developer tools, a consistent method stops guesswork. This playbook sets the rules, statuses, priorities and report format, and ends with a reusable AI prompt. Specific CVE details change quickly; always take versions and fixes from the vendor advisory current on the day.</p>
      <h3 className={H3}>Ground rules</h3>
      <Table head={['Rule', 'What it means']} rows={RULES} />
      <h3 className={H3}>Status per asset</h3>
      <Table head={['Status', 'Meaning', 'Evidence']} rows={STATUS} />
      <h3 className={H3}>Priority tiers (suggested internal targets)</h3>
      <Table head={['Tier', 'When', 'Target']} rows={PRIORITY} />
      <h3 className={H3}>Workflow</h3>
      <Steps items={WORKFLOW} />
      <h3 className={H3}>Lessons that repeat across advisories</h3>
      <Table head={['Area', 'What to do']} rows={LESSONS} />
      <h3 className={H3}>Report format</h3>
      <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{OUTPUT.map((t) => <li key={t}>{t}</li>)}</ul>
      <h3 className={H3}>Reusable AI prompt</h3>
      <p className={P}>Paste verified advisory data into the DATA block and your asset inventory as input. Review every output against vendor advisories before acting.</p>
      <div className="mt-2 flex items-center gap-2">
        <button type="button" onClick={copy} className="px-3 py-1.5 rounded border text-xs font-semibold bg-indigo-600 text-white border-indigo-600">{copied ? 'Copied' : 'Copy prompt'}</button>
      </div>
      <pre className="mt-2 max-h-80 overflow-auto rounded-lg bg-gray-50 dark:bg-gray-900 p-3 text-xs text-gray-800 dark:text-gray-200 whitespace-pre-wrap">{PROMPT}</pre>
      <p className={`${P} mt-3`}>Mapping: ISO 27001 A.8.8 management of technical vulnerabilities, A.5.24 to A.5.28 incident management; SOC 2 CC7.1, CC7.4; CERT-In directions 2022.</p>
    </section>
  );
}
