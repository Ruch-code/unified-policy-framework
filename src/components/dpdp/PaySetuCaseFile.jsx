// DPDPA in Practice: The PaySetu Case File.
// A fictional end-to-end case study for the DPDP Act, 2023 and DPDP Rules, 2025. PaySetu is invented; no real brand is depicted.
// Educational material, not legal advice. Section and Rule references are to the Act and Rules as notified.
import { useState } from 'react';
import { Link } from 'react-router-dom';

const P = 'text-sm leading-relaxed text-gray-700 dark:text-slate-300';
const H3 = 'mt-5 mb-2 text-base font-semibold text-gray-900 dark:text-white';
const TH = 'p-2 text-left font-semibold text-gray-900 dark:text-white align-top bg-gray-50 dark:bg-slate-900';
const TD = 'p-2 align-top text-gray-700 dark:text-slate-300 border-t border-gray-200 dark:border-slate-700';

function Table({ head, rows, min = 720, label }) {
  return (
    <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-label={label || head.join(', ')}>
      <table className="w-full text-sm" style={{ minWidth: min }}>
        <thead><tr>{head.map((h) => <th key={h} scope="col" className={TH}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className={`${TD} ${j === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function Act({ id, title, children, open = false }) {
  return (
    <details id={id} open={open} className="my-4 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 sm:p-5 scroll-mt-24">
      <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">{title}</summary>
      <div className="mt-3">{children}</div>
    </details>
  );
}

function Decision({ title, situation, options, answer }) {
  const [show, setShow] = useState(false);
  return (
    <div className="my-3 rounded-lg border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-900/20 p-3">
      <p className="text-sm font-semibold text-gray-900 dark:text-white">Decision point: {title}</p>
      <p className={`mt-1 ${P}`}>{situation}</p>
      <ul className={`mt-1 list-disc pl-5 ${P}`}>{options.map((o) => <li key={o}>{o}</li>)}</ul>
      <button type="button" onClick={() => setShow(!show)} className="mt-2 text-xs font-semibold underline text-amber-800 dark:text-amber-300">{show ? 'Hide' : 'Show'} the recommended call</button>
      {show && <p className={`mt-1 ${P}`}>{answer}</p>}
    </div>
  );
}

function CopyBlock({ title, text }) {
  const [done, setDone] = useState(false);
  const copy = () => {
    try { navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1500); } catch { /* clipboard unavailable */ }
  };
  return (
    <div className="my-3 rounded-lg border border-gray-200 dark:border-slate-700">
      <div className="flex items-center justify-between gap-2 border-b border-gray-200 dark:border-slate-700 px-3 py-2">
        <p className="text-sm font-semibold text-gray-900 dark:text-white">{title}</p>
        <button type="button" onClick={copy} className="text-xs font-semibold underline text-gray-700 dark:text-slate-300">{done ? 'Copied' : 'Copy'}</button>
      </div>
      <pre className="whitespace-pre-wrap break-words p-3 text-xs text-gray-800 dark:text-slate-200 font-mono">{text}</pre>
    </div>
  );
}

/* ---------- 1. Case overview ---------- */
const DATA_CATEGORIES = [
  ['Identity and KYC', 'Account opening, KYC under RBI directions', 'User; KYC provider', 'Legal obligation (Section 7(d)) for KYC; consent for anything beyond', 'KYC provider, RBI on request', 'Mumbai cloud region', 'As required by KYC and PMLA record rules after the relationship ends'],
  ['UPI transaction data', 'Execute and reconcile payments', 'User; bank and payment network', 'Legal obligation and contract performance treated as consent at onboarding', 'Partner banks, payment network', 'India only (RBI payment data localisation)', 'As required by RBI and PMLA, then erase'],
  ['BNPL application and repayment data', 'Credit decision, loan servicing, collections', 'User; credit bureau', 'Consent for the credit decision; legal obligation for bureau reporting under the credit information law', 'Lending partner, credit bureau, call centre', 'Mumbai cloud region', 'Loan life plus statutory retention'],
  ['Teen wallet data (13 to 17)', 'Savings wallet with parental linking', 'Teen user; parent', 'Verifiable parental consent (Section 9, Rule 10)', 'Partner bank', 'Mumbai cloud region', 'Until wallet closes or teen turns 18 and re-consents, then statutory retention'],
  ['Contact details and preferences', 'Service messages; marketing only if opted in', 'User', 'Consent (separate, itemised for marketing)', 'Marketing agency (WhatsApp), support SaaS', 'India and US (support SaaS)', 'Until consent is withdrawn'],
  ['Support tickets and call recordings', 'Resolve complaints, quality checks', 'User; call centre', 'Consent captured in notice; legal obligation for grievance records', 'US support SaaS, Jaipur call centre', 'US (support SaaS), India (call centre)', '12 to 24 months, longer if a dispute is open'],
  ['In-app usage and device data', 'Product analytics and fraud signals', 'Analytics SDK in the app', 'Consent for analytics; fraud signals argued as legitimate use (see Act 1)', 'Analytics SDK vendor', 'Vendor cloud, region not mapped (finding)', 'Vendor default, not set by PaySetu (finding)'],
  ['Employee data (600 staff)', 'Employment', 'Employees', 'Legitimate use for employment (Section 7(i))', 'Payroll and HR vendors', 'India', 'Employment plus statutory retention'],
];
const DATA_FLOW = [
  'User installs the app. The in-app analytics SDK starts collecting device and usage events before the consent screen loads (a finding in Act 2).',
  'Onboarding collects identity and KYC data, which is verified and stored in the Mumbai cloud region.',
  'Payments run on UPI through partner banks. Transaction data stays in India.',
  'BNPL applications pull a credit report from the bureau, and repayments are reported back to the bureau.',
  'Teen wallets are opened by a parent, who links their own verified account and consents for the teen.',
  'Support tickets go to a US support SaaS. Phone calls go to the Jaipur call centre, which reads tickets in the same SaaS.',
  'The marketing agency receives contact lists and sends WhatsApp campaigns.',
];

/* ---------- 2. Act 1 ---------- */
const BASIS = [
  ['UPI payments', 'Consent at onboarding; legal obligation for regulatory records', 'Correct', 'Notice must still itemise the data and purpose.'],
  ['KYC verification', 'Legitimate use: compliance with law (Section 7(d))', 'Correct', 'KYC is required by RBI directions and PMLA rules.'],
  ['Credit bureau reporting for BNPL', 'Legitimate use: compliance with law', 'Correct', 'Reporting is required under the credit information law.'],
  ['Scoring BNPL eligibility from UPI transaction history', 'Team assumed legitimate use under Section 7(a)', 'Wrong', 'Section 7(a) covers data the person voluntarily gave for a specified purpose. Payment history was given to make payments, not for credit scoring. A new purpose needs its own consent.'],
  ['WhatsApp marketing via the agency', 'Team assumed legitimate use because users "are customers"', 'Wrong', 'Marketing is not on the Section 7 list. It needs consent that is separate from the service consent and can be withdrawn as easily as it was given (Section 6(4)).'],
  ['Fraud detection signals from the SDK', 'Team assumed legitimate use', 'Arguable at best', 'Only fraud prevention required by law or RBI directions can lean on legal obligation. General behavioural analytics needs consent, and none of it can apply to teen users (Section 9(3)).'],
  ['Employee payroll and attendance', 'Legitimate use for employment (Section 7(i))', 'Correct', 'Covered for employment purposes only, not for unrelated monitoring.'],
];
const NOTICE_EN = `PaySetu Pay Later: what we collect and why

Who we are: PaySetu Technologies Pvt. Ltd., Bengaluru. Data Protection Officer: dpo@paysetu.example (fictional).

What we collect for Pay Later, and why
1. Your name, date of birth, PAN and address: to confirm who you are and meet KYC rules.
2. Your credit report from a credit bureau: to decide whether to offer you credit and how much.
3. Your income details and bank account: to check you can repay.
4. Your repayment history: to service your loan and report to credit bureaus, as the law requires.
5. Your UPI transaction history (only if you tick the box below): to give you a better credit limit. You can say no and still apply.

Who we share it with: our lending partner, credit bureaus, and our call centre for repayment reminders.

Your choices and rights
- Withdraw consent at any time in Settings > Privacy. It is as easy as giving it. Withdrawal does not affect processing already done, and we must keep some records while your loan is open and for the period the law requires.
- Ask for a summary of your data and who we shared it with, correct it, or ask us to erase it.
- Nominate someone to act for you if you die or cannot act.
- Complain to our Grievance Officer first. If you are not satisfied, complain to the Data Protection Board of India.

[ ] I agree to the processing in items 1 to 4 for Pay Later.
[ ] I also agree to items 5 (optional).`;
const NOTICE_HI = `पेसेतु पे लेटर: संक्षेप में
हम आपकी पहचान, क्रेडिट रिपोर्ट, आय और भुगतान का रिकॉर्ड केवल ऋण देने और उसकी सेवा के लिए लेते हैं। आपके UPI लेन-देन का उपयोग केवल तभी होगा जब आप अलग से सहमति दें। आप कभी भी सहमति वापस ले सकते हैं, अपना डेटा देख सकते हैं, सुधार या हटाने के लिए कह सकते हैं, और किसी नामित व्यक्ति को चुन सकते हैं। शिकायत पहले हमारे शिकायत अधिकारी से करें, फिर डेटा संरक्षण बोर्ड से।`;
const TEEN_FEATURES = [
  ['In-app analytics SDK events on teen screens', 'Tracking and behavioural monitoring (Section 9(3))', 'Remove the SDK from teen flows; keep only security and operational logs.'],
  ['"Kids like you saved for..." recommendations', 'Behavioural monitoring and profiling', 'Replace with fixed, non-personalised savings tips.'],
  ['Brand offers shown in the teen wallet', 'Targeted advertising directed at children (Section 9(3))', 'Remove. Generic, non-targeted content only.'],
  ['Push nudges based on spending patterns', 'Behavioural monitoring', 'Parent-configured reminders only.'],
  ['Location tagging of purchases', 'Tracking', 'Switch off for teen accounts.'],
  ['Parent dashboard of balances and transactions', 'Allowed: purpose agreed by the parent', 'Keep, with a clear notice to the teen.'],
];

/* ---------- 3. Act 2 ---------- */
const PROCESSORS = [
  ['US support SaaS', 'Process only on PaySetu instructions; India-relevant security safeguards; breach notice to PaySetu within hours, not days; sub-processor list and approval; deletion at contract end with certificate; audit rights.', 'SSO with MFA, role-based access, masking of PAN and account numbers in tickets, region and retention settings, export of access logs.', 'Full chat transcripts with customer-pasted card and Aadhaar numbers were stored without masking.'],
  ['In-app analytics SDK', 'Purpose limited to agreed analytics; no use for the vendor\'s own products or advertising; data location disclosed; retention set by PaySetu; breach notice; sub-processors listed.', 'SDK loads only after consent; event allow-list; no collection on teen screens; field-level filtering of identifiers.', 'Device advertising ID, installed-app list, coarse location and screen text including partial PAN and transaction amounts.'],
  ['Marketing agency (WhatsApp)', 'Send only to users with recorded marketing consent; suppress withdrawals within a set time; no reuse of lists; return or delete lists after each campaign.', 'Consent API check before each send, hashed lists, opt-out keyword handling, campaign logs.', 'A two-year-old export including users who had withdrawn consent and teen wallet parents.'],
  ['Jaipur call centre', 'Confidentiality and background checks for agents; scripts approved by PaySetu; recordings retained and deleted per PaySetu schedule; breach notice.', 'Clean-desk and no-phone floor, screen masking, call recording access controls, least-privilege SaaS roles.', 'Agents exporting collection lists to personal spreadsheets for daily targets.'],
];

/* ---------- 4. Act 3 breach ---------- */
const INCIDENT_LOG = [
  ['Fri 16 Jul 2027, 23:40', 'Security researcher emails security@ reporting an open storage bucket at the analytics SDK vendor containing PaySetu user data.', 'On-call engineer', 'Ticket opened, acknowledgement sent.'],
  ['Sat 17 Jul, 00:25', 'On-call verifies sample records: names, phones, partial PAN, transaction history. Teen wallet IDs present.', 'CISO (paged)', 'Declared a suspected personal data breach. Incident bridge opened. DPO and Legal paged.'],
  ['Sat 17 Jul, 01:10', 'Vendor contacted through emergency line; bucket made private at 02:05.', 'Vendor management', 'Containment confirmed by external re-test.'],
  ['Sat 17 Jul, 04:30', 'Initial scope: about 310,000 records, of which 18,000 teen wallet records.', 'CISO, DPO', 'Preliminary scope recorded with confidence level.'],
  ['Sat 17 Jul, 05:20', 'CERT-In report filed (within 6 hours of noticing at 23:40).', 'CISO', 'Incident form submitted with known facts.'],
  ['Sat 17 Jul, 05:35', 'RBI report filed through DAKSH (within 6 hours of detection).', 'CISO with Compliance', 'Regulated entity report submitted.'],
  ['Sat 17 Jul, 09:00', 'Initial intimation to the Data Protection Board (Rule 7(2)(a)).', 'DPO', 'Filed without delay with description, nature, extent, timing, location and likely impact.'],
  ['Sat 17 Jul, 18:00', 'Notices to affected users and to parents of teen users begin.', 'DPO, Communications', 'In-app, SMS and email, same wording on every channel.'],
  ['Mon 19 Jul, 21:00', 'Vendor root cause received: a backup copy created during a migration with public access.', 'Vendor management', 'Root cause logged; evidence preserved.'],
  ['Tue 20 Jul, 09:00', 'Detailed report to the Board within 72 hours of becoming aware (Rule 7(2)(b)).', 'DPO, Legal', 'Filed with facts, root cause, mitigation, persons responsible and notices sent.'],
];
const MISTAKES = [
  ['The first draft plan waited for the vendor\'s root cause before notifying anyone.', 'The Board intimation and user notices are due "without delay"; root cause is for the 72-hour report. Waiting would have missed CERT-In\'s and RBI\'s six-hour windows too.', 'A separate Schedule entry for failing to intimate the Board and users (up to Rs 200 crore), plus a harder conversation with RBI.'],
  ['The SMS said "no financial data was exposed" while the email listed transaction history.', 'Inconsistent statements across channels confuse users and undermine credibility with the Board.', 'Spike in support calls, social media criticism, and the Board treating communications as a weakness rather than mitigation.'],
  ['During clean-up, an engineer deleted the vendor access logs copied into PaySetu\'s environment to "reduce exposure".', 'Rule 6 requires logs to be kept for at least one year, and logs are needed for the inquiry.', 'Lost the ability to show who accessed the bucket; the Board can weigh this against PaySetu when assessing mitigation.'],
  ['The parent notice was not sent separately; teens received the adult notice directly.', 'For children the parent is the person who consented and should be told in terms they can act on.', 'Parent complaints and a weaker position on the children\'s obligations.'],
];
const NOTICE_USER = `Subject: Important: some of your PaySetu data was exposed

Dear [Name],

On 16 July 2027 at 11:40 pm, a security researcher told us that a storage location run by one of our analytics service providers had been left open to the internet. We closed it within 2.5 hours.

What was exposed: your name, mobile number, the last four characters of your PAN, and your transaction history from [date range]. Your passwords, UPI PIN, full PAN and bank account numbers were not in this data.

What this could mean for you: someone could use these details to send you convincing scam calls or messages pretending to be PaySetu or your bank.

What we have done: closed the exposure, stopped sending data to this provider, reported the incident to CERT-In, RBI and the Data Protection Board of India, and started a full review.

What you can do: PaySetu will never ask for your UPI PIN, OTP or password. Do not share them with anyone. Report suspicious calls to us at [number] or through the app, and to the National Cyber Crime helpline 1930.

Contact: our Data Protection Officer at dpo@paysetu.example or [number], 9 am to 9 pm, every day.

PaySetu Technologies Pvt. Ltd.`;
const NOTICE_PARENT = `Subject: Your child's PaySetu teen wallet: data exposure

Dear [Parent name],

You consented to your child's PaySetu teen wallet. We are writing to you because some of that wallet's data was exposed.

What was exposed: your child's name, the wallet's linked mobile number and its transaction history from [date range]. No passwords, PINs or bank account numbers were exposed.

What this could mean: your child could receive scam messages or calls. Please talk to them about not sharing OTPs or PINs and about telling you if someone contacts them claiming to be from PaySetu.

What we have done: closed the exposure within 2.5 hours, removed the analytics provider from all teen wallet screens permanently, and reported the incident to the authorities.

Your choices: you can review, download or close your child's wallet data from the parent dashboard, or contact our DPO at dpo@paysetu.example or [number].

PaySetu Technologies Pvt. Ltd.`;
const BOARD_INITIAL = `Initial intimation of personal data breach (Rule 7(2)(a))
Data Fiduciary: PaySetu Technologies Pvt. Ltd., Bengaluru
DPO contact: [name, email, phone]
Date and time of becoming aware: 16 July 2027, 23:40 IST
Description: misconfigured storage bucket at an analytics processor exposed personal data
Nature: unauthorised access risk; public exposure of stored records
Extent: approximately 310,000 Data Principals, including about 18,000 children (teen wallet)
Data involved: names, mobile numbers, partial PAN, transaction history
Timing and location: exposure window under investigation; processor cloud storage
Likely impact: phishing and social engineering risk; no credentials or full financial identifiers
Containment so far: bucket made private 02:05 IST, 17 July; data flows to processor suspended`;
const BOARD_DETAILED = `Detailed report (Rule 7(2)(b)), within 72 hours of becoming aware
1. Updated facts on the events, circumstances and reasons for the breach
2. Root cause: backup copy created during the processor's storage migration with public access
3. Measures taken or proposed to mitigate risk (containment, SDK removal from teen flows, processor audit)
4. Findings on the persons who caused the breach (processor staff and missing configuration review)
5. Remedial measures to prevent recurrence (consent-gated SDK, quarterly processor reviews, storage policy checks)
6. Report on intimations given to affected Data Principals and parents, with dates, channels and counts`;
const TIMELINE = [
  ['T+0 (23:40 Fri)', 'Researcher report received', 'Clock starts for CERT-In, RBI and the Board'],
  ['By T+6h (05:40 Sat)', 'CERT-In incident report', 'CERT-In Directions, April 2022'],
  ['By T+6h (05:40 Sat)', 'RBI report through DAKSH', 'RBI cyber security directions for regulated entities'],
  ['Without delay (target T+12h)', 'Board initial intimation', 'Section 8(6), Rule 7(2)(a)'],
  ['Without delay (target T+24h)', 'Users and parents notified', 'Section 8(6), Rule 7(1)'],
  ['Within 72h (by 23:40 Mon)', 'Board detailed report', 'Rule 7(2)(b), unless the Board extends on request'],
  ['As requested', 'Follow-up to CERT-In and RBI', 'Information requests and closure reports'],
];

/* ---------- 5. Act 4 penalties ---------- */
const PENALTIES = [
  ['Processor stored data in a public bucket; no security review of the SDK vendor', 'Section 8(5): reasonable security safeguards, including over processors', 'Schedule item 1: up to Rs 250 crore', 'Serious: large volume, financial and children\'s data; lasted an unknown period. Mitigated by 2.5-hour containment. Reasoned range: mid to upper part of the scale, for example Rs 40 to 90 crore.'],
  ['Children\'s data tracked and profiled through the SDK', 'Section 9(3): no tracking, behavioural monitoring or targeted ads for children', 'Schedule item 3: up to Rs 200 crore', 'Aggravating: deliberate product design, 18,000 children, continued over months. Reasoned range: Rs 20 to 60 crore.'],
  ['Board and users notified on time (in this account)', 'Section 8(6)', 'Schedule item 2: up to Rs 200 crore', 'No penalty if timelines were met. Had the "wait for root cause" plan been followed, this would be a separate failure.'],
  ['Marketing to users who withdrew consent; SDK collecting before consent', 'Sections 6 and 8(1) (other obligations)', 'Schedule item 7: up to Rs 50 crore', 'Less severe harm, but repeated and systemic. Reasoned range: Rs 2 to 10 crore.'],
];
const FACTORS = [
  ['Nature, gravity and duration', 'Public exposure of financial data for an unknown period, including children.'],
  ['Type and nature of personal data', 'Partial PAN and transaction history are sensitive in practice; children\'s data weighs more.'],
  ['Repetitive nature', 'First breach before the Board, but the SDK issue was systemic.'],
  ['Gain made or loss avoided', 'Analytics value gained by skipping consent and vendor review.'],
  ['Mitigation and its timeliness', 'Fast containment and timely notices count strongly in PaySetu\'s favour; deleted logs count against.'],
  ['Proportionality and effectiveness', 'The penalty should change behaviour without being ruinous for a 600-person firm.'],
  ['Likely impact on the person penalised', 'Financial position and effect on users of the payment service.'],
];
const UNDERTAKING = [
  'Remove all third-party SDKs from teen wallet screens within 30 days and certify it.',
  'Load analytics only after consent, with an event allow-list reviewed by the DPO.',
  'Independent privacy audit of all processors within six months, shared with the Board.',
  'Rebuild the consent and withdrawal system with a suppression API used by every outbound channel.',
  'Offer affected users free fraud alerts for 12 months.',
  'Quarterly progress reports to the Board for one year.',
];

/* ---------- 6. Act 5 rights ---------- */
const RIGHTS = [
  ['a) Access request', 'A user asks for a summary of their data and the list of processors it was shared with.', 'Give a plain summary of the data and processing, and the identities of the other fiduciaries and processors it was shared with and what was shared (Section 11). Verify identity first.', 'Within the period PaySetu publishes, not exceeding 90 days (Rule 14).'],
  ['b) Erasure with an open loan', 'A BNPL customer with Rs 18,000 outstanding asks for all data to be erased.', 'Erase what is no longer needed (marketing, analytics, optional UPI scoring data). Explain that loan, KYC and bureau records must be kept while the loan is open and for the period RBI and other laws require (Section 8(7) and Section 12(3) allow retention where law requires). Restrict use of what is kept.', 'Reply within the published period; erase the rest at the end of the retention period.'],
  ['c) Nominee after death', 'A nominee registered under Section 14 informs PaySetu that the user has died.', 'Verify the death certificate and the nominee record, then let the nominee exercise the user\'s rights, such as access or erasure, subject to retention needed by law and the user\'s balance being handled under banking rules.', 'Within the published period.'],
  ['d) Grievance escalated', 'A user\'s grievance about marketing messages got no reply and they complain to the Board.', 'The Board will not take up a complaint unless the grievance route was used first (Section 13(3)). Here it was used and PaySetu failed to respond in time, so the Board can proceed. PaySetu should respond now, stop the messages and record the lapse.', 'Grievance response within the published period, not exceeding 90 days.'],
];

/* ---------- 7. Old regime ---------- */
const OLD_VS_NEW = [
  ['Who must notify', 'No duty to tell affected people under the SPDI Rules; CERT-In reporting under Section 70B', 'Board and every affected Data Principal (Section 8(6)), plus CERT-In and RBI'],
  ['Liability', 'Compensation to the affected person if negligence in reasonable security practices caused wrongful loss (Section 43A)', 'Monetary penalty by the Board; no compensation to individuals under the Act'],
  ['Penalty size', 'Compensation decided by the adjudicating officer up to Rs 5 crore, civil courts above that', 'Up to Rs 250 crore per instance under the Schedule'],
  ['Who can complain', 'The affected person seeking compensation', 'Any Data Principal (after the grievance route), Government reference, court direction, or the Board acting on the breach intimation'],
  ['Children', 'No specific rules', 'Verifiable parental consent; no tracking, behavioural monitoring or targeted ads'],
];

/* ---------- 8. Control mapping ---------- */
const MAPPING = [
  ['Gate SDKs behind consent and an event allow-list', 'Sections 6, 8(1)', 'Rule 3', 'A.5.34, A.8.11', '7.2.4, 7.4.1', 'P2.1, P3.1', 'Consent records, SDK configuration, event inventory'],
  ['Assess and contract every processor', 'Section 8(2), 8(5)', 'Rule 6', 'A.5.19 to A.5.22', '7.2.6, 8.5.6', 'CC9.2', 'Due diligence files, DPAs, sub-processor lists'],
  ['Secure storage and log retention', 'Section 8(5)', 'Rule 6', 'A.8.9, A.8.15', '6.9.4, 6.15.1.3', 'CC6.1, CC7.2', 'Configuration scans, one-year log retention'],
  ['Breach response with parallel clocks', 'Section 8(6)', 'Rule 7', 'A.5.24 to A.5.28', '6.13.1.5', 'CC7.3, CC7.4', 'Incident log, filings with timestamps, notices sent'],
  ['Children by design', 'Section 9', 'Rules 10 to 12', 'A.5.34', '7.2.3, 7.3.4', 'P2.1', 'Parental consent records, teen flow review'],
  ['Localise payment data, document transfers', 'Section 16, 38', 'Rule 15', 'A.5.31, A.5.34', '7.5.1, 7.5.2', 'C1.1', 'Data location register, RBI localisation attestation'],
  ['Rights and grievance handling on time', 'Sections 11 to 14', 'Rules 13, 14', 'A.5.34', '7.3.1 to 7.3.9', 'P5.1, P8.1', 'Request register with response times'],
  ['Retention that respects sector law', 'Section 8(7)', 'Rule 8', 'A.5.33, A.8.10', '7.4.7', 'C1.2, P4.2', 'Retention schedule with legal basis per category'],
];

/* ---------- 9. Toolkit ---------- */
const RACI_ROLES = ['DPO', 'CISO', 'Legal', 'Product', 'Support', 'Vendor mgmt', 'Comms', 'Board of Directors'];
const RACI = [
  ['Triage and declare breach', 'A', 'R', 'C', 'I', 'I', 'C', 'I', 'I'],
  ['Contain at processor', 'I', 'A', 'C', 'C', '-', 'R', '-', '-'],
  ['CERT-In and RBI reports', 'C', 'A/R', 'C', '-', '-', 'C', '-', 'I'],
  ['Board intimation and detailed report', 'A/R', 'C', 'C', 'C', '-', 'C', 'C', 'I'],
  ['User and parent notices', 'A', 'C', 'C', 'C', 'R', '-', 'R', 'I'],
  ['Preserve evidence and logs', 'C', 'A/R', 'C', 'C', '-', 'R', '-', '-'],
  ['Root cause and remediation', 'C', 'A', 'I', 'R', '-', 'R', '-', 'I'],
  ['Voluntary undertaking decision', 'R', 'C', 'R', 'C', '-', 'C', 'C', 'A'],
];
const DD_CHECKLIST = [
  'Exact data elements the vendor or SDK collects, from a test build, not the brochure',
  'Whether collection starts before consent',
  'Purposes the vendor uses data for, including its own analytics or advertising',
  'Data storage locations and any onward transfers',
  'Sub-processors and how changes are notified',
  'Default retention and whether PaySetu can set it',
  'Deletion on request and at contract end, with certificate',
  'Encryption in transit and at rest; key ownership',
  'Access controls, MFA and admin activity logging',
  'Public storage and misconfiguration monitoring',
  'Breach notice time to PaySetu, in hours',
  'Independent assurance (SOC 2, ISO 27001, ISO 27701) and its scope',
  'Ability to switch off collection for children\'s screens',
  'Support for user rights requests (access, erasure) within PaySetu\'s timeline',
  'Audit and inspection rights',
  'Compliance with RBI payment data localisation where payment data is involved',
  'Insurance and liability caps',
  'Exit plan and data return format',
];
const SCHEMA = [
  ['consent_id', 'Unique ID for this consent record'],
  ['principal_id', 'Pseudonymous ID of the Data Principal'],
  ['guardian_id', 'Parent or lawful guardian ID, for children'],
  ['guardian_verification_method', 'How the parent was verified (existing verified account, DigiLocker token, other Rule 10 method)'],
  ['purpose_code', 'Single, specific purpose consented to'],
  ['data_items', 'Itemised list of personal data covered'],
  ['notice_version', 'Version and language of the notice shown'],
  ['channel', 'App, web, call centre or consent manager'],
  ['consent_manager_id', 'Registered consent manager, if used'],
  ['given_at', 'Timestamp in IST'],
  ['withdrawn_at', 'Timestamp in IST, if withdrawn'],
  ['withdrawal_channel', 'Where the withdrawal came from'],
  ['processors_notified_at', 'When processors were told to stop'],
  ['evidence_ref', 'Link to screen capture or signed log entry'],
];

/* ---------- 10. Quiz ---------- */
const QUIZ = [
  ['PaySetu wants to use UPI history to set BNPL limits. What basis is needed?', ['Legitimate use under Section 7(a)', 'Separate, specific consent', 'No basis; it is PaySetu\'s own data', 'Contract necessity, as under GDPR'], 1, 'The data was given for payments. A new purpose needs its own consent; DPDPA has no contract-necessity basis.'],
  ['Which teen wallet feature can stay?', ['Offers from partner brands', 'Spending-based nudges', 'Parent dashboard of transactions', 'Analytics SDK events'], 2, 'The parent dashboard serves the purpose the parent consented to. The others are tracking, monitoring or targeted ads.'],
  ['The breach was noticed at 23:40 Friday. By when is the CERT-In report due?', ['09:00 Monday', '05:40 Saturday', '23:40 Saturday', 'After root cause is known'], 1, 'Six hours from noticing or being told.'],
  ['What must go to the Board within 72 hours?', ['The initial intimation', 'The detailed report', 'The penalty payment', 'Nothing, if the processor caused it'], 1, 'Rule 7(2)(b). The initial intimation is due without delay.'],
  ['The processor caused the breach. Who is accountable under DPDPA?', ['Only the processor', 'PaySetu as data fiduciary', 'The researcher', 'CERT-In'], 1, 'Section 8(1) and 8(5): the fiduciary is responsible, including for processing by its processors.'],
  ['Which Schedule item applies to failing to stop tracking of children?', ['Item 1, up to Rs 250 crore', 'Item 3, up to Rs 200 crore', 'Item 7, up to Rs 50 crore', 'Item 5, up to Rs 10,000'], 1, 'Item 3 covers the additional obligations for children under Section 9.'],
  ['A BNPL borrower with an open loan asks for erasure. Best response?', ['Erase everything immediately', 'Refuse the request entirely', 'Erase what is not needed and retain loan records the law requires', 'Ask the Board for permission'], 2, 'Retention required by law continues; everything else goes.'],
  ['Does Section 16 let PaySetu store payment data in the US if the US is not on a restricted list?', ['Yes, DPDPA overrides RBI', 'No, RBI localisation still applies through Section 16(2)', 'Only with user consent', 'Only for 24 hours'], 1, 'Section 16(2) preserves laws that give a higher degree of protection or restriction on transfer, such as RBI payment data localisation.'],
  ['When can PaySetu appeal a Board order to TDSAT?', ['Within 30 days', 'Within 60 days of receiving the order', 'Within one year', 'Only after paying the penalty in full'], 1, 'Section 29.'],
  ['A user complains straight to the Board without contacting PaySetu first. What happens?', ['The Board must take it up', 'The Board will not take it up until the grievance route is exhausted', 'PaySetu is fined automatically', 'The complaint goes to RBI'], 1, 'Section 13(3).'],
];

function Quiz() {
  const [ans, setAns] = useState({});
  const score = QUIZ.filter((q, i) => ans[i] === q[2]).length;
  return (
    <div>
      {QUIZ.map(([q, opts, correct, why], i) => (
        <div key={q} className="my-3 rounded-lg border border-gray-200 dark:border-slate-700 p-3">
          <p className="text-sm font-semibold text-gray-900 dark:text-white">{i + 1}. {q}</p>
          <div className="mt-2 grid gap-1 sm:grid-cols-2">
            {opts.map((o, j) => {
              const picked = ans[i] === j;
              const style = ans[i] === undefined ? 'border-gray-300 dark:border-slate-600' : j === correct ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30' : picked ? 'border-red-500 bg-red-50 dark:bg-red-900/30' : 'border-gray-300 dark:border-slate-600';
              return <button key={o} type="button" onClick={() => setAns({ ...ans, [i]: j })} className={`text-left rounded-md border px-2 py-1 text-sm text-gray-800 dark:text-slate-200 ${style}`}>{o}</button>;
            })}
          </div>
          {ans[i] !== undefined && <p className={`mt-2 ${P}`}><strong>{ans[i] === correct ? 'Correct.' : 'Not quite.'}</strong> {why}</p>}
        </div>
      ))}
      <p className="text-sm font-semibold text-gray-900 dark:text-white">Score: {score} / {QUIZ.length}</p>
    </div>
  );
}

export default function PaySetuCaseFile() {
  return (
    <section id="paysetu-case-file" className="max-w-6xl mx-auto px-4 my-10 scroll-mt-24">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">DPDPA in Practice: The PaySetu Case File</h2>
      <p className={`mt-2 ${P}`}>A fictional fintech, followed from product review to breach, Board inquiry and user rights. It builds on what is already on this page, such as the phased commencement, key terms, the Board process and the Rule explainers, and does not repeat them. PaySetu and everyone in it are invented. This is training material, not legal advice; check the notified text of the Act and Rules before relying on it. Dates are set after 13 May 2027, when the substantive Rules apply.</p>

      <Act id="paysetu-overview" title="1. Case overview" open>
        <p className={P}><strong>PaySetu Technologies Pvt. Ltd.</strong> is a Bengaluru fintech with 4.2 million users and 600 employees. It runs a UPI-linked payments app, a buy-now-pay-later (BNPL) product with a lending partner, and a teen savings wallet for users aged 13 to 17 that a parent opens and links. It hosts in a Mumbai cloud region and uses a US support SaaS, an in-app analytics SDK, a credit bureau integration, a marketing agency for WhatsApp campaigns and a call centre in Jaipur.</p>
        <h3 className={H3}>Data flow</h3>
        <ol className={`list-decimal pl-5 space-y-1 ${P}`}>{DATA_FLOW.map((d) => <li key={d}>{d}</li>)}</ol>
        <h3 className={H3}>Personal data categories</h3>
        <Table head={['Category', 'Purpose', 'Source', 'Lawful basis', 'Recipients', 'Storage location', 'Retention']} rows={DATA_CATEGORIES} min={1100} />
      </Act>

      <Act id="paysetu-act1" title="2. Act 1: lawful basis and product review">
        <h3 className={H3}>Consent or legitimate use?</h3>
        <Table head={['Processing activity', 'Basis the team chose', 'Verdict', 'Why']} rows={BASIS} min={820} />
        <h3 className={H3}>Itemised notice for Pay Later (Section 5, Rule 3)</h3>
        <CopyBlock title="Notice in English" text={NOTICE_EN} />
        <CopyBlock title="Short summary in Hindi" text={NOTICE_HI} />
        <h3 className={H3}>Teen wallet: verifiable parental consent</h3>
        <p className={P}>Every teen user is a child under the Act, so the parent must give verifiable consent before any processing (Section 9(1)). Rule 10 accepts two broad routes: relying on reliable identity and age details the fiduciary already holds for the parent, or using details or a virtual token from an authorised entity, such as a DigiLocker-based age token. PaySetu requires the parent to have a fully KYC-verified PaySetu account, confirms the parent-child link, and records the method in the consent record. A checkbox saying "I am the parent" is not enough.</p>
        <Table head={['Feature', 'Issue under the Act', 'Change']} rows={TEEN_FEATURES} />
        <Decision title="Can the referral reward stay in the teen wallet?" situation="Teens earn Rs 50 for each friend who opens a teen wallet. Product says it drives growth." options={['Keep as is', 'Keep, but only after parent approval of each referral', 'Remove for teen accounts']} answer="Remove it for teen accounts, or at minimum move it to the parent. The feature asks a child to share other children's contact details with PaySetu, which brings in data of children whose parents have not consented, and it uses a reward to nudge the child, which sits close to behavioural targeting. A parent-to-parent referral can achieve the growth goal without these problems." />
      </Act>

      <Act id="paysetu-act2" title="3. Act 2: vendors, SDKs and the sector overlay">
        <p className={P}>All four vendors are data processors. PaySetu stays responsible for what they do (Section 8(1)) and may engage them only under a valid contract (Section 8(2)).</p>
        <Table head={['Processor', 'Contract must cover', 'Technical controls', 'What nobody had mapped']} rows={PROCESSORS} min={1000} />
        <h3 className={H3}>Cross-border transfer and RBI localisation</h3>
        <p className={P}>Section 16 lets fiduciaries transfer personal data abroad unless the Government restricts a country by notification. That is why the US support SaaS is allowed under DPDPA. But Section 16(2) keeps in force any other law that gives a higher degree of protection or a stricter restriction on transfer. RBI's 2018 direction on storage of payment system data requires end-to-end payment data to be stored only in India; if it is processed abroad, it must be brought back and deleted from foreign systems within the time RBI sets. So UPI transaction data cannot sit in the US support tool, even though DPDPA alone would allow it.</p>
        <p className={P}>Section 38 says the Act is in addition to other laws, and prevails only where there is a direct conflict. Here there is no conflict: PaySetu can comply with both by masking payment data in support tickets and keeping payment records in India. The practical rule is to apply the stricter requirement.</p>
      </Act>

      <Act id="paysetu-act3" title="4. Act 3: the breach">
        <p className={P}>A misconfigured storage bucket at the analytics SDK vendor exposes about 310,000 records: names, phone numbers, partial PAN and transaction history, including 18,000 teen wallet records. A security researcher reports it on a Friday at 11:40 pm.</p>
        <h3 className={H3}>Incident log (IST)</h3>
        <Table head={['Time', 'Event', 'Owner', 'Outcome']} rows={INCIDENT_LOG} min={820} />
        <h3 className={H3}>The first 72 hours</h3>
        <Decision title="Is this a personal data breach if the vendor says no one downloaded it?" situation="At 00:25 the vendor says its logs show no downloads." options={['Wait for confirmation', 'Treat it as a breach now']} answer="Treat it as a breach now. Under Section 2(u) a breach includes unauthorised access or disclosure, and public exposure is enough. Vendor logs can be incomplete, and the clocks are already running." />
        <Decision title="Notify the Board now or after root cause?" situation="Legal suggests waiting for the vendor's root cause to avoid filing wrong facts." options={['Wait for root cause', 'File the initial intimation with known facts now']} answer="File now. The initial intimation is due without delay and can be updated; root cause belongs in the 72-hour detailed report." />
        <Decision title="Keep or cut the SDK?" situation="Product wants the SDK back on Monday for a release." options={['Restore after the bucket is fixed', 'Suspend until a full review']} answer="Suspend data flows until the review is done, and remove it permanently from teen screens. Restoring early would undercut mitigation, which the Board weighs under Section 33(2)." />
        <h3 className={H3}>Breach intimation to the Data Protection Board</h3>
        <CopyBlock title="Initial intimation (without delay)" text={BOARD_INITIAL} />
        <CopyBlock title="Detailed report (within 72 hours)" text={BOARD_DETAILED} />
        <h3 className={H3}>Notices to people affected</h3>
        <p className={P}>Rule 7(1) asks for a notice in clear and plain language covering what happened, the likely consequences, what is being done, what the person can do, and a contact. Send the same facts on every channel.</p>
        <CopyBlock title="Notice to affected users" text={NOTICE_USER} />
        <CopyBlock title="Notice to parents of teen users" text={NOTICE_PARENT} />
        <h3 className={H3}>One coordinated reporting timeline</h3>
        <Table head={['When', 'What', 'Basis']} rows={TIMELINE} />
        <h3 className={H3}>Mistakes the team made</h3>
        <Table head={['Mistake', 'Why it is wrong', 'Consequence']} rows={MISTAKES} />
      </Act>

      <Act id="paysetu-act4" title="5. Act 4: Board inquiry and penalties">
        <p className={P}>The Board can act on PaySetu's own breach intimation (Section 27(1)(a)). It may direct urgent remedial measures, then decide under Section 28 whether there are enough grounds for an inquiry. The inquiry follows natural justice: PaySetu is heard before any penalty, and the Board can summon documents and people. If there are no sufficient grounds it closes the matter with reasons.</p>
        <h3 className={H3}>Failures mapped to the Schedule</h3>
        <Table head={['Failure', 'Provision', 'Schedule entry', 'Reasoned range and why']} rows={PENALTIES} min={900} />
        <p className={`mt-2 text-xs text-gray-500 dark:text-slate-400`}>Ranges are illustrative teaching estimates, not predictions. The Board has published no penalty guidance at the time of writing.</p>
        <h3 className={H3}>Section 33(2) factors applied</h3>
        <Table head={['Factor', 'How it applies to PaySetu']} rows={FACTORS} />
        <h3 className={H3}>Voluntary undertaking (Section 32)</h3>
        <p className={P}>PaySetu can offer an undertaking at any stage. If the Board accepts it, that bars proceedings on the matters it covers; breaking it later can be penalised. A credible offer:</p>
        <ul className={`list-disc pl-5 space-y-1 ${P}`}>{UNDERTAKING.map((u) => <li key={u}>{u}</li>)}</ul>
        <h3 className={H3}>Appeal to TDSAT (Section 29)</h3>
        <p className={P}>PaySetu can appeal a Board order to the Telecom Disputes Settlement and Appellate Tribunal within 60 days of receiving it; the Tribunal can accept a late appeal for sufficient cause. It aims to decide within six months. A further appeal lies to the Supreme Court on questions of law.</p>
      </Act>

      <Act id="paysetu-act5" title="6. Act 5: rights in practice">
        <Table head={['Scenario', 'Request', 'Correct response', 'Timeline']} rows={RIGHTS} min={900} />
      </Act>

      <Act id="paysetu-old-regime" title="7. Old regime vs DPDPA for this breach">
        <Table head={['Point', 'SPDI Rules under Section 43A, IT Act', 'DPDPA and Rules']} rows={OLD_VS_NEW} />
      </Act>

      <Act id="paysetu-mapping" title="8. Lessons and control mapping">
        <Table head={['Lesson', 'DPDPA section', 'DPDP Rule', 'ISO 27001:2022 Annex A', 'ISO 27701 control', 'SOC 2 criterion', 'Evidence an auditor asks for']} rows={MAPPING} min={1100} />
        <p className="mt-2 text-xs text-gray-500 dark:text-slate-400">ISO 27701 references use the 2019 numbering; check the 2025 edition's numbering if your audit uses it.</p>
      </Act>

      <Act id="paysetu-toolkit" title="9. Practitioner toolkit">
        <h3 className={H3}>Breach response RACI</h3>
        <Table head={['Activity', ...RACI_ROLES]} rows={RACI} min={900} />
        <h3 className={H3}>Vendor and SDK privacy due diligence checklist</h3>
        <ol className={`list-decimal pl-5 space-y-1 ${P}`}>{DD_CHECKLIST.map((d) => <li key={d}>{d}</li>)}</ol>
        <h3 className={H3}>Consent record schema</h3>
        <Table head={['Field', 'Description']} rows={SCHEMA} min={520} />
        <h3 className={H3}>Breach notice templates</h3>
        <p className={P}>The four templates from Act 3 above have Copy buttons: initial intimation, detailed report, user notice and parent notice.</p>
      </Act>

      <Act id="paysetu-quiz" title="10. Test yourself">
        <Quiz />
      </Act>

      <p className={`mt-4 ${P}`}>Background for this case is in the <Link className="ui-link" to="/dpdpa">DPDPA guide</Link> above, and the India incident reporting cheat sheet lists the other regulators' timelines: <Link className="ui-link" to="/cheat-sheets#india-incident-reporting">who to notify and when</Link>.</p>
    </section>
  );
}
