import { FRAMEWORKS } from './registry.js';
import { VISIBLE_DOMAINS, CONTROLS, FRAMEWORK_ORDER } from './controlDomains.js';
import { GENERIC_ASSESSMENT, PRIVACY_ASSESSMENT_EXTRA } from './assessments.js';
import { ANNEX_A_CONTROLS } from './iso27001AnnexA.js';
import { TSC_SERIES } from './tscCriteria.js';
import { DPDPA_RULE_CARDS, NOV2026_QUESTIONS } from './nov2026Updates.js';
import { CHEAT_SHEETS } from './cheatSheets.js';
import { UCF_CONTROLS } from './unifiedControls.js';
import interviewData from './interview-roles.json';
import { INTERVIEW_DOMAINS, domainNamesFor } from './interviewDomains.js';

export const SEARCH_CATEGORIES = [
  'Rules',
  'Controls',
  'Frameworks & Standards',
  'Policy & Control Modules',
  'Persona Requirements',
  'Control Domains & Mappings',
  'GRC Knowledge Base',
  'Interview Questions',
];

export const SUGGESTIONS = [
  'Rule 7',
  'DPO',
  'A.8.15',
  'Breach notice',
  'Passwords',
  'Contractors',
  'Azure',
  'Vendor Risk',
  'ISO 42001',
  'Background Checks',
  'MFA',
  'Network Security',
  'Incident Response',
  'Access Reviews',
  'Data Privacy',
  'Backup & Recovery',
];

// ---------- text helpers ----------
const norm = (s = '') =>
  String(s)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

function tokenize(...inputs) {
  const set = new Set();
  for (const val of inputs) {
    for (const t of String(val || '').split(/[^a-z0-9+#.()-]+/i)) {
      const w = norm(t);
      if (w.length > 1) set.add(w);
    }
  }
  return [...set];
}

// ---------- alias / synonym dictionary ----------
const ALIASES = {
  azure: ['azure', 'azure ad', 'aad', 'entra', 'entra id', 'windows'],
  aws: ['aws', 'amazon', 'cloudtrail'],
  gcp: ['gcp', 'google cloud', 'google'],
  cloud: ['cloud', 'multi-cloud', 'saas', 'iaas', 'paas', 'aws', 'azure', 'gcp', 'alibaba'],
  password: ['password', 'passwords', 'passphrase', 'credential', 'credentials'],
  passwords: ['password', 'passwords', 'passphrase', 'credential', 'credentials'],
  mfa: ['mfa', '2fa', 'two-factor', 'otp', 'totp', 'authenticator', 'multi-factor'],
  sso: ['sso', 'single sign-on', 'idp', 'identity provider', 'okta', 'federated'],
  yubikey: ['yubikey', 'fido2', 'webauthn', 'security key', 'phishing-resistant mfa'],
  contractor: ['contractor', 'contractors', 'consultant', 'third-party', 'vendors'],
  contractors: ['contractor', 'contractors', 'consultant', 'third-party'],
  intern: ['intern', 'interns', 'trainee', 'trainees', 'student', 'internship'],
  fte: ['fte', 'ftes', 'full-time', 'employee', 'employees'],
  vendor: ['vendor', 'vendors', 'supplier', 'third-party', 'sub-processor', 'procurement'],
  dpa: ['dpa', 'data processing agreement', 'baa', 'scc', 'sccs', 'schrems'],
  'background check': ['background check', 'background checks', 'background verification', 'screening', 'pre-employment'],
  background: ['background check', 'background checks', 'background verification', 'screening', 'due diligence'],
  uar: ['uar', 'user access review', 'access review', 'recertification', 'attestation'],
  iam: ['iam', 'identity', 'access', 'rbac', 'scim', 'provisioning', 'entitlement'],
  firewall: ['firewall', 'firewalls', 'security group', 'security groups', 'nacl', 'egress', 'ingress', 'waf'],
  network: ['network', 'networks', 'segmentation', 'vpc', 'vnet', 'subnet', 'dmz', 'zero trust', 'ztna'],
  backup: ['backup', 'backups', 'restore', 'recovery', 'disaster recovery', 'bcp', 'business continuity', 'rto', 'rpo'],
  logging: ['logging', 'log', 'logs', 'monitoring', 'siem', 'audit trail', 'observability', 'telemetry'],
  monitoring: ['monitoring', 'logging', 'siem', 'observability', 'alerting'],
  'incident response': ['incident response', 'incident', 'ir', 'breach', 'notification', 'forensics', 'tabletop', 'containment'],
  incident: ['incident', 'incident response', 'breach', 'notification', 'forensics'],
  encryption: ['encryption', 'encrypt', 'cipher', 'kms', 'key management', 'tls', 'at rest', 'in transit', 'aes'],
  database: ['database', 'databases', 'db', 'data store', 'data stores', 'rds', 'cassandra'],
  vpn: ['vpn', 'remote access', 'vpc', 'subnet', 'segmentation', 'tailscale'],
  passwordless: ['passwordless', 'passkeys', 'fido2', 'webauthn', 'windows hello'],
  jit: ['jit', 'just-in-time', 'just in time', 'privileged access', 'elevation'],
  soc2: ['soc 2', 'soc2', 'trust services'],
  'user access review': ['uar', 'user access review', 'access review', 'recertification', 'attestation'],
  'access review': ['access review', 'access reviews', 'uar', 'recertification', 'attestation'],
  'data privacy': ['data privacy', 'privacy', 'gdpr', 'dpdpa', 'consent'],
  'vendor risk': ['vendor risk', 'vendor risk management', 'third-party risk', 'vrm'],
  'iso 42001': ['iso 42001', '42001', 'ai governance', 'ai management system'],
  'patch': ['patch', 'patching', 'remediation window', 'vulnerability', 'cve'],
  'patch sla': ['patch', 'patching', 'remediation window', 'sla', 'severity'],
  'severity': ['severity', 'p0', 'p1', 'p2', 'p3', 'critical', 'high', 'medium', 'low'],
  'p0': ['p0', 'sev 0', 'critical', 'emergency', '15 min', '60 minutes', 'highest'],
  'p1': ['p1', 'sev 1', 'high', '96h', '24h'],
  'siem': ['siem', 'log aggregation', 'correlation', 'security operations center', 'retention'],
  retention: ['retention', 'log retention', 'hot', 'warm', 'cold', '181 days', '180 days', 'cert-in'],
  byod: ['byod', 'bring your own device', 'mdm', 'mam', 'device compliance'],
  hybrid: ['hybrid', 'remote', 'on-the-go', 'workforce', 'field', 'on site'],
  dpdp: ['dpdp', 'dpdpa', 'india privacy law', 'digital personal data protection'],
  dpdpa: ['dpdp', 'dpdpa', 'india privacy law', 'digital personal data protection'],
  'india privacy law': ['dpdp', 'dpdpa', 'digital personal data protection'],
  'india privacy': ['dpdp', 'dpdpa', 'digital personal data protection'],
  'breach notice': ['breach notification', 'breach intimation', 'rule 7', 'art. 33', 'breach notification rule', '72 hours'],
  'breach notification': ['breach notification', 'breach intimation', 'rule 7', 'art. 33', 'breach notification rule', '72 hours'],
  dpo: ['dpo', 'data protection officer', 'grievance', 'privacy officer', 'contact person', 'encarregado'],
  'data protection officer': ['dpo', 'data protection officer', 'grievance', 'privacy officer'],
  'cheat sheet': ['cheat sheet', 'cheat sheets', 'one-page table'],
  crosswalk: ['crosswalk', 'mapping', 'unified control framework', 'common controls'],
};

// ---------- hard-coded result boosts for the most common queries ----------
const SEARCH_BOOST = {
  azure: ['password-policies', 'fedramp', 'soc2', 'iso-27001-la', 'nist'],
  aws: ['fedramp', 'soc2', 'iso-27001-la', 'nist', 'vendor-risk'],
  gcp: ['fedramp', 'soc2', 'iso-27001-la', 'nist'],
  password: ['password-policies', 'domain-access'],
  passwords: ['password-policies', 'domain-access', 'domain-passwords'],
  mfa: ['password-policies', 'domain-access', 'domain-passwords', 'access-governance'],
  sso: ['password-policies', 'domain-identity', 'domain-access'],
  yubikey: ['password-policies', 'domain-passwords'],
  contractor: ['persona-contractor', 'access-governance', 'vendor-risk'],
  contractors: ['persona-contractor', 'access-governance', 'vendor-risk'],
  intern: ['persona-intern'],
  interns: ['persona-intern'],
  fte: ['persona-fte'],
  'full-time': ['persona-fte'],
  vendor: ['vendor-risk', 'persona-contractor', 'domain-vendor'],
  vendors: ['vendor-risk', 'persona-contractor', 'domain-vendor'],
  dpa: ['vendor-risk'],
  'background check': ['persona-fte', 'persona-contractor', 'access-governance'],
  'background checks': ['persona-fte', 'persona-contractor', 'access-governance'],
  background: ['persona-fte', 'persona-contractor', 'access-governance'],
  uar: ['user-access-review', 'domain-access'],
  'user access review': ['user-access-review', 'domain-access'],
  'access review': ['user-access-review', 'domain-access'],
  firewall: ['domain-firewall', 'domain-network'],
  network: ['domain-network', 'domain-firewall'],
  backup: ['domain-backup'],
  logging: ['domain-logging', 'domain-monitoring'],
  monitoring: ['domain-monitoring', 'domain-logging'],
  'incident response': ['domain-incident'],
  incident: ['domain-incident'],
  encryption: ['domain-encryption'],
  database: ['domain-database'],
  database_: ['domain-database'],
  'change management': ['domain-change'],
  'data privacy': ['domain-privacy', 'ai-privacy', 'domain-encryption'],
  'vendor risk': ['vendor-risk', 'domain-vendor'],
  'iso 42001': ['iso-42001'],
  'ai governance': ['iso-42001', 'ai-privacy'],
  patch: ['secops-vuln', 'hybrid-security'],
  'patch sla': ['secops-vuln'],
  severity: ['secops-vuln', 'secops-ir'],
  p0: ['secops-ir', 'secops-vuln'],
  p1: ['secops-ir', 'secops-vuln'],
  siem: ['secops-logging', 'hybrid-security'],
  retention: ['secops-logging'],
  byod: ['hybrid-security', 'domain-access'],
  hybrid: ['hybrid-security', 'secops-vuln'],
};

// ---------- region synonyms used as hidden tags ----------
const REGION_TAGS = {
  'Global': ['global', 'worldwide'],
  'United States': ['united states', 'usa', 'us', 'america', 'federal'],
  'United States (Federal)': ['united states', 'usa', 'us', 'america', 'federal', 'government agency'],
  'European Union': ['european union', 'eu', 'europe', 'eea', 'european'],
  'India': ['india', 'indian', 'asia'],
  'China': ['china', 'chinese', 'asia'],
  'Singapore': ['singapore', 'asia'],
  'Brazil': ['brazil', 'south america', 'portuguese'],
};

// ---------- extra hidden keyword/tag sets per framework (beyond task text) ----------
const FRAMEWORK_KEYWORDS = {
  'iso-27001-la': ['isms', 'iso 27001', '27001', 'information security management system', 'lead auditor', 'audit', 'certification', 'security controls', 'encryption', 'access control', 'incident response', 'business continuity', 'risk management', 'vendor management', 'statement of applicability', 'annex', 'internal audit'],
  'iso27001-li': ['isms', 'iso 27001', '27001', 'information security management system', 'lead implementer', 'implementation', 'security controls', 'risk assessment', 'encryption', 'access control', 'statement of applicability', 'soa'],
  iso31000: ['risk management', 'enterprise risk', 'risk register', 'risk assessment', 'risk appetite', 'grc', 'iso 31000', 'treasure map risk'],
  iso27701: ['privacy', 'pims', 'privacy information management', 'personal data', 'data protection', 'dsar', 'gdpr', 'consent', 'privacy notice', 'controller', 'processor', 'data privacy', 'privacy policy'],
  'pci-dss-v4': ['pci', 'pci dss', 'payment cards', 'cardholder data', 'credit card', 'card data environment', 'cde', 'pan', 'tokenization', 'qsa', 'srip', 'encryption', 'segmentation', 'scoping'],
  soc2: ['soc 2', 'trust services', 'tsc', 'aicpa', 'cloud security', 'encryption', 'access control', 'availability', 'confidentiality', 'integrity', 'privacy', 'security controls', 'vendor management', 'cc6', 'cc7'],
  hipaa: ['hipaa', 'health', 'healthcare', 'medical', 'phi', 'ephi', 'protected health information', 'patient data', 'ehr', 'baa', 'business associate', 'encryption', 'breach notification', 'privacy', 'security rule', 'hippa'],
  nist: ['nist', 'csf', 'cybersecurity framework', 'cf', 'identify', 'protect', 'detect', 'respond', 'recover', 'encryption', 'access control', 'risk management', 'nist csf 2.0'],
  'cippe-us': ['critical infrastructure', 'united states', 'usa', 'federal', 'homeland security', 'cyber security', 'essential industries', 'cip'],
  hitrust: ['hitrust', 'healthcare', 'health information trust', 'phi', 'certification', 'shared responsibility', 'maturity', 'hipaa'],
  coppa: ['coppa', 'children', 'kids', 'minors', 'child privacy', 'parental consent', 'verification', 'ver', 'online', 'website', 'mobile apps', 'ftc', 'safe harbor'],
  'ccpa-cpra': ['ccpa', 'cpra', 'california', 'consumer privacy', 'calpriv', 'opt out', 'do not sell', 'dsar', 'sensitive personal information', 'spi', 'access request', 'deletion request'],
  gdpr: ['gdpr', 'general data protection regulation', 'european union', 'eu', 'eea', 'privacy', 'data protection', 'personal data', 'consent', 'dsar', 'erasure', 'right to be forgotten', 'breach notification', '72 hour', 'data subject', 'controller', 'processor', 'dpia', 'ropa'],
  'cippe-eu': ['critical infrastructure', 'european union', 'eu', 'nis2', 'essential entity', 'cyber security', 'essential services'],
  dpdpa: ['dpdpa', 'dpdp act', 'india', 'digital personal data protection act', 'personal data', 'consent', 'data fiduciary', 'data principal', 'data protection board', 'breach notification', 'children consent'],
  sebi: ['sebi', 'securities', 'stock market', 'capital markets', 'india', 'trading', 'exchange', 'cyber security', 'brokers', 'risk management'],
  rbi: ['rbi', 'reserve bank', 'banking', 'banks', 'financial', 'india', 'payment systems', 'cyber security', 'fintech'],
  cscrf: ['cscrf', 'india cyber security', 'cyber security framework', 'csirt', 'incident', 'cert', 'cyber crisis management', 'availability', 'forensic'],
  ccss: ['ccss', 'cryptocurrency security standard', 'crypto', 'key custody', 'wallet', 'c4', 'multisig', 'proof of reserve'],
  'isf-sogp': ['isf', 'sogp', 'standard of good practice', 'information security forum'],
  cobit: ['cobit', 'cobit 7', 'cobit 2019', 'isaca', 'it governance', 'edm', 'apo', 'bai', 'dss', 'mea', 'design factors', 'governance objectives'],
  gli19: ['gli-19', 'gli 19', 'gaming laboratories', 'interactive gaming', 'igaming', 'online casino', 'rng', 'sports betting', 'gaming'],
  'trai-whatsapp': ['trai', 'tcccpr', 'dlt', 'sms', 'header', 'sender id', 'template', 'consent', 'dnd', 'telemarketer', 'whatsapp', 'bsp', 'business solution provider', 'meta', 'messaging', 'cpaas'],
  'pmla-vda': ['pmla', 'fiu-ind', 'fiu ind', 'aml', 'cft', 'kyc', 'str', 'vda', 'crypto', 'money laundering', 'travel rule'],
  'cert-in': ['cert in', 'cert-in', 'india', 'incident response', 'cyber security', 'mandatory directives', '6 hour reporting', '180 day logs', 'vpn logs', 'csirt', 'coordination'],
  lgpd: ['lgpd', 'lei geral', 'brazil', 'anpd', 'data protection', 'privacy', 'personal data', 'consent', 'portuguese'],
  pdpa: ['pdpa', 'singapore', 'personal data protection act', 'privacy', 'consent', 'data protection officer', 'pdpc', 'personal data', 'dpo'],
  pipl: ['pipl', 'china', 'chinese', 'personal information protection law', 'personal information', 'privacy', 'data protection', 'cross-border', 'security assessment', 'cac', 'sensitive personal information', 'consent', 'privacy policy'],
  cis: ['cis', 'cis controls', 'center for internet security', 'v8', 'cyber hygiene', 'implementation groups', 'ig1', 'ig2', 'ig3', 'essential security', 'saf', '18 controls', 'baseline'],
  fedramp: ['fedramp', 'federal risk', 'authorization', 'fisma', 'us federal', 'government', 'government cloud', 'agency', 'cloud service provider', 'csp', 'jab', 'security assessment'],
  'iso-22317': ['iso 22317', 'bia', 'business impact analysis', 'business continuity', 'mtp', 'mtd', 'mpr', 'rto', 'recovery', 'criticality', 'dependency'],
  aigp: ['aigp', 'iapp', 'ai', 'artificial intelligence', 'ai governance', 'ai act', 'model governance', 'model risk', 'bias', 'responsible ai', 'algorithm', 'automated decision', 'governance professional', 'certification'],
};

// ---------- framework entries ----------
function frameworkEntries() {
  return Object.values(FRAMEWORKS)
    .filter(fw => fw && fw.id)
    .map(fw => {
      const rawWeeks = fw.weeksData || fw.weeks || fw.modules || [];
      const weeks = Array.isArray(rawWeeks) ? rawWeeks : [];
      const allTasks = weeks.flatMap(w => {
        if (Array.isArray(w.days) && w.days.length > 0) {
          return w.days.flatMap(d => {
            if (Array.isArray(d.tasks)) return d.tasks;
            return [{ title: d.title, control: d.control, how: d.how, check: d.check }];
          });
        }
        if (Array.isArray(w.tasks)) return w.tasks;
        return [];
      });
      const weekFocus =
        weeks.find(w => w.title)?.title?.split(' - ')[1]?.trim() ||
        weeks[0]?.title?.split(' - ')[1]?.trim() ||
        '';
      const weekCount = weeks.length || fw.weeks || 4;
      const tags = [
        ...(REGION_TAGS[fw.region] || []),
        ...(FRAMEWORK_KEYWORDS[fw.id] || []),
        ...(fw.tagline ? [fw.tagline] : []),
      ];
      const keywords = tokenize(
        fw.name,
        fw.region,
        fw.tagline,
        fw.basePath,
        ...(fw.startupGaps || []).flatMap(g => [g.itgc, g.gap, g.policy]),
        ...weeks.flatMap(w => [w.title, w.description]),
        ...allTasks.flatMap(t => [
          String(t?.title || t || ''),
          String(t?.control || ''),
          String(t?.how || ''),
          String(t?.check || ''),
          ...(Array.isArray(t?.tasks) ? t.tasks : []).flatMap(tt => [String(tt?.title || tt || ''), String(tt?.control || '')]),
        ]),
        ...tags,
      );
      return {
        id: fw.id,
        category: 'Frameworks & Standards',
        label: fw.name,
        desc: `${fw.region || 'Global'} · ${weekCount}-week playbook${weekFocus ? ` · ${weekFocus}` : ''}`,
        region: fw.region || 'Global',
        tags,
        keywords,
        bodyText: keywords.join(' '),
        path: fw.basePath || `/${fw.id}`,
        mode: 'route',
        anchorId: null,
      };
    });
}

// ---------- module entries ----------
const moduleEntries = [
  {
    id: 'password-policies',
    category: 'Policy & Control Modules',
    label: 'Password Policies & Authentication Strategies',
    desc: 'Entra ID (Azure AD) password policies, custom banned lists, passwordless FIDO2/passkeys, SSO & MFA alternatives (Okta, Ping, Auth0, AWS, Google, Keycloak, PAM) - framework-mapped best practices.',
    keywords: [
      'password', 'passwords', 'passwordless', 'mfa', 'sso', 'entra', 'azure ad', 'aad',
      'banned password list', 'smart lockout', 'complexity', 'fido2', 'passkeys', 'yubikey',
      'webauthn', 'okta', 'ping', 'auth0', 'keycloak', 'cyberark', 'beyondtrust', 'delinea',
      'pam', 'nist 800-63b', 'pci', 'rotation', 'conditional access', 'pim', 'windows hello',
      'certificate-based auth', 'phishing-resistant', 'titan',
    ],
    path: '/',
    anchorId: 'password-policies',
    mode: 'hash',
  },
  {
    id: 'ai-privacy',
    category: 'Policy & Control Modules',
    label: 'AI Privacy Risk Matrix',
    desc: '11 critical privacy risks across Model Training, RAG Systems, AI Agents, and Industry Use Cases - mapped to GDPR, AI Act, HIPAA, CCPA with actionable controls.',
    keywords: [
      'ai', 'llm', 'model training', 'memorization', 'differential privacy', 'dpia', 'rag',
      'vector database', 'retrieval', 'tenant isolation', 'row-level security', 'ai agents',
      'tool calling', 'automated decision', 'gdpr', 'ai act', 'hipaa', 'ccpa', 'model inversion',
      'data provenance', 'consent', 'right-to-be-forgotten', 'profiling', 'bipa', 'fcra', 'nist ai rmf',
    ],
    path: '/',
    anchorId: 'ai-privacy',
    mode: 'hash',
  },
  {
    id: 'vendor-risk',
    category: 'Policy & Control Modules',
    label: 'End-to-End Vendor Risk Management',
    desc: 'Vendor risk lifecycle across 7 sectors, 13 jurisdictions, sub-processor governance, nth-party visibility, and 4-tier review frequency automation.',
    keywords: [
      'vendor', 'vendors', 'third-party', 'sub-processor', 'nth-party', '4th party', 'dpa', 'scc',
      'schrems', 'flow-down', 'due diligence', 'right-to-audit', 'sectors', 'review frequency',
      'tiering', 'dora', 'nis2', 'glba', 'sox', 'nydfs', 'ffiec', 'hitrust', 'cmmc', 'sbom',
      'nist 800-161', 'incident notification', 'data localization',
    ],
    path: '/',
    anchorId: 'vendor-risk',
    mode: 'hash',
  },
  {
    id: 'interview-prep',
    category: 'Policy & Control Modules',
    label: 'Interview Preparation Hub',
    desc: 'Role-specific interview questions with conversational answers for GRC, Privacy, Security, and Risk roles.',
    keywords: [
      'interview', 'interviews', 'job', 'career', 'grc analyst', 'privacy engineer',
      'security engineer', 'ciso', 'compliance manager', 'questions', 'answers', 'mock', 'practice',
    ],
    path: '/',
    anchorId: 'interview-prep',
    mode: 'hash',
  },
  {
    id: 'interview-senior-grc-engineering',
    category: 'Policy & Control Modules',
    label: 'Senior GRC Engineering interview: startup judgment and ownership',
    desc: 'Interview questions on risk-based prioritization, tradeoffs, constructive pushback, ownership, startup execution and motivation.',
    keywords: ['senior grc engineering', 'startup judgment', 'ownership', 'prioritization', 'tradeoffs', 'residual risk', 'constructive pushback', 'imperfect information', 'motivation', 'autonomous software'],
    path: '/',
    anchorId: 'interview-prep',
    mode: 'hash',
  },
  {
    id: 'access-governance',
    category: 'Policy & Control Modules',
    label: 'Persona & Access Governance',
    desc: 'FTE, Contractor, Intern, Production access: background checks, provisioning, governance, offboarding, JIT, session recording - mapped to SOC 2, ISO 27001, PCI, HIPAA, NIST, CIS, FedRAMP, GDPR, DPDPA, CJIS.',
    keywords: [
      'access', 'identity', 'iam', 'rbac', 'least privilege', 'provisioning', 'scim', 'jit',
      'background check', 'background verification', 'onboarding', 'offboarding', 'revocation',
      'break-glass', 'pam', 'soc2 cc6', 'iso a.7.1.1', 'pci 12.7', 'mdm', 'conditional access',
      'privileged access', 'saas', 'production',
    ],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'user-access-review',
    category: 'Policy & Control Modules',
    label: 'User Access Review - Coverage, Users & Frequency',
    desc: 'Systems/apps in scope, user types (human + machine identities), and review frequency per framework with risk-tiered operational guidance.',
    keywords: [
      'uar', 'user access review', 'access review', 'recertification', 'attestation', 'coverage',
      'frequency', 'service accounts', 'machine identities', 'api keys', 'ci/cd runners',
      'dormant', 'orphaned', 'privileged', 'quarterly', 'semiannual', 'sailpoint', 'saviynt',
      'okta iga', 'drift', 'privilege creep', 'jira', 'linear', 'servicenow', 'zendesk',
      'ticketing', 'itsm', 'datadog', 'pagerduty',
    ],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'iso-42001',
    category: 'Policy & Control Modules',
    label: 'ISO 42001 - AI Management Systems',
    desc: 'Control library for all 32 clause requirements and 38 Annex A controls, with SoA builder, coverage tracking, policies, templates, evidence checklist and crosswalks.',
    keywords: ['c1 to c10', 'test steps', 'what good looks like', 'iso 42001', '42001', 'ai governance', 'ai management system', 'aims', 'aism', 'ai risk', 'ai policy', 'statement of applicability', 'soa builder', 'annex a', 'control library', 'impact assessment', 'model card', 'ai bill of materials'],
    path: '/iso/42001',
    mode: 'route',
    anchorId: null,
  },
  {
    id: 'iso-42001-kb',
    category: 'Policy & Control Modules',
    label: 'ISO 42001 - AI Management Systems (Knowledge Base)',
    desc: 'AIMS breakdown in the GRC Knowledge Base: AI policy, AI risk assessment, Annex B bias/robustness/incident controls, audit rebuttals, vendor AI clauses and the readiness timeline.',
    keywords: ['iso 42001 kb', '42001 annex b', 'ai management system controls', 'ai risk register', 'bias assessment', 'ai incident reporting', 'ai transparency', 'aism', 'ai audit', 'ai policy', 'human oversight', 'foundation model'],
    path: '/knowledge?fw=iso42001',
    mode: 'route',
    anchorId: null,
  },
  {
    id: 'secops-vuln',
    category: 'Policy & Control Modules',
    label: 'Security Operations - Vulnerability Management & Patch SLAs',
    desc: 'Closed-loop vulnerability program per cloud provider with severity SLAs: Critical ≤48h, High ≤96h, Medium ≤30 days, Low ≤90 days - plus supply-chain scanning.',
    keywords: [
      'vuln', 'vulnerability', 'vulnerability management', 'patch', 'patching', 'p0', 'p1', 'cve',
      'sla', 'remediation window', 'critical 48h', 'high 96h', 'medium 30 days', 'low 90 days',
      'qualys', 'tenable', 'defender for cloud', 'security hub', 'github dependabot', 'veracode',
      'supply chain', 'sbom', 'reproducibility', 'aws', 'azure', 'gcp', 'cert-in',
    ],
    path: '/',
    anchorId: 'secops-vuln',
    mode: 'hash',
  },
  {
    id: 'secops-logging',
    category: 'Policy & Control Modules',
    label: 'Security Operations - Logging, Monitoring & SIEM Retention',
    desc: 'Every security-relevant source piped into one SIEM with tiered storage: hot up to 7 days, warm 7 to 30 days, cold 90 days to 1 year, regulated 1 to 6 years, and the DPDP one-year minimum.',
    keywords: [
      'logging', 'monitoring', 'siem', 'log retention', 'splunk', 'cloudtrail', 'audit log',
      '171', '180 days', 'hot storage', 'warm', 'cold archive', '7 years', 'pagerduty',
      'datadog', 'alerts', 'detection', 'cert-in', 'rbi', 'euclid',
    ],
    path: '/',
    anchorId: 'secops-logging',
    mode: 'hash',
  },
  {
    id: 'secops-ir',
    category: 'Policy & Control Modules',
    label: 'Security Operations - Incident Response P0–P3 Triage, Containment & RCA',
    desc: 'Severity-based incident playbook: P0 minutes-level containment, 5-Whys root-cause analysis, corrective & preventive actions, breach notification duties.',
    keywords: [
      'incident response', 'ir', 'p0', 'p1', 'p2', 'p3', 'triage', 'sev0', 'sev1',
      'containment', 'rca', 'root cause', '5 whys', 'corrective', 'preventive', 'retrospective',
      'simulation', 'tabletop', 'golden hour', 'forensics', 'communication plan',
    ],
    path: '/',
    anchorId: 'secops-ir',
    mode: 'hash',
  },
  {
    id: 'ai-governance',
    category: 'Policy & Control Modules',
    label: 'AI Governance & Emerging Tech - ISO 42001, EU AI Act, NIST AI RMF',
    desc: 'One governance module across three frameworks: AI inventory + risk-tier classification, EU AI Act phased obligations, NIST AI RMF Govern–Map–Measure–Manage rhythm, ISO 42001 AIMS, model cards, GPAI and AI-agent coverage.',
    keywords: [
      'ai governance', 'ai inventory', 'eu ai act', 'iso 42001', 'nist ai rmf', 'rmf',
      'annex iii', 'high-risk', 'gpa', 'prohibited', 'systemic risk', 'watermark',
      'model card', 'technical documentation', 'ai agent', 'emerging tech', 'foundation model',
      'genai', 'generative', 'conformity', 'ce marking', 'post-market monitoring', 'art 72', 'art 73',
      'agentic', 'llm', 'prompt injection', 'drift',
    ],
    path: '/ai-governance',
    mode: 'route',
    anchorId: null,
  },
  {
    id: 'endpoint-data-protection',
    category: 'Policy & Control Modules',
    label: 'Endpoint & Data Protection: DLP, MDM and BYOD',
    desc: 'In-depth guidance on DLP, MDM and BYOD for small, medium and large enterprises. Covers Google Workspace and Microsoft 365 tooling side by side, BYOD models, framework mappings (ISO 27001 A.8.12, SOC 2 CC6.7, HIPAA, PCI, GDPR, NIST, CIS), implementation roadmaps, audit evidence and exportable checklists.',
    keywords: [
      'dlp', 'data loss prevention', 'data leakage prevention', 'mdm', 'mobile device management', 'byod', 'bring your own device',
      'intune', 'google endpoint management', 'context-aware access', 'purview', 'defender for endpoint', 'app protection',
      'android work profile', 'ios user enrollment', 'windows autopilot', 'apple business manager',
      'a.8.12', 'cc6.7', 'hipaa', 'pci', 'gdpr', 'nist', 'cis', 'roadmap', 'checklist', 'export',
    ],
    path: '/knowledge?topic=endpoint-data-protection',
    mode: 'route',
    anchorId: null,
  },
  {
    id: 'secrets-scanning',
    category: 'Policy & Control Modules',
    label: 'Secrets Scanning',
    desc: 'In-depth guidance on secrets scanning: detection, control points, remediation runbook, governance, framework mapping (SOC 2, ISO 27001, NIST, PCI, HIPAA, GDPR, DPDP), maturity model, audit evidence, and interactive self-assessment and triage tools.',
    keywords: [
      'secrets scanning', 'secret detection', 'credential leak', 'api key', 'access key', 'private key',
      'gitleaks', 'trufflehog', 'detect-secrets', 'push protection', 'pre-commit', 'remediation',
      'rotation', 'secrets manager', 'oidc', 'workload identity', 'entropy', 'liveness check',
    ],
    path: '/knowledge?topic=secrets-scanning',
    mode: 'route',
    anchorId: null,
  },
  {
    id: 'ai-vendor-assurance',
    category: 'Policy & Control Modules',
    label: 'AI Vendor Assurance',
    desc: 'Review customer DPAs, map AI agent data flows, answer security questionnaires accurately, verify AI controls with customers and auditors, and determine which emerging AI regulations apply.',
    keywords: [
      'ai vendor assurance', 'dpa review', 'data flow mapping', 'security questionnaire', 'ai controls',
      'regulatory applicability', 'controller processor', 'sub-processor', 'prompt injection',
      'tenant separation', 'sandbox isolation', 'training use', 'model provider',
    ],
    path: '/?section=ai-vendors#vendor-risk',
    mode: 'route',
    anchorId: null,
  },
];

// ---------- persona entries ----------
const personaEntries = [
  {
    id: 'persona-fte',
    category: 'Persona Requirements',
    label: 'Persona Requirements - Full-Time Employees (FTEs)',
    desc: 'Background verification before access (7-year history, I-9/right-to-work), HR-driven SCIM provisioning, quarterly access reviews, 4-hour offboarding SLA.',
    keywords: [
      'fte', 'ftes', 'full-time', 'employee', 'employees', 'background check', 'hire',
      'onboarding', 'provisioning', 'i-9', 'right-to-work', 'soc2 cc6.1', 'iso a.7.1.1',
      'pci 12.7', 'offboarding', 'revocation', 'equal employment',
    ],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'persona-contractor',
    category: 'Persona Requirements',
    label: 'Persona Requirements - Contractors & Vendors',
    desc: 'Pre-engagement security screening, time-boxed & least-privilege access, sub-contractor flow-down, and JIT-controlled production access.',
    keywords: [
      'contractor', 'contractors', 'vendor', 'vendors', 'consultant', 'third-party',
      'sub-contractor', 'screening', 'time-boxed', 'provisioning', 'soc2', 'iso', 'pci',
      'hipaa', 'background check', 'access review',
    ],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'persona-intern',
    category: 'Persona Requirements',
    label: 'Persona Requirements - Interns & Trainees',
    desc: 'Supervised access only, NO production or privileged access, tighter provisioning and shorter review cycles.',
    keywords: [
      'intern', 'interns', 'trainee', 'trainees', 'student', 'internship', 'supervised',
      'no production access', 'no privileged', 'review', 'college',
    ],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'persona-production',
    category: 'Persona Requirements',
    label: 'Persona Requirements - Production Access Personnel',
    desc: 'CAB approval, 8-hour JIT windows, PAW, session recording (SSM/Azure Bastion/Teleport), secrets injection (Vault), break-glass with logging.',
    keywords: [
      'production', 'prod', 'jit', 'break-glass', 'cab', 'change approval', 'session recording',
      'bastion', 'teleport', 'ssm', 'paw', 'workstation', 'secrets', 'vault', 'zsp', 'privileged',
    ],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
];

// ---------- control domains (segregated framework controls) ----------
const CONTROL_DOMAINS = [
  {
    id: 'domain-network',
    category: 'Control Domains & Mappings',
    label: 'Network Security & Segmentation',
    desc: 'Mapped: SOC 2 CC6.6 · ISO 27001 A.8.20–A.8.22 · NIST SC-7 · CIS 12/13/14 · FedRAMP SC-7 · PCI 1.x · HIPAA §164.312. VPC/VNet/subnet segregation, DMZ, zero-trust, ZTNA, VPN.',
    keywords: [
      'network', 'networks', 'segmentation', 'vpc', 'vnet', 'subnet', 'dmz', 'zero trust',
      'ztna', 'vpn', 'remote access', 'tunneled', 'zones', 'boundary', 'dmz',
    ],
    frameworks: ['soc2', 'iso-27001-la', 'iso-27001-li', 'nist', 'cis', 'fedramp', 'pci-dss-v4', 'hipaa'],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'domain-firewall',
    category: 'Control Domains & Mappings',
    label: 'Firewall & Perimeter Defense',
    desc: 'Mapped: SOC 2 CC6.6 · ISO 27001 A.8.20/8.21 · NIST SC-7 · CIS 13 & 4.5 · FedRAMP SC-7 · PCI 1.x. Security groups, NACLs, WAF, IDS/IPS, egress/ingress rules.',
    keywords: [
      'firewall', 'firewalls', 'security group', 'security groups', 'nacl', 'waf', 'ids',
      'ips', 'intrusion', 'egress', 'ingress', 'perimeter', 'access control list',
    ],
    frameworks: ['soc2', 'iso-27001-la', 'iso-27001-li', 'nist', 'cis', 'fedramp', 'pci-dss-v4'],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'domain-access',
    category: 'Control Domains & Mappings',
    label: 'Access Control & IAM',
    desc: 'Mapped: SOC 2 CC6.1–6.5 · ISO A.5.15–5.18 / A.8.2 · NIST AC-1..AC-25 · CIS 5 & 6 · FedRAMP AC/IA · PCI 7.x/8.x · HIPAA §164.312(a). RBAC, least privilege, provisioning, reviews, MFA.',
    keywords: [
      'access control', 'iam', 'identity', 'rbac', 'least privilege', 'provisioning', 'scim',
      'authentication', 'authorization', 'mfa', 'privileged access', 'reviews',
    ],
    frameworks: ['soc2', 'iso-27001-la', 'iso-27001-li', 'nist', 'cis', 'fedramp', 'pci-dss-v4', 'hipaa'],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'domain-passwords',
    category: 'Control Domains & Mappings',
    label: 'Passwords & Authentication',
    desc: 'Mapped: NIST 800-63B · PCI 8.x · ISO A.8.5/8.24 · SOC 2 CC6.1 · CIS 5.2/5.3/6.4 · FedRAMP IA-5 · CJIS 5.6. Complexity, banned lists, MFA/FIDO2, passwordless, rotation policy.',
    keywords: [
      'password', 'passwords', 'passphrase', 'mfa', '2fa', 'fido2', 'passkeys', 'yubikey',
      'complexity', 'banned list', 'rotation', 'authentication', 'credential',
    ],
    frameworks: ['soc2', 'iso-27001-la', 'iso-27001-li', 'nist', 'cis', 'fedramp', 'pci-dss-v4', 'hipaa', 'cjis'],
    path: '/',
    anchorId: 'password-policies',
    mode: 'hash',
  },
  {
    id: 'domain-backup',
    category: 'Control Domains & Mappings',
    label: 'Backup & Recovery',
    desc: 'Mapped: ISO A.8.13 · SOC 2 CC6.5/CC7.2 · NIST CP-9/SC-5 · CIS 11 · HIPAA §164.308(a)(7) · PCI 9.5/10.x · FedRAMP CP-9. RTO/RPO, offsite copies, restore testing.',
    keywords: [
      'backup', 'backups', 'restore', 'recovery', 'rto', 'rpo', 'offsite', 'snapshot',
      'disaster recovery', 'bcp', 'business continuity', 'failover',
    ],
    frameworks: ['soc2', 'iso-27001-la', 'iso-27001-li', 'nist', 'cis', 'fedramp', 'pci-dss-v4', 'hipaa'],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'domain-change',
    category: 'Control Domains & Mappings',
    label: 'Change Management',
    desc: 'Mapped: ISO A.8.32 · SOC 2 CC8.1 · NIST CM-3/SA-10 · CIS 4 · PCI 6.4 · FedRAMP CM-3 · HIPAA §164.308(a)(4). Change approval, dev/test/prod separation, audit trails, emergency change.',
    keywords: [
      'change management', 'change control', 'cab', 'approval', 'deployment', 'release',
      'emergency change', 'sdic', 'segregation', 'dev', 'test', 'prod',
    ],
    frameworks: ['soc2', 'iso-27001-la', 'iso-27001-li', 'nist', 'cis', 'fedramp', 'pci-dss-v4', 'hipaa'],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'domain-database',
    category: 'Control Domains & Mappings',
    label: 'Database & Data Storage',
    desc: 'Mapped: SOC 2 CC6.6/CC7.2 · ISO A.8.24/8.25 · NIST SC-28/CM-6 · CIS 3 & 18 · PCI 2.x/3.x · HIPAA §164.312. Encryption, masking, separation, patching, monitoring.',
    keywords: [
      'database', 'databases', 'db', 'data store', 'rds', 'storage', 'masking', 'redaction',
      'separation', 'patching', 'encryption', 'snapshot',
    ],
    frameworks: ['soc2', 'iso-27001-la', 'iso-27001-li', 'nist', 'cis', 'fedramp', 'pci-dss-v4', 'hipaa'],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'domain-logging',
    category: 'Control Domains & Mappings',
    label: 'Logging & Monitoring',
    desc: 'Mapped: ISO A.8.15/8.16 · SOC 2 CC7.1–7.3 · NIST AU-1..AU-12 / SI-4 · CIS 8 · PCI 10.x · FedRAMP AU · CERT-In 6-hr/180-day. SIEM, alerting, anomaly detection, retention.',
    keywords: [
      'logging', 'logs', 'monitoring', 'siem', 'audit trail', 'alerting', 'anomaly detection',
      'observability', 'retention', 'telemetry', 'correlation',
    ],
    frameworks: ['soc2', 'iso-27001-la', 'iso-27001-li', 'nist', 'cis', 'fedramp', 'pci-dss-v4', 'hipaa', 'cert-in', 'cscrf'],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'domain-incident',
    category: 'Control Domains & Mappings',
    label: 'Incident Response',
    desc: 'Mapped: ISO A.5.24–5.28 · SOC 2 CC7.3–7.5 · NIST IR-1..IR-9 · CIS 17 · PCI 12.10 · GDPR Art 33/34 (72-hr) · DPDPA Sec 8 · FedRAMP IR. Detection, containment, notification, forensics, tabletop.',
    keywords: [
      'incident response', 'incident', 'ir', 'breach', 'containment', 'notification',
      'forensics', 'tabletop', 'escalation', 'playbook', 'remediation',
    ],
    frameworks: ['soc2', 'iso-27001-la', 'iso-27001-li', 'nist', 'cis', 'fedramp', 'pci-dss-v4', 'hipaa', 'gdpr', 'dpdpa'],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'domain-encryption',
    category: 'Control Domains & Mappings',
    label: 'Encryption & Key Management',
    desc: 'Mapped: ISO A.8.24 · SOC 2 CC6.6/CC6.7 · NIST SC-28/CM-6 · CIS 2.5/3.6 · PCI 3.x/4.x · HIPAA §164.312(a)(2)(iv) · FedRAMP SC-28/IA-7. At rest, in transit, KMS, key rotation, TLS.',
    keywords: [
      'encryption', 'encrypt', 'cipher', 'kms', 'key management', 'key rotation', 'tls',
      'at rest', 'in transit', 'aes', 'certificate',
    ],
    frameworks: ['soc2', 'iso-27001-la', 'iso-27001-li', 'nist', 'cis', 'fedramp', 'pci-dss-v4', 'hipaa'],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'domain-identity',
    category: 'Control Domains & Mappings',
    label: 'Identity & SSO',
    desc: 'Mapped: SOC 2 CC6.1 · ISO A.5.15–5.16 · NIST IA-2/IA-5 · CIS 5 · FedRAMP IA · PCI 8.x · CJIS 5.6. IdP consolidation, SSO/MFA, SCIM provisioning, directory services (Entra ID, Okta, Ping, Google).',
    keywords: [
      'identity', 'sso', 'idp', 'single sign-on', 'directory', 'entra id', 'okta', 'ping',
      'google workspace', 'keycloak', 'scim', 'federated',
    ],
    frameworks: ['soc2', 'iso-27001-la', 'iso-27001-li', 'nist', 'cis', 'fedramp', 'pci-dss-v4', 'hipaa'],
    path: '/',
    anchorId: 'password-policies',
    mode: 'hash',
  },
  {
    id: 'domain-vulnerability',
    category: 'Control Domains & Mappings',
    label: 'Vulnerability Management',
    desc: 'Mapped: ISO A.8.8/8.10 · SOC 2 CC7.4/CC8.1 · NIST RA-5 · CIS 7 · PCI 6.2/11.3 · FedRAMP RA-5 · HIPAA. Scanning cadence, patching SLAs, prioritization, pen-testing.',
    keywords: [
      'vulnerability', 'vulnerability management', 'patching', 'patch', 'scanning', 'cve',
      'penetration', 'pentest', 'risk assessment', 'prioritization',
    ],
    frameworks: ['soc2', 'iso-27001-la', 'iso-27001-li', 'nist', 'cis', 'fedramp', 'pci-dss-v4', 'hipaa'],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'domain-endpoint',
    category: 'Control Domains & Mappings',
    label: 'Endpoint & Device Security',
    desc: 'Mapped: ISO A.8.19 · NIST CM-6/AC-19 · CIS 9 & 10 · HIPAA §164.310 · FedRAMP MP-2 · SOC 2 CC6.6. MDM, EDR/antivirus, disk encryption, BYOD vs corporate, containerization.',
    keywords: [
      'endpoint', 'device', 'mdm', 'edr', 'antivirus', 'desktop', 'laptop', 'mobile',
      'byod', 'corporate', 'disk encryption', 'jailbreak',
    ],
    frameworks: ['soc2', 'iso-27001-la', 'iso-27001-li', 'nist', 'cis', 'fedramp', 'hipaa'],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'domain-continuity',
    category: 'Control Domains & Mappings',
    label: 'Business Continuity & Disaster Recovery',
    desc: 'Mapped: ISO A.5.29–5.30 · SOC 2 A1.1–A1.3 · NIST CP-1..CP-13 · CIS 11 · HIPAA §164.308(a)(7) · FedRAMP CP. BIA, RTO/RPO, DR testing, availability commitments.',
    keywords: [
      'bcm', 'bcp', 'business continuity', 'disaster recovery', 'dr', 'bia', 'rto', 'rpo',
      'availability', 'failover', 'tabletop', 'redundancy',
    ],
    frameworks: ['soc2', 'iso-27001-la', 'iso-27001-li', 'nist', 'cis', 'fedramp', 'hipaa'],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
  {
    id: 'domain-vendor',
    category: 'Control Domains & Mappings',
    label: 'Vendor & Third-Party Risk',
    desc: 'Mapped: ISO A.5.19–5.22 · SOC 2 CC6.1/CC9.2 · NIST SA-9/SSRF · CIS 15 · GDPR Art 28 · DORA/NIS2 · FedRAMP SA-9. Due diligence, DPAs, sub-processors, tiers, monitoring.',
    keywords: [
      'vendor', 'vendors', 'third-party', 'supplier', 'sub-processor', 'dpa', 'due diligence',
      'tiering', 'concentration risk', 'ssf', 'supply chain',
    ],
    frameworks: ['soc2', 'iso-27001-la', 'iso-27001-li', 'nist', 'cis', 'fedramp', 'gdpr', 'pci-dss-v4'],
    path: '/',
    anchorId: 'vendor-risk',
    mode: 'hash',
  },
  {
    id: 'domain-privacy',
    category: 'Control Domains & Mappings',
    label: 'Data Privacy & Protection',
    desc: 'Mapped: GDPR · CCPA/CPRA · DPDPA · LGPD · PIPL · PDPA · ISO 27701 · SOC 2 P1. Data flows, ROPA, DSARs, consent, DPIA, cross-border transfers, retention.',
    keywords: [
      'privacy', 'data protection', 'gdpr', 'ccpa', 'dpdpa', 'consent', 'dsar', 'right to be forgotten',
      'dpi', 'roba', 'cross-border', 'data residency', 'retention', 'lgpd', 'pipl', 'pdpa',
    ],
    frameworks: ['gdpr', 'ccpa-cpra', 'dpdpa', 'lgpd', 'pdpa', 'pipl', 'iso27701', 'soc2', 'hipaa'],
    path: '/',
    anchorId: 'ai-privacy',
    mode: 'hash',
  },
  {
    id: 'domain-asset',
    category: 'Control Domains & Mappings',
    label: 'Asset & Inventory Management',
    desc: 'Mapped: ISO A.5.9–5.11 · NIST CM-8 · CIS 1 · SOC 2 CC6.6 · FedRAMP CM-8. Asset register, classification, unmanaged-asset discovery, lifecycle.',
    keywords: [
      'asset', 'inventory', 'asset register', 'classification', 'shadow it', 'discovery',
      'cmdb', 'hardware', 'software',
    ],
    frameworks: ['soc2', 'iso-27001-la', 'iso-27001-li', 'nist', 'cis', 'fedramp'],
    path: '/',
    anchorId: 'access-governance',
    mode: 'hash',
  },
];

// ---------- ITGC environment-assessment controls (Title, Scenario, Tools, Category) ----------
// Every control is indexed across its full rendered text so searches like "linear"
// match the Tools list ("Jira/Linear workflow") even though it isn't in the title.
const ASSESSMENT_PATH = '/iso-22317/assess';

function assessmentEntries() {
  return [...GENERIC_ASSESSMENT, ...PRIVACY_ASSESSMENT_EXTRA].map(a => {
    const haystack = [
      a.id, a.control, a.category, a.itgc, a.tool, a.scenario,
      a.toolInfo, a.external, a.frequency, a.owner, a.privacyCombo, a.evidence,
    ];
    const keywords = tokenize(...haystack.filter(Boolean));
    return {
      id: `assessment-${a.id}`,
      category: 'Policy & Control Modules',
      label: `${a.id} - ${a.control}`,
      desc: `${a.category} · ${a.itgc}${a.tool ? ` · Tools: ${a.tool}` : ''}${a.scenario ? ` · ${a.scenario}` : ''}`,
      keywords,
      bodyText: keywords.join(' '),
      path: ASSESSMENT_PATH,
      mode: 'route',
      anchorId: null,
    };
  });
}

const TEMPLATE_ENTRIES = [
  {
    id: 'risk-assessment-module',
    category: 'Policy & Control Modules',
    label: 'Risk Assessment & Treatment',
    desc: 'Risk methodology, 5 x 5 scoring, treatment workflow, sample register, scenario library, risk to control to evidence traceability and downloadable register template.',
    keywords: ['risk', 'risk assessment', 'risk register', 'risk treatment', 'risk appetite', 'heatmap', 'likelihood', 'impact', 'cc3.1', 'cc3.2', 'cc3.3', 'cc3.4', 'cc9.1', 'cc9.2', 'fraud', '6.1.2', '6.1.3', 'iso 31000', 'nist 800-30', 'risk acceptance', 'residual risk', 'inherent risk'],
    path: '/',
    tab: 'risk-assessment',
    anchorId: 'risk-assessment',
    mode: 'hash',
  },
  {
    id: 'asset-inventory-template',
    category: 'Policy & Control Modules',
    label: 'Asset Inventory Template (Download)',
    desc: 'Downloadable Excel asset register: hardware, SaaS, cloud, data stores, code repositories, AI systems, classification key and framework mapping.',
    keywords: ['asset', 'assets', 'asset inventory', 'asset register', 'inventory', 'cmdb', 'template', 'download', 'excel', 'xlsx', 'hardware', 'saas', 'data stores', 'a.5.9', 'classification'],
    path: '/',
    tab: 'regional',
    anchorId: 'asset-inventory',
    mode: 'hash',
  },
  {
    id: 'gdpr-dpdpa-comparison',
    category: 'Policy & Control Modules',
    label: 'GDPR and DPDPA compared: similarities, differences and getting from GDPR to DPDPA',
    desc: 'Side-by-side GDPR and India DPDP Act 2023 and DPDP Rules 2025: lawful grounds, legitimate uses, children under 18, nomination, grievance, Rule 7 breach intimation, Rule 8 log retention, Section 16 transfers, effort estimates and the 13 May 2027 deadline.',
    keywords: ['dpdpa', 'dpdp', 'dpdp rules', 'gdpr vs dpdpa', 'india privacy', 'rule 7', 'rule 8', 'rule 13', 'rule 15', 'section 16', 'significant data fiduciary', 'consent manager', 'nomination', 'grievance', 'data protection board', 'comparison'],
    path: '/gdpr#gdpr-dpdpa-comparison',
    mode: 'route',
    anchorId: null,
  },
  {
    id: 'vibe-platform-operator',
    category: 'Policy & Control Modules',
    label: 'Vibe coding platform that outsources its LLMs: platform operator scenario',
    desc: 'Role map, data flows, model provider controls, GDPR and DPDPA privacy controls, platform controls and audit evidence for a vibe coding platform using third-party LLM providers.',
    keywords: ['vibe coding', 'llm provider', 'model provider', 'ai platform', 'sub-processor', 'no training', 'zero retention', 'prompt injection', 'tenant isolation', 'platform operator', 'aibom'],
    path: '/gdpr#vibe-platform-operator',
    mode: 'route',
    anchorId: null,
  },
  {
    id: 'field-notes',
    category: 'Policy & Control Modules',
    label: 'Field Notes: engineering practices to audit evidence',
    desc: 'DR minimal path, reconciliation as processing integrity, SLOs, alert fatigue, infrastructure as code, post-incident reviews, AI data agents and payment vendor risk, with control map and checklists.',
    keywords: ['field notes', 'slo', 'service level objective', 'reconciliation', 'processing integrity', 'disaster recovery', 'alert fatigue', 'infrastructure as code', 'clickops', 'post-incident review', 'rca', 'idempotency', 'checklist', 'control map'],
    path: '/field-notes',
    mode: 'route',
    anchorId: null,
  },
  {
    id: 'grc-vs-audit',
    category: 'Policy & Control Modules',
    label: 'GRC view vs Audit view',
    desc: 'How GRC and auditors look at the same controls: access reviews, shared accounts, SoD, firewall, change, vulnerabilities, vendors, DLP, BCMS and policies.',
    keywords: ['grc vs audit', 'audit view', 'auditor view', 'grc view', 'audit perspective', 'evidence', 'lines of defence'],
    path: '/unified-framework#grc-vs-audit',
    mode: 'route',
    anchorId: null,
  },
  {
    id: 'rai-crosswalk',
    category: 'Policy & Control Modules',
    label: 'Responsible AI review: regulations and standards crosswalk',
    desc: 'How the EU AI Act, ISO/IEC 42001, ISO/IEC 27090, GDPR and NIST AI RMF map to each stage of a responsible AI review, with use-case examples and interview answers.',
    keywords: ['responsible ai', 'rai', 'eu ai act', 'iso 42001', '42001', 'iso 27090', '27090', 'nist ai rmf', 'fria', 'dpia', 'high-risk', 'prompt injection', 'interview', 'crosswalk', 'ai governance', 'oecd', 'oecd ai principles', 'g20', 'article 9', 'special category', 'article 5', 'prohibited practices'],
    path: '/ai-governance#rai-crosswalk',
    mode: 'route',
    anchorId: null,
  },
  {
    id: 'contact-center-threat-model',
    category: 'Policy & Control Modules',
    label: 'Contact-centre threat model: STRIDE, LINDDUN and tabletop exercises',
    desc: 'STRIDE and LINDDUN primers, security vs privacy trade-offs, 13 threat domains (cloud, secrets, containers, SIP/SBC, data lake, observability, privacy) and TTX, risk, mapping, access, vendor and interview templates.',
    keywords: ['stride', 'linddun', 'threat model', 'threat modelling', 'tabletop', 'ttx', 'tabletop exercise', 'contact center', 'contact centre', 'sip', 'sbc', 'telephony', 'kubernetes', 'container', 'secrets', 'logging integrity', 'after action report', 'inject', 'privacy by design', 'erasure'],
    path: '/',
    tab: 'risk-assessment',
    anchorId: 'contact-center-threat-model',
    mode: 'hash',
  },
  {
    id: 'cloud-control-testing',
    category: 'Policy & Control Modules',
    label: 'Cloud Control Testing Guide: AWS, GCP and Azure',
    desc: 'How auditors test cloud infrastructure controls for SOC 2 (CC6, CC7, CC8, A1) and HIPAA (164.308, 164.312): test procedures, CLI verification, evidence, pass criteria and exceptions.',
    keywords: ['cloud', 'aws', 'gcp', 'azure', 'cloudtrail', 'guardduty', 'iam', 'kms', 's3', 'eks', 'gke', 'entra', 'defender', 'control testing', 'audit testing', 'cli', 'evidence', 'sampling', 'cc6', 'cc7', 'cc8', 'a1', '164.312', '164.308', 'continuous monitoring'],
    path: '/knowledge?topic=cloud-testing',
    mode: 'route',
  },
  {
    id: 'access-review-template',
    category: 'Policy & Control Modules',
    label: 'Access Reviews by Design + Access Review Template (Download)',
    desc: 'Review patterns for busy, high-volume teams (JIT, event-driven reviews, auto-recommendations) and a downloadable UAR Excel template.',
    keywords: ['access', 'access review', 'access reviews', 'uar', 'user access review', 'template', 'download', 'excel', 'xlsx', 'jit', 'just in time', 'busy teams', 'high volume', 'recertification', 'attestation', 'rubber stamp', 'by design'],
    path: '/',
    tab: 'access-governance',
    anchorId: 'access-review-by-design',
    mode: 'hash',
  },
  {
    id: 'eng-control-delivery',
    category: 'Policy & Control Modules',
    label: 'Control delivery: turning risk into engineering tasks',
    desc: 'Control delivery card with risk statement, control and implementation owners, acceptance criteria, evidence source, exception path, friction and automation decision; copyable engineering ticket.',
    keywords: ['control delivery', 'control owner', 'implementation owner', 'acceptance criteria', 'engineering ticket', 'friction', 'automation', 'design effectiveness', 'operating effectiveness', 'requirements'],
    path: '/',
    tab: 'engineering-partnership',
    anchorId: 'eng-control-delivery',
    mode: 'hash',
  },
  {
    id: 'eng-access',
    category: 'Policy & Control Modules',
    label: 'Access reviews and identity inventory for engineering',
    desc: 'Identity inventory for human, service, pipeline and AI agent identities; owners, JIT, break-glass, joiner mover leaver, population completeness and removal proof.',
    keywords: ['access review', 'identity inventory', 'service account', 'non-human identity', 'jit', 'just in time', 'break-glass', 'joiner mover leaver', 'least privilege', 'population completeness', 'workload identity'],
    path: '/',
    tab: 'engineering-partnership',
    anchorId: 'eng-access',
    mode: 'hash',
  },
  {
    id: 'eng-logging',
    category: 'Policy & Control Modules',
    label: 'Logging and audit trails: log event catalogue',
    desc: 'Security events with source, required fields, alerting, investigation use, retention tier, privacy risk and owner; minimum fields, UTC timestamps, integrity and redaction.',
    keywords: ['logging', 'audit trail', 'log event catalogue', 'log fields', 'utc', 'redaction', 'never log', 'log integrity', 'siem', 'investigation'],
    path: '/',
    tab: 'engineering-partnership',
    anchorId: 'eng-logging',
    mode: 'hash',
  },
  {
    id: 'eng-change',
    category: 'Policy & Control Modules',
    label: 'Change management by change type',
    desc: 'Peer review, approval, segregation of duties, tests, traceability, rollback and evidence for standard, normal, emergency, IaC, configuration and AI model or prompt changes.',
    keywords: ['change management', 'emergency change', 'hotfix', 'segregation of duties', 'author is not approver', 'iac', 'infrastructure as code', 'drift', 'rollback', 'feature flag'],
    path: '/',
    tab: 'engineering-partnership',
    anchorId: 'eng-change',
    mode: 'hash',
  },
  {
    id: 'eng-cicd',
    category: 'Policy & Control Modules',
    label: 'CI/CD controls and deployment traceability',
    desc: 'Pipeline control points, branch protection, pipeline permissions, OIDC secrets, dependency checks, signed artifacts and SBOM, traceability chain and backward sampling from production.',
    keywords: ['ci/cd', 'cicd', 'pipeline', 'branch protection', 'oidc', 'sbom', 'artifact signing', 'traceability', 'deployment sampling', 'supply chain'],
    path: '/',
    tab: 'engineering-partnership',
    anchorId: 'eng-cicd',
    mode: 'hash',
  },
  {
    id: 'eng-agent-exec',
    category: 'Policy & Control Modules',
    label: 'Cloud and AI agent execution boundaries',
    desc: 'Architecture-first checklist, identity and environment boundaries, sandboxed execution, prompt injection as a boundary issue, agent evidence and friction.',
    keywords: ['ai agent', 'coding agent', 'agent execution', 'sandbox', 'egress', 'prompt injection', 'environment separation', 'execution permissions', 'agent identity'],
    path: '/',
    tab: 'engineering-partnership',
    anchorId: 'eng-agent-exec',
    mode: 'hash',
  },
  {
    id: 'eng-scenarios',
    category: 'Policy & Control Modules',
    label: 'Engineering partnership walkthrough scenarios',
    desc: 'Long-lived service account key, hotfix outside the pipeline, and AI coding agent that opens PRs and runs commands, from architecture questions to agreed outcome.',
    keywords: ['scenario', 'service account key', 'hotfix', 'coding agent', 'pushback', 'walkthrough'],
    path: '/',
    tab: 'engineering-partnership',
    anchorId: 'eng-scenarios',
    mode: 'hash',
  },
];

// ---------- control domain taxonomy (one entry per domain, opens the cross-framework view) ----------
const TAXONOMY_ENTRIES = VISIBLE_DOMAINS.map((d) => {
  const cs = CONTROLS.filter((c) => c.domain === d.code);
  const per = FRAMEWORK_ORDER.map((f) => [f, cs.filter((c) => c.framework === f).length]).filter(([, n]) => n);
  return {
    id: `taxonomy-${d.code}`,
    category: 'Control Domains & Mappings',
    label: `${d.name} (${d.code})`,
    desc: `${cs.length} controls across frameworks: ${per.map(([f, n]) => `${f} ${n}`).join(', ')}.`,
    keywords: [d.code.toLowerCase(), ...d.name.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 2), ...cs.map((c) => c.id.toLowerCase())],
    path: `/domains/${d.code}`,
    mode: 'route',
  };
});


// ---------- control, rule, interview and cheat sheet entries ----------
const CONTROL_ENTRIES = [
  ...ANNEX_A_CONTROLS.map((c) => ({
    id: `ctl-iso-${c.id}`, category: 'Controls', label: `${c.id} ${c.title}`, desc: `ISO 27001:2022 Annex A, ${c.theme}. ${c.purpose || ''}`,
    keywords: [c.id, c.id.replace(/^A\./, ''), 'annex a', 'iso 27001', c.title], path: '/iso/27001/li#iso-tracker', mode: 'route',
  })),
  ...TSC_SERIES.flatMap((ser) => (ser.criteria || []).map((cr) => ({
    id: `ctl-tsc-${cr.ref}`, category: 'Controls', label: `${cr.ref} ${cr.title}`, desc: `SOC 2 Trust Services Criteria, ${ser.ref} series.`,
    keywords: [cr.ref, cr.ref.toLowerCase(), 'soc 2', 'tsc', ser.ref], path: '/soc2', mode: 'route',
  }))),
];

const RULE_ENTRIES = [
  ...DPDPA_RULE_CARDS.map((c) => ({
    id: `rule-${c.id}`, category: 'Rules', label: `DPDPA ${c.rule}: ${c.title}`, desc: `${c.what} ${c.facts.join('. ')}`,
    keywords: [c.rule, c.rule.toLowerCase(), 'dpdpa', 'dpdp', c.section, ...c.facts], path: '/', mode: 'hash', anchorId: c.id, tab: 'regional',
  })),
  { id: 'rule-gdpr-33', category: 'Rules', label: 'GDPR Art. 33 and 34: breach notification', desc: 'Supervisory authority within 72 hours unless the breach is unlikely to result in a risk; individuals without undue delay if high risk.', keywords: ['art. 33', 'art 33', 'article 33', 'art. 34', 'gdpr', 'breach notification', 'breach notice', '72 hours'], path: '/cheat-sheets#breach-deadlines', mode: 'route' },
  { id: 'rule-hipaa-breach', category: 'Rules', label: 'HIPAA Breach Notification Rule', desc: 'Individuals within 60 days of discovery; HHS within 60 days for 500 or more; media for more than 500 in a state.', keywords: ['hipaa', 'breach notification rule', 'breach notice', 'breach notification', '60 days', 'hhs', '164.404'], path: '/cheat-sheets#breach-deadlines', mode: 'route' },
  { id: 'rule-certin-6h', category: 'Rules', label: 'CERT-In Directions: 6-hour incident reporting', desc: 'Report listed cyber incidents to CERT-In within 6 hours; keep ICT logs 180 days in India.', keywords: ['cert-in', 'certin', '6 hours', 'incident reporting', 'breach notice', 'breach notification', '180 days'], path: '/cheat-sheets#breach-deadlines', mode: 'route' },
  { id: 'rule-sec-8k', category: 'Rules', label: 'SEC Form 8-K Item 1.05: material cyber incidents', desc: 'Disclose within 4 business days of determining an incident is material.', keywords: ['sec', '8-k', 'item 1.05', 'material incident', 'breach notice', 'breach notification'], path: '/cheat-sheets#breach-deadlines', mode: 'route' },
  { id: 'rule-nydfs-500-17', category: 'Rules', label: 'NYDFS 500.17: 72-hour notice and annual certification', desc: 'Notify within 72 hours of determining a cybersecurity incident; annual certification by 15 April.', keywords: ['nydfs', '500.17', 'part 500', '72 hours', 'breach notice', 'breach notification', 'april 15'], path: '/cheat-sheets#breach-deadlines', mode: 'route' },
  { id: 'rule-dpo-dpdpa', category: 'Rules', label: 'DPDPA: who needs a DPO, and the grievance contact', desc: 'Only Significant Data Fiduciaries appoint a DPO; everyone else publishes a contact person and runs a grievance mechanism.', keywords: ['dpo', 'data protection officer', 'grievance', 's.10', 's.8(9)', 'dpdpa', 'contact person'], path: '/', mode: 'hash', anchorId: 'dpdpa-grievance', tab: 'regional' },
  { id: 'rule-dpo-all', category: 'Rules', label: 'DPO and grievance requirements by law', desc: 'DPDPA, GDPR, HIPAA, CCPA and LGPD compared.', keywords: ['dpo', 'data protection officer', 'privacy officer', 'encarregado', 'article 37', 'art. 37', 'grievance'], path: '/cheat-sheets#dpo-requirements', mode: 'route' },
];

const INTERVIEW_ENTRIES = [
  ...(interviewData.roles || []).flatMap((role) => (role.questions || []).map((q, i) => ({
    id: `iq-${role.id}-${i}`, category: 'Interview Questions', label: q.q, desc: `${role.title}. ${String(q.a || '').slice(0, 160)}`,
    keywords: [...(q.tags || []), role.title, ...domainNamesFor(role.id, i)], bodyText: q.a, path: '/', mode: 'hash', anchorId: `iq--${role.id}--${i}`, tab: 'interview-prep',
  }))),
  ...INTERVIEW_DOMAINS.map((d) => ({
    id: `iq-domain-${d.id}`, category: 'Interview Questions', label: `Interview questions by domain: ${d.name}`,
    desc: d.test || `Interview questions grouped under ${d.name}.`, keywords: [d.name, 'interview', 'domain', d.group === 'ITGC' ? 'itgc' : 'grc'],
    path: '/', mode: 'hash', anchorId: `iqd--${d.id}`, tab: 'interview-prep',
  })),
  ...NOV2026_QUESTIONS.map((q, i) => ({
    id: `iq-nov-${i}`, category: 'Interview Questions', label: q.q, desc: q.a.slice(0, 160), keywords: [q.section], bodyText: q.a,
    path: '/', mode: 'hash', anchorId: `iq-nov-${i}`, tab: 'interview-prep',
  })),
];

const CHEAT_ENTRIES = CHEAT_SHEETS.map((c) => ({
  id: `cs-${c.id}`, category: 'Cheat Sheets', label: `Cheat sheet: ${c.title}`, desc: c.intro, keywords: ['cheat sheet', ...c.columns, ...c.rows.map((r) => r[0])], bodyText: c.rows.map((r) => r.join(' ')).join(' '),
  path: `/cheat-sheets#${c.id}`, mode: 'route',
}));

const UCF_ENTRIES = [
  { id: 'ucf-page', category: 'Frameworks', label: 'Unified Control Framework (UCF): one control, evidence reused across frameworks', desc: 'SOC 2, ISO 27001, ISO 42001, HIPAA, GDPR, DPDPA, PCI DSS and NIST CSF mapped per control, with SLAs and timelines. Export to Excel.', keywords: ['unified control framework', 'ucf', 'unified policy framework', 'crosswalk', 'control mapping', 'evidence reuse', 'common controls', 'sla', 'timelines'], path: '/unified-framework', mode: 'route' },
  { id: 'soc2-evidence-detail', category: 'Cheat Sheets', label: 'SOC 2 evidence, control by control', desc: 'Specific evidence per SOC 2 Security control: what to provide, what it must show, sampling and frequency. Export to Excel.', keywords: ['soc 2 evidence', 'soc2 evidence', 'evidence request', 'pbc', 'host vulnerability scan', 'vulnerability scan report', 'termination checklist', 'access review evidence'], path: '/soc2#soc2-evidence-detail', mode: 'route' },
  ...UCF_CONTROLS.map((r) => ({ id: `ucf-${r['UCF ID']}`, category: 'Controls', label: `${r['UCF ID']} ${r.Control} (unified)`, desc: `${r['Control activity']} Evidence: ${r['Reusable evidence']}.`, keywords: [r['UCF ID'], r.Control, r.Domain, 'unified', 'crosswalk'], path: '/unified-framework', mode: 'route' })),
];

// Reference additions placed in their sections (see src/components/kb/TopicExtras.jsx)
const TOPIC_ENTRIES = [
  ['hotfix-cosmetic', 'Hotfix vs cosmetic changes: SaaS examples and audit evidence', 'Emergency, cosmetic, standard and normal changes with the evidence auditors ask for.', ['hotfix', 'emergency change', 'cosmetic change', 'change evidence', 'retrospective approval'], '/knowledge?topic=change-management#cm-hotfix-cosmetic'],
  ['release-vuln', 'Going to production with a known vulnerability', 'When to block, conditionally approve or release, and the risk acceptance evidence needed.', ['vulnerability exception', 'risk acceptance', 'release with vulnerability', 'kev', 'go no-go'], '/knowledge?topic=change-management#cm-release-with-vuln'],
  ['microservices', 'Microservices: controls and audit evidence', 'Service inventory, service-to-service auth, logging and change control across many services.', ['microservices', 'monolith', 'service mesh', 'mtls'], '/knowledge?topic=system-design#sd-microservices'],
  ['cloud-models', 'IaaS vs PaaS vs SaaS with examples', 'Who manages what in each cloud model, and what to ask the provider for.', ['iaas', 'paas', 'saas', 'shared responsibility', 'cloud models'], '/knowledge?topic=infra-network#infra-cloud-models'],
  ['encryption', 'Encryption: symmetric vs asymmetric, AES-256 and TLS 1.3', 'How each works, with TLS handshake and envelope encryption flow charts.', ['encryption', 'tls 1.3', 'aes-256', 'symmetric', 'asymmetric', 'kms', 'envelope encryption'], '/knowledge?topic=endpoint-data-protection#edp-encryption'],
  ['soc123', 'SOC 1 vs SOC 2 vs SOC 3', 'Purpose, criteria, audience and examples for each SOC report.', ['soc 1', 'soc 3', 'soc 1 vs soc 2', 'ssae 18'], '/soc2#soc1-soc2-soc3'],
  ['hipaa-control-set', 'HIPAA control set: Business Associate vs Covered Entity', '50 HIPAA controls filtered by BA or CE, with citation and evidence expected.', ['business associate', 'covered entity', 'hipaa controls', 'ba vs ce'], '/hipaa#hipaa-control-set'],
  ['india-us', 'Indian company serving the US: HIPAA or DPDPA?', 'Scenarios for Indian companies handling US health data, with the DPDPA outsourcing exemption.', ['india us', 'hipaa india', 'dpdpa exemption', 'section 17', 'rcm', 'offshore'], '/hipaa#india-us-hipaa-dpdpa'],
  ['dpa-checks', 'What to check in a DPA, and which teams own it', 'GDPR Art. 28 and DPDPA processor clauses, plus the teams responsible for vendor review.', ['dpa', 'data processing agreement', 'article 28', 'sub-processor', 'teams responsible'], '/?section=contract-clauses#vendor-risk'],
  ['baa', 'What a BAA covers', 'Required Business Associate Agreement terms under 45 CFR 164.504(e).', ['baa', 'business associate agreement', '164.504'], '/?section=contract-clauses#vendor-risk'],
  ['ai-vendor-risk', 'AI vendor risk assessment: supply chain, tiers, evidence, RACI', 'Enterprise position, blind spots, eight gates, contract clauses, red-team tests and an airline chatbot case.', ['ai vendor risk', 'ai tprm', 'chatbot liability', 'fourth party', 'ai contract clauses', 'agent permission'], '/?section=ai-vendors#vendor-risk'],
  ['agent-frameworks', 'AI agent frameworks: LangChain, AutoGen, CrewAI, LlamaIndex, Semantic Kernel', 'What each emphasises, typical flow and the GRC questions to ask.', ['langchain', 'autogen', 'crewai', 'llamaindex', 'semantic kernel', 'agent frameworks'], '/?tab=ai-privacy#ai-agent-frameworks'],
];
const TOPIC_SEARCH = TOPIC_ENTRIES.map(([id, label, desc, keywords, path]) => (path.startsWith('/?tab=')
  ? { id: `topic-${id}`, category: 'Cheat Sheets', label, desc, keywords, path: '/', anchorId: path.slice(6).split('#')[0], mode: 'hash' }
  : { id: `topic-${id}`, category: 'Cheat Sheets', label, desc, keywords, path, mode: 'route' }));

const SEARCH_ENTRIES = [
  ...TAXONOMY_ENTRIES,
  ...RULE_ENTRIES,
  ...CHEAT_ENTRIES,
  ...UCF_ENTRIES,
  ...TOPIC_SEARCH,
  ...CONTROL_ENTRIES,
  ...INTERVIEW_ENTRIES,
  { id: 'kb-other-frameworks', category: 'GRC Knowledge Base', label: 'Other Frameworks: COSO, ISO 27002, ISAE 3402, CRBF, Solvency II', desc: 'Frameworks without their own playbook, what they require and how they connect to the playbooks on this site.', keywords: ['coso', 'iso 27002', '27002', 'isae 3402', 'isae', 'crbf', '97-02', 'arrete 2014', 'solvency', 'solvency ii', 'orsa', 'nist csf', 'hitrust'], path: '/knowledge?topic=other-frameworks', mode: 'route' },
  { id: 'kb-grc-tooling', category: 'GRC Knowledge Base', label: 'GRC Tooling: Hyperproof, Scrut, AuditBoard, Workiva, Veza, ServiceNow, Jira, Confluence, Kanban', desc: 'What each GRC tool is used for, the evidence it produces and what auditors check.', keywords: ['hyperproof', 'scrut', 'auditboard', 'workiva', 'veza', 'servicenow', 'jira', 'confluence', 'kanban', 'grc platform', 'tooling'], path: '/knowledge?topic=grc-tooling', mode: 'route' },
  { id: 'home-access-sod', category: 'Policy & Control Modules', label: 'Least Privilege, Application Access and Segregation of Duties', desc: 'Least privilege principles, which applications are in scope and what each needs, and strategies to prevent SoD conflicts.', keywords: ['least privilege', 'segregation of duties', 'sod', 'toxic combination', 'application access', 'access scoping', 'user access review', 'uar', 'jit', 'privileged access'], path: '/#access-governance', mode: 'route' },
  { id: 'sox-itgc-itac', category: 'Frameworks & Standards', label: 'IT General Controls and IT Application Controls (SOX 404)', desc: 'ITGC areas, ITAC types and examples, how each is tested, and how they depend on each other.', keywords: ['itgc', 'itac', 'it application controls', 'application controls', 'automated controls', 'input controls', 'three-way match', 'coso', 'coso principles'], path: '/sox', mode: 'route' },
  { id: 'kb-infra-consulting', category: 'GRC Knowledge Base', label: 'Infrastructure Management Consulting', desc: 'Infrastructure assessments, VMware and Hyper-V optimisation, AWS and Azure migration, Cisco and Fortinet posture, ServiceNow and ITIL.', keywords: ['infrastructure consulting', 'solarwinds', 'nagios', 'vmware', 'hyper-v', 'cloud migration', 'aws', 'azure', '7 rs', 'cisco', 'fortinet', 'servicenow', 'itil', 'capacity'], path: '/knowledge?topic=infra-consulting', mode: 'route' },
  { id: 'kb-gaming-industry', category: 'GRC Knowledge Base', label: 'Commercial gaming: industry overview', desc: 'Commercial Gaming GRC (UAE / GCGRA).', keywords: ['gaming', 'gcgra', 'uae', 'igaming', 'lottery', 'sportsbook', 'sports betting', 'casino', 'fanatics momentum', 'ggr', 'verticals'], path: '/knowledge?topic=gaming-industry', mode: 'route' },
  { id: 'kb-gaming-gcgra', category: 'GRC Knowledge Base', label: 'GCGRA: the UAE gaming regulator', desc: 'Commercial Gaming GRC (UAE / GCGRA).', keywords: ['gaming', 'gcgra', 'uae', 'igaming', 'lottery', 'sportsbook', 'sports betting', 'casino', 'fanatics momentum', 'licence types', 'change of control', 'unlicensed gaming'], path: '/knowledge?topic=gaming-gcgra', mode: 'route' },
  { id: 'kb-gaming-licensing', category: 'GRC Knowledge Base', label: 'Gaming licensing and suitability', desc: 'Commercial Gaming GRC (UAE / GCGRA).', keywords: ['gaming', 'gcgra', 'uae', 'igaming', 'lottery', 'sportsbook', 'sports betting', 'casino', 'fanatics momentum', 'probity', 'fit and proper', 'key person', 'vendor licence', 'ubo'], path: '/knowledge?topic=gaming-licensing', mode: 'route' },
  { id: 'kb-gaming-aml', category: 'GRC Knowledge Base', label: 'AML-CFT for gaming', desc: 'Commercial Gaming GRC (UAE / GCGRA).', keywords: ['gaming', 'gcgra', 'uae', 'igaming', 'lottery', 'sportsbook', 'sports betting', 'casino', 'fanatics momentum', 'aml', 'goaml', 'str', 'mlro', 'chip dumping', 'mule accounts', 'pep', 'sanctions', 'decree-law 10 of 2025'], path: '/knowledge?topic=gaming-aml', mode: 'route' },
  { id: 'kb-gaming-rg', category: 'GRC Knowledge Base', label: 'Responsible gaming', desc: 'Commercial Gaming GRC (UAE / GCGRA).', keywords: ['gaming', 'gcgra', 'uae', 'igaming', 'lottery', 'sportsbook', 'sports betting', 'casino', 'fanatics momentum', 'responsible gaming', 'self-exclusion', 'deposit limits', 'reality check', 'affordability'], path: '/knowledge?topic=gaming-rg', mode: 'route' },
  { id: 'kb-gaming-integrity', category: 'GRC Knowledge Base', label: 'Sports betting integrity', desc: 'Commercial Gaming GRC (UAE / GCGRA).', keywords: ['gaming', 'gcgra', 'uae', 'igaming', 'lottery', 'sportsbook', 'sports betting', 'casino', 'fanatics momentum', 'match-fixing', 'suspicious betting', 'integrity monitoring'], path: '/knowledge?topic=gaming-integrity', mode: 'route' },
  { id: 'kb-gaming-technical', category: 'GRC Knowledge Base', label: 'Gaming technical standards', desc: 'Commercial Gaming GRC (UAE / GCGRA).', keywords: ['gaming', 'gcgra', 'uae', 'igaming', 'lottery', 'sportsbook', 'sports betting', 'casino', 'fanatics momentum', 'gli-19', 'gli-33', 'gli-11', 'gli-16', 'rng', 'rtp', 'test lab'], path: '/knowledge?topic=gaming-technical', mode: 'route' },
  { id: 'kb-gaming-lottery', category: 'GRC Knowledge Base', label: 'Lottery security', desc: 'Commercial Gaming GRC (UAE / GCGRA).', keywords: ['gaming', 'gcgra', 'uae', 'igaming', 'lottery', 'sportsbook', 'sports betting', 'casino', 'fanatics momentum', 'wla', 'wla-scs', 'draw integrity'], path: '/knowledge?topic=gaming-lottery', mode: 'route' },
  { id: 'kb-gaming-infosec', category: 'GRC Knowledge Base', label: 'Information security and data protection for gaming', desc: 'Commercial Gaming GRC (UAE / GCGRA).', keywords: ['gaming', 'gcgra', 'uae', 'igaming', 'lottery', 'sportsbook', 'sports betting', 'casino', 'fanatics momentum', 'pdpl', 'pci dss', 'data residency', 'iso 27001'], path: '/knowledge?topic=gaming-infosec', mode: 'route' },
  { id: 'kb-gaming-control-mapping', category: 'GRC Knowledge Base', label: 'Control mapping: GCGRA and GLI to ISO 27001 and SOC 2', desc: 'Common, partial, missing and gaming-specific controls, gap analysis, strategy and evidence checklist.', keywords: ['gcgra', 'gli', 'gli-19', 'gli-33', 'iso 27001', 'soc 2', 'control mapping', 'crosswalk', 'trust services criteria', 'gaming', 'gap analysis'], path: '/knowledge?topic=gaming-control-mapping', mode: 'route' },
  { id: 'kb-gaming-payments', category: 'GRC Knowledge Base', label: 'Payments for gaming operators', desc: 'Commercial Gaming GRC (UAE / GCGRA).', keywords: ['gaming', 'gcgra', 'uae', 'igaming', 'lottery', 'sportsbook', 'sports betting', 'casino', 'fanatics momentum', 'payments', 'withdrawals', 'chargebacks', 'wallet', 'reconciliation'], path: '/knowledge?topic=gaming-payments', mode: 'route' },
  { id: 'kb-sap-grc', category: 'GRC Knowledge Base', label: 'SAP GRC Access Control', desc: 'SoD rule set design, Firefighter governance, key SAP transactions, ITGC testing and planning for the next Access Control release.', keywords: ['sap grc', 'sap access control', 'ara', 'arm', 'brm', 'eam', 'firefighter', 'sod rule set', 'pfcg', 'su01', 'suim', 'sm20', 'mitigating control'], path: '/knowledge?topic=sap-grc', mode: 'route' },
  { id: 'kb-ai-fraud-guide', category: 'GRC Knowledge Base', label: 'AI-enabled fraud and social engineering guide', desc: 'Deepfakes, voice cloning, smishing, AI phishing, BEC, synthetic identities, fake candidates, invoice fraud, fake support bots and brand impersonation.', keywords: ['deepfake', 'voice cloning', 'vishing', 'smishing', 'bec', 'business email compromise', 'synthetic identity', 'fake candidate', 'invoice fraud', 'brand impersonation', 'ai fraud'], path: '/knowledge?topic=awareness', mode: 'route' },
  { id: 'kb-net-fundamentals', category: 'GRC Knowledge Base', label: 'Network and security fundamentals', desc: 'Defence in depth, OSI layers and attacks, network attacks, IDS vs IPS, proxies, API gateway, NAT, VPN protocols, authentication, SPF DKIM DMARC.', keywords: ['osi', 'mitm', 'arp spoofing', 'dns spoofing', 'ip spoofing', 'botnet', 'rootkit', 'ddos', 'ssdp', 'ids', 'ips', 'forward proxy', 'reverse proxy', 'api gateway', 'nat', 'vpn protocols', 'wireguard', 'ipsec', 'oauth', 'ssh key', 'mutual tls', 'spf', 'dkim', 'dmarc', 'defence in depth', '7 layers'], path: '/knowledge?topic=infranet', mode: 'route' },
  { id: 'kb-control-functions', category: 'GRC Knowledge Base', label: 'Control functions: preventive, detective, corrective, deterrent, recovery, compensating', desc: 'What each control type does, with examples.', keywords: ['preventive', 'detective', 'corrective', 'deterrent', 'recovery control', 'compensating control', 'control types'], path: '/knowledge?topic=it-audit', mode: 'route' },
  { id: 'kb-gitc-case-study', category: 'GRC Knowledge Base', label: 'GITC case study: scoping, criticality and auditor pushback', desc: 'Full vs limited GITC, how criticality is decided, walkthrough observations, canary and GitOps change management, auditor responses and evidence to request.', keywords: ['gitc','itgc','scoping','criticality','full gitc','limited gitc','canary','argo cd','prior year evidence','population','walkthrough','sox'], path: '/knowledge?topic=it-audit#gitc-case-study', mode: 'route' },
  { id: 'nist-csf-deep-dive', category: 'Frameworks & Standards', label: 'NIST CSF 2.0 deep dive', desc: 'Six functions and categories, Organizational Profiles and gap assessment, rollout roadmap, ISO 27001 and SOC 2 mapping, KPIs, interview Q&A, changes from 1.1.', keywords: ['nist csf', 'csf 2.0', 'govern function', 'organizational profile', 'current profile', 'target profile', 'gap assessment', 'csf kpi', 'csf 1.1', 'csf interview'], path: '/nist#csf-deep-dive', mode: 'route' },
  { id: 'sap-grc-deep-dive', category: 'GRC Knowledge Base', label: 'SAP GRC deep dive', desc: 'Access Control, Process Control, Risk Management and Audit Management; SoD remediation vs mitigation; firefighter lifecycle; UAR; automated monitoring; comparison with Vanta, Drata, ServiceNow IRM and Archer; audit findings; interview Q&A.', keywords: ['sap grc', 'sod', 'segregation of duties', 'firefighter', 'emergency access', 'process control', 'access control', 'audit management', 'mitigating control', 'archer', 'servicenow irm', 'vanta', 'drata'], path: '/knowledge?topic=sap-grc#sapgrc-deep-dive', mode: 'route' },
  { id: 'dpdp-course', category: 'Frameworks & Standards', label: 'Free DPDPA certificate course', desc: 'External free online course and certificate on the DPDP Act 2023.', keywords: ['dpdpa course', 'dpdp certificate', 'dpdpa training'], path: '/dpdpa#dpdp-course', mode: 'route' },
  { id: 'kb-api-testing', category: 'GRC Knowledge Base', label: 'Nine types of API testing', desc: 'Smoke, functional, integration, regression, load, stress, security, UI and fuzz testing.', keywords: ['api testing', 'fuzz testing', 'load testing', 'stress testing', 'regression testing', 'smoke testing'], path: '/knowledge?topic=cicd', mode: 'route' },
  { id: 'kb-dns-records', category: 'GRC Knowledge Base', label: 'DNS record types', desc: 'A, AAAA, CNAME, MX, NS, TXT, PTR, SRV, SOA and CAA with security notes.', keywords: ['dns', 'cname', 'mx record', 'caa', 'subdomain takeover', 'txt record'], path: '/knowledge?topic=infranet', mode: 'route' },
  { id: 'kb-dns-resolution', category: 'GRC Knowledge Base', label: 'How DNS resolution works', desc: 'Browser and OS cache, recursive resolver, root, TLD, authoritative server, caching and TTL.', keywords: ['dns resolution', 'recursive resolver', 'root server', 'tld', 'authoritative', 'ttl'], path: '/knowledge?topic=infranet#nf-dns', mode: 'route' },
  { id: 'kb-ssh', category: 'GRC Knowledge Base', label: 'How SSH works', desc: 'TCP connect, algorithm negotiation, key exchange, public key authentication with authorized_keys, encrypted session, ssh -L port forwarding.', keywords: ['ssh', 'authorized_keys', 'port forwarding', 'ssh -l', 'host key'], path: '/knowledge?topic=infranet#nf-ssh', mode: 'route' },
  { id: 'kb-vpn-tunnelling', category: 'GRC Knowledge Base', label: 'VPN tunnelling, types and SSL vs IPsec', desc: 'How a VPN tunnel works, VPN types, protocols, SSL/TLS VPN vs IPsec VPN, NAT traversal.', keywords: ['vpn', 'tunnel', 'ipsec', 'ikev2', 'wireguard', 'openvpn', 'sstp', 'l2tp', 'pptp', 'ssl vpn', 'double vpn', 'nat traversal'], path: '/knowledge?topic=infranet#nf-vpn', mode: 'route' },
  { id: 'kb-nat-table', category: 'GRC Knowledge Base', label: 'NAT and NAT tables', desc: 'Private to public address translation with an example NAT table.', keywords: ['nat', 'nat table', 'private ip', 'public ip', 'port address translation'], path: '/knowledge?topic=infranet#nf-nat', mode: 'route' },
  { id: 'kb-firewall-flow', category: 'GRC Knowledge Base', label: 'How a firewall works', desc: 'Packet flow, packet filtering, stateful inspection, application filtering and default deny.', keywords: ['firewall', 'packet filtering', 'stateful inspection', 'default deny', 'application layer filtering'], path: '/knowledge?topic=infranet#nf-firewall', mode: 'route' },
  { id: 'kb-defence-check', category: 'GRC Knowledge Base', label: 'Defence in depth: layer check', desc: 'Controls and a defence check question for data, application, endpoint, network and people layers.', keywords: ['defence in depth', 'defense in depth', 'layered security', 'fido2', 'jit admin', 'immutable backups'], path: '/knowledge?topic=infranet#nf-layers', mode: 'route' },
  { id: 'kb-tls-certificates', category: 'GRC Knowledge Base', label: 'How TLS certificates work', desc: 'Handshake, certificate chain validation, ephemeral Diffie-Hellman in TLS 1.3, SSL deprecation.', keywords: ['tls', 'certificate', 'certificate chain', 'ca', 'ssl deprecated', 'forward secrecy', 'tls 1.3'], path: '/knowledge?topic=edp#edp-encryption', mode: 'route' },
  { id: 'kb-edr', category: 'GRC Knowledge Base', label: 'How EDR works', desc: 'Endpoint detection and response: detection, investigation and response (isolation, quarantine, rollback).', keywords: ['edr', 'endpoint detection and response', 'isolation', 'quarantine', 'ioc', 'behaviour analysis'], path: '/knowledge?topic=edp#edr-explained', mode: 'route' },
  { id: 'kb-mst-pqc', category: 'GRC Knowledge Base', label: 'Post-quantum cryptography', desc: 'Explainer with what to check and the GRC angle.', keywords: ['quantum', 'post-quantum', 'pqc', 'ml-kem', 'ml-dsa', 'slh-dsa', 'fips 203', 'harvest now decrypt later', 'crypto agility'], path: '/knowledge?topic=modern-security#mst-pqc', mode: 'route' },
  { id: 'kb-mst-ot', category: 'GRC Knowledge Base', label: 'OT and ICS security', desc: 'Explainer with what to check and the GRC angle.', keywords: ['ot', 'ics', 'scada', 'plc', 'operational technology', 'iec 62443', '800-82', 'purdue'], path: '/knowledge?topic=modern-security#mst-ot', mode: 'route' },
  { id: 'kb-mst-autonomous', category: 'GRC Knowledge Base', label: 'Autonomous systems security', desc: 'Explainer with what to check and the GRC angle.', keywords: ['autonomous', 'drone', 'robot', 'self-driving', 'vehicle cybersecurity', 'iso 21434', 'r155'], path: '/knowledge?topic=modern-security#mst-autonomous', mode: 'route' },
  { id: 'kb-mst-cnapp', category: 'GRC Knowledge Base', label: 'CNAPP', desc: 'Explainer with what to check and the GRC angle.', keywords: ['cnapp', 'cspm', 'cwpp', 'ciem', 'dspm', 'kspm', 'cloud posture'], path: '/knowledge?topic=modern-security#mst-cnapp', mode: 'route' },
  { id: 'kb-mst-fido', category: 'GRC Knowledge Base', label: 'FIDO, WebAuthn and passkeys', desc: 'Explainer with what to check and the GRC angle.', keywords: ['fido', 'fido2', 'webauthn', 'passkey', 'passwordless', 'security key', 'phishing-resistant mfa'], path: '/knowledge?topic=modern-security#mst-fido', mode: 'route' },
  { id: 'kb-mst-adaptive', category: 'GRC Knowledge Base', label: 'Risk-adaptive access control', desc: 'Explainer with what to check and the GRC angle.', keywords: ['risk-adaptive', 'adaptive access', 'conditional access', 'step-up mfa', 'continuous access evaluation'], path: '/knowledge?topic=modern-security#mst-adaptive', mode: 'route' },
  { id: 'kb-mst-soar', category: 'GRC Knowledge Base', label: 'SOAR architecture', desc: 'Explainer with what to check and the GRC angle.', keywords: ['soar', 'playbook', 'security orchestration', 'automation and response'], path: '/knowledge?topic=modern-security#mst-soar', mode: 'route' },
  { id: 'kb-mst-backups', category: 'GRC Knowledge Base', label: 'Immutable and encrypted backups', desc: 'Explainer with what to check and the GRC angle.', keywords: ['immutable backup', 'object lock', 'worm', '3-2-1', 'encrypted backup', 'ransomware backup'], path: '/knowledge?topic=modern-security#mst-backups', mode: 'route' },
  { id: 'kb-mst-ssdf', category: 'GRC Knowledge Base', label: 'Secure Software Development Framework (SSDF)', desc: 'Explainer with what to check and the GRC angle.', keywords: ['ssdf', '800-218', 'secure software development', 'self-attestation'], path: '/knowledge?topic=modern-security#mst-ssdf', mode: 'route' },
  { id: 'kb-mst-shiftleft', category: 'GRC Knowledge Base', label: 'Shift-left security', desc: 'Explainer with what to check and the GRC angle.', keywords: ['shift left', 'shift-left', 'devsecops'], path: '/knowledge?topic=modern-security#mst-shiftleft', mode: 'route' },
  { id: 'kb-mst-memory', category: 'GRC Knowledge Base', label: 'Memory-safe programming', desc: 'Explainer with what to check and the GRC angle.', keywords: ['memory safe', 'memory-safe', 'memory safety', 'rust', 'buffer overflow'], path: '/knowledge?topic=modern-security#mst-memory', mode: 'route' },
  { id: 'kb-xdr', category: 'GRC Knowledge Base', label: 'EDR vs XDR', desc: 'How extended detection and response differs from EDR and SIEM.', keywords: ['xdr','extended detection and response','edr vs xdr','siem vs xdr'], path: '/knowledge?topic=edp#edr-explained', mode: 'route' },
  { id: 'uar-not-removed', category: 'GRC Knowledge Base', label: 'Access review: accounts that were not removed', desc: 'What to do when a few leaver accounts are still active: contain, check use, size, root cause, recommendations, how the auditor will see it.', keywords: ['leaver','terminated user','not removed','still active','orphan account','access review exception','deprovisioning','revocation'], path: '/', tab: 'access-governance', anchorId: 'uar-not-removed', mode: 'hash' },
  { id: 'unified-identity-governance', category: 'GRC Knowledge Base', label: 'Unified identity governance for people, machines and AI agents', desc: 'Six capabilities, assess-govern-operate rollout and twelve identity domains.', keywords: ['identity governance','iga','non-human identity','machine identity','ai agent identity','identity domains','usage-aware access review','identity maturity'], path: '/', tab: 'access-governance', anchorId: 'unified-identity-governance', mode: 'hash' },
  { id: 'can-ciso-be-dpo', category: 'Frameworks & Standards', label: 'Can the CISO also be the DPO?', desc: 'DPDP Act and GDPR view on combining the roles, the risks, and the recommended governance model.', keywords: ['ciso dpo','dpo','data protection officer','dual role','conflict of interest','significant data fiduciary','section 10','article 38'], path: '/dpdpa', mode: 'route' },
  { id: 'ai-gov-sec-compliance', category: 'GRC Knowledge Base', label: 'AI governance vs AI security vs AI compliance', desc: 'Direction, protection and proof: what each covers and where they overlap.', keywords: ['ai governance vs ai security','ai compliance','responsible ai','trusted ai','direction protection proof'], path: '/ai-governance', mode: 'route' },
  { id: 'ai-risk-periodic-table', category: 'GRC Knowledge Base', label: 'AI risk periodic table: 42 AI risks', desc: 'Data, model, agent, security, operations and governance risks for banks and regulated firms.', keywords: ['ai risks','42 ai risks','ai risk register','banking ai risk','hallucination','model drift','excessive agency','memory poisoning','model extraction','shadow ai','agentic ai risk'], path: '/ai-governance', mode: 'route' },
  { id: 'us-regulated', category: 'GRC Knowledge Base', label: 'US federal and regulated playbooks: FISMA, RMF, 800-53, FedRAMP, HIPAA, CJIS, state laws, 800-171', desc: 'Playbooks and evidence for US federal, public sector and regulated frameworks.', keywords: ['fisma','rmf','risk management framework','sp 800-37','ato','authority to operate','800-53','800-53b','fedramp','fedramp 20x','rev5','hipaa playbook','cjis','cjis security policy','cjis 6.0','cjis 6.1','state cybersecurity','nydfs','part 500','ccpa','cpra','201 cmr 17','shield act','tx-ramp','breach notification states','800-171','cmmc','cui','sprs','dfars 7012','us public sector'], path: '/knowledge?topic=us-regulated', mode: 'route' },
  { id: 'vuln-response', category: 'GRC Knowledge Base', label: 'Vulnerability response playbook for critical advisories (with AI prompt)', desc: 'Rules, asset status, P0 to P3 priorities, workflow, compromise checks, report format and a reusable vulnerability analyst prompt.', keywords: ['vulnerability response','cve triage','advisory response','patch prioritisation','p0 p1 p2 p3','exploited vulnerabilities','kev','compromise check','backport','same branch fix','not verified','vulnerability analyst prompt','cert-in advisory','patch plan','exceptions register'], path: '/knowledge?topic=infra-review', mode: 'route' },
  { id: 'pqc-saas', category: 'GRC Knowledge Base', label: 'Post-quantum readiness for a SaaS provider (is AES-256 outdated?)', desc: 'Harvest now decrypt later, hybrid TLS key exchange, AES-256 status, certificates, KMS and vendor PQC roadmaps, answering customer PQC questions.', keywords: ['pqc saas','post-quantum saas','quantum safe saas','aes-256 quantum','is aes-256 outdated','harvest now decrypt later','ml-kem','hybrid key exchange','x25519mlkem768','cnsa 2.0','crypto agility','nist ir 8547'], path: '/knowledge?topic=modern-security', mode: 'route' },
  { id: 'ca-msa', category: 'GRC Knowledge Base', label: 'Master Service Agreement (MSA): contract stack, key clauses and red flags', desc: 'MSA vs order form, SOW, DPA, security schedule and SLA; security clauses to check, vendor vs customer positions, GRC role.', keywords: ['retention period','regulatory retention','dpdp retention','one year log retention','cert-in 180 days','cdr ipdr two years','pmla five years','gst 72 months','data purging','purging certificate','deletion at contract end','data deletion clause','exit data return','crypto-shredding tenant','msa','master service agreement','master services agreement','order form','statement of work','sow','security schedule','information security addendum','sla','order of precedence','audit rights','incident notification clause','liability cap','indemnity','contract review','contractual obligations register','redlines'], path: '/knowledge?topic=customer-assurance', mode: 'route' },
  { id: 'ca-audit-observations', category: 'GRC Knowledge Base', label: 'Customer audit observations: DAM and NTP examples with responses', desc: 'Worked examples of customer audit observations with requirement, risk, remediation, evidence and sample management response.', keywords: ['audit observation','customer audit finding','management response','database activity monitoring','dam','pim','ntp','nic ntp','npl ntp','time synchronisation','clock sync','cert-in ntp','a.8.17','observation response','remediation plan'], path: '/knowledge?topic=customer-assurance', mode: 'route' },
  { id: 'agent-threat-catalogue', category: 'AI Governance', label: '42 AI agent threats and the defence for each', desc: 'Prompt injection, tool abuse, data leakage, supply chain, identity, memory poisoning and monitoring threats for agents, mapped to OWASP ASI and LLM Top 10, with Excel checklist.', keywords: ['agent threats','agentic security','agent security checklist','owasp agentic top 10','owasp asi','asi01','llm01','indirect prompt injection','goal hijack','tool misuse','excessive agency','link exfiltration','cross-tenant rag','poisoned mcp server','tool description poisoning','tool poisoning','rug pull','backdoored model','confused deputy','spoofed agent','memory poisoning','cross-session bleed','rogue agent','kill switch','cascading failure','red teaming agents','least agency'], path: '/ai-governance', anchorId: 'agent-threat-catalogue', mode: 'hash' },
  { id: 'itgc-checklists', category: 'GRC Knowledge Base', label: 'ITGC audit checklists with Excel export', desc: 'Auditor questions, what to check, evidence and red flags for access, privileged access, change, SDLC, vulnerability and patch, incident, logging, SIEM, capacity, backup, BCP and DR, job scheduling, network, cloud, API, data protection, assets, vendors, people and physical.', keywords: ['itgc','itgc checklist','it general controls','audit checklist','auditor questions','what auditors ask','export excel','checklist excel','access management checklist','change management checklist','incident management checklist','capacity management','capacity management checklist','capacity planning','storage forecast','auto-scaling limits','load testing','siem checklist','siem audit','log source coverage','detection use cases','mitre att&ck','soc monitoring','siem retention','siem capacity','ingestion licence','backup checklist','privileged access checklist','job scheduling','batch jobs','sox itgc','fieldwork checklist','red flags'], path: '/knowledge?topic=itgc-checklists', mode: 'route' },
  { id: 'ca-assessment-walkthrough', category: 'GRC Knowledge Base', label: 'Customer annual security assessment: questions, answers and evidence', desc: 'API authentication, gateway, rate limiting, DDoS, monitoring, SIEM, CI/CD, SAST, CIS benchmark, MFA delete, KMS, backups, DR sites, tenant isolation, exfiltration, VA and CA.', keywords: ['third party security assessment','customer audit call','bank vendor assessment','annual vendor assessment','rate limiting','throttling','queries per second','qps','api gateway','waf rate limit','ddos','flood attack','ip whitelisting','siem','graylog','capacity monitoring','zabbix','merge request approval','gitlab pipeline','secret detection','cis aws foundations','mfa delete','active passive dr','data exfiltration','copy paste restriction','download restriction','configuration assessment','va and ca','vapt','evidence masking','screenshot evidence'], path: '/knowledge?topic=customer-assurance', mode: 'route' },
  { id: 'api-security', category: 'GRC Knowledge Base', label: 'API security in depth: OWASP API Top 10 (2023), controls, testing, evidence', desc: 'BOLA, broken authentication, mass assignment, rate limiting, SSRF, shadow APIs; gateway, OAuth, webhook and monitoring controls.', keywords: ['sms pumping','toll fraud','otp abuse','api attack examples','api exploitation scenarios','metadata ssrf','owasp api 2019 vs 2023','owasp api top 10 2019','mass assignment','excessive data exposure','unsafe consumption of apis','waf rate limiting','application rate limiting','api gateway types','kong','apigee','aws api gateway','parameter validation','e.164','synchronous api','asynchronous api','integration options','sftp bulk upload','smpp','http methods','get put post patch delete','graylog','api log retention','log retention policy','osstmm','cvss','cvss 4.0','ptes','owasp wstg','vulnerability criticality','epss','kev','api security best practices','api best practices','pkce','refresh token rotation','429 retry-after','api versioning','api security','owasp api top 10','bola','idor','broken object level authorization','broken authentication','mass assignment','bfla','rate limiting','ssrf','shadow api','zombie api','api inventory','api gateway','oauth','jwt','webhook security','openapi','api pentest'], path: '/knowledge?topic=cicd', mode: 'route' },
  { id: 'ast-programme', category: 'GRC Knowledge Base', label: 'Running SAST and DAST as a programme', desc: 'Coverage, tuning, baselines, triage, severity SLAs, authenticated and API scanning, scan safety, metrics and common audit findings.', keywords: ['sast','dast','iast','static analysis','dynamic scanning','authenticated scan','false positives','finding sla','vulnerability sla','security champions','appsec programme','scan coverage','zap','burp','semgrep','codeql'], path: '/knowledge?topic=cicd', mode: 'route' },
  { id: 'change-vs-sdlc', category: 'GRC Knowledge Base', label: 'Change management vs SDLC vs patch management', desc: 'Purpose, scope, trigger, contents, owner, evidence and mapping of each compared.', keywords: ['patch management','patch management vs change management','patching timelines','patch sla','a.8.8','change management vs sdlc','sdlc policy','secure development policy','change management policy','difference change sdlc','a.8.25','a.8.32','ssdf'], path: '/knowledge?topic=change', mode: 'route' },
  { id: 'golden-image', category: 'GRC Knowledge Base', label: 'Golden images in patch management', desc: 'Hardened, pre-approved server or container template: build flow and audit checks.', keywords: ['golden image','golden ami','base image','hardened image','vm template','packer','ec2 image builder','immutable infrastructure','cis hardened image'], path: '/knowledge?topic=change', mode: 'route' },
  { id: 'change-ticket-types', category: 'GRC Knowledge Base', label: 'Engineering vs infrastructure change tickets', desc: 'How application and infrastructure changes differ in tickets, approval, testing, rollback and audit evidence.', keywords: ['engineering change','infra change','infrastructure change ticket','change request','cr','cab','change advisory board','standard change','normal change','emergency change','pull request approval','back-out plan','rollback plan','a.8.32','cc8.1','change population'], path: '/knowledge?topic=change', mode: 'route' },
  { id: 'bcp-dr', category: 'GRC Knowledge Base', label: 'BCP and DR Handbook: BIA, RTO, RPO, DR strategies, testing, worked example', desc: 'Business continuity and disaster recovery from BIA to failover test, with evidence and framework mapping.', keywords: ['bcp','drp','business continuity','disaster recovery','bia','business impact analysis','rto','rpo','mtpd','mbco','pilot light','warm standby','active-active','backup and restore','tabletop exercise','dr drill','failover','failback','iso 22301','a.5.29','a.5.30','soc 2 availability','a1.2','a1.3','nist 800-34','call tree'], path: '/knowledge?topic=bcp-dr', mode: 'route' },
  { id: 'data-protection', category: 'GRC Knowledge Base', label: 'Data at rest, in transit, in use; data purging; multi-tenant; CSPM; AWS controls', desc: 'Encryption by data state, NIST 800-88 sanitisation and purging certificates, tenant isolation models, cloud security posture management.', keywords: ['dlp','data loss prevention','endpoint dlp','crowdstrike','falcon data protection','google workspace dlp','gmail dlp','drive sharing','takeout','auto-forwarding','context-aware access','jumpcloud','device trust','usb blocking','exfiltration','dlp audit evidence','data at rest','data in transit','data in motion','data in use','encryption at rest','tls','mtls','confidential computing','data purging','purging certificate','data deletion','sanitisation','sanitization','nist 800-88','crypto shredding','cryptographic erasure','a.8.10','multi-tenant','tenant isolation','cspm','cloud security posture management','cwpp','ciem','dspm','cnapp','misconfiguration','public bucket','aws controls','rds encryption','rds','aurora','s3 block public access','kms','key rotation','secrets manager','cloudtrail','cloudwatch','guardduty','security hub','aws config','vpc flow logs','iam access analyzer','logging and monitoring aws'], path: '/knowledge?topic=data-protection', mode: 'route' },
  { id: 'nist-si-rmf', category: 'Frameworks & Standards', label: 'NIST AI RMF 1.0 vs SI RMF 2.0 draft', desc: 'December 2026 initial public draft: eight trustworthiness characteristics, unchanged core, subcategory edits, agentic material, what to do.', keywords: ['si rmf','si rmf 2.0','nist sp 2400-101','super intelligence risk management framework','nist ai rmf 2.0','ai rmf changes','trustworthiness characteristics','accurate with systematic error managed'], path: '/ai-governance#nist-si-rmf', mode: 'route' },
  { id: 'customer-assurance', category: 'GRC Knowledge Base', label: 'Customer Security Assurance Handbook: RFP to contract, APIs, geography, regulations', desc: 'Vendor-side security reviews across RFP, pre-contract, contract and in contract; API types, web app and infrastructure checks; customer vs end-user geography; multi-entity group example.', keywords: ['rfp','request for proposal','rfi','pre-contract','in contract','security questionnaire','customer due diligence','api types','webhook security','graphql','rest api','web application security','infrastructure setup','customer geography','end user geography','cpaas','communications platform','multi-entity group','dlt','tcpa','10dlc','can-spam','call recording consent','whatsapp business policy','trai tcccpr','cert-in directions','applicable regulations cpaas','multi-tenant','multi tenant','single tenant','dedicated database','tenant isolation','row-level security','noisy neighbour','silo vs pool','hosting register','where is data hosted','confirm with sales','hosting location','controls by entity','cloud telephony compliance','banking chatbot compliance','api security controls','web application privacy controls','bridge letter','cuec','soc 2 report review','nda gating','google rbm','mas trm','zero data retention','data purging certificate'], path: '/knowledge?topic=customer-assurance', mode: 'route' },
  { id: 'dns-recommended-values', category: 'GRC Knowledge Base', label: 'DNS recommended values and IPv6 security checks', desc: 'SPF, DKIM, DMARC, MTA-STS, TLS-RPT, CAA, DNSSEC, zone transfers, TTL, registrar lock, dangling records; IPv6 firewall parity, ICMPv6, RA Guard.', keywords: ['dns values','spf record','dmarc p=reject','dkim','mta-sts','tls-rpt','caa record','dnssec','zone transfer','axfr','ttl','registrar lock','ipv6','dual stack','ra guard','icmpv6','teredo'], path: '/knowledge?topic=network-security', mode: 'route' },
  { id: 'policy-library', category: 'GRC Knowledge Base', label: 'Policy Library: core security policies explained', desc: 'Information security, acceptable use, access control, change management, secure SDLC, secure coding, data privacy and security operations procedures.', keywords: ['policy library','information security policy','isp sections','clear desk','removable media','data purging','data disposal','clock synchronisation','capacity management','exception handling','document management policy','classification and labelling','backup and restoration','acceptable use policy','aup','access control policy','change management policy','sdlc policy','secure coding standard','privacy policy','security operations sop','standard operating procedure','sdlc vs change management'], path: '/knowledge?topic=policy-library', mode: 'route' },
  { id: 'data-localisation-audit', category: 'Frameworks & Standards', label: 'Data localisation audits in India', desc: 'RBI payment data storage and System Audit Report, DPDP Section 16 and SDF localisation, sector rules; seven-step audit approach with evidence and common findings.', keywords: ['data localisation','data localization','localisation audit','rbi payment data storage','system audit report','sar','cert-in empanelled auditor','data residency','india regions','cross-border'], path: '/dpdpa#data-localisation-audit', mode: 'route' },
  { id: 'ai-threat-modelling', category: 'GRC Knowledge Base', label: 'AI threat modelling: ecosystem layers and six-step lifecycle', desc: 'Users, application, AI core, data and enterprise systems with controls and threats; identify, analyse, assess, mitigate, validate, monitor.', keywords: ['ai threat modelling','ai threat modeling','threat model lifecycle','data flow diagram','trust boundaries','mcp tool abuse','rag poisoning','owasp genai'], path: '/ai-governance#ai-risk-periodic-table', mode: 'route' },
  { id: 'agentic-system-flow', category: 'GRC Knowledge Base', label: 'How an agentic AI system works: trigger to action', desc: 'Inputs, orchestrator, guardrail gates, tool execution queues, memory and observability, with what to monitor and GRC checks.', keywords: ['agentic ai system','how agents work','agent orchestrator','planner','router','react','langgraph','approval queue','agent memory','vector db','checkpoints','langsmith','langfuse','agent observability'], path: '/ai-governance#agentic-system-flow', mode: 'route' },
  { id: 'ai-governance-azure', category: 'GRC Knowledge Base', label: 'AI governance layers on Azure and Google Cloud', desc: 'Content Safety, Prompt Shields, Entra Agent ID, Agent 365, Purview, Defender for Cloud and AI Foundry mapped to governance layers and audit evidence.', keywords: ['google cloud ai governance','model armor','vertex ai','sensitive data protection','saif','security command center','cloud audit logs','ai council','governance layers','azure ai governance','microsoft responsible ai','azure ai content safety','prompt shields','entra agent id','agent 365','purview dspm for ai','defender ai-spm','ai foundry evaluations','ai red teaming agent','pyrit'], path: '/ai-governance#ai-governance-azure', mode: 'route' },
  { id: 'ai-threat-model-top10', category: 'GRC Knowledge Base', label: 'AI threat model: top 10 with vector, impact and mitigation', desc: 'Prompt injection, data poisoning, model inversion, data leakage, key theft, tool invocation, supply chain, drift, autonomy and compliance.', keywords: ['ai threat model','attack vector','model inversion','unauthorised tool invocation','model drift','excessive autonomy'], path: '/ai-governance#ai-risk-periodic-table', mode: 'route' },
  { id: 'four-guardrail-layers', category: 'GRC Knowledge Base', label: 'Four layers of agent guardrails compared', desc: 'Input guardrails, model alignment, output guardrails and action guardrails: what each stops, where it runs, tools and cost of failure.', keywords: ['agent guardrails','model alignment','rlhf','constitutional ai','action guardrails','opa','langgraph interrupt','e2b sandbox'], path: '/ai-governance#ai-guardrails-map', mode: 'route' },
  { id: 'vendor-incidents-dec-2026', category: 'GRC Knowledge Base', label: 'Third-party incidents Oct to Dec 2026: GitHub, Liberty Mutual, oRo applog, Fortra', desc: 'What happened, how to remediate, missing controls, and what TPRM teams should do now.', keywords: ['github nx console','vs code extension breach','liberty mutual vendor','redwire','oro applog','saas management breach','fortra','cobalt strike','tprm incidents','vendor breach december 2026','integration credentials'], path: '/?section=contract-clauses#vendor-risk', mode: 'route' },
  { id: 'ai-security-types', category: 'GRC Knowledge Base', label: 'Six types of AI security mapped to OWASP, MITRE ATLAS and tools', desc: 'Data, model, LLM app, agent, supply chain and runtime security with attacks, ATLAS techniques and open-source tools.', keywords: ['types of ai security','mitre atlas','aml.t0051','model security','data poisoning','supply chain','safetensors','modelscan','nemo guardrails','promptfoo','presidio','art adversarial robustness toolbox','litellm','langfuse'], path: '/ai-governance#ai-security-operating-flow', mode: 'route' },
  { id: 'ns-infrastructure', category: 'GRC Knowledge Base', label: 'Switching, VPNs, device admin, DNS/DHCP, monitoring and cabling', desc: 'VLAN, ACL, STP, LACP, vPC, QoS, IPsec vs SSL VPN, TACACS+ and RADIUS, Infoblox DDI, Zabbix and structured cabling from an audit angle.', keywords: ['vlan','stp','spanning tree','lacp','vpc','qos','acl','ipsec','ssl vpn','tacacs','radius','fortiauthenticator','infoblox','ddi','dhcp','zabbix','structured cabling','fiber','copper','ios upgrade'], path: '/knowledge?topic=infranet#ns-infrastructure', mode: 'route' },
  { id: 'aiops-agents', category: 'GRC Knowledge Base', label: 'Agentic AI use case: AI agents for IT operations', desc: 'Cloud incident coordinator, log insights agent and ITSM programme visibility: how to build, what they need, risks and controls.', keywords: ['aiops','incident coordinator','cloud incident agent','log insights','log analysis ai','itsm integration','servicenow ai','programme visibility','ai agent operations','agentic use case'], path: '/ai-governance#aiops-agents', mode: 'route' },
  { id: 'linux-server-audit', category: 'GRC Knowledge Base', label: 'Auditing Linux servers and MySQL databases', desc: 'SSH and sudo, patching, CIS hardening, auditd logging, change control, staging separation, backups and MySQL access, with evidence and control references.', keywords: ['linux audit','rhel','red hat','centos','ubuntu','server hardening','sudo','ssh root login','auditd','mysql audit','database access review','staging','data centre','sysadmin to grc'], path: '/knowledge?topic=infra-review#linux-server-audit', mode: 'route' },
  { id: 'isms-toolkit', category: 'GRC Knowledge Base', label: 'ISO 27001 ISMS Toolkit: SoA scoping, CAPA register, internal audit report', desc: 'Draft Annex A applicability from seven questions, track nonconformities and corrective actions, build an internal audit report, and prepare the certification audit pack.', keywords: ['soa generator','statement of applicability questionnaire','capa','corrective action','nonconformity register','major nonconformity','ofi','internal audit report','certification body','audit pack','isms toolkit','root cause'], path: '/knowledge?topic=isms-toolkit', mode: 'route' },
  { id: 'dpdp-numbers', category: 'Frameworks & Standards', label: 'DPDP numbers and thresholds at a glance', desc: '72 hours, one-year logs, 48-hour erasure notice, Third Schedule user thresholds, 90-day grievance, SDF annual DPIA and audit, penalty caps.', keywords: ['dpdp thresholds','third schedule','2 crore users','50 lakh','48 hours','three years inactivity','sdf audit','dpdp penalty 850 crore','dpdp cheat sheet','draft rules vs final rules'], path: '/dpdpa#dpdp-numbers', mode: 'route' },
  { id: 'mst-pets', category: 'GRC Knowledge Base', label: 'Protecting data in use: privacy-enhancing technologies', desc: 'Confidential computing, tokenisation, FPE, searchable encryption, FHE, SMPC and differential privacy, with what to check.', keywords: ['pet','privacy enhancing technologies','data in use','homomorphic encryption','fhe','format preserving encryption','searchable encryption','smpc','confidential computing','tokenisation','pii vault'], path: '/knowledge?topic=modern-security#mst-pets', mode: 'route' },
  { id: 'dpa-clause-library', category: 'GRC Knowledge Base', label: 'DPA clause library (GDPR Art. 28): good positions, red flags, mappings', desc: '16 DPA clauses with legal reference, what good looks like, red flag, ISO 27001 and SOC 2 mapping.', keywords: ['dpa','data processing agreement','article 28','sub-processor','breach notification clause','audit rights','sccs','transfer impact assessment','super-cap','ai training clause','contract clauses','red flag'], path: '/?section=contract-clauses#vendor-risk', mode: 'route' },
  { id: 'paysetu-case-file', category: 'Frameworks & Standards', label: 'DPDPA in Practice: The PaySetu Case File', desc: 'Fictional fintech case: lawful basis, teen wallet, processors and SDKs, RBI overlay, breach response, Board penalties, rights, control mapping, toolkit and quiz.', keywords: ['paysetu','dpdpa case study','dpdp breach','data protection board penalty','schedule penalty','section 33','voluntary undertaking','tdsat appeal','verifiable parental consent','rbi localisation','section 16','nominee','dpdp quiz','breach notice template','consent record schema'], path: '/dpdpa#paysetu-case-file', mode: 'route' },
  { id: 'grc-activity-raci', category: 'GRC Knowledge Base', label: 'RACI matrix for GRC activities', desc: 'Who is responsible, accountable, consulted and informed for governance, risk, compliance, controls and audit activities.', keywords: ['raci','grc raci','raci matrix','risk owner','control owner','internal audit','three lines','risk acceptance','accountable'], path: '/', tab: 'risk-assessment', anchorId: 'risk-raci', mode: 'hash' },
  { id: 'iam-trends', category: 'GRC Knowledge Base', label: 'Where IAM is heading: seven shifts', desc: 'AI agent identities, non-human identity, zero standing privilege, dynamic authorisation, passkeys, ITDR and new IAM skills.', keywords: ['iam trends','identity and access management','non-human identity','zero standing privilege','passkeys','itdr','dynamic authorisation','agent identity','iga','pam'], path: '/', tab: 'access-governance', anchorId: 'unified-identity-governance', mode: 'hash' },
  { id: 'professional-certifications', category: 'GRC Knowledge Base', label: 'Privacy and continuity certifications: DCPP, CIPP/E, ISO 22301 LI, ISO 27701 LA', desc: 'Who awards each, what it shows, main topics, exam and upkeep.', keywords: ['dcpp','dsci','dsci certified privacy professional','cipp/e','cippe','iapp','iso 22301 lead implementer','bcms lead implementer','iso 27701 lead auditor','pims lead auditor','privacy certification','certifications'], path: '/knowledge?topic=professional-certifications', mode: 'route' },
  { id: 'risk-career-path', category: 'GRC Knowledge Base', label: 'Career path of a risk professional', desc: 'Risk assistant to analyst, specialist, manager, director and Chief Risk Officer: what each role does and typical experience.', keywords: ['risk career','career path','chief risk officer','cro','risk manager','risk analyst','risk director','risk roles','career progression'], path: '/', tab: 'risk-assessment', anchorId: 'risk-career-path', mode: 'hash' },
  { id: 'neuralese', category: 'GRC Knowledge Base', label: 'Neuralese: unreadable agent-to-agent communication', desc: 'Why machine-only agent messages break audit trails, maker-checker, forensics and explainability, and five steps for CISOs.', keywords: ['neuralese','agent to agent communication','agents coordinating','human readable logs','agent drift','multi-agent risk','agentic ai governance','agent collusion'], path: '/ai-governance#agent-to-agent-banking', mode: 'route' },
  { id: 'eu-ai-act-story', category: 'Frameworks & Standards', label: 'EU AI Act as a conversation: six stops for a non-EU company', desc: 'A founder outside Europe and a GRC advisor walk through classification, roles, the EU link, controls, proof and monitoring.', keywords: ['eu ai act explained','eu ai act outside eu','non-eu provider','australia eu ai act','eu ai act story','eu ai act compliance route','training data','post-market monitoring'], path: '/eu-ai-act#eu-ai-act-story', mode: 'route' },
  { id: 'hipaa-vs-hitrust', category: 'Frameworks & Standards', label: 'HIPAA vs HITRUST: comparison and key differences', desc: 'Law vs certifiable framework, enforcement, scope, certification types e1, i1 and r2, and how they work together.', keywords: ['hipaa vs hitrust','hitrust vs hipaa','hitrust','hitrust certification','e1','i1','r2','hipaa certification','difference between hipaa and hitrust'], path: '/hipaa#hipaa-vs-hitrust', mode: 'route' },
  { id: 'soc2-control-evidence', category: 'Frameworks & Standards', label: 'SOC 2 controls: test type and evidence timing', desc: 'Each SOC 2 control with category, automated or document test, evidence timing and overlap.', keywords: ['soc 2 evidence timing','soc 2 automated tests','soc 2 observation window evidence','soc 2 control list'], path: '/soc2#framework-control-evidence', mode: 'route' },
  { id: 'hipaa-control-evidence', category: 'Frameworks & Standards', label: 'HIPAA controls: test type and evidence timing', desc: 'Each HIPAA control with category, automated or document test, evidence timing and overlap.', keywords: ['hipaa evidence timing','hipaa automated tests','hipaa control list'], path: '/hipaa#framework-control-evidence', mode: 'route' },
  { id: 'iso27001-control-evidence', category: 'Frameworks & Standards', label: 'ISO 27001 controls: test type and evidence timing', desc: 'Each ISO 27001 control with category, automated or document test, evidence timing and overlap.', keywords: ['iso 27001 evidence timing','iso 27001 automated tests','iso 27001 control list'], path: '/iso/27001/li#framework-control-evidence', mode: 'route' },
  { id: 'control-evidence-catalog', category: 'GRC Knowledge Base', label: 'Control Evidence Catalog: SOC 2, HIPAA, ISO 27001', desc: 'Controls by category, automated test or document, evidence timing and overlap, with common nonconformities and fixes.', keywords: ['control catalog','evidence timing','observation window','automated test','document requirement','nonconformity','non-conformity','failing test','remediation','overlapping controls','vanta tests','soc 2 controls','hipaa controls','iso 27001 controls'], path: '/knowledge?topic=control-evidence-catalog', mode: 'route' },
  { id: 'ai-security-operating-flow', category: 'GRC Knowledge Base', label: 'AI security operating flow', desc: 'Threat intel, AI asset map, secure AI lifecycle, telemetry hub, AI SOC, risk pack and board brief.', keywords: ['ai soc','ai security operations','ai telemetry','release gate','ai red team','ai risk pack','mitre atlas','ai security program','ai security operating model'], path: '/ai-governance#ai-security-operating-flow', mode: 'route' },
  { id: 'india-incident-reporting', category: 'GRC Knowledge Base', label: 'Cyber incident reporting in India: who to notify and when', desc: 'CERT-In, RBI via DAKSH, NHB, SEBI, IRDAI, PFRDA and the Data Protection Board timelines.', keywords: ['incident reporting india','cert-in 6 hours','daksh','rbi incident reporting','sebi incident reporting','pfrda','nhb','irdai incident','dpdp rule 7','72 hours','who to notify'], path: '/cheat-sheets#india-incident-reporting', mode: 'route' },
  { id: 'ai-security-layers', category: 'GRC Knowledge Base', label: 'AI security layers: before, around and after the model', desc: 'Input checks, context and retrieval control, model guardrails, tool security, output checks, monitoring and feedback.', keywords: ['ai security','guide to ai security','before the model','after the model','context isolation','retrieval control','refusal logic','citation validation','guardrail tuning','defence in depth ai'], path: '/ai-governance#ai-guardrails-map', mode: 'route' },
  { id: 'sebi-amc-system-audit', category: 'Frameworks & Standards', label: 'SEBI system audit, Technology Committee and AMFI standards for mutual funds and AMCs', desc: 'Annual system audit, Technology Committee reporting to the Boards and SEBI, and AMFI cyber security and data privacy standards.', keywords: ['amfi','amc','mutual fund','sebi system audit','technology committee','it committee','cscrf submission','mutual fund cyber security','sebi filings'], path: '/cscrf', mode: 'route' },
  { id: 'devops-grc-collaboration', category: 'GRC Knowledge Base', label: 'Working with DevOps and platform teams: GRC view', desc: 'Kubernetes automation, security automation and CI/CD pipelines mapped to risks, controls, evidence and ways of working.', keywords: ['devops','platform team','kubernetes','k8s','rollback','soar','security automation','ci/cd','pipeline','collaborate with engineering','devsecops','grc and engineering'], path: '/knowledge?topic=cicd#devops-grc-collaboration', mode: 'route' },
  { id: 'pci-qsa', category: 'Frameworks & Standards', label: 'PCI DSS QSA: roles, qualification and assessment', desc: 'QSA vs QSAC, AQSA, ISA, ASV and PFI; how to qualify as a QSA; how a QSA engagement runs.', keywords: ['qsa','qualified security assessor','qsac','aqsa','isa','internal security assessor','asv','pfi','become a qsa','roc','aoc','pci assessor'], path: '/pci-dss#pci-qsa', mode: 'route' },
  { id: 'iso42001-annex-c-d', category: 'Frameworks & Standards', label: 'ISO 42001 Annexes C and D: AI objectives, risk sources, integration', desc: 'Eleven AI objectives, seven risk sources, and how the AIMS integrates with ISO 27001, 27701, 9001 and sector standards.', keywords: ['iso 42001 annex c','annex d','ai objectives','ai risk sources','level of automation','technology readiness','42001 27001 integration','iso 23894'], path: '/iso/42001#iso42001-annex-c-d', mode: 'route' },
  { id: 'agentic-ocr', category: 'GRC Knowledge Base', label: 'Agentic AI use case: agentic OCR', desc: 'Multi-agent document processing: orchestrate, extract, validate, enrich, act, with GRC controls.', keywords: ['agentic ocr','ocr','idp','intelligent document processing','document automation','invoice processing','agentic ai use case','multi-agent','extraction agent'], path: '/ai-governance', mode: 'route' },
  { id: 'nist-pqc-standards', category: 'GRC Knowledge Base', label: 'NIST post-quantum cryptography (PQC) standards', desc: 'FIPS 203, 204, 205, FIPS 206 (FN-DSA), HQC, SP 800-208 and the NIST IR 8547 transition timeline.', keywords: ['nist pqc','post-quantum standards','fips 203','fips 204','fips 205','fips 206','fn-dsa','falcon','hqc','sp 800-208','lms','xmss','ir 8547','ml-kem','ml-dsa','slh-dsa'], path: '/knowledge?topic=modern-security#mst-pqc', mode: 'route' },
  { id: 'kb-network-upgrade-case', category: 'GRC Knowledge Base', label: 'Convincing a system owner to upgrade Cisco or network device software', desc: 'Facts to gather, business framing, options, what to say, risk acceptance and evidence.', keywords: ['cisco','upgrade','firmware','end of life','end of support','ios xe','asa','outdated software','system owner','risk acceptance','patching network devices'], path: '/knowledge?topic=infranet#irp-network-upgrade-case', mode: 'route' },
  { id: 'kb-network-security', category: 'GRC Knowledge Base', label: 'Network Security: firewall rules, ports and segmentation', desc: 'Firewall rule review register, insecure and secure ports, VPN, ingress and egress, network audit and interview questions.', keywords: ['network security','firewall review','firewall rules','ports','insecure ports','segmentation','ingress','egress','vpn','default deny'], path: '/knowledge?topic=infranet#irp-firewall', mode: 'route' },
  { id: 'kb-version-upgrade', category: 'GRC Knowledge Base', label: 'What to check in a version upgrade', desc: 'Before, during and after checks for firewall, router and other device upgrades, with evidence.', keywords: ['version upgrade','firmware upgrade','software upgrade','upgrade checklist','rollback plan','post upgrade','config backup','patch upgrade'], path: '/knowledge?topic=infranet#ns-version-upgrade', mode: 'route' },
  { id: 'kb-rsa-2048', category: 'GRC Knowledge Base', label: 'RSA 2048-bit', desc: 'What 2048-bit means, security strength, NIST timelines, quantum risk and audit checks.', keywords: ['rsa 2048','rsa-2048','2048-bit','rsa key size','112-bit security','3072'], path: '/knowledge?topic=crypto-algorithms', mode: 'route' },
  { id: 'privacy-controls-map', category: 'Frameworks & Standards', label: '50 operational privacy controls', desc: 'Ten privacy control areas: governance, transparency, individual rights, data lifecycle, privacy by design, vendors, incidents, training, AI, assurance.', keywords: ['privacy controls','privacy programme','ropa','consent management','dsar','erasure','retention schedule','dpia','privacy by design','privacy operations'], path: '/iso-27701#privacy-controls-map', mode: 'route' },
  { id: 'behaviour-playbook', category: 'Interview Questions', label: 'Professional Behaviour Playbook', desc: 'How GRC professionals act with clients, auditors and teams: principles, what to avoid, examples and STAR outlines.', keywords: ['behaviour','behavior','professional behaviour','soft skills','feedback','composure','pressure','ownership','client handling','prioritisation','star'], path: '/', mode: 'hash', anchorId: 'behaviour-playbook', tab: 'interview-prep' },
  { id: 'ra-ransomware-example', category: 'GRC Knowledge Base', label: 'Risk assessment worked example: ransomware', desc: 'Unpatched systems and ransomware: inherent risk, patching and EDR response, residual risk, register entry and KRIs.', keywords: ['ransomware','risk assessment example','inherent risk','residual risk','patch management','edr','kri','worked example'], path: '/', tab: 'risk-assessment', anchorId: 'ra-ransomware-example', mode: 'hash' },
  { id: 'kb-zero-trust-models', category: 'GRC Knowledge Base', label: 'Zero trust access models (NIST SP 800-207)', desc: 'Never trust, always verify; RBAC, ABAC, PBAC, MFA, continuous verification and least privilege.', keywords: ['zero trust', '800-207', 'rbac', 'abac', 'pbac', 'continuous verification'], path: '/knowledge?topic=zerotrust', mode: 'route' },
  { id: 'kb-cobit-iso-nist', category: 'GRC Knowledge Base', label: 'COBIT vs ISO 27001 vs NIST CSF 2.0', desc: 'Owner, focus, purpose, applicability and structure of each.', keywords: ['cobit vs iso', 'cobit vs nist', 'iso 27001 vs nist csf', 'framework comparison'], path: '/knowledge?topic=otherfw#cobit-iso-nist-compare', mode: 'route' },
  { id: 'ai-fields-map', category: 'GRC Knowledge Base', label: 'AI, machine learning, neural networks and deep learning', desc: 'How the AI fields nest, with example techniques.', keywords: ['machine learning', 'deep learning', 'neural network', 'transformer', 'llm basics'], path: '/ai-governance', mode: 'route' },
  { id: 'ai-governance-glossary', category: 'GRC Knowledge Base', label: 'AI governance glossary (AIGP)', desc: 'Key AI governance terms in four domains: foundations, laws and frameworks, development, deployment and use.', keywords: ['aigp','glossary','model drift','data provenance','ai literacy','hallucination','model card','ai inventory','iso 23894','unesco'], path: '/ai-governance', mode: 'route' },
  { id: 'ai-guardrails-map', category: 'GRC Knowledge Base', label: 'AI guardrails along the request path', desc: 'Input, tool, output and policy guardrails for LLMs and agents, with example tools.', keywords: ['guardrails','prompt injection','jailbreak','pii redaction','llama guard','presidio','nemo guardrails','grounding check','sandbox','policy as code'], path: '/ai-governance', mode: 'route' },
  { id: 'kb-frameworks-by-industry', category: 'GRC Knowledge Base', label: 'Which framework applies to which industry', desc: 'ISO 27001, SOC 2, NIST CSF, CIS, PCI DSS, HIPAA, GDPR, DPDP, CMMC, FISMA, COBIT, ITIL and OWASP by industry.', keywords: ['framework by industry', 'which framework', 'cmmc', 'fisma', 'itil'], path: '/knowledge?topic=otherfw', mode: 'route' },
  { id: 'bcms-continuity-essentials', category: 'GRC Knowledge Base', label: 'Continuity essentials: RA vs BIA, BCP vs DRP vs CMP, BCP test types', desc: 'Risk assessment vs business impact analysis, continuity vs disaster recovery vs crisis management plans, and paper, walk-through, simulation, parallel and full interruption tests.', keywords: ['bia', 'business impact analysis', 'bcp vs drp', 'crisis management plan', 'bcp test', 'walk-through test', 'simulation test', 'full interruption', 'parallel test'], path: '/iso/22301', mode: 'route' },
  { id: 'kb-awareness-runbook', category: 'GRC Knowledge Base', label: 'Awareness: role-based curriculum, phishing runbook and 12-month calendar', desc: 'Curriculum by role, phishing simulation approvals and tiers, repeat clicker path, metrics led by report rate, and a downloadable calendar.', keywords: ['security awareness', 'phishing simulation', 'report rate', 'time to report', 'repeat clickers', 'awareness calendar', 'deepfake', 'quishing', 'mfa fatigue'], path: '/knowledge?topic=awareness', mode: 'route' },
  { id: 'nist-apply-csf', category: 'Frameworks & Standards', label: 'How to apply NIST CSF 2.0 in an organisation', desc: 'Profiles, gap analysis, Tiers 1 to 4, all 22 categories with evidence, a 12-month worked example and CSF vs ISO 27001.', keywords: ['nist csf 2.0', 'csf profile', 'current profile', 'target profile', 'csf tiers', 'csf categories', 'csf vs iso 27001'], path: '/nist', mode: 'route' },
  { id: 'kb-policy-governance', category: 'GRC Knowledge Base', label: 'Policy governance lifecycle, RACI and exceptions register', desc: 'From need to retirement, who does what, an exceptions register template and how to verify a policy is implemented.', keywords: ['policy governance', 'policy lifecycle', 'raci', 'policy exceptions', 'exceptions register', 'policy approval', 'cab', 'ecab'], path: '/knowledge?topic=policy-lifecycle', mode: 'route' },
  { id: 'kb-incident-governance', category: 'GRC Knowledge Base', label: 'Incident governance: ISO 27035 and NIST crosswalk, roles and regulatory clocks', desc: 'ISO/IEC 27035-1:2023 vs NIST SP 800-61r3, incident commander and crisis team, MTTD and MTTR, regulatory clocks and ITSM major incidents.', keywords: ['iso 27035', 'nist 800-61r3', 'incident governance', 'incident commander', 'crisis management', 'mttd', 'mttr', 'regulatory clocks', 'major incident', 'problem management'], path: '/knowledge?topic=policy-lifecycle', mode: 'route' },
  { id: 'kb-zero-trust-shadow-it', category: 'GRC Knowledge Base', label: 'Zero Trust and Shadow IT', desc: 'Zero trust principles with practical examples and a worked scenario, plus how shadow IT arises, how to find it and how to handle it.', keywords: ['zero trust', 'zero-trust', 'ztna', 'shadow it', 'shadow ai', 'casb', 'saas discovery', 'oauth', 'device posture', 'micro-segmentation', 'conditional access', 'nist 800-207', 'cisa maturity'], path: '/knowledge?topic=zero-trust', mode: 'route' },
  { id: 'eng-change-controls', category: 'Policy & Control Modules', label: 'Change Management: Environments, QA, UAT and Release Controls', desc: 'Development, test, staging, pre-production and production environments, controls at every lifecycle stage, a worked example and what auditors sample.', keywords: ['change management', 'qa', 'quality assurance', 'acceptance testing', 'uat', 'staging', 'pre-production', 'pre-prod', 'development environment', 'test environment', 'environment separation', 'data masking', 'peer review', 'ci/cd', 'emergency change', 'hotfix', 'release notes'], path: '/?section=lifecycle#engineering-partnership', mode: 'route' },
  { id: 'grc-maturity', category: 'GRC Knowledge Base', label: 'GRC Maturity Model: Documentation, Integration, Influence', desc: 'Three levels of GRC maturity, the pain points at each, how to advance, and the shift from compliance to influencing capital decisions.', keywords: ['maturity', 'maturity model', 'grc maturity', 'documentation', 'integration', 'influence', 'risk quantification', 'fair', 'risk appetite', 'board', 'capital allocation', 'strategy'], path: '/grc-maturity', mode: 'route' },
  { id: 'uar-ai-assist', category: 'Policy & Control Modules', label: 'Where AI Helps in User Access Reviews', desc: 'Using AI to flag outlier access, dormant accounts and movers who kept old access, with a short reason for each flag and the safeguards to keep.', keywords: ['ai access review', 'user access review', 'uar', 'peer group', 'outlier access', 'dormant access', 'movers', 'role change', 'access certification', 'ai'], path: '/#access-governance', mode: 'route' },
  { id: 'uar-in-practice', category: 'Policy & Control Modules', label: 'How Access Reviews Run in Practice', desc: 'Certification campaigns in IGA tools versus spreadsheets and follow-ups, where the evidence ends up, and what auditors check for completeness.', keywords: ['access certification', 'iga', 'sailpoint', 'saviynt', 'spreadsheet review', 'sign-off', 'revocation evidence', 'completeness', 'population', 'exception', 'fieldwork', 'user access review'], path: '/#access-governance', mode: 'route' },
  { id: 'uar-evidence-collection', category: 'Policy & Control Modules', label: 'How Evidence Collection Works in Access Reviews', desc: 'Which access review evidence tools handle well (approvals, periodic reviews) and what stays manual (proof of revocation and closing the loop).', keywords: ['evidence collection', 'access approvals', 'revoked permissions', 'revocation proof', 'periodic review', 'manual evidence', 'deprovisioning', 'user access review', 'screenshots'], path: '/#access-governance', mode: 'route' },
  { id: 'ai-risk-register', category: 'Policy & Control Modules', label: 'AI Risk Register', desc: 'Ten common AI risks with controls, owners, inherent and residual ratings, a rating matrix, register workflow, record fields and assurance questions.', keywords: ['ai risk register', 'ai risk', 'iso 42001', 'iso 23894', 'iso 42005', 'nist ai rmf', 'owasp llm', 'prompt injection', 'excessive agency', 'model poisoning', 'ai supply chain', 'risk matrix', 'residual risk'], path: '/#ai-privacy', mode: 'route' },
  { id: 'itgc-audit-example', category: 'GRC Knowledge Base', label: 'Worked example: ITGC audit observations and remediation', desc: 'Thirteen anonymised internal audit ITGC findings with ratings, recommendations, management responses, follow-up status and lessons.', keywords: ['itgc', 'internal audit', 'audit observations', 'audit findings', 'management response', 'remediation', 'user access', 'change management', 'segregation of duties', 'restoration testing', 'leavers'], path: '/knowledge?topic=itgc-gaps', mode: 'route' },
  { id: 'irdai', category: 'Frameworks', label: 'IRDAI Information and Cyber Security Guidelines', desc: 'Insurance sector cyber security in India: ISRMC, CISO, risk assessment, six-hour incident reporting, logs, vendors and the annual assurance audit.', keywords: ['irdai', 'insurance', 'insurer', 'isrmc', 'india insurance cyber', 'assurance audit'], path: '/irdai', mode: 'route' },
  { id: 'rbi-it-governance', category: 'Frameworks', label: 'RBI Master Direction on IT Governance, Risk, Controls and Assurance', desc: 'IT Strategy Committee, CISO, VAPT, DR drills and IS audit requirements for banks and NBFCs.', keywords: ['rbi', 'master direction', 'it governance', 'it strategy committee', 'nbfc', 'bank', 'dr drill', 'is audit'], path: '/rbi', mode: 'route' },
  { id: 'sebi-cscrf', category: 'Frameworks', label: 'SEBI CSCRF', desc: 'SEBI Cybersecurity and Cyber Resilience Framework: categories, CCI, SOC, six-hour reporting, cyber audit, VAPT and SBOM.', keywords: ['sebi', 'cscrf', 'cyber resilience', 'mii', 'qualified re', 'cci', 'cyber capability index', 'market soc', 'stock broker'], path: '/cscrf', mode: 'route' },
  { id: 'audit-evidence-checklist', category: 'GRC Knowledge Base', label: 'Audit Evidence Checklist (SOC 2, ISO 27001, HIPAA, GDPR)', desc: 'Sixty control areas with the evidence auditors usually accept and which frameworks require them, plus a readiness engagement plan and roles.', keywords: ['evidence checklist', 'gap analysis', 'audit readiness', 'evidence request list', 'soc 2 evidence', 'iso 27001 evidence', 'hipaa evidence', 'gdpr evidence', 'project plan', 'raci', 'readiness engagement'], path: '/knowledge?topic=evidence-checklist', mode: 'route' },
  { id: 'auditor-request-list', category: 'GRC Knowledge Base', label: 'Auditor Request List: requests, responses and follow-ups', desc: 'A generalised SOC 2 Type 2 evidence request list with how to respond to each request, example evidence and the follow-ups auditors raise.', keywords: ['drl', 'document request list', 'evidence request list', 'pbc', 'auditor requests', 'population', 'sample', 'follow-up', 'soc 2 type 2', 'fieldwork', 'no occurrences'], path: '/knowledge?topic=auditor-requests', mode: 'route' },
  { id: 'tabletop-exercise', category: 'GRC Knowledge Base', label: 'Tabletop Exercise: incident response and disaster recovery', desc: 'Template and worked scenario for a combined IR and DR tabletop, with questions, model responses, recovery steps and findings.', keywords: ['tabletop', 'ttx', 'incident response test', 'disaster recovery test', 'bcdr test', 'exercise', 'scenario', 'data corruption', 'runbook'], path: '/knowledge?topic=tabletop', mode: 'route' },
  { id: 'dpdpa-rollout', category: 'Frameworks', label: 'DPDPA Phased Rollout and Core Data Fiduciary Rules', desc: 'Phase dates (13 Nov 2025, 13 Nov 2026, 13 May 2027), Rules 6, 7, 8, 9, 13 and 14 with evidence and mappings, DPO and grievance guidance.', keywords: ['dpdpa', 'dpdp rules 2025', 'consent manager', 'data protection board', 'rule 6', 'rule 7', 'rule 8', 'rule 14', 'dpo', 'grievance', '72 hours', 'phase 3', '13 may 2027'], path: '/#regional', mode: 'route' },
  { id: 'agentic-ai-controls', category: 'Policy & Control Modules', label: 'Agentic AI controls and AI pipeline privacy', desc: 'Personal data in AI pipelines under DPDPA, security layers for AI and agentic AI controls mapped to ISO 42001 and NIST AI RMF.', keywords: ['agentic ai', 'ai agent', 'non-human identity', 'rag', 'vector store', 'prompt injection', 'ai logging', 'iso 42001', 'nist ai rmf'], path: '/#ai-privacy', mode: 'route' },
  { id: 'tsmc-concentration', category: 'Policy & Control Modules', label: 'Vendor case study and concentration risk', desc: 'TSMC employee data exposure via a cloud provider, and single-provider concentration risk using the November 2026 Microsoft 365 outage.', keywords: ['tsmc', 'cloud provider breach', 'employee data', 'concentration risk', 'microsoft 365 outage', 'saas dependency', 'fourth party'], path: '/#vendor-risk', mode: 'route' },
  { id: 'ciso-continuity', category: 'Policy & Control Modules', label: 'Security programme continuity (CISO succession)', desc: 'Keeping the security programme running through a CISO change.', keywords: ['ciso succession', 'vciso', 'key person risk', 'nydfs', 'part 500'], path: '/#risk-assessment', mode: 'route' },
  { id: 'iso-tracker', category: 'ISO 27001', label: 'ISO 27001:2022 Implementation Tracker', desc: 'Track clauses 4 to 10 and the 93 Annex A controls, saved in your browser.', keywords: ['iso 27001 tracker', 'annex a', 'implementation tracker', 'soa', 'gap tracker'], path: '/iso/27001/li#iso-tracker', mode: 'route' },
  { id: 'kb-system-design', category: 'GRC Knowledge Base', label: 'System Design for GRC', desc: '53 system design concepts explained with everyday examples, why each matters for audits, and the related controls.', keywords: ['system design', 'rate limiting', 'caching', 'load balancing', 'reverse proxy', 'api gateway', 'docker', 'kubernetes', 'circuit breaker', 'idempotency', 'message queue', 'pub/sub', 'saga', 'dead letter queue', 'websockets', 'sharding', 'replication', 'cap theorem', 'eventual consistency', 'race condition', 'deadlock', 'feature flags', 'blue-green', 'canary', 'cdn', 'autoscaling'], path: '/knowledge?topic=system-design', mode: 'route' },
  { id: 'kb-evidence-automation', category: 'GRC Knowledge Base', label: 'Automating Evidence Collection', desc: 'What evidence can be pulled automatically, the maturity path to continuous control monitoring, and how to keep automated evidence audit-ready.', keywords: ['evidence', 'automation', 'automate', 'continuous control monitoring', 'ccm', 'api', 'population', 'completeness', 'accuracy', 'access review', 'uar'], path: '/knowledge?topic=evidence-automation', mode: 'route' },
  ...TEMPLATE_ENTRIES,
  ...frameworkEntries(),
  ...moduleEntries,
  ...personaEntries,
  ...CONTROL_DOMAINS,
  ...assessmentEntries(),
];

// ---------- pre-normalized index (built once) ----------
function withNorm(e) {
  const n = (s) => norm(s);
  const tags = [...new Set((e.tags || []).map(n).filter(Boolean))];
  const keywords = [...new Set((e.keywords || []).map(n).filter(Boolean))];
  return {
    ...e,
    nlabel: n(e.label),
    ndesc: n(e.desc),
    nregion: n(e.region || ''),
    ntags: tags,
    nkeywords: keywords,
    nbody: n([e.label, e.desc, e.region, e.bodyText, ...(e.tags || []), ...(e.keywords || [])].filter(Boolean).join(' ')),
  };
}

const INDEXED = SEARCH_ENTRIES.map(withNorm);

function hasSubstring(set, term) {
  for (const v of set) if (v.includes(term)) return true;
  return false;
}

function scoreTerm(item, term) {
  let s = 0;
  const L = item.nlabel;
  const R = item.nregion;
  if (L === term) s += 130;
  else if (L.includes(term)) s += 60;
  if (R && (R === term || R.includes(term))) s += 40;
  if (item.ntags.includes(term)) s += 50;
  else if (hasSubstring(item.ntags, term)) s += 24;
  if (item.nkeywords.includes(term)) s += 32;
  else if (hasSubstring(item.nkeywords, term)) s += 14;
  if (item.ndesc.includes(term)) s += 10;
  if (item.nbody.includes(term)) s += 3;
  return s;
}

// ---------- search engine ----------
function catRank(item) {
  const i = SEARCH_CATEGORIES.indexOf(item.category);
  return i === -1 ? SEARCH_CATEGORIES.length : i;
}

// Noise tokens that add no retrieval value in sentence-style queries.
const STOPWORDS = new Set([
  'how', 'what', 'when', 'which', 'who', 'why', 'the', 'and', 'for', 'are',
  'you', 'your', 'our', 'i', 'a', 'an', 'is', 'it', 'to', 'of', 'in', 'on',
  'do', 'does', 'did', 'set', 'up', 'setup', 'get', 'can', 'with', 'my',
  'me', 'not', 'have', 'has', 'be', 'we', 'please', 'list', 'show', 'give',
  'tell', 'about', 'like', 'want', 'need', 'all',
]);

// Classic Levenshtein edit distance between two lowercase strings.
function levenshtein(a, b) {
  if (a === b) return 0;
  const la = a.length, lb = b.length;
  if (la === 0) return lb;
  if (lb === 0) return la;
  let prev = new Array(lb + 1);
  let curr = new Array(lb + 1);
  for (let j = 0; j <= lb; j++) prev[j] = j;
  for (let i = 1; i <= la; i++) {
    curr[0] = i;
    const ac = a.charCodeAt(i - 1);
    for (let j = 1; j <= lb; j++) {
      const cost = ac === b.charCodeAt(j - 1) ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    const tmp = prev; prev = curr; curr = tmp;
  }
  return prev[lb];
}

// Best fuzzy match of `term` against a list of normalized words, weighted.
function fuzzyIn(term, list, weight) {
  const tlen = term.length;
  if (tlen < 4) return 0;
  let best = 0;
  for (const k of list) {
    if (k === term) continue;
    const klen = k.length;
    if (klen < 4) continue;
    if (Math.abs(klen - tlen) > Math.max(2, Math.floor(tlen / 3))) continue;
    const threshold = Math.max(1, Math.floor(Math.max(tlen, klen) / 4));
    const dist = levenshtein(term, k);
    if (dist <= threshold) {
      const sim = 1 - dist / Math.max(tlen, klen);
      const sc = sim * weight;
      if (sc > best) best = sc;
    }
  }
  return best;
}

// Fuzzy fallback score for an item given the token expansion set.
function fuzzyScore(item, terms) {
  let best = 0;
  for (const term of terms) {
    if (!term || term.length < 4) continue;
    const tlen = term.length;
    if (item.nlabel && item.nlabel.length >= 4 &&
        Math.abs(item.nlabel.length - tlen) <= Math.max(2, Math.floor(tlen / 3))) {
      const threshold = Math.max(1, Math.floor(Math.max(tlen, item.nlabel.length) / 4));
      const dist = levenshtein(term, item.nlabel);
      if (dist <= threshold) {
        const sim = 1 - dist / Math.max(tlen, item.nlabel.length);
        best = Math.max(best, sim * 40);
      }
    }
    best = Math.max(best, fuzzyIn(term, item.ntags, 18));
    best = Math.max(best, fuzzyIn(term, item.nkeywords, 12));
  }
  return Math.round(best);
}

export function searchCompliance(rawQuery, { limit = 12 } = {}) {
  const q = norm(rawQuery);
  if (!q) {
    return { query: '', items: [], grouped: {}, count: 0, expansions: [], hits: [] };
  }

  let tokens = q.split(/\s+/).filter(t => t.length > 1 || /\d/.test(t));
  tokens = tokens.filter(t => !STOPWORDS.has(t));
  const expansions = new Set();
  const hits = new Set();

  // Per-token match term sets (token + singular + alias expansions).
  const sets = tokens.map(tok => {
    const set = new Set([tok]);
    const add = (s) => { if (s && s.length > 0) set.add(s); };
    if (tok.length > 3 && tok.endsWith('s')) add(tok.slice(0, -1));
    if (ALIASES[tok]) ALIASES[tok].forEach(a => add(norm(a)));
    return [...set];
  });

  // Multi-word alias keys contained in the query expand every token's set.
  for (const key of Object.keys(ALIASES)) {
    const nk = norm(key);
    if (nk && q.includes(nk)) {
      if (nk.length > 1) expansions.add(nk);
      ALIASES[key].forEach(a => {
        const at = norm(a);
        if (at && at.length > 1) {
          expansions.add(at);
          sets.forEach(set => set.push(at));
        }
      });
    }
  }
  for (const key of Object.keys(SEARCH_BOOST)) {
    if (q.includes(norm(key))) SEARCH_BOOST[key].forEach(id => hits.add(id));
  }
  tokens.forEach(tok => { expansions.add(tok); });

  // Per-token global best across the whole index. Orphan tokens (matched by
  // nobody, even fuzzy) are dropped so sentence-style queries and typos on a
  // single word no longer zero out otherwise-good results.
  const active = [];
  for (const set of sets) {
    let globalBest = 0;
    for (const item of INDEXED) {
      let best = 0;
      for (const term of set) best = Math.max(best, scoreTerm(item, term));
      if (best > 0) { globalBest = Math.max(globalBest, best); continue; }
      const fz = fuzzyScore(item, set);
      if (fz > 0) { globalBest = Math.max(globalBest, fz); continue; }
    }
    if (globalBest > 0) active.push(set);
  }

  if (active.length === 0) {
    return { query: q, items: [], grouped: {}, count: 0, expansions: [...expansions], hits: [...hits] };
  }

  const results = [];
  for (const item of INDEXED) {
    let total = 0;
    const matchedPositions = [];
    let miss = false;
    for (const set of active) {
      // Header-weighted exact match first (label 130/60, region 40, tags 50, keywords 32).
      let exactBest = 0, exactTerm = null;
      for (const term of set) {
        const sc = scoreTerm(item, term);
        if (sc > exactBest) { exactBest = sc; exactTerm = term; }
      }
      let score = exactBest;
      if (score <= 0) score = fuzzyScore(item, set);
      if (score <= 0) { miss = true; break; }
      total += score;

      // Track real substring positions for the phrase/proximity bonus.
      if (exactTerm && item.nbody.includes(exactTerm)) {
        matchedPositions.push({ index: item.nbody.indexOf(exactTerm), len: exactTerm.length });
      }
    }
    if (miss) continue;

    // Phrase bonus for the full query.
    if (q.length >= 3) {
      if (item.nlabel.includes(q)) total += 40;
      else if (item.nbody.includes(q)) total += 22;
    }

    // Proximity bonus - matched terms clustered together in the body.
    const positions = matchedPositions.slice().sort((a, b) => a.index - b.index);
    if (positions.length >= 2) {
      const span = positions[positions.length - 1].index + positions[positions.length - 1].len - positions[0].index;
      const charBudget = Math.max(48, q.length * 3);
      if (span <= charBudget) total += 14;
    }

    if (hits.has(item.id)) total += 70;
    if (total > 0) results.push({ item, score: total });
  }

  results.sort(
    (a, b) => (b.score - a.score) || (catRank(a.item) - catRank(b.item)) || (a.item.label.length - b.item.label.length),
  );

  const items = results.slice(0, limit).map(r => r.item);
  const grouped = {};
  for (const c of SEARCH_CATEGORIES) grouped[c] = [];
  items.forEach(it => { (grouped[it.category] = grouped[it.category] || []).push(it); });
  Object.keys(grouped).forEach(k => { if (!grouped[k].length) delete grouped[k]; });

  return { query: q, items, grouped, count: results.length, expansions: [...expansions], hits: [...hits] };
}

export { ALIASES, SEARCH_ENTRIES, CONTROL_DOMAINS };