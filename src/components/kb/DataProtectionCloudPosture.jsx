// Data states (at rest, in transit, in use), data purging and sanitisation, multi-tenant data protection,
// and cloud security posture management (CSPM). Links to deeper pages instead of repeating them.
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
          <span className="rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/30 px-3 py-2 text-emerald-900 dark:text-emerald-100"><b>{i + 1}.</b> {s}</span>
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

const STATES = [
  ['Data at rest', 'Stored on disks, databases, object storage, backups, laptops.', 'AES-256 storage and database encryption, key management (KMS or HSM), customer-managed keys where offered, access control, backup encryption.', 'Encryption settings per store, key rotation records, KMS access policy, backup encryption proof.'],
  ['Data in transit (also called data in motion)', 'Moving across networks: user to app, service to service, to suppliers, replication between regions.', 'TLS 1.2 or higher (1.3 preferred), HSTS, mTLS between services, VPN or private links, certificate management, no plaintext protocols.', 'TLS scan results, cipher configuration, certificate inventory and expiry tracking, network diagrams.'],
  ['Data in use', 'Being processed in memory by applications, analytics or AI models.', 'Least privilege, masking and tokenisation, confidential computing (secure enclaves), memory protection, privacy enhancing techniques.', 'Access reviews, masking configuration, enclave or confidential VM usage where claimed.'],
];
const PURGE = [
  ['Clear', 'Logical overwrite using normal commands so data cannot be recovered with standard tools.', 'Reuse inside the organisation.'],
  ['Purge', 'Techniques that defeat lab recovery: cryptographic erase, block erase, degaussing for magnetic media.', 'Media leaving organisational control, cloud volumes, end of contract.'],
  ['Destroy', 'Shred, disintegrate, pulverise or incinerate the media.', 'Highly sensitive data, failed drives that cannot be purged.'],
];
const PURGE_STEPS = ['Retention rule reached or contract ends', 'Identify all copies (primary, replicas, backups, logs, caches, sub-processors)', 'Approve deletion', 'Delete or crypto-shred', 'Let backups age out on schedule', 'Verify', 'Issue deletion or purging certificate'];
const PURGE_BULLETS = [
  'Method categories above follow NIST SP 800-88 media sanitisation guidance.',
  'In the cloud you cannot shred the provider disk, so cryptographic erasure (destroying the keys) plus the provider\'s own sanitisation attestation in its SOC 2 or ISO 27001 report is the usual evidence.',
  'Backups: state the backup retention period in the contract and confirm data expires from backups on that cycle.',
  'Sub-processors: require deletion confirmation from each one that held the data.',
  'A purging certificate should state data scope, systems, method, date, who performed it and who verified it.',
  'Map: ISO 27001 A.8.10 information deletion, A.7.14 secure disposal or reuse of equipment; ISO 27701 and privacy laws for erasure requests; SOC 2 C1.2 disposal of confidential information.',
];
const TENANT = [
  ['Pool (shared multi-tenant)', 'Shared app and database, rows tagged by tenant ID.', 'Tenant ID enforced at every query (row-level security), tests that one tenant cannot read another, per-tenant keys if offered.'],
  ['Bridge (shared app, separate schema or database)', 'One app layer, separate data stores per tenant.', 'Connection routing by tenant, separate credentials, per-tenant backups and deletion.'],
  ['Silo (dedicated)', 'Separate stack per customer, usually only when contracted.', 'Confirm it is in the contract, verify the deployment, patching parity with shared stack.'],
];
const CSPM_FLOW = ['Connect cloud accounts read-only', 'Build asset inventory', 'Check against benchmarks (CIS, provider best practice)', 'Prioritise by exposure and data sensitivity', 'Route to owners', 'Fix or accept risk', 'Prevent with policy as code', 'Report trend'];
const CSPM_CHECKS = [
  'Public storage buckets and snapshots',
  'Unencrypted volumes, databases or backups',
  'Security groups open to the internet on admin ports (22, 3389, database ports)',
  'Root or owner accounts without MFA, unused access keys, over-broad IAM roles',
  'Logging disabled (cloud audit trail, flow logs) or short retention',
  'Resources in unapproved regions, which matters for data localisation',
  'Missing tags for owner and data classification',
  'Drift from the approved infrastructure-as-code baseline',
];
const CSPM_RELATED = [
  ['CSPM', 'Cloud configuration and posture across accounts.'],
  ['CWPP', 'Protects workloads: VMs, containers, serverless at runtime.'],
  ['CIEM', 'Cloud identities and entitlements, finds excess permissions.'],
  ['DSPM', 'Finds and classifies sensitive data across cloud stores.'],
  ['CNAPP', 'Platform that combines the above with code and pipeline scanning.'],
];

export default function DataProtectionCloudPosture() {
  return (
    <div>
      <section id="dp-states" className={CARD}>
        <h2 className={H2}>Data at rest, in transit and in use</h2>
        <p className={P}>"In motion" and "in transit" mean the same thing. Auditors ask for each state separately, so evidence should be organised that way.</p>
        <Table head={['State', 'Where it lives', 'Key controls', 'Evidence']} rows={STATES} />
        <Bullets items={['Map: ISO 27001 A.8.24 use of cryptography, A.5.14 information transfer; SOC 2 CC6.1 and CC6.7; PCI DSS requirements 3 and 4.', 'Common gap: encryption on primary storage but not on backups, logs, exports or analytics copies.', 'Ask: who can use the keys, and is key use logged?']} />
        <p className={P}>More on data loss prevention by state in the <Link className="ui-link" to="/knowledge?topic=modern-security">Modern Security Topics</Link> area.</p>
      </section>

      <section id="dp-purging" className={CARD}>
        <h2 className={H2}>Data purging and sanitisation</h2>
        <Table head={['Level', 'What it means', 'Use when']} rows={PURGE} />
        <Flow steps={PURGE_STEPS} />
        <Bullets items={PURGE_BULLETS} />
      </section>

      <section id="dp-tenancy" className={CARD}>
        <h2 className={H2}>Multi-tenant data protection</h2>
        <Table head={['Model', 'How it works', 'What to check']} rows={TENANT} />
        <Bullets items={['Deletion and purging in a pooled model happen per tenant, so confirm the process removes only that tenant\'s rows and backups age out.', 'Per-tenant encryption keys make crypto-shredding of one tenant possible.', 'Pentests should include cross-tenant access attempts.']} />
        <p className={P}>Questions to ask Sales and engineering are in the <Link className="ui-link" to="/knowledge?topic=customer-assurance">Customer Assurance Handbook</Link>.</p>
      </section>

      <section id="dp-cspm" className={CARD}>
        <h2 className={H2}>Cloud security posture management (CSPM)</h2>
        <p className={P}>CSPM tools continuously scan cloud accounts for misconfiguration and compliance drift. They replace one-off manual cloud reviews with ongoing monitoring.</p>
        <Flow steps={CSPM_FLOW} />
        <h3 className="font-semibold text-sm mt-3 mb-1 text-gray-900 dark:text-white">Typical findings</h3>
        <Bullets items={CSPM_CHECKS} />
        <Table head={['Tool category', 'Focus']} rows={CSPM_RELATED} />
        <Bullets items={['Audit evidence: coverage list of connected accounts, benchmark used, finding trend, SLA for fixing critical findings, risk acceptances with expiry.', 'Map: ISO 27001 A.5.23 cloud services, A.8.9 configuration management, A.8.8 technical vulnerabilities; SOC 2 CC7.1.', 'Ask: are all accounts and subscriptions connected, including new ones created last month?']} />
      </section>
    </div>
  );
}
