// Customer security assurance from the vendor's side: deal lifecycle (RFP to renewal), what reviewers check for APIs,
// web applications and infrastructure, customer vs end-user geography, and a worked example of a multi-entity CPaaS group.
const CARD = 'rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 mb-6 scroll-mt-24';
const P = 'text-sm leading-relaxed text-gray-700 dark:text-gray-300';
const H2 = 'text-lg font-bold text-gray-900 dark:text-white mb-2';
const TH = 'p-2 text-left font-semibold text-gray-900 dark:text-white align-top bg-gray-50 dark:bg-gray-900';
const TD = 'p-2 align-top text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700';
const T = ({ head, rows, min = 760, label }) => (
  <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-label={label || head[0]}>
    <table className="w-full text-sm" style={{ minWidth: min }}>
      <thead><tr>{head.map((h) => <th key={h} className={TH}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${TD} ${i === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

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
  ['Gupshup', 'Conversational messaging platform founded in 2004 as an SMS network in India. Lets businesses reach customers over SMS, WhatsApp, RCS, Instagram, Messenger and voice, with chatbots and conversational AI. An early WhatsApp business partner.'],
  ['Dotgo', 'RCS (rich communication services) business messaging platform based in New Jersey, acquired in September 2021.'],
  ['Knowlarity', 'Cloud telephony and voice communications company, acquired in February 2022.'],
  ['Active.ai', 'Conversational AI platform for banks and fintechs, acquired in April 2022.'],
  ['AskSid', 'Conversational AI shopping assistant for retail and e-commerce brands, acquired in April 2022.'],
  ['OneDirect', 'Customer experience and agent support platform, acquired in June 2022.'],
];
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

export default function CustomerSecurityAssurance() {
  return (
    <div>
      <section id="customer-assurance" className={CARD}>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Customer Security Assurance (vendor side)</h2>
        <p className={P}>When your company is the vendor, enterprise customers will assess you before and after they sign. This covers the deal lifecycle from RFP to exit, what reviewers check for APIs, web applications and infrastructure, how customer geography differs from end-user geography, and a worked example of a multi-entity communications platform. For assessing your own suppliers, see Third-Party Risk Management.</p>
      </section>
      <section id="ca-lifecycle" className={CARD}>
        <h2 className={H2}>1. The deal lifecycle: RFP, pre-contract, contract and in contract</h2>
        <T head={['Stage', 'What the customer asks for', 'What the vendor provides', 'Owner', 'Watch out for']} rows={LIFECYCLE} min={1000} />
      </section>
      <section id="ca-apis" className={CARD}>
        <h2 className={H2}>2. Types of APIs and what security reviewers check</h2>
        <T head={['API type', 'Typical use', 'What reviewers check']} rows={APIS} />
      </section>
      <section id="ca-webapp-infra" className={CARD}>
        <h2 className={H2}>3. Web application and infrastructure setup</h2>
        <p className={P}>The customer console or dashboard is usually tested as a web application; the platform behind it is reviewed as infrastructure.</p>
        <T head={['Web application area', 'What reviewers expect']} rows={WEBAPP} min={560} />
        <T head={['Infrastructure area', 'What reviewers expect']} rows={INFRA} min={560} />
      </section>
      <section id="ca-geography" className={CARD}>
        <h2 className={H2}>4. Customer geography versus end-user geography</h2>
        <p className={P}>For a platform that messages or calls people on behalf of businesses, three locations matter and each brings different rules.</p>
        <T head={['Location', 'What it means', 'What it governs']} rows={GEO} />
        <p className={`${P} mt-3 font-semibold`}>Examples</p>
        <ul className={`list-disc pl-5 space-y-1 ${P}`}>{GEO_EX.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
      <section id="ca-cpaas-example" className={CARD}>
        <h2 className={H2}>5. Worked example: a multi-entity CPaaS group (Gupshup)</h2>
        <p className={P}>Gupshup sells messaging, voice and conversational AI to businesses and works on top of channel platforms such as WhatsApp. It grew through acquisitions, so a customer review often spans several entities. Descriptions are from public reporting.</p>
        <T head={['Entity', 'What it does']} rows={GROUP} min={560} />
        <p className={`${P} mt-3 font-semibold`}>What this means for customer assurance</p>
        <ul className={`list-disc pl-5 space-y-1 ${P}`}>{GROUP_GRC.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
      <section id="ca-regulations" className={CARD}>
        <h2 className={H2}>6. Regulations that apply to a messaging, voice and conversational AI vendor</h2>
        <p className={P}>Which ones apply depends on the channel, the countries of customers and end users, and the customer&apos;s sector. Not legal advice; confirm scope with counsel.</p>
        <T head={['Regulation or rule', 'Applies when', 'What to check']} rows={REGS} min={980} />
        <p className={`${P} mt-3 font-semibold`}>How to keep on top of it</p>
        <ul className={`list-disc pl-5 space-y-1 ${P}`}>{REG_CHECKS.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
    </div>
  );
}
