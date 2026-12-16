// API security in depth (OWASP API Security Top 10 2023, controls, testing, audit evidence) and
// running SAST and DAST as a programme. The SAST/DAST/IAST comparison itself lives in CicdPipelineSecurity.
const CARD = 'rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 my-6 scroll-mt-24';
const P = 'text-sm leading-relaxed text-gray-700 dark:text-gray-300';
const H2 = 'text-lg font-bold text-gray-900 dark:text-white mb-2';
const H3 = 'font-semibold text-sm mt-4 mb-1 text-gray-900 dark:text-white';
const TH = 'text-left font-semibold px-3 py-2 text-gray-900 dark:text-white';
const TD = 'align-top px-3 py-2 text-gray-700 dark:text-gray-300';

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
function Bullets({ items }) {
  return <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}
function Flow({ steps }) {
  return (
    <ol className="flex flex-col sm:flex-row sm:flex-wrap gap-2 my-3">
      {steps.map((t, i) => <li key={t} className="text-xs sm:text-sm rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-2 text-indigo-900 dark:text-indigo-100"><b>{i + 1}.</b> {t}</li>)}
    </ol>
  );
}

const OWASP_API = [
  ['API1 Broken object level authorisation (BOLA)', 'Changing an ID in /orders/1001 to /orders/1002 returns another customer\'s order.', 'Check ownership of every object on the server for every request; use unguessable IDs as defence in depth only.', 'Two test users; swap IDs across every endpoint.'],
  ['API2 Broken authentication', 'Weak tokens, no expiry, credential stuffing on login, API keys in URLs.', 'Standard protocols (OAuth 2.0, OIDC), short-lived tokens, validate signature, issuer, audience and expiry; rate-limit login.', 'Expired, unsigned or tampered JWTs; brute force attempts.'],
  ['API3 Broken object property level authorisation', 'Response returns fields the user should not see, or a PATCH lets a user set isAdmin=true (mass assignment).', 'Explicit response schemas; allow-list writable fields.', 'Compare responses by role; send extra fields in requests.'],
  ['API4 Unrestricted resource consumption', 'No limits on page size, upload size or request rate, causing outages or cost spikes.', 'Rate limits and quotas per client, pagination caps, payload size limits, timeouts.', 'Load and abuse tests; very large page sizes.'],
  ['API5 Broken function level authorisation', 'A normal user calls an admin endpoint such as DELETE /users.', 'Deny by default, role checks on every function, separate admin APIs.', 'Call admin functions with a low-privilege token.'],
  ['API6 Unrestricted access to sensitive business flows', 'Bots buy all stock, create mass accounts or abuse referral credits.', 'Bot detection, per-user flow limits, step-up verification.', 'Automate the business flow at volume.'],
  ['API7 Server-side request forgery (SSRF)', 'An API fetches a user-supplied URL, which points at the cloud metadata service.', 'Allow-list destinations, block internal ranges, use IMDSv2 on AWS.', 'Submit internal and metadata URLs.'],
  ['API8 Security misconfiguration', 'Verbose errors, permissive CORS, missing TLS, default credentials, unnecessary HTTP methods.', 'Hardened configuration baseline, security headers, generic errors.', 'DAST and configuration scans.'],
  ['API9 Improper inventory management', 'Old /v1 endpoints or test APIs still live without current controls (shadow and zombie APIs).', 'API inventory from the gateway and traffic, versioning and retirement policy.', 'Compare discovered traffic with the documented inventory.'],
  ['API10 Unsafe consumption of APIs', 'Trusting data from a third-party API without validation.', 'Validate and sanitise third-party responses, TLS, timeouts, vendor risk review.', 'Simulate malicious or malformed partner responses.'],
];
const API_CONTROLS = [
  ['Inventory', 'Every API listed with owner, data classification, exposure (public, partner, internal) and version.'],
  ['Design', 'OpenAPI specification first, threat model for new APIs, security requirements in the spec.'],
  ['Authentication', 'OAuth 2.0 or OIDC for users, mTLS or signed requests for service to service, API keys only for low-risk identification and never alone for sensitive data.'],
  ['Authorisation', 'Object and function level checks in code, scopes and claims enforced, central policy where possible.'],
  ['Gateway', 'API gateway or WAF for TLS, authentication, rate limiting, schema validation, IP allow-lists for partners.'],
  ['Input and output', 'Schema validation on requests, explicit response models, no sensitive data in URLs or logs.'],
  ['Secrets', 'Keys and tokens in a secrets manager, rotation, scoped and revocable per client.'],
  ['Webhooks', 'Signed payloads (HMAC), timestamp to stop replays, HTTPS only.'],
  ['Logging and monitoring', 'Log caller identity, endpoint, status and volume; alert on spikes, authorisation failures and enumeration patterns.'],
  ['Testing', 'API-aware DAST using the OpenAPI spec, authorisation test suites with multiple roles, fuzzing, annual pentest.'],
];
const API_EVIDENCE = [
  'API inventory with owners and data classification',
  'OpenAPI specs in version control',
  'Gateway configuration: authentication, rate limits, schema validation',
  'Authorisation test results covering BOLA and function level checks',
  'DAST or API scan reports and pentest report with remediation',
  'Key and token rotation records',
  'Monitoring alerts and a sample investigation',
  'Mapping: ISO 27001 A.8.26 application security requirements, A.8.28 secure coding, A.8.29 security testing, A.5.15 access control; SOC 2 CC6.1, CC6.6, CC7.1; PCI DSS 6.2.4.',
];

const API_BEST = [
  ['Design', [
    'Write the OpenAPI spec first and review it for security before coding.',
    'Threat model every new public or partner API.',
    'Return only the fields the caller needs; never return whole database objects.',
    'Use unguessable IDs (UUIDs) as defence in depth, but still check ownership on every call.',
    'Version APIs (for example /v2) and publish a deprecation and retirement date for old versions.',
  ]],
  ['Authentication and tokens', [
    'Use OAuth 2.0 or OIDC; client credentials for machine to machine, authorisation code with PKCE for apps.',
    'Keep access tokens short-lived (minutes to an hour) and use refresh tokens with rotation.',
    'Validate JWT signature, algorithm, issuer, audience and expiry; reject alg none.',
    'Never put tokens or API keys in URLs, logs, browser storage or front-end code.',
    'Use mTLS or signed requests for high-value partner integrations.',
  ]],
  ['Authorisation', [
    'Deny by default; check object level and function level access on the server for every request.',
    'Use scopes for coarse access and per-object checks for fine access.',
    'Keep admin APIs separate, on a different path or host, with extra controls.',
  ]],
  ['Traffic protection', [
    'Put every API behind a gateway or WAF; no API reachable directly.',
    'Set rate limits per client and per endpoint, with stricter limits on login, OTP and search.',
    'Return HTTP 429 with a Retry-After header when limits are hit.',
    'Cap payload size, page size and request timeouts.',
    'Allow-list partner IPs where possible and restrict CORS to known origins.',
  ]],
  ['Data handling', [
    'TLS 1.2 or higher everywhere, HSTS on public endpoints.',
    'Validate input against the schema and reject unknown fields.',
    'Mask personal and payment data in responses and logs.',
    'Return generic error messages; keep stack traces out of responses.',
  ]],
  ['Operations', [
    'Keep a live API inventory and compare it with gateway traffic to find shadow APIs.',
    'Log every call with caller, endpoint, status and correlation ID, and alert on anomalies.',
    'Rotate keys and secrets on a schedule and immediately on staff exit or suspected leak.',
    'Test with API-aware DAST in the pipeline and pentest at least yearly.',
    'Review third-party APIs you call as part of vendor risk management.',
  ]],
];

const SAST_PROGRAMME = [
  ['Coverage', 'Every repository in scope is onboarded; new repos added automatically.', 'List of repos vs list scanned'],
  ['Where it runs', 'IDE plugin for early feedback, required check on pull requests, full scan on main branch nightly.', 'Branch protection showing required check'],
  ['Rules and tuning', 'Start with high-confidence rules, add custom rules for your frameworks, suppress false positives with a reason and reviewer.', 'Suppression log with justification'],
  ['Baseline', 'Existing findings are triaged into a backlog so new code is held to "no new high or critical".', 'Baseline date and backlog burn-down'],
  ['Triage', 'Security champions or AppSec confirm true or false positive within a set time.', 'Triage records'],
  ['Severity SLAs', 'For example critical 7 to 15 days, high 30 days, medium 90 days, set by policy.', 'Finding age report vs SLA'],
  ['Exceptions', 'Risk acceptance with owner and expiry when a fix cannot meet the SLA.', 'Exception register'],
  ['Metrics', 'Coverage, mean time to fix, open findings by severity, false positive rate, findings per thousand lines.', 'Monthly dashboard'],
];
const DAST_PROGRAMME = [
  ['Targets', 'Every web app and API in scope, with URLs, owners and environments listed.', 'Target inventory'],
  ['Authenticated scans', 'Scanner logs in with test accounts for each role; unauthenticated scans miss most of the app.', 'Scan configuration showing login'],
  ['API scanning', 'Import the OpenAPI or GraphQL schema so every endpoint and parameter is tested.', 'Imported spec and endpoint coverage'],
  ['Environment', 'Run full active scans in staging with production-like data; in production use passive or safe checks only, with approval.', 'Scan policy per environment'],
  ['Frequency', 'Baseline scan on each release in the pipeline, full scan weekly or monthly, plus after major change.', 'Schedule and history'],
  ['Scope and safety', 'Exclude logout, delete and payment actions; throttle requests; inform operations of scan windows.', 'Exclusion list'],
  ['Triage and retest', 'Confirm findings, raise tickets, rescan to verify the fix.', 'Ticket with retest result'],
  ['Limits', 'Business logic and complex authorisation still need manual pentesting.', 'Annual pentest report'],
];
const AST_FLOW = ['Developer IDE (SAST hints, secrets)', 'Pull request (SAST, SCA, secrets, IaC)', 'Build (container scan)', 'Staging (DAST, IAST, API scan)', 'Release gate (no open critical)', 'Production (monitoring, scheduled DAST, bug bounty)', 'Annual pentest'];

export default function ApiSecurityAndAstDepth() {
  return (
    <>
      <section id="api-security" className={CARD}>
        <h2 className={H2}>API security in depth</h2>
        <p className={P}>APIs expose business logic and data directly, so the biggest risks are authorisation flaws rather than classic injection. The OWASP API Security Top 10 (2023 edition) is the standard reference.</p>
        <h3 className={H3}>OWASP API Security Top 10 (2023)</h3>
        <Table head={['Risk', 'Example', 'Control', 'How to test']} rows={OWASP_API} />
        <h3 className={H3}>Control baseline</h3>
        <Table head={['Area', 'What good looks like']} rows={API_CONTROLS} />
        <h3 className={H3}>Best practices checklist</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {API_BEST.map(([t, items]) => (
            <div key={t} className="rounded-xl border border-gray-100 dark:border-gray-700 p-3">
              <p className="font-semibold text-sm text-gray-900 dark:text-white mb-1">{t}</p>
              <Bullets items={items} />
            </div>
          ))}
        </div>
        <h3 className={H3}>Audit evidence</h3>
        <Bullets items={API_EVIDENCE} />
      </section>

      <section id="ast-programme" className={CARD}>
        <h2 className={H2}>Running SAST and DAST as a programme</h2>
        <p className={P}>What each tool finds and misses is compared above. This section covers how to run them so the results stand up in an audit.</p>
        <Flow steps={AST_FLOW} />
        <h3 className={H3}>SAST programme</h3>
        <Table head={['Element', 'What good looks like', 'Evidence']} rows={SAST_PROGRAMME} />
        <h3 className={H3}>DAST programme</h3>
        <Table head={['Element', 'What good looks like', 'Evidence']} rows={DAST_PROGRAMME} />
        <h3 className={H3}>Common audit findings</h3>
        <Bullets items={[
          'Scans run but are not a required check, so code merges with open critical findings.',
          'DAST runs unauthenticated and only covers the login page.',
          'Findings suppressed without a reason or reviewer.',
          'No SLA tracking, so old critical findings sit open for months.',
          'Repositories or APIs missing from the scan inventory.',
        ]} />
      </section>
    </>
  );
}
