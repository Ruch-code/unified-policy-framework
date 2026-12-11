// How GRC and audit can work with a DevOps or platform team that builds Kubernetes automation, security automation and CI/CD pipelines.
const ROWS = [
  [
    'Kubernetes automation for deployment validation, rollbacks and resource management',
    'Unapproved changes reaching production; rollbacks that skip change records; over-privileged service accounts; containers without resource limits causing outages.',
    'Agree that the validation gates (image scanning, policy checks such as OPA Gatekeeper or Kyverno, required approvals) are the change control, and document them once. Ask for rollbacks to create a change record automatically. Review RBAC and namespace access with the team each quarter.',
    'SOC 2 CC8.1 change management, CC7.5 recovery; ISO 27001 A.8.32 change management, A.8.9 configuration management, A.8.6 capacity management',
    'Admission policy definitions, deployment logs showing failed gates, rollback events linked to tickets, RBAC export, resource quota settings',
  ],
  [
    'Security automation that cut manual investigation effort by 90%',
    'Alerts closed by automation with no human check; playbook logic never reviewed; evidence of investigation lost when the tool closes a case.',
    'Map each automated playbook to the incident response procedure and agree which severities still need a human decision. Ask that every automated action is logged with the alert, the action and the outcome. Sample automated closures each quarter to confirm they were correct, and reuse the time saved for threat hunting or control testing.',
    'SOC 2 CC7.2 and CC7.3 monitoring and evaluation of events, CC7.4 incident response; ISO 27001 A.5.25 assessment of events, A.5.26 incident response, A.8.16 monitoring',
    'Playbook inventory with owners and review dates, SOAR or SIEM case logs, sample of automated closures with reviewer sign-off, metrics on alert volume and response time',
  ],
  [
    'CI/CD pipelines that cut deployment time',
    'Speed achieved by removing reviews; developers able to push straight to production; secrets in pipeline configuration; pipeline changes themselves not controlled.',
    'Build controls into the pipeline instead of adding manual steps: branch protection with peer review, separation between who writes and who approves, SAST and dependency scans as required checks, secrets in a vault. Treat the pipeline configuration as code that also goes through review.',
    'SOC 2 CC8.1 change management, CC6.1 logical access; ISO 27001 A.8.25 to A.8.29 secure development and testing, A.8.4 access to source code',
    'Branch protection settings, pull request samples with approver different from author, pipeline run logs with scan results, list of who can deploy to production',
  ],
  [
    'Cloud infrastructure creation and migration on AWS',
    'Data moved without classification; old environment left running with live data; landing zone built without guardrails; cost and ownership unclear.',
    'Join the migration plan early: agree the data inventory and classification, set landing zone guardrails (organisation policies, logging, encryption by default), and plan decommissioning of the old environment with data deletion evidence.',
    'SOC 2 CC6.1, CC8.1, CC9.1; ISO 27001 A.5.23 cloud services, A.8.32 change management, A.8.10 information deletion',
    'Migration plan and sign-off, landing zone guardrail configuration, cutover change ticket, decommissioning and deletion records',
  ],
  [
    'Highly available clusters (EKS, RDS, MSK for Kafka, DocumentDB for MongoDB, OpenSearch, formerly Amazon Elasticsearch Service)',
    'Availability claims not tested; backups not restorable; clusters exposed publicly; default credentials or no encryption.',
    'Map the design (multi-AZ, replicas, automated backups) to availability and continuity commitments, and ask for failover and restore tests on a schedule rather than redesigning the clusters.',
    'SOC 2 A1.2 recovery, CC6.1; ISO 27001 A.8.14 redundancy, A.8.13 backup, A.5.30 ICT readiness for business continuity',
    'Architecture diagram, multi-AZ and encryption settings, backup configuration, failover and restore test results',
  ],
  [
    'Monitoring and logging stack (CloudWatch, Grafana, Prometheus, ELK, Loki)',
    'Dashboards built for performance but not security; logs kept too briefly; alerts with no owner; personal data in logs.',
    'Agree which security events must be logged and alerted, retention that meets policy and law, and who responds. Reuse the same dashboards as evidence of monitoring instead of separate screenshots.',
    'SOC 2 CC7.2, CC7.3; ISO 27001 A.8.15 logging, A.8.16 monitoring, A.8.17 clock synchronisation',
    'Log source list, retention settings, alert rules with owners, sample alert tickets',
  ],
  [
    'Containers and staging environments on private cloud (for example Docker on Nutanix)',
    'Staging built from unscanned images; production data copied into staging; staging reachable from the internet; drift from production configuration.',
    'Ask for a hardened base image, image scanning before use, masked or synthetic test data, and network separation between staging and production.',
    'SOC 2 CC8.1, CC6.6; ISO 27001 A.8.31 separation of environments, A.8.33 test information, A.8.9 configuration management',
    'Base image and scan results, data masking procedure, network diagram showing separation',
  ],
];

const TALK = [
  'Start from what the team already built. Automated gates and logs usually give better audit evidence than screenshots and spreadsheets.',
  'Agree the control wording with engineers, so the control describes how the pipeline really works rather than a manual process nobody follows.',
  'Ask for evidence to be produced by the system (exports, logs, API queries) so audits do not interrupt the team.',
  'Bring risk context back to them: which findings auditors raise most often, and which automation would close them.',
  'Measure together. Deployment frequency, failed change rate, rollback rate and mean time to respond are both engineering metrics and control evidence.',
];

const th = 'p-2 text-left font-semibold text-gray-900 dark:text-white align-top';
const td = 'p-2 align-top text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700';

export default function DevOpsGrcCollaboration() {
  return (
    <details id="devops-grc-collaboration" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
      <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">Working with DevOps and platform teams: a GRC and audit view</summary>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">How GRC can partner with DevOps and platform teams that migrate to the cloud, run highly available clusters and monitoring, and build Kubernetes automation, security automation and fast CI/CD pipelines, so the automation also serves as control evidence instead of being slowed down by manual steps.</p>
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="DevOps and GRC collaboration">
        <table className="w-full text-sm" style={{ minWidth: 980 }}>
          <thead><tr>{['What the team built', 'Risks GRC looks for', 'How GRC collaborates', 'Controls it supports', 'Evidence to ask for'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{ROWS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${td} ${i === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <h3 className="mt-4 mb-1 font-semibold text-gray-900 dark:text-white">Ways of working</h3>
      <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{TALK.map((t) => <li key={t}>{t}</li>)}</ul>
      <h3 className="mt-4 mb-1 font-semibold text-gray-900 dark:text-white">How to say it in an interview</h3>
      <p className="text-sm text-gray-700 dark:text-gray-300">"I would not add manual approvals on top of automation that already works. I would sit with the platform team, map their deployment gates, rollback logging and security playbooks to the change management and incident response controls, and agree which system outputs we use as evidence. Where there is a gap, such as automated alert closures with no human review, I would propose a light sampling check rather than a new process. That keeps their speed and gives auditors evidence they trust."</p>
    </details>
  );
}
