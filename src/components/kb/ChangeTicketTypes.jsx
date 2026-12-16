// Engineering (application) change tickets vs infrastructure change tickets: how they differ,
// what each needs, and what an auditor samples.
const CARD = 'rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 my-6 scroll-mt-24';
const P = 'text-sm leading-relaxed text-gray-700 dark:text-gray-300';
const TH = 'text-left font-semibold px-3 py-2 text-gray-900 dark:text-white';
const TD = 'align-top px-3 py-2 text-gray-700 dark:text-gray-300';

const ROWS = [
  ['What changes', 'Application code, features, bug fixes, database schema migrations, feature flags, app configuration.', 'Servers, cloud resources, networks, firewalls and security groups, IAM, OS and database engine patches, DNS, certificates, Terraform or other infrastructure as code.'],
  ['Typical ticket', 'Jira story, bug or task linked to a pull request.', 'Change request (CR) in ITSM such as ServiceNow or Jira Service Management, or an infrastructure-as-code pull request.'],
  ['Raised by', 'Developers, product managers.', 'DevOps, SRE, cloud, network, DBA or IT teams.'],
  ['Approval', 'Peer code review on the pull request (not the author), product sign-off where needed.', 'Change advisory board (CAB) or change manager for normal changes; pre-approved for standard changes; post-approval for emergency.'],
  ['Testing', 'Unit, integration and regression tests in CI, QA or staging sign-off, security scans (SAST, dependency).', 'Test in a lower environment or plan review, Terraform plan output, maintenance window, pre-checks.'],
  ['Deployment path', 'CI/CD pipeline; developers should not push to production directly.', 'IaC pipeline, or manual execution by authorised admins in a change window.'],
  ['Rollback', 'Revert commit, redeploy previous build, turn off feature flag.', 'Documented back-out plan: restore config, snapshot, previous AMI or image, revert Terraform.'],
  ['Risk and impact', 'Usually limited to one service; customer-visible functional risk.', 'Can affect many services at once; outage, security exposure or data loss risk.'],
  ['Categories', 'Feature, bug fix, hotfix.', 'Standard (pre-approved, low risk, repeatable), normal (assessed and approved), emergency (fix now, approve and review after).'],
  ['Evidence for audit', 'Ticket, PR with reviewer approval, passing CI checks, deployment log, branch protection settings.', 'CR with risk rating, approver, schedule, implementation notes, back-out plan, closure and post-implementation review; CloudTrail or config history showing the change.'],
];
const AUDIT = [
  'Population: engineering changes come from the deployment log or merged PRs to the main branch; infrastructure changes from the ITSM change list plus IaC merges plus cloud audit logs.',
  'Completeness check: compare cloud audit log events (for example security group or database modifications) against approved CRs to find changes made outside the process.',
  'Segregation of duties: the author must not approve their own PR or CR, and should not be the only person able to deploy.',
  'Emergency changes: check they were approved retrospectively within the policy window and reviewed.',
  'Standard changes: check the pre-approved list exists, is reviewed, and the sampled change actually matches a listed type.',
  'Mapping: ISO 27001 A.8.32 change management, A.8.25 secure development life cycle, A.8.31 separation of environments; SOC 2 CC8.1.',
];

const POLICY_ROWS = [
  ['Purpose', 'Controls how any change reaches production safely: assessed, approved, tested, scheduled, reversible and recorded.', 'Defines how software is planned, designed, built, tested and released securely.', 'Keeps operating systems, software, firmware and images up to date so known vulnerabilities are fixed within set timelines.'],
  ['Scope', 'Applications, infrastructure, cloud, network, configuration, databases, SaaS settings.', 'Software the organisation builds or customises.', 'Servers, endpoints, network devices, databases, third-party software, containers and golden images.'],
  ['Trigger', 'Any planned or emergency modification.', 'A new feature, fix or product.', 'A vendor patch release or a vulnerability finding.'],
  ['Key contents', 'Change types (standard, normal, emergency), approvers or CAB, risk rating, maintenance windows, back-out plans, post-implementation review.', 'Security requirements, threat modelling, secure coding, code review, SAST, DAST and dependency scanning, environment separation, release criteria.', 'Asset inventory, patch sources, severity-based timelines (for example critical within 14 to 30 days), testing, deployment rings, exceptions, compliance reporting, golden image rebuild cycle.'],
  ['Owner', 'Change manager or IT operations.', 'Engineering leadership with application security.', 'IT operations, SRE or endpoint team, with security setting timelines.'],
  ['Evidence', 'Change tickets, approvals, back-out plans, audit log reconciliation.', 'Threat models, PR reviews, scan results, test reports, release notes.', 'Patch compliance reports, scan results before and after, image age report, exception register.'],
  ['Mapping', 'ISO 27001 A.8.32; SOC 2 CC8.1.', 'ISO 27001 A.8.25 to A.8.29, A.8.31, A.8.33; SOC 2 CC8.1; NIST SSDF.', 'ISO 27001 A.8.8, A.8.19, A.8.9; SOC 2 CC7.1; CIS Control 7; PCI DSS 6.3.3.'],
];
const GOLDEN = [
  'A golden image is a pre-approved, hardened template for building servers, virtual machines or containers: for example an AMI, a VM template or a base container image.',
  'It contains the approved OS version, latest patches, CIS benchmark hardening, required agents (EDR, logging, vulnerability scanner), and no default accounts or embedded secrets.',
  'Every new instance is launched from it, so systems start secure and identical instead of being configured by hand.',
  'It is a patch management method: instead of patching live servers, the image is rebuilt with the new patches and instances are replaced (immutable infrastructure).',
  'The image rebuild itself is a change and goes through change management, typically as a standard change.',
];
const GOLDEN_FLOW = ['Base OS from trusted source', 'Harden to CIS benchmark', 'Install agents', 'Scan for vulnerabilities', 'Approve and version', 'Publish to registry or AMI catalogue', 'Launch only from approved images', 'Rebuild on patch cycle and retire old versions'];
const GOLDEN_AUDIT = [
  'Image build is automated (for example Packer or EC2 Image Builder) and changes to it go through change management.',
  'Policy restricts launches to approved images (for example an allow-list or SCP or admission controller for containers).',
  'Image age: running instances are not on images older than the patch window.',
  'Vulnerability scan results for the current image, with no open critical findings.',
  'Mapping: ISO 27001 A.8.9 configuration management, A.8.8 technical vulnerabilities, A.8.19 software on operational systems; SOC 2 CC7.1, CC8.1; CIS Control 4.',
];

export default function ChangeTicketTypes() {
  return (
    <>
    <section id="change-ticket-types" className={CARD}>
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Engineering change tickets vs infrastructure change tickets</h2>
      <p className={P}>Both fall under one change management policy, but they travel through different tools and approvals, so auditors test them as separate populations.</p>
      <div className="overflow-x-auto -mx-1 my-3">
        <table className="min-w-full text-sm border-collapse">
          <thead className="bg-gray-50 dark:bg-gray-900/40"><tr><th className={TH}>Aspect</th><th className={TH}>Engineering (application) change</th><th className={TH}>Infrastructure change</th></tr></thead>
          <tbody>{ROWS.map((r) => <tr key={r[0]} className="border-t border-gray-100 dark:border-gray-700"><td className={TD}><b>{r[0]}</b></td><td className={TD}>{r[1]}</td><td className={TD}>{r[2]}</td></tr>)}</tbody>
        </table>
      </div>
      <p className={P}><b>Where it blurs:</b> infrastructure as code makes infrastructure changes look like engineering changes (a pull request with review). That is fine if the PR review and pipeline meet the infrastructure approval rules; console changes still need a CR.</p>
      <h3 className="font-semibold text-sm mt-3 mb-1 text-gray-900 dark:text-white">What auditors test</h3>
      <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{AUDIT.map((t) => <li key={t}>{t}</li>)}</ul>
    </section>
    <section id="change-vs-sdlc" className={CARD}>
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Change management vs SDLC vs patch management</h2>
      <p className={P}>The SDLC policy governs how software is built; the change management policy governs how any change, including that software, is released into production. Patch management decides what must be updated and by when. A code change is covered by SDLC up to the merge and change management at release; a patch is driven by patch management and deployed through change management (usually as a standard, pre-approved change).</p>
      <div className="overflow-x-auto -mx-1 my-3">
        <table className="min-w-full text-sm border-collapse">
          <thead className="bg-gray-50 dark:bg-gray-900/40"><tr><th className={TH}>Aspect</th><th className={TH}>Change management policy</th><th className={TH}>SDLC policy</th><th className={TH}>Patch management</th></tr></thead>
          <tbody>{POLICY_ROWS.map((r) => <tr key={r[0]} className="border-t border-gray-100 dark:border-gray-700"><td className={TD}><b>{r[0]}</b></td><td className={TD}>{r[1]}</td><td className={TD}>{r[2]}</td><td className={TD}>{r[3]}</td></tr>)}</tbody>
        </table>
      </div>
      <p className={P}><b>Common gap:</b> infrastructure and SaaS configuration changes fall outside the SDLC policy and are missed unless the change management policy covers them explicitly.</p>
    </section>
    <section id="golden-image" className={CARD}>
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Golden images in patch management</h2>
      <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{GOLDEN.map((t) => <li key={t}>{t}</li>)}</ul>
      <ol className="flex flex-col sm:flex-row sm:flex-wrap gap-2 my-3">{GOLDEN_FLOW.map((t, i) => <li key={t} className="text-xs sm:text-sm rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-2 text-indigo-900 dark:text-indigo-100"><b>{i + 1}.</b> {t}</li>)}</ol>
      <h3 className="font-semibold text-sm mt-3 mb-1 text-gray-900 dark:text-white">What auditors check</h3>
      <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{GOLDEN_AUDIT.map((t) => <li key={t}>{t}</li>)}</ul>
    </section>
    </>
  );
}
