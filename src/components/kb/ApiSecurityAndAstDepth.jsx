// API security in depth (OWASP API Security Top 10 2023, controls, testing, audit evidence) and
// running SAST and DAST as a programme. The SAST/DAST/IAST comparison itself lives in CicdPipelineSecurity.
import { useState } from 'react';

// Plain-language definitions shown on hover (or tap on mobile) in the best practices checklist.
const GLOSSARY = {
  'WAF': 'Web application firewall: sits in front of websites and APIs and blocks malicious requests such as SQL injection, bad bots and floods, using rules and IP reputation. It sees traffic, not business logic or which customer is calling.',
  'gateway': 'API gateway: the single front door for APIs. It checks the API key or token, validates parameters against the schema, applies rate limits and quotas per client, and routes each call to the right backend service.',
  'rate limits': 'A cap on how many requests a client can make in a period, for example 100 per second per API key. Protects capacity and stops abuse.',
  '429': 'HTTP 429 Too Many Requests: the response sent when a client exceeds its rate limit. Retry-After tells the client when to try again.',
  'CORS': 'Cross-Origin Resource Sharing: browser rule set by the API saying which websites may call it from a user\'s browser. "Allow any origin" lets any site use a logged-in user\'s session.',
  'Allow-list': 'Only listed IP addresses or domains are accepted; everything else is refused.',
  'OAuth 2.0': 'Standard for issuing access tokens to apps and services without sharing passwords.',
  'OIDC': 'OpenID Connect: a layer on OAuth 2.0 that also proves who the user is (sign-in).',
  'PKCE': 'Proof Key for Code Exchange: protects the OAuth sign-in code from being stolen and reused by another app.',
  'JWT': 'JSON Web Token: a signed token carrying claims such as user, scopes and expiry. Must be validated on every call.',
  'mTLS': 'Mutual TLS: both sides present certificates, so the server knows exactly which client system is calling.',
  'TLS 1.2': 'Transport Layer Security: encrypts data in transit. Versions 1.0 and 1.1 are obsolete.',
  'HSTS': 'HTTP Strict Transport Security: tells browsers to always use HTTPS for the site.',
  'OpenAPI': 'A machine-readable description of every endpoint, parameter and response of an API, used for documentation, validation and testing.',
  'DAST': 'Dynamic application security testing: scans the running API from outside, like an attacker.',
  'shadow APIs': 'APIs running in production that are not in the inventory, so nobody secures or tests them.',
};
const TERM_RE = new RegExp(`(${Object.keys(GLOSSARY).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');

function Term({ word }) {
  const [open, setOpen] = useState(false);
  const def = GLOSSARY[word];
  return (
    <span className="relative inline-block">
      <button type="button" onClick={() => setOpen(!open)} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onBlur={() => setOpen(false)}
        aria-expanded={open} className="underline decoration-dotted underline-offset-4 cursor-help text-indigo-700 dark:text-indigo-300">{word}</button>
      {open && <span role="tooltip" className="absolute left-0 top-full z-40 mt-1 w-64 max-w-[80vw] rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900 p-2 text-xs text-gray-800 dark:text-gray-100 shadow-lg">{def}</span>}
    </span>
  );
}
function withTerms(text) {
  return text.split(TERM_RE).map((part, i) => (GLOSSARY[part] ? <Term key={i} word={part} /> : part));
}
function TermBullets({ items }) {
  return <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{items.map((t) => <li key={t}>{withTerms(t)}</li>)}</ul>;
}
const WAF_VS_GATEWAY = [
  ['What it is', 'A security filter in front of web apps and APIs.', 'The managed front door that every API call passes through.'],
  ['Main job', 'Block attacks: injection, cross-site scripting, bad bots, known exploit patterns, floods.', 'Control and route API traffic: authentication, validation, quotas, routing, versioning.'],
  ['Knows who is calling?', 'Mostly by IP and request pattern only.', 'Yes: API key, token or client ID.'],
  ['Rate limiting', 'Per IP or network, coarse.', 'Per customer, key or plan, fine-grained.'],
  ['Validation', 'Generic attack signatures.', 'Request schema: required fields, formats such as phone numbers, sizes.'],
  ['Examples', 'AWS WAF, Cloudflare, Akamai, Azure Front Door WAF.', 'AWS API Gateway, Azure API Management, Apigee, Kong.'],
  ['Use together?', 'Yes. Traffic usually passes the WAF first, then the gateway, then the application.', ''],
];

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
const OWASP_DIFF = [
  ['API1', 'Broken Object Level Authorization', 'Broken Object Level Authorization', 'Unchanged; still the top risk.'],
  ['API2', 'Broken User Authentication', 'Broken Authentication', 'Renamed; now covers machine and service authentication, not just users.'],
  ['API3', 'Excessive Data Exposure', 'Broken Object Property Level Authorization', 'Merged 2019 API3 and API6 (Mass Assignment): both are about which fields a caller can read or write.'],
  ['API4', 'Lack of Resources and Rate Limiting', 'Unrestricted Resource Consumption', 'Broadened from rate limits to all resource and cost exhaustion, including paid third-party calls such as SMS.'],
  ['API5', 'Broken Function Level Authorization', 'Broken Function Level Authorization', 'Unchanged.'],
  ['API6', 'Mass Assignment', 'Unrestricted Access to Sensitive Business Flows', 'New: automated abuse of legitimate flows such as bulk sign-ups, ticket scalping or OTP pumping.'],
  ['API7', 'Security Misconfiguration', 'Server Side Request Forgery', 'New: SSRF added as APIs increasingly fetch user-supplied URLs.'],
  ['API8', 'Injection', 'Security Misconfiguration', 'Misconfiguration moved down; Injection dropped as a separate item and is covered under misconfiguration and general testing.'],
  ['API9', 'Improper Assets Management', 'Improper Inventory Management', 'Renamed; same focus on shadow, old and undocumented APIs.'],
  ['API10', 'Insufficient Logging and Monitoring', 'Unsafe Consumption of APIs', 'New: trusting data from third-party APIs. Logging and Monitoring dropped from the list, though it remains an expected control.'],
];

const SCENARIOS = [
  ['API1 BOLA', 'A customer of a messaging platform calls GET /v1/reports/88231 for their own delivery report, then changes the number to 88232, 88233 and so on.', 'They download other customers\' campaign reports with recipient phone numbers and message text. A personal data breach across many tenants.', 'Spike of 403s or sequential IDs from one key in API logs.', 'Check the report belongs to the caller\'s account on every request; add tests with two tenants.'],
  ['API2 Broken authentication', 'An API key is committed to a public code repository by a customer\'s developer. The platform\'s keys never expire and have no IP restriction.', 'An attacker sends thousands of SMS from the customer\'s account, running up their bill and damaging sender reputation.', 'Sudden traffic from a new country or IP for that key.', 'Secret scanning alerts, key expiry and rotation, optional IP allow-listing, per-key spend limits.'],
  ['API3 Property level authorisation', 'The update profile call PATCH /v1/users/me accepts any field. A user adds "role": "admin" or "credit_limit": 1000000 to the request.', 'Privilege escalation or free usage.', 'Changes to sensitive fields made outside the admin console.', 'Allow-list writable fields; return explicit response schemas so hidden fields are never exposed.'],
  ['API4 Unrestricted resource consumption', 'A script requests GET /v1/messages?page_size=1000000 or uploads a very large contact file repeatedly.', 'Database overload slows the platform for every tenant; cloud costs spike.', 'Latency alarms and capacity alerts on CPU and memory.', 'Cap page and file sizes, rate limit per client at gateway and application, timeouts.'],
  ['API5 Function level authorisation', 'A normal user finds POST /v1/admin/accounts/suspend in the web app\'s JavaScript and calls it with their own token.', 'They suspend other customers\' accounts.', 'Admin endpoint called by a non-admin token.', 'Deny by default; role checks on every admin function; admin APIs on a separate host.'],
  ['API6 Sensitive business flows (SMS pumping)', 'Bots hit the public sign-up OTP endpoint, requesting OTPs to premium-rate numbers they share revenue with.', 'Large SMS bills and carrier complaints, with no data stolen. Often called SMS pumping or toll fraud.', 'Unusual OTP volume to specific country codes or number ranges.', 'Per-number and per-IP OTP limits, CAPTCHA or device checks, country allow-lists, spend caps and anomaly alerts.'],
  ['API7 SSRF', 'A webhook or media URL field accepts any URL. An attacker sets it to the cloud metadata address (169.254.169.254).', 'The server fetches cloud credentials and returns them, leading to full cloud account compromise.', 'Outbound requests to internal or metadata addresses.', 'Allow-list destinations, block private and metadata ranges, enforce IMDSv2 on AWS.'],
  ['API8 Security misconfiguration', 'A staging API is left with debug mode on, verbose stack traces and CORS set to allow any origin.', 'Internal paths, library versions and secrets leak, helping further attacks.', 'External attack surface scans and DAST.', 'Hardened baseline per environment, generic errors, restricted CORS, configuration checks in CSPM.'],
  ['API9 Improper inventory management', 'An old /v1 endpoint, replaced by /v2 with stricter checks, is still live and undocumented.', 'Attackers use /v1 to bypass the new authorisation checks.', 'Traffic on endpoints not in the API inventory.', 'Inventory from gateway traffic, retire old versions on a published date, include all versions in testing.'],
  ['API10 Unsafe consumption of APIs', 'The platform takes contact data from a partner CRM API and inserts it into its database without validation. The partner is compromised and sends malicious payloads.', 'Injection into the platform\'s systems, through a trusted partner.', 'Validation errors or unusual payloads from the partner integration.', 'Treat third-party data as untrusted: validate, sanitise, enforce TLS and timeouts, review partner security.'],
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

const RATE_LAYERS = [
  ['WAF or CDN', 'Coarse limits per IP or network, flood and DDoS protection before traffic reaches anything else.', 'Stops volumetric attacks cheaply; cannot see which customer or user is calling.'],
  ['API gateway', 'Limits and quotas per API key, client or plan; burst and sustained rates; returns HTTP 429.', 'Knows the client identity, so limits are fair per customer.'],
  ['Application', 'Business-level limits: OTPs per number per hour, messages per second per sender, login attempts per user.', 'Only the application understands business rules; essential for legacy code with no gateway in front.'],
  ['Downstream', 'Queues and throughput caps toward carriers or channel platforms, which impose their own limits.', 'Protects partners and avoids being throttled or blocked by them.'],
];
const GATEWAYS = [
  ['Built-in (cloud native)', 'The cloud provider\'s own gateway, for example AWS API Gateway, Azure API Management, Google Apigee or Cloud Endpoints.', 'Quick to set up, integrates with the provider\'s identity, logging and WAF; tied to that cloud.'],
  ['Third-party or self-hosted', 'Products such as Kong, Tyk, NGINX or Apigee hybrid, run in your own environment or as a service.', 'Works across clouds and on-premises, more control; you operate and patch it.'],
  ['Service mesh or ingress', 'Envoy, Istio or Kubernetes ingress controllers for internal service-to-service traffic.', 'Enforces mTLS and policy between microservices; not a full public gateway.'],
];
const GATEWAY_CHECKS = [
  'Authentication: rejects calls without a valid key or token before they reach the service.',
  'Schema and parameter validation: for example a mobile number not in the expected format (such as E.164, +91XXXXXXXXXX) is rejected with HTTP 400 and a clear error code, so bad data never reaches the backend.',
  'Payload limits: size, content type, required fields.',
  'Rate limits and quotas per client.',
  'IP allow-listing for customers that ask for it; not every customer can give fixed IPs, so it is offered per customer.',
  'Routing and versioning to the right backend service.',
];
const SYNC = [
  ['Synchronous', 'The caller waits for the result in the same response.', 'Validate a number, fetch an account balance.'],
  ['Asynchronous', 'The API accepts the request (HTTP 202 with a message ID) and the result arrives later by webhook or polling.', 'Send an SMS or WhatsApp message, then receive a delivery receipt by webhook.'],
];
const CHANNELS = [
  ['REST API', 'Direct integration from the customer\'s systems.', 'Customers with developers who want automation.'],
  ['Web console or portal', 'Users log in and send campaigns, view reports, manage templates.', 'Teams without developers.'],
  ['Bulk file upload (CSV or SFTP)', 'Files of recipients or records uploaded and processed in batches.', 'Large scheduled campaigns, legacy systems.'],
  ['SDKs and client libraries', 'Code packages in common languages that wrap the API.', 'Faster developer integration.'],
  ['Plugins and connectors', 'Ready integrations with CRMs, e-commerce or helpdesk tools.', 'Customers on common platforms.'],
  ['Webhooks', 'The platform pushes events such as delivery receipts or inbound replies to the customer.', 'Real-time status updates.'],
  ['SMPP or legacy protocols', 'Telecom-grade protocol for high-volume SMS.', 'Aggregators and very high volume senders.'],
];
const METHODS = [
  ['GET', 'Read data, no change', 'GET /messages/{id}/status to check whether an SMS was delivered'],
  ['POST', 'Create something new', 'POST /whatsapp/messages to send a WhatsApp template message'],
  ['PUT', 'Replace a whole resource', 'PUT /templates/{id} to replace a message template'],
  ['PATCH', 'Update part of a resource', 'PATCH /contacts/{id} to change only the opt-in flag'],
  ['DELETE', 'Remove something', 'DELETE /webhooks/{id} to remove a callback URL'],
];
const STYLES = [
  ['REST', 'Resources over HTTP methods, usually JSON. Most messaging APIs.', 'Sending SMS or WhatsApp messages, fetching reports.'],
  ['Webhooks', 'Event callbacks pushed to the customer.', 'Inbound Instagram direct messages or WhatsApp replies delivered to the customer\'s URL.'],
  ['GraphQL', 'Client asks for exactly the fields it needs from one endpoint.', 'Social platform graph APIs such as reading Instagram business account data.'],
  ['SOAP', 'XML with a strict contract, older enterprise systems.', 'Legacy banking or telecom integrations.'],
  ['gRPC and WebSocket', 'Fast binary or streaming connections.', 'Internal microservices, live chat streams.'],
];
const LOG_RETENTION = [
  ['Application logs (debug and transaction)', 'Short online retention, for example 15 to 90 days depending on the microservice and its volume', 'Debugging, message counts, customer queries'],
  ['API access logs', 'Online for the investigation window, then archived', 'Who called what, when, from where'],
  ['Security and infrastructure audit logs', 'At least one year online or searchable, then archived', 'Investigations, audits, regulatory requests'],
  ['Archived logs', 'Cold storage, encrypted, retrieval on request, deleted at end of retention', 'Long-term evidence'],
];
const METHODOLOGIES = [
  ['OWASP (WSTG and API Security Top 10)', 'Web Security Testing Guide test cases plus the API Security Top 10 risks.', 'Web application and API testing scope and test cases.'],
  ['OSSTMM (Open Source Security Testing Methodology Manual)', 'ISECOM methodology that measures operational security across channels (human, physical, wireless, telecom, data networks) with metrics.', 'Structured, measurable testing of the wider environment.'],
  ['PTES (Penetration Testing Execution Standard)', 'Phases from pre-engagement and intelligence gathering through exploitation to reporting.', 'Overall test process and rules of engagement.'],
  ['NIST SP 800-115', 'Technical guide to security testing and assessment.', 'Planning and running assessments in regulated settings.'],
];
const CVSS = [
  ['None', '0.0'], ['Low', '0.1 to 3.9'], ['Medium', '4.0 to 6.9'], ['High', '7.0 to 8.9'], ['Critical', '9.0 to 10.0'],
];
const CRITICALITY = [
  'Start with the CVSS base score (CVSS v4.0 is the current version; v3.1 is still widely reported). It reflects how exploitable the flaw is and its impact on confidentiality, integrity and availability.',
  'Adjust for your environment: is the API internet-facing or internal, does it handle personal, payment or message content data, is the asset business critical, are compensating controls such as WAF rules in place.',
  'Adjust for threat: is there a public exploit, is it on the CISA Known Exploited Vulnerabilities list, what is its EPSS probability of exploitation.',
  'The result is the risk rating used for fix deadlines, for example critical 7 to 15 days, high 30 days, medium 90 days, low next planned release, as set in the vulnerability management policy.',
  'Record the rating rationale so an auditor can see why a finding was raised or lowered from its CVSS score.',
];

export default function ApiSecurityAndAstDepth() {
  return (
    <>
      <section id="api-security" className={CARD}>
        <h2 className={H2}>API security in depth</h2>
        <p className={P}>APIs expose business logic and data directly, so the biggest risks are authorisation flaws rather than classic injection. The OWASP API Security Top 10 (2023 edition) is the standard reference.</p>
        <h3 className={H3}>OWASP API Security Top 10 (2023)</h3>
        <Table head={['Risk', 'Example', 'Control', 'How to test']} rows={OWASP_API} />
        <h3 className={H3}>How these are exploited in a real organisation</h3>
        <p className={P}>Illustrative scenarios for a fictional multi-tenant messaging platform. Each shows how the attack works, the impact, how it would be spotted and the fix.</p>
        <Table head={['Risk', 'How the attack works', 'Impact', 'How it is detected', 'Fix']} rows={SCENARIOS} />
        <h3 className={H3}>What changed from the 2019 edition to 2023</h3>
        <Table head={['Rank', '2019', '2023', 'What changed']} rows={OWASP_DIFF} />
        <Bullets items={['Three new risks in 2023: sensitive business flows, SSRF and unsafe consumption of APIs.', 'Merged: Excessive Data Exposure and Mass Assignment became Broken Object Property Level Authorization.', 'Dropped as separate items: Injection and Insufficient Logging and Monitoring. Auditors still expect both to be controlled.', 'When a pentest report or customer questionnaire cites OWASP API Top 10, check which edition it uses, since numbers differ (for example API6 and API7).']} />
        <h3 className={H3}>Control baseline</h3>
        <Table head={['Area', 'What good looks like']} rows={API_CONTROLS} />
        <h3 className={H3}>Best practices checklist</h3>
        <p className={P}>Underlined terms show a plain-language definition when you hover over them or tap them.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {API_BEST.map(([t, items]) => (
            <div key={t} className="rounded-xl border border-gray-100 dark:border-gray-700 p-3">
              <p className="font-semibold text-sm text-gray-900 dark:text-white mb-1">{t}</p>
              <TermBullets items={items} />
            </div>
          ))}
        </div>
        <h3 className={H3}>Audit evidence</h3>
        <Bullets items={API_EVIDENCE} />
      </section>

      <section id="api-in-practice" className={CARD}>
        <h2 className={H2}>APIs in practice: gateways, rate limits, integration options, logs and testing</h2>
        <h3 className={H3}>Where rate limiting happens</h3>
        <Table head={['Layer', 'What it limits', 'Why it matters']} rows={RATE_LAYERS} />
        <p className={P}>Best practice is limits at more than one layer. A WAF alone cannot tell customers apart, and an application alone can be overwhelmed before its checks run.</p>
        <h3 className={H3}>What a WAF does and what a gateway does</h3>
        <Table head={['', 'WAF (web application firewall)', 'API gateway']} rows={WAF_VS_GATEWAY} />
        <h3 className={H3}>Built-in and third-party gateways</h3>
        <Table head={['Type', 'Examples', 'Trade-off']} rows={GATEWAYS} />
        <h3 className={H3}>What the gateway checks</h3>
        <Bullets items={GATEWAY_CHECKS} />
        <h3 className={H3}>Synchronous and asynchronous APIs</h3>
        <Table head={['Type', 'How it works', 'Example']} rows={SYNC} />
        <h3 className={H3}>Integration options: API is one of several</h3>
        <p className={P}>Not every customer integrates by API. Assessors should ask which channels the customer actually uses, because each has its own controls.</p>
        <Table head={['Option', 'How it works', 'Typical user']} rows={CHANNELS} />
        <h3 className={H3}>HTTP methods with messaging examples</h3>
        <Table head={['Method', 'Purpose', 'Example']} rows={METHODS} />
        <h3 className={H3}>API styles with examples</h3>
        <Table head={['Style', 'What it is', 'Example (SMS, WhatsApp, Instagram)']} rows={STYLES} />
        <h3 className={H3}>API logging, SIEM and retention</h3>
        <Bullets items={[
          'API logs from the gateway, WAF and application are sent to the SIEM or a central log platform (for example Graylog, an open source log management tool) connected to production.',
          'Operations also use the log platform to debug and count traffic, for example how many WhatsApp messages were sent or delivered. Detailed records may need to be pulled from the backend.',
          'In a multi-tenant platform the logs hold every customer\'s activity, so access to the log platform is restricted and customers receive only their own extracts.',
          'Retention is set per log type and per microservice in the Logging and Monitoring Policy, which should state where logs are stored, how long they stay online, when they are archived and when they are deleted.',
        ]} />
        <Table head={['Log type', 'Typical retention (set by your policy)', 'Purpose']} rows={LOG_RETENTION} />
        <p className={P}>Check regulatory minimums: for example CERT-In directions require ICT logs to be kept for 180 days within India.</p>
        <h3 className={H3}>API VAPT methodologies</h3>
        <Table head={['Methodology', 'What it is', 'Used for']} rows={METHODOLOGIES} />
        <h3 className={H3}>CVSS severity bands</h3>
        <Table head={['Severity', 'CVSS score']} rows={CVSS} />
        <h3 className={H3}>How criticality is determined</h3>
        <Bullets items={CRITICALITY} />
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
