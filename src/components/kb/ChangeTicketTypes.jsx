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

export default function ChangeTicketTypes() {
  return (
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
  );
}
