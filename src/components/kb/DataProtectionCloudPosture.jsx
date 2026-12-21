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
        <tbody>{rows.map((r) => <tr key={r.join('|')} className="border-t border-gray-100 dark:border-gray-700">{r.map((c, i) => <td key={i} className={TD}>{i === 0 ? <b>{c}</b> : c}</td>)}</tr>)}</tbody>
      </table>

      <section id="dp-aws" className={CARD}>
        <h2 className={H2}>AWS controls: data stores, key management, logging and monitoring</h2>
        <p className={P}>What an auditor checks in AWS and the evidence to collect. Map references use ISO 27001:2022 Annex A and SOC 2 criteria.</p>
        <h3 className="font-semibold text-sm mt-3 mb-1 text-gray-900 dark:text-white">Databases and storage (RDS, S3, EBS, DynamoDB)</h3>
        <Table head={AWS_HEAD} rows={AWS_DATA} />
        <h3 className="font-semibold text-sm mt-3 mb-1 text-gray-900 dark:text-white">Key management (KMS, Secrets Manager)</h3>
        <Table head={AWS_HEAD} rows={AWS_KMS} />
        <h3 className="font-semibold text-sm mt-3 mb-1 text-gray-900 dark:text-white">Logging and monitoring</h3>
        <Table head={AWS_HEAD} rows={AWS_LOG} />
        <Flow steps={['CloudTrail and service logs', 'Central log archive account', 'GuardDuty and Security Hub findings', 'CloudWatch alarms or SIEM', 'Ticket to owner', 'Fix and evidence']} />
      </section>
      <section id="dp-aws" className={CARD}>
        <h2 className={H2}>AWS control baseline: RDS, KMS, logging and monitoring</h2>
        <p className={P}>Control, what to check, evidence and mapping kept in separate columns. Mappings show ISO 27001:2022 Annex A and SOC 2 criteria. Step-by-step CLI test procedures are in the <Link className="ui-link" to="/knowledge?topic=cloud-testing">Cloud Testing Guide</Link>.</p>
        {AWS.map((g) => (
          <div key={g.id} id={g.id} className="scroll-mt-24">
            <h3 className="font-semibold text-sm mt-4 mb-1 text-gray-900 dark:text-white">{g.area}</h3>
            <Table head={['Control', 'What good looks like', 'Evidence', 'Mapping']} rows={g.rows} />
          </div>
        ))}
        <Flow steps={['Organisation-wide CloudTrail and Config', 'GuardDuty and Security Hub on', 'Encrypt with customer managed keys', 'Lock down RDS and S3', 'Alarms to on-call', 'Review findings monthly']} />
      </section>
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


const AWS_HEAD = ['Service', 'Control', 'How to check (evidence)', 'Maps to'];
const AWS_DATA = [
  ['RDS and Aurora', 'Encryption at rest with KMS enabled at creation (cannot be switched on later for an existing instance; needs snapshot copy and restore)', 'Console or CLI describe-db-instances: StorageEncrypted true, KmsKeyId', 'ISO A.8.24, SOC 2 CC6.1'],
  ['RDS and Aurora', 'Not publicly accessible, in private subnets, security group limited to app tier', 'PubliclyAccessible false, subnet group, security group rules', 'ISO A.8.20, SOC 2 CC6.6'],
  ['RDS and Aurora', 'TLS enforced for connections', 'Parameter group: rds.force_ssl (PostgreSQL) or require_secure_transport (MySQL)', 'ISO A.8.24, SOC 2 CC6.7'],
  ['RDS and Aurora', 'Automated backups with retention set, Multi-AZ for production, deletion protection on', 'BackupRetentionPeriod, MultiAZ, DeletionProtection values; restore test record', 'ISO A.8.13, A.8.14, SOC 2 A1.2'],
  ['RDS and Aurora', 'IAM database authentication or secrets in Secrets Manager with rotation; no shared master password use', 'Secrets Manager rotation config, DB user list', 'ISO A.5.17, A.8.5'],
  ['RDS and Aurora', 'Snapshots encrypted and not shared publicly', 'Snapshot attributes: restore not set to all', 'ISO A.8.12'],
  ['S3', 'Block Public Access on at account and bucket level', 'Account and bucket BPA settings', 'ISO A.8.3, SOC 2 CC6.1'],
  ['S3', 'Default encryption (SSE-S3 is default for new objects; SSE-KMS where key control is needed), bucket policy denying non-TLS', 'Bucket encryption config, aws:SecureTransport deny statement', 'ISO A.8.24'],
  ['S3', 'Versioning, Object Lock for backups, lifecycle rules for retention and deletion', 'Versioning, Object Lock and lifecycle configuration', 'ISO A.8.10, A.8.13'],
  ['EBS and DynamoDB', 'EBS encryption by default for the region; DynamoDB encrypted (always on) with point-in-time recovery', 'EC2 setting EBS encryption by default, PITR status', 'ISO A.8.24, A.8.13'],
];
const AWS_KMS = [
  ['KMS', 'Customer managed keys for sensitive data, with automatic rotation enabled', 'Key list, KeyRotationEnabled true', 'ISO A.8.24, SOC 2 CC6.1'],
  ['KMS', 'Key policies separate key administrators from key users; no wildcard principals', 'Key policy review record', 'ISO A.5.15, A.8.2'],
  ['KMS', 'Scheduled key deletion alerts (waiting period 7 to 30 days) and approval before deletion', 'EventBridge or CloudWatch alarm on ScheduleKeyDeletion', 'ISO A.8.24'],
  ['KMS', 'Key use logged and reviewed in CloudTrail', 'CloudTrail events for Decrypt and GenerateDataKey', 'ISO A.8.15'],
  ['Secrets Manager and Certificate Manager', 'Secrets rotated, no secrets in code or environment files; certificates tracked for expiry', 'Rotation schedule, ACM expiry alarms', 'ISO A.5.17, A.8.24'],
  ['Crypto-shredding', 'Per-tenant or per-dataset keys allow deletion by destroying the key', 'Key design document, deletion record', 'ISO A.8.10'],
];
const AWS_LOG = [
  ['CloudTrail', 'Organisation trail, all regions, management events on, log file validation on, logs encrypted with KMS', 'Trail config: IsMultiRegionTrail, LogFileValidationEnabled, KmsKeyId', 'ISO A.8.15, SOC 2 CC7.2'],
  ['CloudTrail logs', 'Stored in a separate log archive account, S3 Object Lock or restricted delete, retention meets policy', 'Bucket policy, Object Lock, lifecycle', 'ISO A.8.15'],
  ['CloudWatch', 'Alarms for root login, IAM policy changes, security group changes, failed console logins, KMS key disable', 'Metric filters and alarms list', 'ISO A.8.16, SOC 2 CC7.2'],
  ['GuardDuty', 'Enabled in all accounts and regions, findings routed to the response process', 'Detector status per region, sample finding ticket', 'ISO A.8.16, SOC 2 CC7.3'],
  ['Security Hub and AWS Config', 'Security Hub with a benchmark standard (CIS or AWS Foundational Security Best Practices); Config recorder on all resources', 'Standards enabled, compliance score trend, Config rules', 'ISO A.8.9, SOC 2 CC7.1'],
  ['VPC Flow Logs and service logs', 'Flow logs on production VPCs; RDS, load balancer and WAF logs enabled', 'Flow log configuration, log group retention', 'ISO A.8.15, A.8.20'],
  ['IAM Access Analyzer and IAM', 'External access findings reviewed; root MFA, no root access keys, SSO for people', 'Analyzer findings, credential report', 'ISO A.5.18, A.8.5'],
];

const AWS = [
  { area: 'Amazon RDS and Aurora (databases)', id: 'aws-rds', rows: [
    ['Encryption at rest', 'Storage encrypted with a KMS key; snapshots and read replicas inherit it. Encryption can only be set at creation, so an unencrypted instance needs a snapshot copy with encryption and a restore.', 'StorageEncrypted true for every instance', 'A.8.24, CC6.1'],
    ['Encryption in transit', 'Force TLS: rds.force_ssl (PostgreSQL) or require_secure_transport (MySQL) in the parameter group.', 'Parameter group values', 'A.5.14, CC6.7'],
    ['No public access', 'PubliclyAccessible false, private subnets, security group allows only the app tier.', 'Instance settings and security group rules', 'A.8.20, CC6.6'],
    ['Authentication', 'Master password in Secrets Manager with rotation; IAM database authentication where supported; no shared app accounts.', 'Secrets Manager rotation config, DB user list', 'A.5.17, A.8.5, CC6.1'],
    ['Backups and resilience', 'Automated backups with retention set to policy, Multi-AZ for production, deletion protection on, cross-region snapshot copy or AWS Backup for DR.', 'BackupRetentionPeriod, MultiAZ, DeletionProtection, restore test record', 'A.8.13, A.8.14, A1.2'],
    ['Snapshots', 'Snapshots never public and shared only with approved accounts; snapshot encryption checked.', 'Snapshot attributes', 'A.8.12, C1.1'],
    ['Logging and patching', 'Database logs exported to CloudWatch Logs; minor version auto-upgrade or a patch window; Performance Insights encrypted.', 'Log export settings, maintenance window, engine versions', 'A.8.15, A.8.8, CC7.1'],
  ] },
  { area: 'AWS KMS and secrets (key management)', id: 'aws-kms', rows: [
    ['Customer managed keys', 'Use customer managed keys for sensitive data so key policy and rotation are under your control.', 'Key list with key manager CUSTOMER', 'A.8.24'],
    ['Rotation', 'Automatic rotation enabled for symmetric customer managed keys (yearly by default; the period can be configured).', 'Rotation status per key', 'A.8.24, CC6.1'],
    ['Key policy and separation of duties', 'Key administrators are not key users; no wildcard principals; grants reviewed.', 'Key policies, grant list', 'A.5.15, A.8.2'],
    ['Deletion safeguards', 'Scheduled deletion uses a waiting period (7 to 30 days) and raises an alert; prefer disabling before deleting.', 'CloudWatch alarm on ScheduleKeyDeletion', 'A.8.24'],
    ['Key usage logging', 'Every KMS API call is recorded in CloudTrail.', 'CloudTrail events for Decrypt, GenerateDataKey', 'A.8.15'],
    ['Secrets', 'Secrets Manager or Parameter Store SecureString, rotation on, no secrets in code or environment files.', 'Rotation config, secret scanning results', 'A.5.17, A.8.4'],
    ['Crypto-shredding', 'Destroying a tenant or dataset key makes its data unreadable, which supports purging.', 'Key deletion record, purge certificate', 'A.8.10'],
  ] },
  { area: 'Logging and monitoring', id: 'aws-logging', rows: [
    ['CloudTrail', 'Organisation trail in all regions, management events on, S3 data events for sensitive buckets, log file validation on, KMS encrypted.', 'Trail configuration, validation output', 'A.8.15, CC7.2'],
    ['Log protection', 'Logs in a separate log archive account; S3 Object Lock or restrictive bucket policy; retention set to policy.', 'Bucket policy, Object Lock, lifecycle rules', 'A.8.15, CC7.2'],
    ['AWS Config', 'Recorder on in every region, conformance packs or rules for the baseline, aggregator in the security account.', 'Recorder status, compliance dashboard', 'A.8.9, CC7.1'],
    ['GuardDuty', 'Enabled organisation-wide in all regions, with protection plans for S3, EKS, RDS and malware where relevant.', 'Detector status, finding handling tickets', 'A.8.16, CC7.2'],
    ['Security Hub', 'Aggregates findings; enable the AWS Foundational Security Best Practices and CIS benchmark standards. This is AWS\'s native CSPM view.', 'Security score trend, open critical findings', 'A.8.8, CC7.1'],
    ['CloudWatch alarms', 'Alarms for root login, IAM policy changes, security group changes, CloudTrail stopped, KMS key deletion, console login failures.', 'Alarm list and notification targets', 'A.8.16, CC7.2'],
    ['Network logs', 'VPC Flow Logs on production VPCs, load balancer access logs, WAF logs.', 'Flow log configuration', 'A.8.16, A.8.20'],
    ['Response', 'Findings routed to a ticket or SIEM with severity-based SLAs; Detective or Athena for investigation.', 'Sample findings with closure evidence', 'A.5.26, CC7.4'],
  ] },
  { area: 'Other core AWS controls', id: 'aws-core', rows: [
    ['IAM and accounts', 'AWS Organizations with SCPs, IAM Identity Center with SSO and MFA, no root access keys, root MFA, IAM Access Analyzer.', 'Credential report, SCPs, Access Analyzer findings', 'A.5.15, A.8.2, A.8.5, CC6.1'],
    ['S3', 'Block Public Access at account level, default encryption, versioning, TLS-only bucket policy, Macie for sensitive data discovery.', 'Account BPA setting, bucket policies, Macie results', 'A.8.12, A.8.24, CC6.1'],
    ['EBS and backups', 'EBS encryption by default per region; AWS Backup plans with vault lock for immutable copies.', 'Region setting, backup plans, vault lock', 'A.8.13, A1.2'],
    ['Network', 'No 0.0.0.0/0 on admin ports, VPC endpoints for AWS services, WAF and Shield on public endpoints.', 'Security group review, WAF association', 'A.8.20, A.8.22, CC6.6'],
    ['Vulnerability management', 'Amazon Inspector for EC2, ECR images and Lambda; patching via Systems Manager.', 'Inspector findings and SLA', 'A.8.8, CC7.1'],
    ['Region control', 'SCP denying unapproved regions, which supports data localisation commitments.', 'SCP text', 'A.5.34'],
  ] },
];

const DLP_EVIDENCE = [
  ['Configuration review', 'Screenshots or exports of DLP rules showing what is blocked (USB, personal cloud uploads, external email of sensitive data) and that rules are in block mode, not only monitor.'],
  ['Operating evidence for the period', 'Sample of DLP blocks and alerts with who was alerted, the ticket raised, and how it was investigated and closed. A rule that never fired in a year raises questions.'],
  ['Re-performance', 'A controlled test, live or recorded: copy a dummy file with test card or ID numbers to USB, or email it to a personal address, and show the block, the alert and the ticket.'],
  ['Coverage', 'Devices and users covered by each policy compared with the full device and user inventory.'],
];
const DLP_LAYERS = [
  ['Identity and device directory (for example JumpCloud)', 'Single source of users and groups; SSO into Google Workspace and other apps; MFA; device management for Mac, Windows and Linux; device trust so only managed devices can sign in; device policies such as disk encryption, screen lock and, where supported, restricting removable storage.', 'Users can only reach company data from managed, compliant devices, and leavers lose access everywhere at once.', 'Directory user list vs HR, SSO and MFA policy, device compliance report, device trust or conditional access policy, policy assignment per device group.'],
  ['Endpoint DLP (for example CrowdStrike Falcon data protection)', 'Agent on each laptop that sees files leaving the device: USB and removable media, uploads to unapproved websites or personal cloud, and can monitor or block them.', 'Stops copying to USB or personal storage even when the data never touches email or Drive.', 'Policy settings in block mode, sensor coverage vs device inventory, event exports, alert routing to SIEM or tickets.'],
  ['Cloud and email DLP (Google Workspace)', 'DLP rules on Gmail, Drive and Chat, sharing restrictions, download and copy limits, Takeout and auto-forward blocked, Context-Aware Access, Alert Center.', 'Stops sensitive data leaving through email, external sharing or exports.', 'Rule configuration, Alert Center alerts, sharing settings, audit log samples.'],
  ['SIEM or ticketing', 'Receives alerts from all three layers with an owner and response time.', 'One place to show the auditor that alerts are acted on.', 'Alert to ticket samples with closure.'],
];
const DLP_FLOW = ['User signs in through the directory (SSO and MFA)', 'Device trust confirms a managed, compliant laptop', 'Google Workspace DLP checks email, Drive and Chat', 'Endpoint DLP checks USB, uploads and local copies', 'Blocks and alerts go to SIEM or ticket queue', 'Owner investigates and closes', 'Quarterly controlled test kept as evidence'];
const GWS = [
  ['DLP rules for Gmail, Drive and Chat', 'Detect national IDs, card numbers or custom keywords; block, warn or quarantine; raise an alert.', 'Security > Access and data control > Data protection', 'Rule config, Alert Center alerts, rule hit logs'],
  ['Drive sharing settings', 'Restrict external sharing, allow trusted domains only, warn before sharing outside.', 'Apps > Google Workspace > Drive and Docs > Sharing settings', 'Settings screenshot, external sharing report'],
  ['Download, print and copy restrictions', 'Stop viewers and commenters downloading, printing or copying sensitive files.', 'Per file or shared drive, or through labels and DLP', 'Shared drive settings, label rules'],
  ['Google Takeout', 'Stop users exporting their whole mailbox and Drive.', 'Account > Takeout', 'Setting screenshot'],
  ['Gmail auto-forwarding', 'Block automatic forwarding to external addresses.', 'Apps > Gmail > End user access', 'Setting screenshot'],
  ['Context-Aware Access', 'Allow access only from managed devices or approved locations.', 'Security > Access and data control > Context-Aware Access', 'Access level policies'],
  ['Endpoint and mobile management', 'Require management for phones and laptops; block or wipe unmanaged devices.', 'Devices > Mobile and endpoints', 'Device compliance report'],
  ['Third-party app access', 'Block unapproved apps requesting Gmail or Drive access.', 'Security > Access and data control > API controls', 'App allow-list'],
  ['Alert Center and audit logs', 'Alerts for DLP hits, unusual downloads and sharing; logs for investigation.', 'Security > Alert Center; Reporting > Audit and investigation', 'Sample alerts with tickets, retention setting'],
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

      <section id="dp-dlp" className={CARD}>
        <h2 className={H2}>Data loss prevention: endpoint, Google Workspace and identity</h2>
        <p className={P}>Exfiltration controls only count in an audit if they block, alert and are acted on. This section covers how the identity directory, endpoint DLP and Google Workspace fit together, and the evidence auditors expect.</p>
        <h3 className="font-semibold text-sm mt-3 mb-1 text-gray-900 dark:text-white">How auditors test DLP</h3>
        <Table head={['Test', 'What they look for']} rows={DLP_EVIDENCE} />
        <h3 className="font-semibold text-sm mt-3 mb-1 text-gray-900 dark:text-white">How the layers connect</h3>
        <Flow steps={DLP_FLOW} />
        <Table head={['Layer', 'What it does', 'Why it matters', 'Evidence']} rows={DLP_LAYERS} />
        <Bullets items={[
          'The directory is the foundation: if the identity tool provisions users into Google Workspace and enforces device trust, then disabling a leaver in one place cuts access to email, Drive and every SSO app.',
          'Device trust links identity and endpoint: only devices enrolled in management (and ideally running the endpoint DLP agent) can sign in.',
          'Endpoint DLP and Workspace DLP cover different exits: the endpoint agent sees USB and browser uploads, Workspace sees email, sharing and exports. Neither covers the other.',
          'Feature availability depends on the product edition and licence; confirm in each admin console before promising a control.',
        ]} />
        <h3 className="font-semibold text-sm mt-3 mb-1 text-gray-900 dark:text-white">Google Workspace controls</h3>
        <Table head={['Control', 'What it does', 'Admin console location', 'Evidence']} rows={GWS} />
        <h3 className="font-semibold text-sm mt-3 mb-1 text-gray-900 dark:text-white">Rolling it out</h3>
        <Bullets items={[
          'Run new rules in warn or audit mode for a few weeks to tune false positives, then switch to block.',
          'Route alerts from every layer to one SIEM or ticket queue with a named owner and response time.',
          'Run a controlled test each quarter and keep the evidence.',
          'Mapping: ISO 27001 A.8.12 data leakage prevention, A.8.1 user endpoint devices, A.5.15 access control; SOC 2 CC6.1, CC6.7.',
        ]} />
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

      <section id="dp-aws" className={CARD}>
        <h2 className={H2}>AWS controls: data stores, key management, logging and monitoring</h2>
        <p className={P}>What an auditor checks in AWS and the evidence to collect. Map references use ISO 27001:2022 Annex A and SOC 2 criteria.</p>
        <h3 className="font-semibold text-sm mt-3 mb-1 text-gray-900 dark:text-white">Databases and storage (RDS, S3, EBS, DynamoDB)</h3>
        <Table head={AWS_HEAD} rows={AWS_DATA} />
        <h3 className="font-semibold text-sm mt-3 mb-1 text-gray-900 dark:text-white">Key management (KMS, Secrets Manager)</h3>
        <Table head={AWS_HEAD} rows={AWS_KMS} />
        <h3 className="font-semibold text-sm mt-3 mb-1 text-gray-900 dark:text-white">Logging and monitoring</h3>
        <Table head={AWS_HEAD} rows={AWS_LOG} />
        <Flow steps={['CloudTrail and service logs', 'Central log archive account', 'GuardDuty and Security Hub findings', 'CloudWatch alarms or SIEM', 'Ticket to owner', 'Fix and evidence']} />
      </section>
    </div>
  );
}
