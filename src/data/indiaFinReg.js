// Indian financial sector cyber and IT regulations: RBI IT Governance Master Direction, SEBI CSCRF, IRDAI guidelines.
// Facts checked November 2026 against regulator circulars and published summaries. Thresholds, dates and
// numbers change: always confirm against the current official text before relying on them.

export const INDIA_REG = {
  rbi: {
    title: 'RBI Master Direction on IT Governance, Risk, Controls and Assurance Practices',
    intro: 'The Reserve Bank of India issued this Master Direction on 7 November 2023, effective 1 April 2024. It brought earlier circulars on IT governance, IT risk, business continuity and IS audit into one direction. In November 2025 the RBI consolidated its regulations into entity-wise Master Directions; the IT governance requirements continue within them, so check the current direction for your type of entity.',
    source: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12562',
    facts: [
      ['Issued', '7 November 2023'],
      ['Effective', '1 April 2024'],
      ['Applies to', 'Commercial banks (including foreign banks, small finance banks and payments banks), NBFCs in the Top, Upper and Middle layers, credit information companies, and all-India financial institutions (EXIM Bank, NABARD, NaBFID, NHB, SIDBI). Not local area banks or core investment companies. Foreign bank branches follow comply or explain.'],
      ['Related directions', 'Master Direction on Outsourcing of IT Services (2023), the Cyber Security Framework for banks (2016) and CERT-In directions (2022) still apply alongside it.'],
    ],
    // [area, requirement, evidence an inspector expects]
    requirements: [
      ['Board oversight', 'The Board approves IT, information security, cyber security and business continuity strategies and policies, and reviews them at least annually.', 'Board minutes approving and reviewing each policy.'],
      ['IT Strategy Committee', 'Board-level committee of at least three directors, chaired by an independent director with substantial IT expertise (at least seven years). Meets at least quarterly.', 'Committee charter, membership, quarterly minutes.'],
      ['IT Steering Committee', 'Senior management from IT and business. Meets at least quarterly and oversees IT projects and risks.', 'Steering committee minutes and project status reports.'],
      ['Head of IT and CISO', 'A suitably senior Head of IT. A CISO, preferably of General Manager rank, who does not report to the Head of IT, has no business targets, and reports cyber risk to the Board or its committees at least quarterly.', 'Organisation chart, CISO appointment letter, quarterly cyber risk reports.'],
      ['Information Security Committee', 'Chaired by a senior official from risk management, overseeing information security across the entity.', 'Committee charter and minutes.'],
      ['IT operations and capacity', 'Capacity assessed at least annually and reviewed by the IT Strategy Committee. Unsupported hardware and software avoided, with end-of-support dates tracked.', 'Capacity plan, asset register with end-of-support dates.'],
      ['Change and patch management', 'Documented policies covering impact assessment, approval, timely and secure deployment, and rollback for failed changes.', 'Change records with approvals; patch compliance reports.'],
      ['Access control', 'Access granted on a need basis under approved procedures. Privileged activity logged and reviewed periodically. Multi-factor authentication for privileged users of critical systems.', 'Access reviews, privileged activity logs and reviews, MFA configuration.'],
      ['Audit trails', 'Audit logging enabled on critical applications and logs monitored for unauthorised activity.', 'Log configuration and monitoring evidence.'],
      ['Vulnerability assessment and penetration testing', 'Vulnerability assessment at least every six months and penetration testing at least every twelve months for critical and customer-facing (DMZ) systems.', 'VA and PT reports with remediation tracking.'],
      ['2026 technology directions', 'On 31 July 2026 the RBI issued Cybersecurity, Technology: Risk, Resilience and Assurance Framework Directions and Digital Payment Security Controls Directions, applied through entity-wise Master Directions. Cyber incidents are reported to the RBI within six hours of detection through the DAKSH platform, with CERT-In notified as well.', 'Incident register with detection and reporting times, DAKSH submissions, CERT-In notifications.'],
      ['Cyber incidents', 'Notify CERT-In and the RBI proactively, as required by their reporting directions, and report to the Board and senior management.', 'Incident register, regulator notifications, Board reporting.'],
      ['Business continuity and DR', 'RTO and RPO defined for critical systems. DR drills at least half-yearly, running from the DR site as primary for at least one full working day. DC and DR kept in the same configuration and patch level. Backups tested by restoration.', 'DR drill reports, RTO and RPO register, restoration test records.'],
      ['IS audit', 'IS audit overseen by the Audit Committee of the Board under a policy it approves and reviews at least annually. Risk-based audit planning, with continuous auditing encouraged for critical systems.', 'IS audit policy, audit plan, reports and follow-up.'],
    ],
  },

  cscrf: {
    title: 'SEBI Cybersecurity and Cyber Resilience Framework (CSCRF)',
    intro: 'SEBI issued the CSCRF on 20 August 2024. It replaced the separate cybersecurity circulars for market infrastructure institutions, brokers, depository participants, mutual funds, portfolio managers and other intermediaries with one framework for all SEBI-regulated entities (REs). Requirements scale with the size and criticality of the entity. Note: the playbook above on this page covers CERT-In directions, which apply alongside the CSCRF.',
    source: 'https://www.sebi.gov.in/',
    facts: [
      ['Issued', '20 August 2024'],
      ['Compliance deadline', 'Extended twice. The final date for most REs was 31 August 2025 (SEBI circular of 30 June 2025). Market infrastructure institutions, KYC registration agencies and qualified registrars and share transfer agents kept the original, earlier timeline.'],
      ['Structure', 'Organised by the cybersecurity functions Govern, Identify, Protect, Detect, Respond and Recover, aligned with NIST CSF 2.0, and by cyber resilience goals (anticipate, withstand, contain, recover and evolve).'],
      ['Later clarifications', 'SEBI issued clarifications and FAQs after the framework, including a circular on 30 April 2025 on how categories and thresholds apply to intermediaries such as stock brokers, and technical clarifications on 28 August 2025. The August 2025 circular confirmed two principles for entities also regulated elsewhere (for example banks acting as custodians): the CSCRF covers only systems used for SEBI-regulated activity (exclusivity), and comparable controls under another regulator count as compliance (equivalence). Check the exact thresholds in the circulars.'],
      ['Incident reporting format (2026)', 'A SEBI circular dated 24 August 2026 aligned the Cyber Incident Reporting Portal with the Financial Stability Board FIRE format: common fields and classifications, and staged reporting (initial, update, final). As summarised in secondary sources, the timelines stay the same: email within 6 hours and portal report within 24 hours. Confirm against the circular text.'],
      ['Categories', 'Five tiers: market infrastructure institutions (MIIs), Qualified REs, Mid-size REs, Small-size REs and Self-certification REs. Category is set from thresholds such as client numbers and assets, re-assessed each financial year.'],
    ],
    requirements: [
      ['Governance', 'Board-approved cybersecurity and cyber resilience policy, a designated CISO, and an IT committee for oversight. Requirements scale by category.', 'Approved policy, CISO appointment, committee minutes.'],
      ['Cyber Capability Index', 'MIIs and Qualified REs measure their cyber maturity using the Cyber Capability Index (CCI) and report it to SEBI on the set cycle.', 'CCI self-assessment and submission.'],
      ['Security operations centre', 'Continuous monitoring through a security operations centre: own or third-party for larger REs, with smaller REs able to use the market SOC offered by the exchanges.', 'SOC contract or setup, monitoring reports.'],
      ['Incident reporting', 'Report cyber incidents to SEBI within six hours of noticing them, in line with CERT-In timelines, and follow with detailed reports.', 'Incident register, reports to SEBI and CERT-In with timestamps.'],
      ['Cyber audit', 'Periodic cybersecurity audit by an auditor empanelled by CERT-In. Frequency depends on category, with MIIs and Qualified REs audited more often than smaller entities.', 'Audit reports and compliance submissions to SEBI or the stock exchange.'],
      ['VAPT', 'Vulnerability assessment and penetration testing by a CERT-In empanelled organisation, covering critical systems and internet-facing applications, also after major changes. Findings closed within the set period (commonly three months).', 'VAPT reports, closure evidence, escalations for overdue items.'],
      ['Software bill of materials', 'SBOM maintained for core and critical systems, so vulnerable components can be found quickly.', 'SBOMs for in-scope systems.'],
      ['Logs and data', 'Logs collected and retained for the period CSCRF and CERT-In require, and data localisation requirements for regulatory data followed.', 'Log retention settings; data location records.'],
      ['Mutual funds and AMCs: system audit', 'Under the SEBI system audit framework for mutual funds and AMCs (reporting from FY 2019-20), an independent auditor audits systems every year, covering fund accounting and NAV calculation, unitholder servicing, fund flows, regulatory and investment limit compliance, and system access rights. The exception report goes to the Technology Committee, then to the AMC and Trustee Boards, and the Board report with trustee comments is sent to SEBI within six months of the financial year end.', 'System audit report, Technology Committee minutes, Board and trustee comments, SEBI submission.'],
      ['Mutual funds and AMCs: Technology Committee', 'AMCs set up a Technology Committee of technology experts, including at least one independent external expert from mutual funds, banking, financial services or insurance, to review the cyber security and cyber resilience framework and audit findings, and report to the Boards.', 'Committee charter, membership, minutes and reports to the Board.'],
      ['AMFI best practices', 'The Association of Mutual Funds in India (AMFI), the industry body, issued minimum cyber security and data privacy standards for AMCs in August 2018, which SEBI asked the industry to follow. Examples: verify that a bank account belongs to the investor, use two-factor authentication with an OTP, keep a cooling-off period of at least 10 days between changing registered email and mobile number, and take consent before sharing sensitive personal data with third parties.', 'Investor onboarding and change-of-details procedures, MFA settings, consent records.'],
      ['Third parties', 'Cybersecurity of technology vendors and cloud providers assessed and governed by contract.', 'Vendor risk assessments and contract clauses.'],
      ['Business continuity', 'Resilience testing, cyber crisis management plan and recovery capability appropriate to the category.', 'Crisis management plan, drill reports.'],
    ],
  },

  irdai: {
    title: 'IRDAI Information and Cyber Security Guidelines, 2023',
    intro: 'The Insurance Regulatory and Development Authority of India issued revised Information and Cyber Security Guidelines on 24 April 2023, replacing the 2017 guidelines. They apply to insurers and to most IRDAI-authorised intermediaries.',
    source: 'https://irdai.gov.in/',
    facts: [
      ['Issued', '24 April 2023, superseding the 2017 guidelines'],
      ['Applies to', 'Insurers (including foreign reinsurance branches) and authorised intermediaries such as brokers, corporate agents, web aggregators, TPAs, insurance marketing firms, repositories, corporate surveyors and others. Individual agents, micro-insurance agents, point-of-sale persons and individual surveyors are excluded.'],
      ['Scope', 'All information assets and data handled by the entity, wherever and however they are held.'],
      ['Related rules', 'CERT-In directions (2022), the DPDP Act 2023 and IRDAI outsourcing regulations apply alongside them.'],
    ],
    requirements: [
      ['Governance', 'Board-approved information and cyber security policy. An Information Security Risk Management Committee (ISRMC) including the CRO, CISO, CTO and other function heads, meeting at least twice a year. Policy reviewed annually.', 'Policy approval, ISRMC charter and minutes.'],
      ['CISO', 'A designated CISO who leads implementation and enforcement of the policy.', 'Appointment and role description.'],
      ['Risk assessment', 'Information and cyber risk assessment at least annually and before introducing any major new technology or initiative.', 'Risk assessment reports.'],
      ['Incident reporting', 'Report cyber incidents to CERT-In within six hours of noticing them, and to IRDAI as the guidelines require. Maintain a cyber crisis management plan.', 'Incident register with timestamps, regulator notifications, crisis plan.'],
      ['Logs', 'Logs of ICT systems retained securely for the period set by CERT-In directions (180 days, in India) or longer where the guidelines require.', 'Log retention settings and storage location.'],
      ['Annual assurance audit', 'Independent information and cyber security assurance audit every year. The report goes to the Board or Audit Committee and is submitted to IRDAI within 90 days of the financial year end or 30 days of audit completion, whichever is earlier.', 'Audit report, Board comments, submission acknowledgement.'],
      ['Intermediaries and vendors', 'Insurers ensure the intermediaries and vendors they use comply, under a Board-approved policy, and obtain annual self-certification from intermediaries that hold only physical insurer data.', 'Vendor and intermediary assessments, self-certifications.'],
      ['Acceptable use and social media', 'Rules for acceptable use of information assets, licensed software, and staff use of social media.', 'Acceptable use policy, training records.'],
      ['Training and awareness', 'Regular security training and awareness for staff.', 'Training plan and completion records.'],
    ],
  },
};

export const INDIA_REG_NOTE = 'Summaries are paraphrased for orientation and may not reflect later amendments. Confirm thresholds, timelines and applicability against the regulator\'s current official text.';
