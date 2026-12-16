// Customer security assurance from the vendor's side: deal lifecycle (RFP to renewal), what reviewers check for APIs,
// web applications and infrastructure, customer vs end-user geography, and a worked example of a multi-entity CPaaS group.
const CARD = 'rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 mb-6 scroll-mt-24';
const P = 'text-sm leading-relaxed text-gray-700 dark:text-gray-300';
const H2 = 'text-lg font-bold text-gray-900 dark:text-white mb-2';

const LIFECYCLE = [
  ['RFI and RFP (request for information or proposal)', 'Security and compliance sections in the tender: certifications held, hosting locations, data handling, AI use, incident history.', 'Standard answers library, certificate copies, high-level architecture, trust centre link.', 'Pre-sales with security and GRC', 'Answer only what is true today; mark roadmap items clearly as planned.'],
  ['Pre-contract due diligence', 'Detailed security questionnaire (SIG, CAIQ or the customer\'s own), SOC 2 or ISO 27001 reports under NDA, pentest summary, policies, sometimes a call or site visit.', 'Questionnaire responses with evidence, reports under NDA, sub-processor list, data flow diagram for this product.', 'GRC owns; engineering and legal support', 'Scope matters: make sure the report covers the product and legal entity being sold.'],
  ['Contracting', 'MSA, data processing agreement, security schedule, SLA, breach notice timelines, audit rights, liability caps, data residency and transfer terms.', 'Redlines agreed with legal; a clause playbook of acceptable and unacceptable positions.', 'Legal with GRC', 'Do not agree to obligations the operation cannot meet (for example 24-hour breach notice if the process needs 72).'],
  ['Onboarding and implementation', 'SSO setup, API keys, IP allow-lists, webhook endpoints, data residency choice, admin roles.', 'Integration guide, security configuration checklist, named contacts.', 'Solutions or customer success with security', 'Record the agreed configuration; it becomes the baseline for later reviews.'],
  ['In contract (ongoing)', 'Annual re-assessment, updated reports, notice of sub-processor changes, incident notifications, customer audits.', 'Report refresh each year, change notices, incident communications, audit support.', 'GRC with account team', 'Track every contractual commitment in a register with an owner and due date.'],
  ['Renewal and exit', 'Re-assessment, new requirements, data return and deletion at termination.', 'Updated evidence, deletion certificate, exit support.', 'GRC with legal', 'Deletion must cover backups and sub-processors on their normal cycle.'],
];
const APIS = [
  ['REST APIs', 'Most common: send a message, start a call, fetch a report.', 'Authentication (API keys, OAuth 2.0, mutual TLS), rate limiting, input validation, versioning, OWASP API Security Top 10.'],
  ['Webhooks (callbacks)', 'The vendor posts events (delivery receipts, inbound messages) to the customer\'s URL.', 'Signed payloads (HMAC) the customer can verify, HTTPS only, retries, no sensitive data in URLs, IP ranges published.'],
  ['GraphQL', 'One endpoint where the client asks for exactly the fields it needs.', 'Query depth and cost limits, field-level authorisation, introspection disabled in production.'],
  ['gRPC and streaming (WebSocket)', 'High-volume or real-time traffic such as live chat or voice events.', 'mTLS, authentication on connect, message size limits, connection limits.'],
  ['SOAP and legacy integrations', 'Older enterprise or telecom systems.', 'WS-Security, XML attack protection (XXE), network restrictions.'],
  ['Platform and partner APIs', 'Channels the vendor builds on, such as a messaging platform\'s business API or telecom carrier interfaces.', 'Partner terms and security requirements, token storage, which party is controller or processor for each data flow.'],
  ['SDKs and client libraries', 'Code the customer embeds in their app or website.', 'Signed releases, dependency scanning, what the SDK collects, minimum permissions.'],
];
const WEBAPP = [
  ['Authentication', 'SSO with SAML or OIDC, MFA, session timeout'],
  ['Authorisation', 'Role-based access, least privilege, customer-managed roles'],
  ['Audit logs', 'Admin and user actions visible to the customer, exportable'],
  ['Application security', 'Secure SDLC, OWASP Top 10 testing, annual third-party pentest, WAF'],
  ['Data in the console', 'Masking of personal data, export controls, retention settings'],
];
const INFRA = [
  ['Hosting and regions', 'Cloud provider, regions available, whether the customer can choose where data is stored'],
  ['Tenancy', 'Multi-tenant with logical separation, or dedicated instance; how tenant isolation is tested'],
  ['Encryption', 'TLS in transit, encryption at rest, key management, customer-managed keys if offered'],
  ['Network and carriers', 'Segmentation, connections to telecom carriers or channel providers, DDoS protection'],
  ['Resilience', 'Availability SLA, multi-zone design, backups, disaster recovery tests, status page'],
  ['Monitoring and response', 'Logging, SIEM, 24x7 monitoring, incident response and customer notification process'],
];
const GEO = [
  ['Customer geography', 'Where the contracting company is (for example a bank in the EU).', 'Governs the contract, the DPA, the customer\'s own regulators and audit rights, and which vendor legal entity signs.'],
  ['End-user geography', 'Where the people receiving messages or calls are (for example customers in India, the US and the EU).', 'Governs consent and marketing rules for those people, privacy law on their data, and local telecom rules.'],
  ['Data location', 'Where the data is stored and processed (cloud regions, support teams, sub-processors).', 'Governs cross-border transfer rules and data localisation requirements.'],
];
const GEO_EX = [
  'An EU customer messaging Indian end users can trigger the GDPR through the customer and the DPDP Act for the Indian end users at the same time.',
  'Commercial SMS to Indian numbers needs registration on the telecom DLT platform under TRAI rules, whatever the customer\'s location.',
  'Marketing texts to US numbers bring in consent rules under the TCPA.',
  'Payment-related data for an Indian payment business can fall under RBI localisation even if the customer prefers another region.',
];
const GROUP = [
  ['Parent platform', 'Core messaging platform across SMS, chat apps, RCS, social channels and voice, with chatbots and conversational AI.'],
  ['RCS messaging business', 'Rich communication services messaging, working with Google and mobile carriers.'],
  ['Cloud telephony business', 'Virtual numbers, IVR, call routing and call recording.'],
  ['Banking AI business', 'Conversational AI for banks and fintechs, often serving regulated financial institutions in several countries.'],
  ['Retail AI business', 'AI shopping assistants for retail and e-commerce brands.'],
  ['Customer experience business', 'Ticketing and agent support tools.'],
]
const GROUP_GRC = [
  'Which legal entity signs and which entity processes the data must match what the certificates and reports cover.',
  'Acquired companies often start with their own policies, tools and certifications; customers will ask whether controls are consistent across the group.',
  'Sub-processor lists may include other group entities and channel platforms; keep one accurate list per product.',
  'Platform partners (for example messaging platforms) have their own terms; be clear which party is responsible for which data in each flow.',
  'Sector products (banking AI, voice recordings, retail chat) bring sector-specific questions, so keep product-specific evidence packs.',
];
const REGS = [
  ['DPDP Act 2023 and DPDP Rules 2025 (India)', 'Personal data of people in India is processed, as data processor for customers or as data fiduciary for your own users and staff.', 'Processor contracts with customers, security safeguards (Rule 6), breach notice to the customer without delay, deletion on instruction, one-year log retention.'],
  ['CERT-In Directions, April 2022 (India)', 'Any service provider, intermediary, data centre or body corporate in India.', 'Report listed incidents within 6 hours, keep ICT logs in India for 180 days, synchronise clocks to approved NTP sources, named point of contact.'],
  ['TRAI TCCCPR 2018 and DLT (India)', 'Commercial SMS and voice to Indian numbers.', 'Customer entity, headers and message templates registered on the DLT platform, consent records, scrubbing against do-not-disturb preferences, complaint handling.'],
  ['Department of Telecommunications rules (India)', 'Cloud telephony, IVR and voice services connecting to telecom networks.', 'Licences or registrations the service model needs, interconnection terms, caller identity rules. Confirm the current position with telecom counsel.'],
  ['GDPR and UK GDPR', 'Customers or end users in the EU or UK.', 'Article 28 DPA, records of processing, transfer mechanism (SCCs, UK addendum, adequacy), sub-processor notice, breach notice to the customer, EU or UK representative where needed.'],
  ['US: TCPA, CAN-SPAM and A2P 10DLC', 'Calls, texts or emails to US numbers and addresses.', 'Prior express consent for marketing texts and calls, opt-out handling (STOP), quiet hours, brand and campaign registration for 10DLC SMS, email unsubscribe.'],
  ['US state privacy laws (for example CCPA/CPRA)', 'Personal data of residents in those states.', 'Service provider terms, no selling or sharing of customer data, honouring opt-out signals passed by customers.'],
  ['Call recording consent laws', 'Voice calls are recorded (for example through cloud telephony).', 'Announcement or consent before recording, stricter all-party consent in some US states and countries, retention and access controls on recordings.'],
  ['Messaging platform policies (for example WhatsApp Business)', 'Sending through a channel platform as a business solution provider.', 'Opt-in before messaging, approved templates, commerce and content policies, quality ratings, token security; platform terms sit alongside the law.'],
  ['Sector rules flowed down by customers', 'Customers in banking, insurance, securities, healthcare or payments.', 'RBI outsourcing and IT directions and payment data localisation, SEBI CSCRF, IRDAI guidelines, HIPAA business associate agreement, audit and inspection rights for the customer\'s regulator.'],
  ['PCI DSS', 'Card data passes through IVR, chat or payment links.', 'Keep card data out of messages and recordings where possible, use PCI-compliant payment flows, scope reduction, AOC for any in-scope service.'],
  ['Google RBM and carrier policies (RCS)', 'Sending RCS business messages through Google\'s RCS Business Messaging and mobile carriers.', 'Brand verification, agent launch approval, carrier approvals, acceptable use, opt-out handling.'],
  ['MAS Technology Risk Management guidelines (Singapore)', 'Serving Singapore financial institutions.', 'Technology risk governance, IT resilience, access control, cryptography, incident management, support for the institution\'s outsourcing obligations.'],
  ['Consumer protection for AI chat', 'Bots answer consumers, for example in retail.', 'Fair and accurate answers, no misleading claims, clear disclosure that the user is talking to an AI, grievance route to a human.'],
  ['EU AI Act and AI disclosure', 'Chatbots or AI agents talk to people in the EU.', 'Tell users they are interacting with AI (transparency duty for chatbots), label AI-generated content where required, AI vendor and model governance.'],
];
const REG_CHECKS = [
  'Map each product to the channels it uses, the countries of customers and end users, and where data is stored.',
  'Keep a regulatory register per product with owner, obligation, control and evidence.',
  'Check that contracts (DPA, security schedule, sub-processor list) match what the operation actually does.',
  'Hold consent and opt-out evidence for messaging and calling, by country.',
  'Keep incident timelines aligned: CERT-In 6 hours, customer contractual notice, and any regulator the customer must inform.',
  'Expect customers to ask for ISO 27001, SOC 2 Type II and increasingly ISO 27701 and ISO 42001 for AI products.',
];

const NDA_GATE = [
  ['RFP or RFI, no NDA', 'Public material only: certificates, trust centre, public policies summary.'],
  ['Pre-contract', 'Sign an NDA before sharing SOC reports, policies, pentest summaries or architecture.'],
  ['In contract', 'Confirm the existing NDA, MSA or DPA covers what is being shared; flag if missing or expired.'],
];
const EVIDENCE = [
  ['SOC 2 Type II report', ['Covers the entity and services being sold (group companies may have separate reports)', 'Audit period and issue date; a SOC report has no expiry, but customers usually accept it for about 12 months after the period ends', 'Offer a bridge letter when the period ended more than about 3 months ago', 'Trust Services Criteria in scope, auditor exceptions and management responses', 'Complementary user entity controls (CUECs) the customer must operate', 'Shared only under NDA']],
  ['ISO 27001 certificate', ['Certificate number, certification body, issue and expiry date', 'Scope: entities, locations and services', 'Statement of Applicability', 'Date of last surveillance audit and any open nonconformities']],
  ['Data processing agreement', ['Subject matter, duration, purpose, data categories and data subjects', 'Security measures annex', 'Sub-processors, including channel platforms, telecom operators, cloud and LLM providers', 'Audit rights, breach timelines, return or deletion at contract end, liability', 'Any customer clause the company cannot meet, flagged to Legal']],
  ['Data retention and purging', ['Retention period for each service', 'Deletion process at contract end, including backups', 'Who issues the purging certificate (often Legal, not Security)']],
  ['AI and zero data retention', ['Which LLM providers are used and where', 'Confirmation customer data is not used for training', 'Zero data retention terms with each provider', 'Prompt-injection and output-safety controls, documented for customers']],
  ['Open customer audits', ['Every open TPRM, TPSA, vendor risk or customer internal audit', 'Deadline, pending evidence and owner for each', 'Anything past the committed date flagged']],
];
const ROLE_NOTE = [
  'As a processor of customer data, the vendor acts on the customer\'s instructions; the customer (fiduciary or controller) owns notice and consent.',
  'Breach: the processor tells the customer without delay; the customer notifies the regulator (DPDP Board, or a GDPR authority within 72 hours) and affected people.',
  'For its own account and employee data, the vendor is the fiduciary or controller and carries those duties itself.',
];
const TENANCY = [
  ['Shared database, shared tables (pooled)', 'All customers\' rows sit in the same tables, separated by a tenant ID column.', 'Cheapest and easiest to scale; one bug in a query filter can expose another customer\'s data.', 'Tenant ID enforced in every query, ideally by the database (row-level security), not only by application code; automated cross-tenant tests.'],
  ['Shared database, separate schema per customer', 'One database server, but each customer has its own schema or set of tables.', 'Stronger separation than pooled tables; still shares server resources, admin accounts and backups.', 'Schema-level permissions, separate database users per tenant, per-tenant restore tested.'],
  ['Separate database per customer (silo)', 'Each customer gets its own database, usually on shared infrastructure.', 'Clear data boundary; easier per-customer deletion, restore and encryption keys; higher cost and more to patch and monitor.', 'Per-tenant encryption keys, automated provisioning so every database gets the same hardening, monitoring across all of them.'],
  ['Dedicated stack or single-tenant deployment', 'The customer gets its own application and database instances, sometimes in its own cloud account or region.', 'Strongest isolation and easiest to meet residency or regulator demands; most expensive and slowest to upgrade.', 'Same security baseline as the shared platform, separate admin access, clear patching schedule in the contract.'],
  ['Hybrid', 'Shared application layer with dedicated databases, or dedicated storage only for sensitive data such as recordings.', 'Balances cost and isolation; architecture diagrams must show exactly which parts are shared.', 'Data flow diagram per customer showing shared and dedicated components.'],
];
const TENANCY_QS = [
  'Is our data separated by a tenant ID in shared tables, a separate schema, a separate database, or a dedicated deployment?',
  'Where is tenant isolation enforced: application code only, or also in the database (for example row-level security)?',
  'How do you test that one customer cannot see another\'s data, and how often? Is it in your penetration test scope?',
  'Are encryption keys per customer or shared? Can we bring or manage our own key?',
  'Are backups shared across customers? Can you restore only our data without touching others?',
  'At contract end, can you delete only our data, including from backups, and certify it?',
  'Which parts stay shared even in a dedicated setup: logging, monitoring, support tools, admin accounts, AI models?',
  'Who on your side can access our database, how is access approved and logged, and do support staff see production data?',
  'If another tenant is compromised or overloads the system, what stops it from affecting us (noisy neighbour, blast radius)?',
  'For a dedicated setup: is it patched on the same schedule as the shared platform, and is it covered by the same SOC 2 and ISO scope?',
  'Is any of our data used to train or tune shared AI models used by other customers?',
  'Can you choose the region for our database and any replicas and backups?',
];
const ENTITY_MATRIX = [
  { e: 'Messaging platform (SMS, chat apps, social channels)', data: 'Phone numbers, names, message content, delivery logs', regs: 'DPDP Act, CERT-In Directions, TRAI DLT rules, messaging platform policies, GDPR for EU users, TCPA and 10DLC for US numbers', sec: 'API authentication and rate limits, signed webhooks, encryption in transit and at rest, token vaulting for channel credentials, abuse and spam monitoring', priv: 'Customer-provided consent, opt-out handling, message retention limits, masking in support tools', comp: 'SOC 2, ISO 27001, DLT registrations, platform partner status, sub-processor list', tenancy: 'Multi-tenant by default; dedicated numbers or sender IDs per customer; dedicated setup only if contracted' },
  { e: 'RCS business messaging', data: 'Phone numbers, rich message content, brand details', regs: 'Google RBM and carrier policies, DPDP Act, GDPR, CERT-In Directions', sec: 'Brand verification, agent credential protection, API security as above', priv: 'Opt-in and opt-out per carrier rules, retention limits', comp: 'Brand and agent approvals, carrier approvals, SOC 2 or ISO scope covering the service', tenancy: 'Multi-tenant platform with per-brand agents' },
  { e: 'Cloud telephony and IVR', data: 'Caller numbers, call recordings, IVR inputs (sometimes card or account details), call logs', regs: 'DoT and TRAI telecom rules, call recording consent laws, DPDP Act, CERT-In Directions, PCI DSS if card details are entered', sec: 'Encrypted recordings, access control on recordings, number fraud and toll-bypass monitoring, secure SIP and carrier links', priv: 'Recording announcements, recording retention and deletion, redaction of card or account digits', comp: 'Telecom licences or registrations, PCI AOC or scope exclusion, SOC 2 or ISO scope', tenancy: 'Shared telephony platform; dedicated numbers; dedicated recording storage only if contracted' },
  { e: 'Banking conversational AI', data: 'Customer identifiers, account and transaction data, conversation logs, sometimes card data', regs: 'RBI outsourcing and IT directions, RBI payment data localisation, MAS TRM for Singapore banks, PCI DSS, DPDP Act, GDPR, EU AI Act transparency', sec: 'Strong tenant isolation, encryption with per-customer keys where offered, secure core-banking integrations, AI guardrails and prompt-injection controls, logging of every AI action', priv: 'Data minimisation in prompts, masking of account data, no training on customer data, zero data retention with model providers', comp: 'Right to audit for the bank and its regulator, BCP and DR testing evidence, localisation confirmation, AI risk assessment', tenancy: 'Banks often require or pay for dedicated databases or full dedicated deployments' },
  { e: 'Retail and e-commerce conversational AI', data: 'Shopper names, contact details, order data, chat transcripts', regs: 'DPDP Act, GDPR, consumer protection rules, EU AI Act chatbot disclosure, PCI DSS if payments are taken in chat', sec: 'API security, guardrails against harmful or wrong answers, secure order-system integrations', priv: 'AI disclosure to shoppers, consent for marketing, transcript retention limits', comp: 'SOC 2 or ISO scope, AI model and provider documentation', tenancy: 'Multi-tenant by default' },
  { e: 'Customer experience and ticketing', data: 'Ticket content, customer contact details, attachments, agent notes', regs: 'DPDP Act, GDPR, CCPA/CPRA, CERT-In Directions', sec: 'Role-based access for agents, attachment scanning, SSO and MFA for agents, audit logs', priv: 'Retention and deletion of tickets, masking of sensitive fields, data subject request support', comp: 'SOC 2 or ISO scope, sub-processor list', tenancy: 'Multi-tenant by default' },
];
const SURFACE_CONTROLS = [
  ['APIs', 'Authentication (API keys, OAuth 2.0, mTLS), rate limits, input validation, signed webhooks, OWASP API Top 10 testing', 'No personal data in URLs or logs, field-level minimisation, purpose-limited endpoints', 'API security testing in pentest scope, change management for API versions, API inventory'],
  ['Web applications and consoles', 'SSO and MFA, role-based access, session controls, WAF, OWASP Top 10 testing', 'Masking of personal data on screen, export controls, configurable retention, audit trail of who viewed data', 'Annual pentest, access reviews, audit logs available to customers'],
  ['Infrastructure and hosting', 'Hardened images, network segmentation, encryption at rest, key management, monitoring, patching', 'Data residency, backup and DR location aligned to commitments, deletion at contract end', 'Hosting register, SOC 2 system description, ISO scope, localisation evidence'],
  ['AI components', 'Prompt-injection and output guardrails, tool permission limits, model and prompt change control', 'No training on customer data, zero data retention terms, masking before prompts', 'AI risk and impact assessment, model provider due diligence, ISO 42001 readiness'],
];

// ---------- handbook building blocks ----------
function Flow({ steps, label }) {
  return (
    <ol aria-label={label} className="mt-3 flex flex-col sm:flex-row sm:flex-wrap gap-2 items-stretch">
      {steps.map((st, i) => (
        <li key={st} className="flex sm:items-center gap-2">
          <span className="flex-1 rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-2 text-sm font-medium text-indigo-900 dark:text-indigo-100"><span className="mr-1 text-xs text-indigo-500 dark:text-indigo-300">{i + 1}</span>{st}</span>
          {i < steps.length - 1 && <span aria-hidden="true" className="text-indigo-400 self-center rotate-90 sm:rotate-0">&#8594;</span>}
        </li>
      ))}
    </ol>
  );
}
const Bullets = ({ items }) => <ul className={`list-disc pl-5 space-y-1 ${P}`}>{items.map((x) => <li key={x}>{x}</li>)}</ul>;
function Step({ id, title, children }) {
  return (
    <details id={id} className="mt-3 rounded-xl border border-gray-200 dark:border-gray-700 p-3 scroll-mt-24">
      <summary className="cursor-pointer font-semibold text-gray-900 dark:text-white">{title}</summary>
      <div className="mt-2 space-y-2">{children}</div>
    </details>
  );
}
const Label = ({ children }) => <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mt-2">{children}</p>;
const split = (t) => {
  const out = []; let depth = 0; let cur = '';
  for (let i = 0; i < t.length; i += 1) {
    const c = t[i];
    if (c === '(') depth += 1;
    if (c === ')') depth -= 1;
    if (depth === 0 && (c === ';' || c === ',')) { out.push(cur); cur = ''; } else cur += c;
  }
  out.push(cur);
  return out.map((x) => x.trim().replace(/\.$/, '').replace(/^(and|or) /, '')).map((x) => x.charAt(0).toUpperCase() + x.slice(1)).filter(Boolean);
};

const QUESTIONNAIRE_FLOW = ['Receive request', 'Log it and set a due date', 'Check NDA and scope (product, entity, region)', 'Answer from the library', 'Send gaps to experts', 'GRC and legal review', 'Attach evidence', 'Submit', 'Record new answers and commitments'];
const GEO_FLOW = ['Where is the customer?', 'Where are the end users?', 'Where is the data stored and accessed?', 'Which channels are used?', 'Which sector is the customer in?', 'List the rules that apply'];
const CHECKLIST = [
  'Trust centre or security page with certificates, policies summary and sub-processor list',
  'Answer library reviewed every quarter, with owner and last-updated date per answer',
  'Current SOC 2 Type II and ISO 27001 reports and certificates, scope matched to products and entities',
  'Latest penetration test summary and remediation status',
  'Architecture and data flow diagram per product',
  'Standard DPA, security schedule and clause playbook',
  'Commitments register: every contractual promise with owner and due date',
  'Regulatory register per product and country',
  'Incident notification templates for customers and regulators',
];
const TOC = [['ca-quickstart', 'Quick start'], ['ca-lifecycle', 'Deal lifecycle'], ['ca-questionnaire', 'Answering questionnaires'], ['ca-evidence', 'NDA and evidence review'], ['ca-apis', 'APIs'], ['ca-webapp-infra', 'Web app and infrastructure'], ['ca-tenancy', 'Multi-tenant vs dedicated'], ['ca-geography', 'Geography'], ['ca-regulations', 'Regulations'], ['ca-cpaas-example', 'Group example'], ['ca-entity-matrix', 'Controls by entity'], ['ca-checklist', 'Checklist']];

export default function CustomerSecurityAssurance() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <div>
      <section id="customer-assurance" className={CARD}>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Customer Security Assurance Handbook (vendor side)</h2>
        <p className={P}>A playbook for when your company is the vendor and enterprise customers assess you. Each chapter starts with a flow you can follow, then short bullets. Open only the step you need. For assessing your own suppliers, see Third-Party Risk Management.</p>
        <div className="mt-3 flex flex-wrap gap-2">{TOC.map(([id, l]) => <button key={id} type="button" onClick={() => go(id)} className="rounded-full border border-indigo-200 dark:border-indigo-800 px-3 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300">{l}</button>)}</div>
      </section>

      <section id="ca-quickstart" className={CARD}>
        <h2 className={H2}>Quick start: the five things to get right</h2>
        <Bullets items={[
          'Know your scope: which product, which legal entity and which hosting region the customer is buying.',
          'Answer only what is true today; mark roadmap items as planned.',
          'Keep evidence ready: reports, certificates, pentest summary, data flow diagrams.',
          'Never sign a commitment the operation cannot meet; log every commitment you do sign.',
          'Check three locations every time: the customer, the end users and the data.',
        ]} />
      </section>

      <section id="ca-lifecycle" className={CARD}>
        <h2 className={H2}>1. The deal lifecycle</h2>
        <Flow label="Deal lifecycle" steps={LIFECYCLE.map((r) => r[0].replace(/ \(.*\)/, ''))} />
        {LIFECYCLE.map(([stage, asks, provides, owner, watch]) => (
          <Step key={stage} id={undefined} title={stage}>
            <Label>Customer asks for</Label><Bullets items={split(asks)} />
            <Label>Vendor provides</Label><Bullets items={split(provides)} />
            <Label>Owner</Label><p className={P}>{owner}</p>
            <Label>Watch out for</Label><p className={P}>{watch}</p>
          </Step>
        ))}
      </section>

      <section id="ca-questionnaire" className={CARD}>
        <h2 className={H2}>2. Answering a security questionnaire</h2>
        <Flow label="Questionnaire workflow" steps={QUESTIONNAIRE_FLOW} />
        <Bullets items={[
          'Typical formats: SIG, CAIQ, the customer\'s own spreadsheet or a portal.',
          'Reuse approved answers; never copy an answer written for a different product or entity.',
          'Where the honest answer is "no", say so and add the compensating control or planned date.',
          'Share reports only under NDA and only for the scope requested.',
          'Track turnaround time and recurring questions to improve the answer library.',
        ]} />
      </section>

      <section id="ca-evidence" className={CARD}>
        <h2 className={H2}>2a. NDA gating and evidence review</h2>
        <Flow label="Evidence sharing flow" steps={['Identify deal stage', 'Check NDA status', 'Confirm report scope matches entity and product', 'Check dates and exceptions', 'Share with watermark and log it']} />
        <Label>What can be shared at each stage</Label>
        <ul className={`space-y-1 ${P}`}>{NDA_GATE.map(([k, v]) => <li key={k}><strong>{k}:</strong> {v}</li>)}</ul>
        {EVIDENCE.map(([t, items]) => <Step key={t} title={t}><Bullets items={items} /></Step>)}
        <Label>Processor or controller: who does what</Label><Bullets items={ROLE_NOTE} />
      </section>

      <section id="ca-apis" className={CARD}>
        <h2 className={H2}>3. APIs: types and what reviewers check</h2>
        <Flow label="API review flow" steps={['List every API the customer uses', 'Check authentication', 'Check rate limits and input validation', 'Check logging', 'Check webhooks are signed', 'Map to OWASP API Top 10']} />
        {APIS.map(([t, use, check]) => (
          <Step key={t} title={t}>
            <Label>Typical use</Label><p className={P}>{use}</p>
            <Label>What reviewers check</Label><Bullets items={split(check)} />
          </Step>
        ))}
      </section>

      <section id="ca-webapp-infra" className={CARD}>
        <h2 className={H2}>4. Web application and infrastructure</h2>
        <p className={P}>The customer console is tested as a web application; the platform behind it is reviewed as infrastructure.</p>
        <Step title="Web application (customer console)">{WEBAPP.map(([a, b]) => <div key={a}><Label>{a}</Label><Bullets items={split(b)} /></div>)}</Step>
        <Step title="Infrastructure setup">{INFRA.map(([a, b]) => <div key={a}><Label>{a}</Label><Bullets items={split(b)} /></div>)}</Step>
      </section>

      <section id="ca-tenancy" className={CARD}>
        <h2 className={H2}>4a. Multi-tenant versus dedicated: how customer data is separated</h2>
        <p className={P}>Multi-tenant means many customers share the same platform. That does not always mean one database: sharing can happen at the table, schema, database or application level. Dedicated (single-tenant) means a customer gets its own database or its own full deployment. Reviewers want to know exactly where the line is drawn.</p>
        <Flow label="Isolation levels" steps={['Shared tables (tenant ID)', 'Separate schema', 'Separate database', 'Dedicated stack']} />
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Left to right: lower cost and easier scaling, moving to stronger isolation and higher cost.</p>
        {TENANCY.map(([m, what, trade, controls]) => (
          <Step key={m} title={m}>
            <Label>How it works</Label><p className={P}>{what}</p>
            <Label>Trade-off</Label><p className={P}>{trade}</p>
            <Label>Controls to look for</Label><Bullets items={split(controls)} />
          </Step>
        ))}
        <Label>When customers usually ask for dedicated</Label>
        <Bullets items={['Banks, insurers and healthcare customers whose regulators expect strong separation', 'Data residency in a specific country or region', 'Customer-managed encryption keys', 'Very large volumes that need their own capacity', 'Contracts that require deletion or audit of only their data']} />
        <Label>Before answering any tenancy question</Label>
        <Bullets items={[
          'Most customers ask for a dedicated setup, but only those who paid for it or have it in their agreement get one; everyone else is on the multi-tenant platform.',
          'Check the signed order form, MSA or the deal record in the CRM, and confirm with Sales every time.',
          'Default answer: multi-tenant with logical separation. Answer "dedicated" only when the contract says so.',
          'A pre-contract request for dedicated is a commercial decision for Sales, not a security answer.',
        ]} />
        <Label>How to confirm where each service is hosted</Label>
        <Flow label="Hosting verification" steps={['Read the documents', 'Verify in the cloud consoles', 'Check backups, DR, logs and AI providers', 'Record it in a hosting register']} />
        <Step title="1. Read the documents">
          <Bullets items={['SOC 2 report, section III system description: hosting providers and regions for services in scope', 'ISO 27001 certificate scope and Statement of Applicability: locations and data centres', 'Sub-processor list and DPA: cloud and data centre providers with regions', 'Records of processing and data flow diagrams per product', 'Provider contracts: colocation agreements name the facility; cloud accounts show the region']} />
        </Step>
        <Step title="2. Verify in the systems (with the cloud or DevOps team)">
          <Bullets items={['AWS: Resource Explorer, AWS Config or billing by region to list where resources run', 'Azure: Resource Graph or the portal, filtered by location', 'Private data centres: data centre name, city and contract reference from the platform team', 'From outside: look up service hostnames (dig, whois, ASN) against the providers\' published IP ranges; this shows where the front end answers, not where data is stored, so use it only as a sanity check']} />
        </Step>
        <Step title="3. Look beyond the primary database">
          <Bullets items={['Disaster recovery region and backups, snapshots and replicas', 'Logs shipped to monitoring or SIEM tools', 'Support, ticketing and CRM tools that hold customer data', 'LLM or AI providers and where they process prompts', 'Services split across providers: which parts run where and how data moves between them']} />
        </Step>
        <Step title="4. Keep a hosting register">
          <Bullets items={['One row per service: provider, primary region, DR region, backup location, tenancy model, evidence link, owner', 'Owned by DevOps or the platform team, reviewed every quarter and after migrations', 'Used as the single source for questionnaire answers']} />
        </Step>
        <Label>Intelligent questions to ask</Label>
        <ol className={`list-decimal pl-5 space-y-1 ${P}`}>{TENANCY_QS.map((q) => <li key={q}>{q}</li>)}</ol>
        <p className={`${P} mt-2`}>Controls: ISO 27001:2022 A.8.3 (access restriction), A.8.22 (segregation of networks), A.8.24 (cryptography), A.5.23 (cloud services); SOC 2 CC6.1 and C1.1.</p>
      </section>

      <section id="ca-geography" className={CARD}>
        <h2 className={H2}>5. Customer geography versus end-user geography</h2>
        <Flow label="Geography decision flow" steps={GEO_FLOW} />
        {GEO.map(([loc, means, governs]) => (
          <Step key={loc} title={loc}>
            <Label>What it means</Label><p className={P}>{means}</p>
            <Label>What it governs</Label><p className={P}>{governs}</p>
          </Step>
        ))}
        <Label>Examples</Label><Bullets items={GEO_EX} />
      </section>

      <section id="ca-regulations" className={CARD}>
        <h2 className={H2}>6. Regulations that apply and what to check</h2>
        <p className={P}>Use the geography flow first; it tells you which of these apply. Not legal advice; confirm scope with counsel.</p>
        <Flow label="Regulation flow" steps={['Product and channel', 'Countries of customers and end users', 'Customer sector', 'AI involved?', 'Regulatory register entry with owner and evidence']} />
        {REGS.map(([r, when, check]) => (
          <Step key={r} title={r}>
            <Label>Applies when</Label><p className={P}>{when}</p>
            <Label>What to check</Label><Bullets items={split(check)} />
          </Step>
        ))}
        <Label>How to keep on top of it</Label><Bullets items={REG_CHECKS} />
      </section>

      <section id="ca-cpaas-example" className={CARD}>
        <h2 className={H2}>7. Worked example: a multi-entity communications platform group</h2>
        <p className={P}>A typical communications platform (CPaaS) group sells messaging, voice and conversational AI to businesses, builds on channel platforms such as WhatsApp, and grows through acquisitions. A customer review can span several entities, each with a different risk profile.</p>
        
        <ul className={`mt-3 space-y-1 ${P}`}>{GROUP.map(([e, d]) => <li key={e}><strong>{e}:</strong> {d}</li>)}</ul>
        <Label>What this means for customer assurance</Label><Bullets items={GROUP_GRC} />
      </section>

      <section id="ca-entity-matrix" className={CARD}>
        <h2 className={H2}>7a. By entity: regulations, controls and tenancy</h2>
        <p className={P}>Each type of business in a group processes different data, so different rules and controls apply. Open the one you are answering for.</p>
        <Flow label="Entity assessment flow" steps={['Identify the entity and product', 'List the data it processes', 'Find the regulations that apply', 'Check security, privacy and compliance controls', 'Confirm tenancy with Sales and the contract']} />
        {ENTITY_MATRIX.map((m) => (
          <Step key={m.e} title={m.e}>
            <Label>Data processed</Label><Bullets items={split(m.data)} />
            <Label>Regulations that apply</Label><Bullets items={split(m.regs)} />
            <Label>Security controls</Label><Bullets items={split(m.sec)} />
            <Label>Privacy controls</Label><Bullets items={split(m.priv)} />
            <Label>Compliance evidence</Label><Bullets items={split(m.comp)} />
            <Label>Typical tenancy</Label><p className={P}>{m.tenancy}</p>
          </Step>
        ))}
        <h3 className="mt-5 mb-1 font-semibold text-gray-900 dark:text-white">By surface: APIs, web applications, infrastructure and AI</h3>
        {SURFACE_CONTROLS.map(([sfc, sec, priv, comp]) => (
          <Step key={sfc} title={sfc}>
            <Label>Security controls</Label><Bullets items={split(sec)} />
            <Label>Privacy controls</Label><Bullets items={split(priv)} />
            <Label>Compliance evidence</Label><Bullets items={split(comp)} />
          </Step>
        ))}
        <p className={`${P} mt-3`}>Dedicated versus multi-tenant is explained in chapter 4a; the default for every entity is multi-tenant unless the contract says otherwise.</p>
      </section>

      <section id="ca-checklist" className={CARD}>
        <h2 className={H2}>8. Readiness checklist</h2>
        <Bullets items={CHECKLIST} />
      </section>
    </div>
  );
}
