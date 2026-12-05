import React from 'react';
import { CheckCircle, AlertTriangle, Shield, Server, Database, Globe, Users, Key, Lock, Building2, Cpu, Smartphone, Layers, Network, HardDrive, Cloud } from 'lucide-react';
import ResponsiveTable from './ResponsiveTable';
import { UAR_AI_INTRO, UAR_AI_USES, UAR_AI_SAFEGUARDS, UAR_PRACTICE_INTRO, UAR_PRACTICE_BY_SIZE, UAR_EVIDENCE_TRAIL, UAR_COMPLETENESS, UAR_ONE_PLACE, UAR_EVIDENCE_INTRO, UAR_EVIDENCE_COLLECTION } from '../data/uarAiAssist.js';

const uarData = {
  scope: {
    title: 'What Must Be Covered in User Access Reviews',
    description: 'User Access Reviews (UAR) must encompass ALL systems, applications, and user types where access to sensitive data or critical infrastructure exists. Not just "core systems" - everything in scope for compliance.',
    categories: [
      {
        name: 'Identity Providers & Directory Services',
        icon: Users,
        color: 'blue',
        systems: [
          'Entra ID (Azure AD) / Active Directory - all users, groups, roles, admin units',
          'Okta, Ping, Auth0, Google Workspace, Keycloak - full tenant review',
          'LDAP directories, RADIUS, TACACS+ - if used for auth',
          'Privileged Identity Management (PIM) - eligible vs. active assignments',
          'Break-glass / emergency accounts - separate review',
        ],
        frameworks: ['SOC 2 CC6.1', 'ISO A.8.2', 'PCI 7.2', 'NIST PR.AA-6', 'CIS 5.3', 'FedRAMP AC-2'],
      },
      {
        name: 'Cloud Infrastructure & Platforms',
        icon: Cloud,
        color: 'indigo',
        systems: [
          'AWS: IAM users/roles, IAM Identity Center, Organizations, STS, cross-account roles',
          'Azure: RBAC assignments, Entra ID PIM, Management Groups, Subscriptions',
          'GCP: IAM policies, Service Accounts, Workload Identity, Org policies',
          'Kubernetes: RBAC (ClusterRole/Role bindings), ServiceAccounts, admission controllers',
          'Terraform Cloud / Atlantis / Spacelift - state access, run permissions',
        ],
        frameworks: ['SOC 2 CC6.1', 'ISO A.8.2', 'PCI 7.2', 'NIST PR.AC-3', 'CIS 4.5', 'FedRAMP AC-3, AC-6'],
      },
      {
        name: 'Source Code & CI/CD',
        icon: Server,
        color: 'purple',
        systems: [
          'GitHub / GitLab / Bitbucket / Azure DevOps - org/repo permissions, branch protection, deploy keys',
          'CI/CD: GitHub Actions, GitLab CI, Jenkins, CircleCI, Buildkite - runner access, secrets, environments',
          'Package registries: npm, PyPI, Docker Hub, GHCR, ECR, Artifactory - publish/read tokens',
          'SAST/SCA tools: Semgrep, CodeQL, Snyk, Dependabot - triage permissions',
        ],
        frameworks: ['SOC 2 CC6.1, CC8.1', 'ISO A.8.2, A.12.1', 'PCI 6.3', 'NIST PR.IP-1', 'CIS 16', 'SLSA'],
      },
      {
        name: 'Data Stores & Databases',
        icon: Database,
        color: 'emerald',
        systems: [
          'RDS / Cloud SQL / Cosmos DB / DynamoDB / Atlas - IAM auth, DB users, roles, grants',
          'Data warehouses: Snowflake, BigQuery, Redshift, Databricks - roles, row-level security, shares',
          'Redis / ElastiCache / Memcached - ACLs, TLS, authentication',
          'Object storage: S3, GCS, Azure Blob - bucket policies, IAM, signed URLs, access points',
          'Backup/DR: AWS Backup, Azure Backup, Veeam, Rubrik - restore permissions',
        ],
        frameworks: ['SOC 2 CC6.1, CC7.2', 'ISO A.8.2, A.12.3', 'PCI 3, 7, 8', 'NIST PR.DS-1', 'CIS 3', 'HIPAA 164.312(a)'],
      },
      {
        name: 'SaaS Applications (Business-Critical)',
        icon: Globe,
        color: 'orange',
        systems: [
          'HRIS: Workday, BambooHR, Rippling, Deel - PII, compensation, SSN access',
          'CRM: Salesforce, HubSpot, Pipedrive - customer data, pipeline, contracts',
          'ERP/Finance: NetSuite, Sage, QuickBooks, Xero - GL, AP/AR, banking, tax',
          'Ticketing/ITSM: Jira, ServiceNow, Zendesk, Linear - incident data, customer comms',
          'Communication: Slack, Teams, Google Chat, Discord - channels, guest access, exports',
          'Documentation: Notion, Confluence, GitBook, SharePoint - wiki, specs, runbooks',
          'Analytics: Amplitude, Mixpanel, Segment, GA4 - event data, user IDs, PII',
        ],
        frameworks: ['SOC 2 CC6.1', 'ISO A.8.2', 'PCI 7.2', 'GDPR Art 32', 'HIPAA 164.312(a)', 'DPDPA Sec 10'],
      },
      {
        name: 'Security & Monitoring Tools',
        icon: Shield,
        color: 'red',
        systems: [
          'SIEM: Splunk, Datadog, Sumo Logic, Sentinel, Elastic - index access, detection rules, alerts',
          'EDR/XDR: CrowdStrike, SentinelOne, Defender, Cortex - policy management, quarantine',
          'Vuln Mgmt: Tenable, Qualys, Rapid7, Wiz, Orca - scan configs, credentialed scans',
          'PAM: CyberArk, BeyondTrust, Delinea, Teleport, Boundary - vault access, session policy',
          'Secrets: Vault, AWS Secrets Manager, Doppler, 1Password, Bitwarden - vault/collection access',
          'Certificate Mgmt: Venafi, Sectigo, Let\'s Encrypt (ACME), Smallstep - issuance/revocation',
        ],
        frameworks: ['SOC 2 CC7.2', 'ISO A.12.4', 'PCI 10, 11', 'NIST DE.CM', 'CIS 8', 'FedRAMP SI-4'],
      },
      {
        name: 'Network & Remote Access',
        icon: Network,
        color: 'teal',
        systems: [
          'VPN / ZTNA: Tailscale, Cloudflare Access, NetBird, Twingate, Prisma Access - device posture, ACLs',
          'Firewall: Palo Alto, Fortinet, Cisco, AWS Network Firewall - rule management, logs',
          'Load Balancers: ALB, NLB, Cloudflare, NGINX, Envoy - WAF rules, cert management',
          'DNS: Route 53, Cloudflare, Infoblox - zone management, record changes',
          'Wi-Fi / NAC: Cisco ISE, Aruba ClearPass, JumpCloud RADIUS - device auth, profiling',
        ],
        frameworks: ['SOC 2 CC6.1', 'ISO A.13.1', 'PCI 1, 8', 'NIST PR.AC-3', 'CIS 12, 13', 'FedRAMP SC-7'],
      },
      {
        name: 'Endpoints & Mobile',
        icon: Smartphone,
        color: 'rose',
        systems: [
          'MDM/UEM: Intune, Jamf, Kandji, VMware Workspace ONE - device compliance, app config',
          'EDR on endpoints - sensor health, policy enforcement',
          'Certificate-based auth (machine/user certs) - enrollment, renewal, revocation',
          'BYOD / COPE policies - containerization, data separation, selective wipe',
        ],
        frameworks: ['SOC 2 CC6.1', 'ISO A.8.1', 'PCI 8.1', 'NIST PR.AC-1', 'CIS 1, 4', 'FedRAMP CM-8'],
      },
    ],
  },
  userTypes: {
    title: 'User Types That Must Be Reviewed',
    categories: [
      {
        name: 'Human Users',
        icon: Users,
        types: [
          'Full-time employees (FTEs) - all departments, all roles',
          'Contractors / consultants / third-party staff - per MSA/SOW scope',
          'Interns / trainees / apprentices - sandbox only, mentor-sponsored',
          'Privileged users: Sysadmins, DBAs, Cloud Engineers, SecOps, DevOps, SREs',
          'Executive / Leadership - often over-provisioned; require explicit justification',
          'Finance / Legal / HR - access to regulated data (PII, PHI, PCI, financial)',
          'Support / Customer Success - customer data access (time-bound, ticket-linked)',
          'Auditors / Assessors - read-only, time-bound, monitored',
          'Service accounts used by humans (e.g., admin@, deploy@) - treat as human',
        ],
      },
      {
        name: 'Non-Human / Machine Identities',
        icon: Cpu,
        types: [
          'Service Accounts (AD, Entra, Okta, GCP, AWS IAM) - per application, not shared',
          'CI/CD Runners / Build Agents - GitHub Actions, GitLab Runners, Jenkins agents',
          'Kubernetes ServiceAccounts - workload identity, IRSA, Workload Identity Federation',
          'API Keys / Tokens / PATs - scoped, rotating, monitored, owner-tagged',
          'Serverless Functions: Lambda, Cloud Functions, Cloud Run - execution roles',
          'Database Users / Application Roles - per app, least privilege, no admin',
          'Third-party SaaS Integrations - OAuth clients, webhook endpoints, SCIM tokens',
          'Backup / DR Service Accounts - restore-only, time-limited',
          'Certificate/Key Auto-rotation Service Accounts - ACME, cert-manager, Vault agents',
        ],
      },
      {
        name: 'Special Categories (Require Separate Review)',
        icon: AlertTriangle,
        types: [
          'Break-glass / Emergency / Firecall accounts - quarterly + post-use',
          'Shared / Generic accounts (if any remain) - monthly + elimination plan',
          'Dormant / Inactive accounts (>45 days) - disable review',
          'Orphaned accounts (no owner, no manager) - immediate investigation',
          'Privileged Role Assignments (PIM eligible vs. active) - monthly attestation',
          'Cross-account / Cross-tenant roles - trust boundary validation',
          'Vendor / Sub-processor personnel with direct access - per contract terms',
        ],
      },
    ],
  },
  frequency: {
    title: 'Review Frequency by Framework & Risk Level',
    description: 'Minimum frequencies - organizations should adopt the MOST STRINGENT applicable requirement.',
    matrix: [
      { framework: 'SOC 2 (CC6.1)', standard: 'Periodic (typically quarterly)', privileged: 'Quarterly', highRisk: 'Quarterly', contractors: 'Monthly', production: 'Per session + Monthly audit', automated: 'Continuous (IdP reports + SIEM alerts)' },
      { framework: 'ISO 27001 (A.8.2)', standard: 'At planned intervals (risk-based)', privileged: 'Quarterly', highRisk: 'Quarterly', contractors: 'Quarterly', production: 'Per change + Quarterly', automated: 'Continuous monitoring (A.12.4)' },
      { framework: 'PCI-DSS v4.0 (Req 7.2, 8.2)', standard: 'At least quarterly', privileged: 'Quarterly', highRisk: 'Quarterly (CDE access)', contractors: 'Quarterly', production: 'Per session (Req 8.3) + Quarterly', automated: 'Daily automated privilege reports' },
      { framework: 'HIPAA (164.308(a)(4))', standard: 'Periodic (risk-based)', privileged: 'Quarterly', highRisk: 'Quarterly (PHI access)', contractors: 'Quarterly (BAA)', production: 'Per access + Quarterly', automated: 'Audit controls (164.312(b)) continuous' },
      { framework: 'NIST CSF 2.0 (PR.AA-6) / 800-53 (AC-2)', standard: 'Organization-defined (typically quarterly)', privileged: 'Monthly', highRisk: 'Monthly', contractors: 'Monthly', production: 'Per session (AC-3) + Monthly', automated: 'Continuous (DE.CM) + Automated (AC-2(12))' },
      { framework: 'CIS Controls v8 (Safeguard 5.3, 6.4)', standard: 'Quarterly (IG2/IG3)', privileged: 'Monthly', highRisk: 'Monthly', contractors: 'Monthly', production: 'Per session + Monthly', automated: 'Automated (5.3, 6.4) + Continuous' },
      { framework: 'FedRAMP (AC-2, AC-3)', standard: 'Quarterly (ConMon)', privileged: 'Monthly', highRisk: 'Monthly', contractors: 'Monthly (flow-down)', production: 'Per session (AC-17) + Monthly', automated: 'Continuous ConMon (CM-8, SI-4)' },
      { framework: 'CJIS (5.6)', standard: 'Annual (re-check)', privileged: 'Quarterly', highRisk: 'Quarterly', contractors: 'Annual (fingerprint)', production: 'Per session + Quarterly', automated: 'Continuous audit logging' },
      { framework: 'GDPR (Art 32) / DPDPA (Sec 10)', standard: 'Regular testing/evaluation', privileged: 'Quarterly', highRisk: 'Quarterly', contractors: 'Quarterly (Art 28)', production: 'Per access + Quarterly', automated: 'Continuous security measures' },
    ],
    riskTiers: [
      { tier: 'Tier 1: Standard Users', desc: 'Email, docs, Slack, HRIS, CRM (read)', frequency: 'Quarterly automated + annual manager attestation', examples: 'Marketing, Sales (non-admin), HR generalists, Finance analysts' },
      { tier: 'Tier 2: Elevated Access', desc: 'Admin consoles, DB read, deploy (non-prod), secrets read', frequency: 'Quarterly automated + quarterly manager attestation', examples: 'Developers, QA, Support Tier 2, Junior DevOps, Contractors' },
      { tier: 'Tier 3: Privileged / High-Risk', desc: 'Production write, DB admin, cloud admin, security admin, PAM, root', frequency: 'Monthly automated + monthly attestation + per-session logging', examples: 'Senior DevOps, DBAs, SecOps, Cloud Admins, CISO, Break-glass' },
      { tier: 'Tier 4: Critical / Regulated', desc: 'PHI, PCI, CJI, Federal, Encryption keys, Certificate authorities', frequency: 'Monthly automated + bi-weekly attestation + per-session recording + quarterly audit', examples: 'HIPAA Privacy Officer, PCI QSA, FedRAMP ATO team, Key Ceremony participants' },
    ],
  },
  bestPractices: {
    title: 'UAR Best Practices - Operationalize It',
    practices: [
      {
        name: 'Automate Evidence Collection',
        icon: Cpu,
        details: [
          'IdP (Entra/Okta/Ping) → export all role/group memberships via API/SCIM daily',
          'Cloud (AWS/Azure/GCP) → Cloud Asset Inventory + IAM Recommender + Access Analyzer',
          'SaaS → SCIM / SCIM 2.0 / APIs (Salesforce, GitHub, Slack, Jira, etc.)',
          'PAM → session metadata + command logs + credential checkouts',
          'Consolidate into single data lake (Snowflake/BigQuery/Redshift) for cross-system queries',
        ],
      },
      {
        name: 'Risk-Based Scoping (Not Everything Every Quarter)',
        icon: Shield,
        details: [
          'Tier 1 (standard): Automated quarterly - exception report only (no manual sign-off if clean)',
          'Tier 2 (elevated): Automated quarterly - manager attestation required',
          'Tier 3 (privileged): Monthly automated - manager + security attestation',
          'Tier 4 (critical): Monthly automated - bi-weekly attestation + quarterly deep-dive audit',
          'Contractors: Monthly automated - sponsor + vendor manager attestation',
        ],
      },
      {
        name: 'Review What Matters - Not Just "Who Has Access"',
        icon: AlertTriangle,
        details: [
          'Entitlement drift: current roles vs. job code / HR title / department',
          'Privilege creep: accumulated permissions over time (promotions, projects, incidents)',
          'Dormant privileges: granted >90 days ago, never used → auto-revoke candidate',
          'Segregation of Duties (SoD) violations: same user can deploy AND approve, create AND pay',
          'Orphaned access: no valid manager, no active ticket, no recent activity',
          'Cross-environment: dev access + prod access (should be mutually exclusive)',
        ],
      },
      {
        name: 'Remediation & Tracking',
        icon: Key,
        details: [
          'Every finding → Jira/GitHub/ServiceNow ticket with owner, SLA, evidence of closure',
          'SLA: Critical (SoD, prod write) = 48h; High = 5 days; Medium = 15 days; Low = 30 days',
          'Auto-revoke for dormant/clean exceptions after attestation window closes',
          'Escalation: unresolved → manager → director → CISO → audit committee',
          'Metrics: % reviewed on time, % revoked, % exceptions, mean time to remediate',
        ],
      },
      {
        name: 'Tooling Stack (Recommended)',
        icon: Layers,
        details: [
          'Identity Governance: Saviynt, SailPoint, Okta IGA, Entra ID Governance, Omada',
          'Cloud Permission Mgmt: Wiz, Orca, Ermetic, Sonrai, CloudKnox (Microsoft Permissions Mgmt)',
          'SaaS Access: Grip, Obsidian, DoControl, Valence, AppOmni',
          'PAM Session Review: CyberArk, BeyondTrust, Delinea, Teleport, Boundary',
          'Homegrown: IdP APIs + Cloud APIs + SaaS APIs → Data Lake → dbt/Metabase/PowerBI dashboards',
        ],
      },
      {
        name: 'Common Auditor Findings (And How to Preempt)',
        icon: CheckCircle,
        details: [
          'Finding: "No evidence of quarterly review" → Preempt: Automated IdP report + manager e-signature in ticket',
          'Finding: "Review only covers AD, not cloud/SaaS" → Preempt: Unified dashboard showing ALL systems',
          'Finding: "Privileged access not separately reviewed" → Preempt: Separate PIM/PAM review track',
          'Finding: "Contractors not reviewed" → Preempt: VMS→IdP sync + monthly sponsor attestation',
          'Finding: "No SoD analysis" → Preempt: Automated SoD rule engine (deploy≠approve, create≠pay)',
          'Finding: "Dormant accounts not disabled" → Preempt: 45-day inactivity → auto-disable workflow',
        ],
      },
    ],
  },
};

const darkChip = 'bg-surface-dark-200 border border-surface-dark-300 text-text-dark-primary';
const darkChipMuted = 'bg-surface-dark-200 border border-surface-dark-300 text-text-dark-secondary';

export default function UserAccessReview({ isDark = false }) {
  return (
    <div className={`py-16 ${isDark ? 'bg-dark-bg' : 'bg-surface-50'}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 dark:text-text-dark-primary mb-4">
            User Access Review - Coverage, Users & Frequency
          </h2>
          <p className="text-lg text-navy-600 dark:text-text-dark-secondary max-w-3xl mx-auto">
            What systems/applications must be reviewed, which user types, and the review frequency mandated by each framework - with risk-tiered operational guidance.
          </p>
        </div>

        {/* Scope */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-navy-900 dark:text-text-dark-primary mb-6 flex items-center gap-3">
            <Server className="w-6 h-6 text-indigo-600 dark:text-indigo-400" /> Systems & Applications in Scope
          </h3>
          <p className="text-navy-600 dark:text-text-dark-secondary mb-6 max-w-4xl">
            {uarData.scope.description}
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {uarData.scope.categories.map((cat, i) => (
              <div key={i} className={`grc-card p-6`}>
                <div className="flex items-center gap-3 mb-4">
                  <cat.icon className="grc-card-icon w-6 h-6" style={{ color: `var(--color-${cat.color}-600)` }} />
                  <h4 className="grc-card-title font-bold">{cat.name}</h4>
                </div>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-text-dark-secondary mb-4">
                  {cat.systems.map((sys, si) => (
                    <li key={si} className="flex gap-2"><CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" /> {sys}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5">
                  {cat.frameworks.map((fw, fi) => (
                    <span key={fi} className={`px-2 py-0.5 text-xs font-medium rounded-full ${isDark ? darkChip : 'bg-surface-200 border border-surface-300 text-navy-700'}`}>
                      {fw}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* User Types */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-navy-900 dark:text-text-dark-primary mb-6 flex items-center gap-3">
            <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" /> User Types That Must Be Reviewed
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {uarData.userTypes.categories.map((cat, i) => (
              <div key={i} className={`grc-card p-6`}>
                <div className="flex items-center gap-3 mb-4">
                  <cat.icon className="grc-card-icon w-6 h-6 text-purple-600 dark:text-purple-400" />
                  <h4 className="grc-card-title font-bold">{cat.name}</h4>
                </div>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-text-dark-secondary">
                  {cat.types.map((type, ti) => (
                    <li key={ti} className="flex gap-2"><CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" /> {type}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Frequency Matrix */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold text-navy-900 dark:text-text-dark-primary mb-4 flex items-center gap-3">
            <Shield className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> Review Frequency by Framework
          </h3>
          <p className="text-navy-600 dark:text-text-dark-secondary mb-6 max-w-4xl">{uarData.frequency.description}</p>
          <ResponsiveTable
            data={uarData.frequency.matrix}
            columns={[
              { key: 'framework', header: 'Framework', sortable: true },
              { key: 'standard', header: 'Standard Users', sortable: false },
              { key: 'privileged', header: 'Privileged', sortable: false },
              { key: 'highRisk', header: 'High-Risk', sortable: false },
              { key: 'contractors', header: 'Contractors', sortable: false },
              { key: 'production', header: 'Production', sortable: false },
              { key: 'automated', header: 'Automated', sortable: false }
            ]}
            caption="User access review frequency requirements by framework and user type"
            filename="uar-frequency-matrix.csv"
            exportLabel="Export Frequency Matrix"
            isDark={isDark}
            enableSort
            defaultSortKey="framework"
          />

          {/* Risk Tiers */}
          <h4 className="text-xl font-bold text-navy-900 dark:text-text-dark-primary mb-4">Risk-Tiered Operational Guidance</h4>
          <div className="grid md:grid-cols-2 gap-6">
            {uarData.frequency.riskTiers.map((tier, i) => (
              <div key={i} className={`grc-card p-6`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <h5 className="grc-card-title font-bold">{tier.tier}</h5>
                </div>
                <p className="text-sm text-navy-600 dark:text-text-dark-secondary mb-3"><span className="font-semibold">Scope:</span> {tier.desc}</p>
                <p className="text-sm font-semibold px-3 py-2 rounded-lg mb-3 bg-indigo-50 text-indigo-700 border border-indigo-100 dark:bg-[#1f2e40]/40 dark:border-[#4338ca] dark:text-[#c6d2e2]">
                  <span className="font-semibold">Frequency:</span> {tier.frequency}
                </p>
                <p className="text-xs text-navy-500 dark:text-text-dark-muted"><span className="font-semibold text-navy-600 dark:text-text-dark-muted">Examples:</span> {tier.examples}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Best Practices */}
        <section>
          <h3 className="text-2xl font-bold text-navy-900 dark:text-text-dark-primary mb-6 flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> Operational Best Practices
          </h3>
          <div className="space-y-6">
            {uarData.bestPractices.practices.map((practice, i) => (
              <div key={i} className={`grc-card p-6`}>
                <div className="flex items-center gap-3 mb-4">
                  <practice.icon className="grc-card-icon w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                  <h4 className="grc-card-title font-bold text-lg">{practice.name}</h4>
                </div>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-text-dark-secondary">
                  {practice.details.map((detail, di) => (
                    <li key={di} className="flex gap-2"><CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" /> {detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* How reviews run in practice */}
        <section id="uar-practice" className="mt-16">
          <h3 className="text-2xl font-bold text-navy-900 dark:text-text-dark-primary mb-3">How Access Reviews Run in Practice</h3>
          <p className="text-sm text-navy-600 dark:text-text-dark-secondary max-w-3xl mb-5">{UAR_PRACTICE_INTRO}</p>
          <div className="overflow-x-auto rounded border border-gray-200 dark:border-slate-700" tabIndex={0} role="region" aria-label="How reviews are run by organisation size">
            <table className="w-full text-sm" style={{ minWidth: 800 }}>
              <thead className="bg-gray-50 dark:bg-slate-800"><tr>{['Organisation', 'How the review is run', 'Where it slows down'].map((h) => <th key={h} scope="col" className="text-left p-3 font-semibold text-navy-900 dark:text-text-dark-primary">{h}</th>)}</tr></thead>
              <tbody>{UAR_PRACTICE_BY_SIZE.map((r) => <tr key={r[0]} className="border-t border-gray-200 dark:border-slate-700">{r.map((c, j) => <td key={j} className={j === 0 ? 'p-3 align-top text-navy-600 dark:text-text-dark-secondary font-semibold' : 'p-3 align-top text-navy-600 dark:text-text-dark-secondary'}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <h4 className="font-bold text-navy-900 dark:text-text-dark-primary mt-6 mb-2">Where the evidence ends up</h4>
          <div className="overflow-x-auto rounded border border-gray-200 dark:border-slate-700" tabIndex={0} role="region" aria-label="Evidence trail">
            <table className="w-full text-sm" style={{ minWidth: 800 }}>
              <thead className="bg-gray-50 dark:bg-slate-800"><tr>{['Evidence', 'Where it usually lives', 'The problem'].map((h) => <th key={h} scope="col" className="text-left p-3 font-semibold text-navy-900 dark:text-text-dark-primary">{h}</th>)}</tr></thead>
              <tbody>{UAR_EVIDENCE_TRAIL.map((r) => <tr key={r[0]} className="border-t border-gray-200 dark:border-slate-700">{r.map((c, j) => <td key={j} className={j === 0 ? 'p-3 align-top text-navy-600 dark:text-text-dark-secondary font-semibold' : 'p-3 align-top text-navy-600 dark:text-text-dark-secondary'}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <h4 className="font-bold text-navy-900 dark:text-text-dark-primary mt-6 mb-2">What auditors check for completeness</h4>
          <div className="overflow-x-auto rounded border border-gray-200 dark:border-slate-700" tabIndex={0} role="region" aria-label="Completeness checks">
            <table className="w-full text-sm" style={{ minWidth: 900 }}>
              <thead className="bg-gray-50 dark:bg-slate-800"><tr>{['What auditors check', 'What they want to see', 'What happens when it is missing'].map((h) => <th key={h} scope="col" className="text-left p-3 font-semibold text-navy-900 dark:text-text-dark-primary">{h}</th>)}</tr></thead>
              <tbody>{UAR_COMPLETENESS.map((r) => <tr key={r[0]} className="border-t border-gray-200 dark:border-slate-700">{r.map((c, j) => <td key={j} className={j === 0 ? 'p-3 align-top text-navy-600 dark:text-text-dark-secondary font-semibold' : 'p-3 align-top text-navy-600 dark:text-text-dark-secondary'}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="text-sm text-navy-600 dark:text-text-dark-secondary max-w-3xl mt-5">{UAR_ONE_PLACE}</p>
        </section>

        {/* How evidence collection works */}
        <section id="uar-evidence" className="mt-16">
          <h3 className="text-2xl font-bold text-navy-900 dark:text-text-dark-primary mb-3">How Evidence Collection Works</h3>
          <p className="text-sm text-navy-600 dark:text-text-dark-secondary max-w-3xl mb-5">{UAR_EVIDENCE_INTRO}</p>
          <div className="space-y-5 max-w-3xl">
            {UAR_EVIDENCE_COLLECTION.map((g) => (
              <div key={g.title}>
                <h4 className="font-bold text-navy-900 dark:text-text-dark-primary">{g.title} <span className="font-normal text-sm text-navy-600 dark:text-text-dark-secondary">({g.verdict})</span></h4>
                <ul className="mt-1.5 list-disc pl-5 space-y-1 text-sm text-navy-600 dark:text-text-dark-secondary">
                  {g.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Shared accounts */}
        <section id="uar-shared-accounts" className="mt-16">
          <details className="rounded-xl border border-gray-200 dark:border-slate-700 p-5">
            <summary className="cursor-pointer text-2xl font-bold text-navy-900 dark:text-text-dark-primary">Shared and generic accounts: how do we know who has access?</summary>
            <div className="mt-4 space-y-4 text-sm text-navy-600 dark:text-text-dark-secondary">
              <p>A shared account (for example admin@, a root or break-glass login, a social media login, a vendor portal or a database superuser) shows up in the identity system as one account, so a normal access review cannot see which people actually use it. The review has to look behind the account to the people who hold or can retrieve the credential. Yes, this belongs in the user access review, as a separate population with its own evidence.</p>
              <h4 className="font-bold text-navy-900 dark:text-text-dark-primary">How to find out who has access</h4>
              <div className="overflow-x-auto rounded border border-gray-200 dark:border-slate-700" tabIndex={0} role="region" aria-label="Ways to identify shared account users">
                <table className="w-full text-sm" style={{ minWidth: 760 }}>
                  <thead className="bg-gray-50 dark:bg-slate-800"><tr>{['Source', 'What it tells you'].map((h) => <th key={h} scope="col" className="text-left p-3 font-semibold text-navy-900 dark:text-text-dark-primary">{h}</th>)}</tr></thead>
                  <tbody>{[
                    ['Shared account register', 'Each shared account with its purpose, system, business owner, named authorised users and approval date. This is the list you review against.'],
                    ['Password vault or PAM tool (e.g. 1Password, Bitwarden, CyberArk, Delinea, BeyondTrust)', 'Who can view, copy or check out the credential, and a log of each checkout with user and time. The vault sharing list is the real access list.'],
                    ['Identity provider or SSO groups', 'If the shared app sits behind SSO, the group membership shows who can launch it.'],
                    ['MFA device or phone number', 'Whose phone or authenticator receives the code. This is often the hidden owner.'],
                    ['Mailbox delegation and distribution lists', 'For shared mailboxes, who has delegate or full access rights.'],
                    ['System and session logs', 'Logins by source IP, device and time, matched to vault checkouts, to spot use by someone not on the list.'],
                    ['Interviews with the owner', 'Confirms who really knows the password, including people outside the vault.'],
                  ].map((r) => <tr key={r[0]} className="border-t border-gray-200 dark:border-slate-700">{r.map((c, j) => <td key={j} className={j === 0 ? 'p-3 align-top font-semibold' : 'p-3 align-top'}>{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
              <h4 className="font-bold text-navy-900 dark:text-text-dark-primary">Review steps</h4>
              <ol className="list-decimal pl-5 space-y-1">
                <li>Find every shared and generic account: search the identity provider, systems and SaaS apps for non-personal names (admin, test, support, info, root) and accounts with no named owner.</li>
                <li>For each, record the business owner, purpose and the named people allowed to use it, with the approval behind each person.</li>
                <li>Pull the actual list of people from the vault, SSO groups, mailbox delegation and MFA settings.</li>
                <li>The owner reviews actual against approved and confirms each person still needs access.</li>
                <li>Remove anyone not approved and <strong>rotate the password</strong> whenever someone with knowledge of it leaves or changes role; removing a person from a list does not stop them using a password they remember.</li>
                <li>Check vault checkout and login logs for use outside approved people or times.</li>
                <li>Decide whether each account can be removed or replaced with individual accounts; keep a reasoned exception for any that must stay.</li>
              </ol>
              <h4 className="font-bold text-navy-900 dark:text-text-dark-primary">Controls that make this reviewable</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>Shared credentials live only in a vault or PAM tool, never in spreadsheets, chat or notes.</li>
                <li>Use individual named accounts with role-based access wherever the system allows; shared logins are the exception.</li>
                <li>Break-glass accounts are sealed in the vault, alert when used, and are rotated after each use.</li>
                <li>MFA on shared accounts is tied to the vault or a managed device, not one person&apos;s personal phone.</li>
                <li>Leaver and mover processes include a step to rotate shared passwords the person knew.</li>
                <li>Review frequency is higher than for normal accounts, often monthly or quarterly, because accountability is weaker.</li>
              </ul>
              <h4 className="font-bold text-navy-900 dark:text-text-dark-primary">Evidence an auditor will ask for</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>Shared account register with owners and approved users</li>
                <li>Vault sharing list and checkout log for the review period</li>
                <li>Signed review by the owner showing actual vs approved users and actions taken</li>
                <li>Password rotation records after leavers, linked to the HR leaver list</li>
                <li>Approved exceptions for shared accounts that cannot be removed</li>
              </ul>
              <p><strong>Common finding:</strong> a former employee still knew the password of a shared admin account that was never rotated after they left. The fix is rotation tied to the leaver process and vault-only storage.</p>
              <p><strong>Framework links:</strong> ISO/IEC 27001:2022 A.5.16 (identity management, where shared identities need approval and documentation), A.5.18 (access rights review) and A.8.2 (privileged access); SOC 2 CC6.1 to CC6.3; PCI DSS v4.0 Requirement 8.2.2 (shared or generic IDs only on an exception basis and tied to an individual).</p>
            </div>
          </details>
        </section>

        {/* Personal access tokens */}
        <section id="uar-personal-access-tokens" className="mt-16">
          <details className="rounded-xl border border-gray-200 dark:border-slate-700 p-5">
            <summary className="cursor-pointer text-2xl font-bold text-navy-900 dark:text-text-dark-primary">Personal access tokens (PATs): the access that skips your login controls</summary>
            <div className="mt-4 space-y-4 text-sm text-navy-600 dark:text-text-dark-secondary">
              <p>A personal access token is a long string a user creates in a tool such as GitHub, GitLab, Azure DevOps, Atlassian or a data platform, to let scripts and integrations act as that user. It works like a password, but it bypasses SSO login and MFA at the point of use, often has broad scope, and can live for months. It rarely shows up in a normal user access review, because the review looks at the account, not the tokens behind it.</p>
              <h4 className="font-bold text-navy-900 dark:text-text-dark-primary">Why PATs are risky</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>Leaked in code, CI logs, chat or tickets and used by attackers without any MFA prompt.</li>
                <li>Scoped wider than needed, for example full repository or admin rights for a read-only script.</li>
                <li>No expiry, or an expiry far in the future.</li>
                <li>May keep working after the person leaves, depending on the tool and how deprovisioning is set up.</li>
                <li>Business-critical jobs quietly depend on one person&apos;s token, so revoking it breaks production.</li>
              </ul>
              <h4 className="font-bold text-navy-900 dark:text-text-dark-primary">Controls</h4>
              <div className="overflow-x-auto rounded border border-gray-200 dark:border-slate-700" tabIndex={0} role="region" aria-label="PAT controls">
                <table className="w-full text-sm" style={{ minWidth: 760 }}>
                  <thead className="bg-gray-50 dark:bg-slate-800"><tr>{['Control', 'What good looks like'].map((h) => <th key={h} scope="col" className="text-left p-3 font-semibold text-navy-900 dark:text-text-dark-primary">{h}</th>)}</tr></thead>
                  <tbody>{[
                    ['Policy', 'PATs allowed only where no better option exists; prefer app identities such as GitHub Apps, service principals, OIDC federation for CI/CD, or short-lived tokens.'],
                    ['Platform settings', 'Use organisation settings to restrict or require approval of PATs, allow only fine-grained tokens where the platform supports them, and set a maximum lifetime.'],
                    ['Least privilege', 'Each token limited to the repositories, projects and actions it needs; read-only by default.'],
                    ['Expiry and rotation', 'Short maximum lifetime (for example 30 to 90 days) and rotation before expiry.'],
                    ['Storage', 'Tokens kept in a secrets manager or vault, never in code, config files or chat; secret scanning with push protection enabled.'],
                    ['Inventory', 'Pull a list of active tokens from the platform admin console, API or audit log: owner, scopes, created date, expiry, last used.'],
                    ['Leavers', 'Offboarding includes revoking the person\'s tokens and checking no jobs depend on them.'],
                    ['Monitoring', 'Alert on token creation with high scopes, use from unusual locations, and tokens found by secret scanning.'],
                  ].map((r) => <tr key={r[0]} className="border-t border-gray-200 dark:border-slate-700">{r.map((c, j) => <td key={j} className={j === 0 ? 'p-3 align-top font-semibold' : 'p-3 align-top'}>{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
              <h4 className="font-bold text-navy-900 dark:text-text-dark-primary">Including PATs in the access review</h4>
              <ol className="list-decimal pl-5 space-y-1">
                <li>Export the active token list from each platform that allows PATs.</li>
                <li>Match each token owner to the HR active list; any token owned by a leaver is revoked immediately.</li>
                <li>The owner&apos;s manager or the system owner confirms each token is still needed and its scope is right.</li>
                <li>Revoke unused tokens (for example no use in 90 days) and any without an expiry.</li>
                <li>Move long-lived automation tokens to app or service identities with a named owner.</li>
              </ol>
              <h4 className="font-bold text-navy-900 dark:text-text-dark-primary">Evidence an auditor will ask for</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>Platform settings showing PAT restrictions, approval and maximum lifetime</li>
                <li>Dated token inventory with owner, scope, expiry and last used</li>
                <li>Review sign-off and revocation records, including tokens owned by leavers</li>
                <li>Secret scanning and push protection configuration, and how detected tokens were handled</li>
              </ul>
              <p><strong>Common finding:</strong> a former contractor&apos;s token with write access to production repositories was still valid months after they left and was later found in a public repository. Fix: token revocation in the leaver process, maximum token lifetime, and secret scanning.</p>
              <p><strong>Framework links:</strong> ISO/IEC 27001:2022 A.5.16, A.5.17 (authentication information), A.5.18 and A.8.2; SOC 2 CC6.1 to CC6.3; NIST CSF 2.0 PR.AA. Related: <a className="ui-link" href="/knowledge?topic=secrets">Secrets Scanning</a>.</p>
            </div>
          </details>
        </section>

        {/* Accounts not removed */}
        <section id="uar-not-removed" className="mt-16">
          <details className="rounded-xl border border-gray-200 dark:border-slate-700 p-5">
            <summary className="cursor-pointer text-2xl font-bold text-navy-900 dark:text-text-dark-primary">When a few accounts were not removed: what to do and what to recommend</summary>
            <div className="mt-4 space-y-4 text-sm text-navy-600 dark:text-text-dark-secondary">
              <p>A common situation: the review or a leaver check finds two or three accounts that should already be gone, such as people who left months ago, or access a reviewer marked &quot;remove&quot; that was never actually removed. A small number does not mean the problem is small. What matters is what those accounts could reach, whether anyone used them, and why the control missed them.</p>

              <h4 className="font-bold text-navy-900 dark:text-text-dark-primary">1. Contain it now (same day)</h4>
              <ol className="list-decimal pl-5 space-y-1">
                <li>Disable the accounts immediately; delete later once evidence is kept.</li>
                <li>Revoke their sessions, tokens, API keys and personal access tokens, and rotate any shared passwords they knew.</li>
                <li>Take screenshots or exports showing the account status before and after, with dates.</li>
              </ol>

              <h4 className="font-bold text-navy-900 dark:text-text-dark-primary">2. Check whether the access was used</h4>
              <ol className="list-decimal pl-5 space-y-1">
                <li>Pull login and activity logs from the leave date (or the review decision date) to today.</li>
                <li>If there was any activity after the person left, treat it as a security incident: find out what was accessed or changed, and follow the incident process.</li>
                <li>If there was no activity, keep the log extract as evidence; it is the main thing that limits the impact.</li>
              </ol>

              <h4 className="font-bold text-navy-900 dark:text-text-dark-primary">3. Size it</h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  ['What could the account reach?', 'Privileged or production access is far more serious than read-only access to a low-risk tool.'],
                  ['Was it used after the person left?', 'Used is an incident; unused is a control failure with no known impact.'],
                  ['How long was it active?', 'Days is a timing issue; months points to a broken process.'],
                  ['Is it isolated or wider?', 'Re-run the leaver check for the whole period and all in-scope systems, not only the ones you found. Two or three found often means more not yet found.'],
                  ['Was there another barrier?', 'For example SSO already disabled, so the app could not be reached without the network or identity provider.'],
                  ['How was it found?', 'Found by your own review shows the detective control works; found by the auditor is worse.'],
                ].map(([t, d]) => <div key={t} className="rounded-lg border border-gray-200 dark:border-slate-700 p-3"><p className="font-semibold text-navy-900 dark:text-text-dark-primary">{t}</p><p>{d}</p></div>)}
              </div>

              <h4 className="font-bold text-navy-900 dark:text-text-dark-primary">4. Find the root cause</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>The app is not connected to SSO or automatic deprovisioning, so removal relied on a manual ticket.</li>
                <li>The HR leaver notice was late, or contractors are not in the HR system at all.</li>
                <li>The review decision was recorded but no removal ticket was raised, or the ticket was closed without proof.</li>
                <li>A local or secondary account existed outside the identity provider.</li>
                <li>No regular check compares HR leavers with active accounts.</li>
              </ul>

              <h4 className="font-bold text-navy-900 dark:text-text-dark-primary">5. What I would recommend (GRC view)</h4>
              <div className="overflow-x-auto rounded border border-gray-200 dark:border-slate-700" tabIndex={0} role="region" aria-label="Recommendations for accounts not removed">
                <table className="w-full text-sm" style={{ minWidth: 640 }}>
                  <thead className="bg-gray-50 dark:bg-slate-800"><tr>{['Recommendation', 'Why'].map((h) => <th key={h} scope="col" className="text-left p-3 font-semibold text-navy-900 dark:text-text-dark-primary">{h}</th>)}</tr></thead>
                  <tbody>{[
                    ['Log it as a control deviation in the issue tracker, with an owner and due date', 'It shows the issue is managed, not hidden, and feeds risk and management reporting.'],
                    ['Connect the affected apps to SSO and automatic deprovisioning from HR', 'Removes the manual step that failed.'],
                    ['Run a regular reconciliation of HR leavers against active accounts in every in-scope system', 'Catches the next miss quickly, including apps outside SSO.'],
                    ['Bring contractors into the same leaver process, with an end date on the account', 'Contractors are the most common gap.'],
                    ['Close the loop on every review: decision, removal ticket, proof of removal', 'A decision without proof of removal does not count.'],
                    ['Track a metric: leaver accounts removed within the agreed time', 'Shows the fix works and gives early warning.'],
                    ['Look back over the whole audit period and report the full result', 'Auditors will test it anyway; finding the rest yourself is far better.'],
                  ].map((r) => <tr key={r[0]} className="border-t border-gray-200 dark:border-slate-700">{r.map((c, j) => <td key={j} className={j === 0 ? 'p-3 align-top font-medium text-navy-900 dark:text-text-dark-primary' : 'p-3 align-top'}>{c}</td>)}</tr>)}</tbody>
                </table>
              </div>

              <h4 className="font-bold text-navy-900 dark:text-text-dark-primary">6. How the auditor will see it</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>Auditors usually test every leaver in the period for timely removal, so these accounts will appear as exceptions. Tell the auditor early and give them the facts; do not try to fix the record quietly.</li>
                <li>They will weigh the same factors: access level, use after leaving, how long, how many out of the total leavers, and any other barrier.</li>
                <li>Likely outcomes range from an exception noted with no wider impact, to a SOC 2 exception in the report, an ISO 27001 nonconformity, or a deficiency in a financial controls audit if the system matters for financial reporting.</li>
                <li>What helps most: proof the accounts were not used, a complete look-back, a clear root cause, and corrective action already under way.</li>
              </ul>

              <h4 className="font-bold text-navy-900 dark:text-text-dark-primary">Evidence pack</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>List of affected accounts with leave date, removal date and days active</li>
                <li>Before and after screenshots or exports of account status</li>
                <li>Activity log extract from leave date to removal, with the conclusion</li>
                <li>Full-period reconciliation of leavers against active accounts</li>
                <li>Issue tracker entry with root cause, owner, corrective actions and dates</li>
                <li>Incident record, if any activity was found after leaving</li>
              </ul>

              <p><strong>How to say it in an interview:</strong> I would disable the accounts the same day, revoke their tokens and rotate anything shared, then check the logs for any use after the person left. If there was use, it becomes an incident. Then I would look back over the whole period, find the root cause, log it as a deviation with an owner, and fix the process, for example by connecting the apps to SSO and adding a regular leaver reconciliation. I would tell the auditor early, with evidence of no use and the corrective plan.</p>
              <p><strong>Framework links:</strong> ISO/IEC 27001:2022 A.5.18 (access rights, including removal), A.6.5 (responsibilities after termination), A.5.24 to A.5.26 (incident handling if there was use) and clause 10.2 (nonconformity and corrective action); SOC 2 CC6.2 (removing access when no longer needed) and CC4.2 (communicating and fixing deficiencies).</p>
            </div>
          </details>
        </section>

        {/* Where AI helps */}
        <section id="uar-ai" className="mt-16">
          <h3 className="text-2xl font-bold text-navy-900 dark:text-text-dark-primary mb-3">Where AI Helps in Access Reviews</h3>
          <p className="text-sm text-navy-600 dark:text-text-dark-secondary max-w-3xl mb-5">{UAR_AI_INTRO}</p>
          <div className="overflow-x-auto rounded border border-gray-200 dark:border-slate-700" tabIndex={0} role="region" aria-label="AI in access reviews">
            <table className="w-full text-sm" style={{ minWidth: 1000 }}>
              <thead className="bg-gray-50 dark:bg-slate-800"><tr>{['Use', 'How AI helps', 'Example flag', 'What the reviewer still does'].map((h) => <th key={h} scope="col" className="text-left p-3 font-semibold text-navy-900 dark:text-text-dark-primary">{h}</th>)}</tr></thead>
              <tbody>{UAR_AI_USES.map((r) => <tr key={r[0]} className="border-t border-gray-200 dark:border-slate-700">{r.map((c, j) => <td key={j} className={j === 0 ? 'p-3 align-top text-navy-600 dark:text-text-dark-secondary font-semibold' : 'p-3 align-top text-navy-600 dark:text-text-dark-secondary'}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <h4 className="font-bold text-navy-900 dark:text-text-dark-primary mt-6 mb-2">Safeguards</h4>
          <div className="overflow-x-auto rounded border border-gray-200 dark:border-slate-700" tabIndex={0} role="region" aria-label="AI safeguards">
            <table className="w-full text-sm" style={{ minWidth: 600 }}>
              <thead className="bg-gray-50 dark:bg-slate-800"><tr>{['Safeguard', 'Why it matters'].map((h) => <th key={h} scope="col" className="text-left p-3 font-semibold text-navy-900 dark:text-text-dark-primary">{h}</th>)}</tr></thead>
              <tbody>{UAR_AI_SAFEGUARDS.map((r) => <tr key={r[0]} className="border-t border-gray-200 dark:border-slate-700">{r.map((c, j) => <td key={j} className={j === 0 ? 'p-3 align-top text-navy-600 dark:text-text-dark-secondary font-semibold' : 'p-3 align-top text-navy-600 dark:text-text-dark-secondary'}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}