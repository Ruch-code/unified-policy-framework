// A customer's annual third-party security assessment, walked through area by area: what the assessor asks,
// what a good answer and best practice look like, and what evidence to share safely. Generic, no company names.
import { Link } from 'react-router-dom';

const CARD = 'rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 mb-6 scroll-mt-24';
const P = 'text-sm leading-relaxed text-gray-700 dark:text-gray-300';
const H3 = 'font-semibold text-base mt-5 mb-1 text-gray-900 dark:text-white';
const TH = 'text-left font-semibold px-3 py-2 text-gray-900 dark:text-white';
const TD = 'align-top px-3 py-2 text-gray-700 dark:text-gray-300';

const AREAS = [
  { id: 'cw-api', title: 'API security', rows: [
    ['Which authentication do your APIs use?', 'OAuth 2.0 client credentials or another token scheme on top of the enterprise API, never username and password alone for machine access. Tokens (for example JWTs) are short-lived, signed, validated on every call and never exposed in URLs, logs or front-end code.', 'Gateway or identity provider config screenshot showing token type, expiry and validation; masked sample request header.'],
    ['Which API gateway or front door do you use?', 'Name the gateway or WAF in front of the APIs and what it enforces: TLS, authentication, IP allow-listing for partners, schema validation, rate limits.', 'Gateway configuration screenshot with secrets and internal hostnames masked.'],
    ['What rate limiting and throttling is in place? If 1 lakh customers hit the API, what happens?', 'State the limit per client and globally (requests or queries per second), what happens when it is exceeded (HTTP 429 with retry guidance), burst limits, and that load tests show the service holds at expected peak plus headroom. For legacy code without in-app limits, say limits are enforced at the WAF or gateway layer and name the plan to add application-level limits.', 'WAF or gateway rate-limit rule screenshot; latest load test summary with peak requests per second.'],
    ['How are flood and DDoS attacks handled?', 'Network and application layer DDoS protection from the cloud or CDN provider, WAF rate rules, auto-scaling with limits, and a runbook for attack response.', 'DDoS service configuration, WAF rules, incident runbook table of contents.'],
    ['Are partner IPs whitelisted for inbound and outbound traffic?', 'Inbound allow-lists for partner source IPs and published egress IPs for outbound calls; reviewed when partners change.', 'Allow-list screenshot with IPs partly masked; review record.'],
    ['When was the API last pentested?', 'Annual third-party API pentest covering the OWASP API Security Top 10, plus findings retested and closed.', 'Pentest executive summary or attestation letter under NDA; remediation status.'],
  ] },
  { id: 'cw-monitoring', title: 'Logging and monitoring', rows: [
    ['How is API traffic logged and monitored? Only at WAF level?', 'Logs at three layers: WAF or gateway (requests, blocks, rate-limit hits), application (caller, endpoint, status, latency, errors) and infrastructure. Application logs are stored and pushed to the SIEM along with the others, with alerts.', 'Architecture diagram of the log flow; SIEM screenshot showing the sources connected.'],
    ['How vigorous is real-time monitoring?', 'Name the alert rules: error and 4xx or 5xx spikes, authentication failures, rate limit breaches, unusual volume per client. Say who is on call and the response time.', 'Alert rule list, on-call rota extract, sample alert with its ticket.'],
    ['What happens when CPU, memory or request quota thresholds are crossed?', 'A capacity monitoring tool tracks CPU, memory, disk and request volume per service with thresholds that notify the operations team and trigger scaling.', 'Dashboard and threshold configuration screenshot; sample notification.'],
    ['What is captured in the logs?', 'Timestamp, source IP, client ID, user ID, endpoint, method, status code, latency and correlation ID. No passwords, tokens, card numbers or full personal data. Retention follows policy.', 'Masked sample log line; logging standard extract.'],
  ] },
  { id: 'cw-sdlc', title: 'Source code, CI/CD and SDLC', rows: [
    ['Where is code managed and who approves merges?', 'Git platform with protected main branch, work in feature branches, merge requests need approval from someone other than the author, and approvers are a defined group per repository.', 'Branch protection and approval rules screenshot for a sample repo.'],
    ['How is a change tracked from ticket to production?', 'Ticket records what changed, which branch, impacted services and microservices, database changes or data migration, and testing. It moves to QA, then the merge request is approved and merged, then deployed by the pipeline.', 'Sample ticket and merge request with customer details masked; change management policy.'],
    ['What runs in the pipeline?', 'Build, unit tests, SAST, dependency and container scanning, secret detection, then a deployment pipeline with restricted permissions. Name the scanners; built-in platform scanners are acceptable if findings are triaged and gated.', 'Pipeline definition screenshot showing scan stages; scan result for a recent release.'],
    ['Is SAST mandatory before production?', 'Yes: every change is scanned and the release is blocked on open critical or high findings unless an exception is approved.', 'Required check configuration; exception register.'],
    ['Can we see the SDLC policy?', 'Internal policies can be shown as a table of contents, an extract or on a screen share rather than sent in full.', 'Policy table of contents and approval page.'],
  ] },
  { id: 'cw-cloud', title: 'Cloud posture, encryption and backups', rows: [
    ['Which benchmark do you assess the cloud against?', 'CIS AWS Foundations Benchmark and AWS Foundational Security Best Practices through Security Hub or a CSPM tool, with a score trend and fix SLAs.', 'Security benchmarking assessment report or posture dashboard export.'],
    ['Do S3 buckets with critical data have MFA delete or equivalent protection?', 'Versioning on, and MFA delete or S3 Object Lock on buckets holding backups or logs, so data cannot be permanently deleted by one compromised credential.', 'Bucket versioning and Object Lock or MFA delete settings.'],
    ['How are keys managed?', 'KMS with customer managed keys, rotation enabled, key admins separate from key users, all key use logged.', 'Key list and rotation status screenshot.'],
    ['What are your backup and recovery policies?', 'Backup frequency and retention per system, encrypted and immutable copies, restore tests with results against RTO and RPO.', 'Backup policy, backup job report, last restore test record.'],
    ['Describe the active and passive sites for the services you provide.', 'State the primary site and the DR site(s) for each service, whether DR is active-active or active-passive, replication method and the last failover test result. Confirm the locations from the hosting register, not from memory.', 'Hosting and DR architecture diagram; DR drill report.'],
  ] },
  { id: 'cw-access', title: 'Tenant isolation, access and data exfiltration', rows: [
    ['Is the environment shared or dedicated, and how are tenants isolated?', 'Say which model applies to this customer under the contract and how isolation is enforced and tested.', 'Tenancy statement; isolation test results.'],
    ['Who has privileged access to the production account?', 'Named list of admins, access through SSO with MFA and just-in-time elevation, no shared accounts.', 'Privileged user list with names masked if needed; IAM or PAM configuration.'],
    ['Are access reviews done?', 'Quarterly reviews of privileged and production access with removals actioned.', 'Latest review sign-off and evidence of removals.'],
    ['Who can download or copy and paste customer data? How is exfiltration prevented?', 'Production data access limited to roles that need it; no bulk export without approval; DLP on endpoints and email; copy, paste and download disabled on virtual desktops or bastions used for production; USB blocked; alerts on large downloads.', 'DLP policy screenshot, VDI or bastion restrictions, sample alert.'],
  ] },
  { id: 'cw-vapt', title: 'Vulnerability and configuration assessment', rows: [
    ['How often are servers and databases assessed for vulnerabilities (VA)?', 'Infrastructure VAPT at a set frequency (for example twice a year) plus continuous scanning, with findings tracked to closure against SLAs.', 'Latest VAPT report or summary and closure status; reshare when the customer\'s cycle comes round.'],
    ['How are server and database configurations assessed (CA)?', 'Hardened golden images built to a benchmark, reviewed on a set cycle (for example quarterly), tested (internally or by an independent assessor) and deployed only after a clean report. This is part of patch management.', 'Configuration assessment report, golden image process document, image version history.'],
  ] },
];

const SHARING = [
  'Share configuration screenshots, not raw logs. Mask secrets, tokens, internal hostnames, IP addresses and other customers\' data.',
  'Logs are not shown live on a call; offer a masked extract or a screen share of the dashboard instead.',
  'Internal policies are shared as a table of contents, an extract or under NDA.',
  'Use a sample ticket that is not linked to any customer, with names masked.',
  'Keep a record of what was shared, with whom and when.',
  'Never claim a control that is not in place today; give the plan and date instead.',
];

export default function CustomerAssessmentWalkthrough() {
  return (
    <section id="ca-assessment-walkthrough" className={CARD}>
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Customer annual security assessment: questions, best practice answers and evidence</h2>
      <p className={P}>Regulated customers such as banks run an annual third-party security assessment of their vendors. Because their integrations run over APIs, API security and controls get the closest scrutiny. Below are the questions that typically come up on the call, grouped by area. Each one has what a strong answer covers and the evidence to share. Deeper guidance: <Link className="ui-link" to="/knowledge?topic=cicd">API security and SAST/DAST</Link>, <Link className="ui-link" to="/knowledge?topic=data-protection">AWS controls and CSPM</Link>, <Link className="ui-link" to="/knowledge?topic=change">change, SDLC and patch management</Link>, <Link className="ui-link" to="/knowledge?topic=bcp-dr">BCP and DR</Link>.</p>
      {AREAS.map((a) => (
        <div key={a.id} id={a.id} className="scroll-mt-24">
          <h3 className={H3}>{a.title}</h3>
          <div className="overflow-x-auto -mx-1 my-2">
            <table className="min-w-full text-sm border-collapse">
              <thead className="bg-gray-50 dark:bg-gray-900/40"><tr><th className={TH}>Assessor question</th><th className={TH}>Best practice answer</th><th className={TH}>Evidence to share</th></tr></thead>
              <tbody>{a.rows.map((r) => <tr key={r[0]} className="border-t border-gray-100 dark:border-gray-700"><td className={TD}><b>{r[0]}</b></td><td className={TD}>{r[1]}</td><td className={TD}>{r[2]}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      ))}
      <h3 className={H3}>Rules for sharing evidence safely</h3>
      <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{SHARING.map((t) => <li key={t}>{t}</li>)}</ul>
    </section>
  );
}
