import UnifiedIdentityGovernance from '../components/UnifiedIdentityGovernance.jsx';
import BehaviourPlaybook from '../components/BehaviourPlaybook.jsx';
import DeepDiveLinks from '../components/kb/DeepDiveLinks.jsx';
import OnThisPage from '../components/OnThisPage.jsx';
import { revealTarget } from '../components/SiteHelpers.jsx';
import { AiPrivacyUpdates, AiAgentPersona, VendorUpdates, CisoContinuity, Nov2026Questions } from '../components/updates/Nov2026Blocks.jsx';
import { Link } from 'react-router-dom';
import GlobeExplorer from '../components/GlobeExplorer.jsx';
import RegionControlMap from '../components/RegionControlMap.jsx';
import CertAdvisor from '../components/CertAdvisor.jsx';
import ErrorBoundary from '../components/ErrorBoundary.jsx';
import AIPrivacyRisks from '../components/AIPrivacyRisks.jsx';
import AiRiskRegister from '../components/AiRiskRegister.jsx';
import RiskAssessmentModule from '../components/riskAssessment/RiskAssessmentModule.jsx';
import { WHAT_CAN_GO_WRONG as RISK_WHAT_CAN_GO_WRONG } from '../data/riskAssessment/methodology';
import VendorRiskManagement from '../components/VendorRiskManagement.jsx';
import InterviewPrep from '../components/InterviewPrep.jsx';
import VpEngGuide from '../components/VpEngGuide.jsx';
import EmGrillingGuide from '../components/EmGrillingGuide.jsx';
import GrillingTables from '../components/GrillingTables.jsx';
import PasswordPolicies from '../components/PasswordPolicies.jsx';
import AccessRequirements from '../components/AccessRequirements.jsx';
import UserAccessReview from '../components/UserAccessReview.jsx';
import AccessReviewByDesign from '../components/AccessReviewByDesign.jsx';
import AccessSod from '../components/AccessSod.jsx';
import SecurityOperations from '../components/SecurityOperations.jsx';
import HybridSecurityFramework from '../components/HybridSecurityFramework.jsx';
import AssetInventoryTemplate from '../components/AssetInventoryTemplate.jsx';
import ContactCenterThreatModel from '../components/ccThreat/ContactCenterThreatModel.jsx';
import CcDownloads from '../components/ccThreat/CcDownloads.jsx';
import EngineeringPartnership, { EngPartnershipLink } from '../components/engineering/EngineeringPartnership.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useState, useEffect, useRef } from 'react';
import { Lock, AlertCircle, Shield, AlertTriangle, Building, Users, ShieldCheck, Globe, Lock as LockIcon, Briefcase, GraduationCap, MessageSquare, Star, ArrowRight, Key, Server, Database, ClipboardCheck, ChevronRight, Menu, X, FileText } from 'lucide-react';
import Skeleton from '../components/ui/Skeleton.jsx';

function useDark() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => { try { if (localStorage.getItem('compliance-dark') === '1') { document.documentElement.classList.add('dark'); setDark(true); } } catch {} }, []);
  return dark;
}

// Locked section component - single login prompt at top, then locked cards
function LockedSection({ title, description, children, icon: Icon, showLoginPrompt = false }) {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="min-h-[40vh] flex items-center justify-center p-6">
      <div className="text-center text-gray-500 dark:text-text-dark-secondary">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <Skeleton lines={3} />
      </div>
    </div>
  );
  if (user) return <>{children}</>;
  
  return (
    <div className="bg-surface-100 dark:bg-surface-dark-100 rounded-2xl border border-surface-300 dark:border-surface-dark-300">
      {showLoginPrompt && (
        <div className="bg-indigo-600 rounded-t-2xl px-6 py-6 md:p-8 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Unlock Premium GRC Content</h3>
            <p className="text-indigo-100 mb-6">Sign in to unlock By Region frameworks, Industry mappings, AI Privacy Matrix, and Vendor Risk Management</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/login" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-indigo-600 font-medium rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors">
                <Lock className="w-5 h-5" /> Sign In
              </Link>
              <Link to="/signup" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white text-white font-medium rounded-lg hover:bg-indigo-700/20 transition-colors">
                Create Free Account
              </Link>
            </div>
          </div>
        </div>
      )}
      <div className="p-8 md:p-12 text-center">
        <div className="w-16 h-16 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mx-auto mb-4">
          <Lock className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h3 className="text-2xl font-bold text-navy-900 dark:text-text-dark-primary mb-2">Section Locked</h3>
        <p className="text-gray-600 dark:text-text-dark-secondary mb-6">{description}</p>
        <p className="text-sm text-gray-500 dark:text-text-dark-muted">Sign in above to unlock this section</p>
      </div>
    </div>
  );
}

const TABS = [
  {
    id: 'regional',
    group: 'Frameworks and regulation',
    label: 'Regional Frameworks',
    icon: Globe,
    description: 'By Region Framework Cards & Control Reuse Map - ISO 27001, GDPR, DPDPA, FedRAMP, CJIS, and 20+ regulations across 8 global regions',
    whatCanGoWrong: [
      'Regulatory Fines: GDPR fines up to €20M/4% revenue; CCPA $7,500/violation; DPDPA ₹250 crore',
      'Market Access Loss: Non-compliance blocks market entry (EU, India, US federal contracts)',
      'Data Breach Liability: No safe harbor without documented controls; increased breach costs 3-5x',
      'Audit Failures: Inability to demonstrate compliance during regulator audits or customer assessments',
      'Reputational Damage: Public enforcement actions erode customer trust and brand value',
    ],
  },
  {
    id: 'ai-privacy',
    group: 'Risk',
    label: 'AI Privacy Risk Matrix',
    icon: Shield,
    description: '12 critical privacy risks across Model Training, RAG Systems, AI Agents, and Industry Use Cases - mapped to GDPR, AI Act, HIPAA, CCPA with actionable controls',
    whatCanGoWrong: [
      'Model Memorization: LLMs regurgitate PII from training data - GDPR Art. 5(1)(c) violation, class-action lawsuits',
      'RAG Leakage: Vector DBs expose PII via retrieval without access controls - HIPAA/CCPA violations',
      'Agent Autonomy: AI agents process PII without human oversight - GDPR Art. 22 automated decision violation',
      'Supply Chain Risk: Third-party model APIs train on your data - no DPA, cross-border transfer violations',
      'Regulatory Bans: AI Act prohibits high-risk AI without conformity assessment - market ban in EU',
    ],
  },
  {
    id: 'risk-assessment',
    group: 'Risk',
    label: 'Risk Assessment & Treatment',
    icon: AlertTriangle,
    description: 'End-to-end risk methodology, 5 x 5 scoring rubric, treatment and approval workflow, sample register, 100+ scenario library and risk to control to test to evidence traceability, mapped to SOC 2 CC3 and CC9, ISO 27001, ISO 42001, NIST, HIPAA, GDPR, DPDPA, EU AI Act, NIS2 and DORA.',
    whatCanGoWrong: RISK_WHAT_CAN_GO_WRONG,
  },
  {
    id: 'vendor-risk',
    group: 'Third parties',
    label: 'Vendor Risk Management',
    icon: Users,
    description: 'Complete vendor risk lifecycle across 7 sectors, 13 jurisdictions, sub-processor governance, nth-party visibility, and 4-tier review frequency automation',
    whatCanGoWrong: [
      '4th/5th Party Blindness: 60% of breaches originate from sub-processors you don\'t track - no visibility = no liability protection',
      'Contractual Gaps: Missing flow-down clauses = no audit rights, no liability flow-down, no breach notification SLAs',
      'Concentration Risk: Single cloud provider for critical services = single point of failure (SolarWinds, Kaseya)',
      'Regulatory Non-Compliance: DORA Art. 28, NIS2 Art. 21, GDPR Art. 28 require sub-processor governance - fines up to 2% revenue',
      'Incident Cascade: Vendor breach without notification SLA = 72-hour GDPR window missed, mandatory notification fails',
    ],
  },
  {
    id: 'interview-prep',
    group: 'Career',
    label: 'Interview Preparation Hub',
    icon: Briefcase,
    description: 'Role-specific interview questions with conversational answers for GRC, Privacy, Security, and Risk roles. Practice real interview scenarios with expert-level responses.',
    whatCanGoWrong: [
      'Knowledge Gaps: Inability to articulate risk-based decisions and compensating controls under pressure',
      'Framework Confusion: Mixing up SOC 2, ISO 27001, PCI-DSS requirements leads to failed technical screens',
      'Scenario Weakness: Lack of concrete examples with metrics for "Tell me about a time..." questions',
      'Compliance Blind Spots: Missing CJIS, FedRAMP, HIPAA nuances for regulated industry roles',
      'Stale Knowledge: Not current on 2024/2025 framework updates (PCI v4, NIST CSF 2.0, ISO 27001:2022)',
    ],
  },
  {
    id: 'password-policies',
    group: 'Access',
    label: 'Password Policies & Auth',
    icon: Key,
    description: 'Entra ID (Azure AD) password policies, custom banned lists, passwordless options, and SSO/MFA alternatives (Okta, Ping, Auth0, AWS, Google, Keycloak, PAM) with framework-mapped best practices per use case.',
    whatCanGoWrong: [
      'Legacy Rotation: Auditors still demanding 90-day rotation despite NIST 800-63B & PCI v4 removing forced rotation',
      'MFA Gaps: Not enforcing phishing-resistant MFA (FIDO2/WebAuthn) for privileged/admin access',
      'Weak Banned Lists: Missing organization-specific terms in Entra ID custom banned password list',
      'No Passwordless: Still relying on passwords + TOTP instead of passkeys/FIDO2 for critical systems',
      'Inconsistent Policies: Different password rules across Entra ID, Okta, AD, SaaS apps - no unified baseline',
    ],
  },
  {
    id: 'access-governance',
    group: 'Access',
    label: 'Persona & Access Governance',
    icon: ClipboardCheck,
    description: 'FTE, Contractors, Interns, Production Access - pre-hire checks, provisioning, governance, offboarding, JIT controls, and User Access Review coverage/frequency mapped to SOC 2, ISO 27001, PCI, HIPAA, NIST, CIS, FedRAMP, GDPR, DPDPA, CJIS.',
    whatCanGoWrong: [
      'Background Check Gaps: Post-hire checks for FTEs/contractors violate SOC 2 CC6.1, ISO A.7.1.1, PCI 12.7',
      'Access Review Drift: Policy states quarterly but actual cadence annual - no sign-off, no exception tracking',
      'Intern Over-Provisioning: Interns with production access or privileged credentials',
      'Contractor Offboarding: Delayed revocation, orphaned accounts, no sub-contractor flow-down',
      'UAR Blind Spots: Missing non-human identities (service accounts, CI/CD runners, API keys) from reviews',
    ],
  },  {
    id: 'engineering-partnership',
    group: 'Engineering',
    label: 'Engineering & Infrastructure Partnership',
    icon: Server,
    description: 'Turning risk into controls engineers can build and prove: control delivery cards, identity inventory, log event catalogue, change controls by type, CI/CD traceability, cloud and AI agent execution boundaries, and worked scenarios.',
    whatCanGoWrong: [
      'Policy Text, Not Tasks: Requirements with no owner, acceptance criteria or evidence source never get built',
      'Untraceable Deployments: Hotfixes and console changes reach production without a reviewed PR',
      'Unowned Workload Identities: Service, pipeline and agent credentials with no owner or expiry',
      'Logs That Cannot Answer Questions: Missing actor or request ID, non-UTC timestamps, secrets in logs',
      'Agent Overreach: AI agents with human tokens, open egress or the ability to approve their own PRs',
    ],
  },
];
TABS.push(
  {
    id: 'security-operations',
    group: 'Security operations',
    label: 'Incidents, Vulnerabilities and Hybrid Security',
    icon: Shield,
    description: 'Security operations playbook: logging, incident response, vulnerability management, hybrid workforce security and asset inventory.',
    whatCanGoWrong: [
      'Missed Incidents: Alerts nobody reviews, so attacks run for weeks before anyone notices',
      'Late Notification: Regulatory clocks such as CERT-In 6 hours or GDPR 72 hours are missed',
      'Unpatched Exposure: Critical vulnerabilities stay open past their SLA with no exception approved',
      'Unmanaged Devices: Remote and personal devices reach company data without controls',
      'Unknown Assets: Systems missing from the inventory are never scanned, patched or monitored',
    ],
  },
  {
    id: 'framework-cards',
    group: 'Frameworks and regulation',
    label: 'Framework Cards by Region',
    icon: Globe,
    description: 'Framework cards for ISO 27001, GDPR, DPDPA, FedRAMP, CJIS and 20+ regulations across 8 regions, with control reuse maps and how to unify into one policy set.',
    whatCanGoWrong: [
      'Duplicate Effort: Separate policies and evidence for each framework',
      'Missed Obligations: A regulation in a new market is not identified until a customer or regulator asks',
      'Inconsistent Controls: The same control described and tested differently per framework',
    ],
  },
);
const SIDE_TABS = ['regional', 'interview-prep'];
const HOME_GROUPS = ['Frameworks and regulation', 'Security operations', 'Risk', 'Third parties', 'Access', 'Engineering', 'Career'];


const REGIONS = [
  {
    name: 'Global',
    tag: 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300',
    frameworks: [
      { path: '/iso/27001/la', name: 'ISO 27001 LA', desc: 'ISMS auditing & certification' },
      { path: '/iso/27001/li', name: 'ISO 27001 LI', desc: 'ISMS implementation' },
      { path: '/iso-22317', name: 'ISO 22317', desc: 'Business Impact Analysis (2021)' },
      { path: '/iso/27090', name: 'ISO 27090', desc: 'Security threats to AI systems (2026)' },
      { path: '/eu-ai-act', name: 'EU AI Act', desc: 'Risk-based AI regulation (post-omnibus dates)' },
      { path: '/iso/27017', name: 'ISO 27017', desc: 'Cloud security controls' },
      { path: '/iso/27018', name: 'ISO 27018', desc: 'Cloud PII protection' },
      { path: '/iso/22301', name: 'ISO 22301', desc: 'Business continuity management' },
      { path: '/iso-31000', name: 'ISO 31000', desc: 'Enterprise risk management' },
      { path: '/iso-27701', name: 'ISO 27701', desc: 'Privacy Information Management (PIMS)' },
      { path: '/pci-dss', name: 'PCI-DSS', desc: 'Payment card data security' },
      { path: '/soc2', name: 'SOC 2', desc: 'Trust services (TSC) for service orgs' },
      { path: '/sox', name: 'SOX 404', desc: 'Internal control over financial reporting (ICFR)' },
      { path: '/cis', name: 'CIS Controls v8', desc: 'CIS 18 Controls & Implementation Groups' },
      { path: '/cmmc', name: 'CMMC 2.0', desc: 'NIST 800-171 / DoD cyber maturity' },
      { path: '/ccss', name: 'CCSS', desc: 'CryptoCurrency Security Standard for key custody' },
    ],
  },
  {
    name: 'European Union',
    tag: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300',
    frameworks: [
      { path: '/gdpr', name: 'GDPR', desc: 'EU data protection regulation' },
      { path: '/cippe/eu', name: 'CIPPE/EU', desc: 'EU privacy professional' },
      { path: '/nis2', name: 'NIS2', desc: 'Network & Information Security Directive 2' },
      { path: '/dora', name: 'DORA', desc: 'Digital Operational Resilience Act' },
      { path: '/uk-gdpr', name: 'UK GDPR', desc: 'UK data protection post-Brexit' },
    ],
  },
  {
    name: 'India',
    tag: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300',
    frameworks: [
      { path: '/dpdpa', name: 'DPDPA', desc: 'Digital Personal Data Protection Act' },
      { path: '/sebi', name: 'SEBI', desc: 'Securities & Exchange Board of India' },
      { path: '/rbi', name: 'RBI', desc: 'Reserve Bank of India' },
      { path: '/cscrf', name: 'CSCRF', desc: 'SEBI cyber resilience framework and CERT-In' },
      { path: '/irdai', name: 'IRDAI', desc: 'Insurance cyber security guidelines' },
      { path: '/cert-in', name: 'CERT-In', desc: 'Indian CERT incident directives' },
      { path: '/pmla-vda', name: 'PMLA (VDA)', desc: 'FIU-IND AML/CFT duties for crypto providers' },
      { path: '/trai-whatsapp', name: 'TRAI DLT and WhatsApp', desc: 'Commercial SMS rules and WhatsApp Business Platform' },
    ],
  },
  {
    name: 'South America',
    tag: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
    frameworks: [
      { path: '/lgpd', name: 'LGPD', desc: 'Brazil Lei Geral de Proteção de Dados' },
    ],
  },
  {
    name: 'South East Asia',
    tag: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300',
    frameworks: [
      { path: '/pdpa', name: 'PDPA', desc: 'Singapore Personal Data Protection Act' },
    ],
  },
  {
    name: 'East Asia',
    tag: 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300',
    frameworks: [
      { path: '/pipl', name: 'PIPL', desc: "China Personal Information Protection Law" },
    ],
  },
  {
    name: 'United States / Federal',
    tag: 'bg-slate-800 text-white',
    frameworks: [
      { path: '/fedramp', name: 'FedRAMP', desc: 'Federal cloud authorization (Low/Mod/High, ATO, ConMon)' },
      { path: '/cjis', name: 'CJIS', desc: 'FBI Criminal Justice Information Services policy' },
      { path: '/nist', name: 'NIST', desc: 'NIST CSF / SP 800-53' },
      { path: '/hipaa', name: 'HIPAA', desc: 'US health data protection' },
      { path: '/medical-devices', name: 'Medical Device Software', desc: 'FDA 510(k), ISO 13485, IEC 62304' },
      { path: '/ccpa', name: 'CCPA/CPRA', desc: 'California consumer privacy' },
    ],
  },
];

const INDUSTRIES = [
  {
    name: 'Financial Services',
    icon: '',
    frameworks: ['PCI-DSS', 'SOC 2', 'RBI', 'SEBI', 'ISO 27001 LA', 'ISO 27001 LI', 'CIS Controls v8', 'DORA', 'NIS2', 'ISO 22301'],
    policyFocus: 'Data at rest/in transit, fraud monitoring, access control, audit trails, vendor risk, operational resilience',
  },
  {
    name: 'Healthcare',
    icon: '',
    frameworks: ['HIPAA', 'HITRUST CSF', 'NIST CSF 2.0', 'SOC 2', 'ISO 27001 LI', 'CIS Controls v8', 'ISO 22301'],
    policyFocus: 'PHI handling, BAAs, encryption, breach notification, business continuity',
  },
  {
    name: 'Technology / SaaS',
    icon: '',
    frameworks: ['SOC 2', 'ISO 27001 LA', 'ISO 27001 LI', 'CCPA / CPRA', 'GDPR', 'ISO 27701', 'CIS Controls v8', 'LGPD', 'PDPA', 'PIPL', 'ISO 42001', 'ISO 27017', 'ISO 27018'],
    policyFocus: 'Trust services criteria, DPIA, ROPA, encryption, SDLC security, incident response, AI governance, cloud security',
  },
  {
    name: 'E-commerce / Retail',
    icon: '',
    frameworks: ['PCI-DSS', 'CCPA / CPRA', 'GDPR', 'COPPA', 'ISO 27701', 'DPDPA', 'LGPD', 'PDPA', 'PIPL'],
    policyFocus: 'Payment security, consent management, children privacy, data minimization',
  },
  {
    name: 'Cloud / Infrastructure',
    icon: '',
    frameworks: ['ISO 27001 LA', 'SOC 2', 'NIST CSF 2.0', 'CERT-In', 'ISO 31000', 'CIS Controls v8', 'ISO 27017', 'ISO 27018', 'ISO 22301'],
    policyFocus: 'Multi-cloud controls (AWS/Azure/GCP/Alibaba), logging, encryption keys, availability, cloud PII protection',
  },
  {
    name: 'Telecom / Data Centre',
    icon: '',
    frameworks: ['CERT-In', 'CSCRF', 'ISO 27001 LI', 'ISO 31000', 'GDPR', 'CIS Controls v8', 'NIS2', 'ISO 22301'],
    policyFocus: 'Traffic logging, 180-day retention, incident reporting (6-hr), SIM security, network resilience',
  },
  {
    name: 'Defense / Government Contractors',
    icon: '',
    frameworks: ['CMMC 2.0', 'NIST 800-171', 'NIST CSF 2.0', 'FedRAMP', 'ISO 27001 LA', 'ISO 27001 LI'],
    policyFocus: 'CUI protection, DFARS compliance, supply chain risk, continuous monitoring, assessment readiness',
  },
];

function TabPanel({ isDark, activeTab }) {
  const tab = TABS.find(t => t.id === activeTab);
  if (!tab) return null;

  const Icon = tab.icon;

  return (
    <div id={`panel-${activeTab}`} className="space-y-6 duration-300 scroll-mt-24" role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
      {/* Globe + CertAdvisor - only on first tab */}
      {activeTab === 'regional' && (
        <>
          <ErrorBoundary>
            <GlobeExplorer isDark={isDark} />
          </ErrorBoundary>
          <ErrorBoundary>
            <CertAdvisor />
          </ErrorBoundary>
        </>
      )}

      {/* What Can Go Wrong Panel */}
      <div className="mb-8 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/30 rounded-xl">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-red-800 dark:text-red-300 mb-2">What Can Go Wrong Without {tab.label} Controls</h4>
            <ul className="text-sm text-red-700 dark:text-red-400 space-y-1 list-disc list-inside">
              {tab.whatCanGoWrong.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'security-operations' && (
        <ErrorBoundary>
          <SecurityOperations isDark={isDark} />
        </ErrorBoundary>
      )}

      {activeTab === 'security-operations' && (
        <div id="hybrid-security" className="scroll-mt-24">
          <ErrorBoundary>
            <HybridSecurityFramework isDark={isDark} />
          </ErrorBoundary>
        </div>
      )}

      {activeTab === 'security-operations' && (
        <ErrorBoundary>
          <AssetInventoryTemplate />
        </ErrorBoundary>
      )}

      {activeTab === 'security-operations' && (
        <MovedNote id="cloud-control-testing" title="Cloud Control Testing Guide: AWS, GCP and Azure" to="/knowledge?topic=cloud-testing" where="the Knowledge Base" />
      )}

      {activeTab === 'framework-cards' && (
        <LockedSection
          title="By Region Framework Cards"
          description="Access detailed framework cards for ISO 27001, GDPR, DPDPA, FedRAMP, CJIS, and 20+ regulations across 8 global regions with direct playbook links."
          icon={Globe}
          showLoginPrompt={true}
        >
          <div>
            <h2 className="text-2xl font-bold text-navy-900 dark:text-text-dark-primary mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-indigo-600 rounded-full inline-block" />
              By Region
            </h2>
            {REGIONS.map(region => (
              <div key={region.name} className="mb-10">
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${region.tag} mb-4`}>
                  {region.name}
                </span>
                <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                  {region.frameworks.map(fw => (
                    <Link
                      key={fw.path}
                      to={fw.path}
                      className="grc-card group block p-5"
                    >
                      <h3 className="grc-card-title text-lg font-bold group-hover:text-indigo-600 dark:group-hover:text-indigo-300 dark:group-hover:text-indigo-300 transition-colors">{fw.name}</h3>
                      <p className="grc-card-desc text-sm mt-1">{fw.desc}</p>
                      <span className="inline-block mt-3 text-sm text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-300 transition-colors">
                        Open playbook →
                      </span>
                    </Link>
                  ))}
                </div>
                {region.frameworks.length > 1 && <RegionControlMap frameworks={region.frameworks} />}
              </div>
            ))}
          </div>
        </LockedSection>
      )}

      {activeTab === 'ai-privacy' && (
        <LockedSection
          title="AI Privacy Risk Matrix"
          description="Explore 12 critical privacy risks across Model Training, RAG Systems, AI Agents, and Industry Use Cases - mapped to GDPR, AI Act, HIPAA, and CCPA with actionable controls."
          icon={Shield}
          showLoginPrompt={false}
        >
          <AIPrivacyRisks isDark={isDark} />
          <AiRiskRegister />
          <div className="mt-8"><AiPrivacyUpdates /></div>
        </LockedSection>
      )}

      {activeTab === 'risk-assessment' && (
        <LockedSection
          title="Risk Assessment & Treatment"
          description="Methodology, scoring rubric, sample risk register, scenario library and risk to control to evidence traceability for SOC 2, ISO 27001 and more."
          icon={AlertTriangle}
          showLoginPrompt={false}
        >
          <ErrorBoundary>
            <RiskAssessmentModule isDark={isDark} />
            <div className="mt-8"><CisoContinuity /></div>
          </ErrorBoundary>
          <ErrorBoundary>
            <ContactCenterThreatModel />
          </ErrorBoundary>
        </LockedSection>
      )}

      {activeTab === 'vendor-risk' && (
        <LockedSection
          title="End-to-End Vendor Risk Management"
          description="Complete vendor risk lifecycle across 7 sectors, 13 jurisdictions, sub-processor governance, nth-party visibility, and 4-tier review frequency automation."
          icon={Users}
          showLoginPrompt={false}
        >
          <VendorRiskManagement isDark={isDark} />
          <div className="mt-8"><VendorUpdates /></div>
          <CcDownloads groups={['vendor']} title="Contact-centre vendor governance templates" />
        </LockedSection>
      )}

      {activeTab === 'interview-prep' && (
        <LockedSection
          title="Interview Preparation Hub"
          description="Role-specific interview questions with conversational answers for GRC, Privacy, Security, and Risk roles. Practice real interview scenarios with expert-level responses."
          icon={Briefcase}
          showLoginPrompt={false}
        >
          <InterviewPrep isDark={isDark} />
          <details id="vp-eng-guide" className="mt-8 rounded-2xl border border-surface-200 dark:border-surface-dark-200 scroll-mt-24">
            <summary className="cursor-pointer px-4 py-3 text-lg font-bold text-navy-900 dark:text-text-dark-primary">VP Engineering Interview Guide (Lead GRC)</summary>
            <div className="px-2 pb-2"><VpEngGuide /></div>
          </details>
          <details id="em-grilling-guide" className="mt-4 rounded-2xl border border-surface-200 dark:border-surface-dark-200 scroll-mt-24">
            <summary className="cursor-pointer px-4 py-3 text-lg font-bold text-navy-900 dark:text-text-dark-primary">Engineering Manager Super-Grilling Guide</summary>
            <div className="px-4 pb-4"><EmGrillingGuide /></div>
          </details>
          <details id="grilling-tables" className="mt-4 rounded-2xl border border-surface-200 dark:border-surface-dark-200 scroll-mt-24">
            <summary className="cursor-pointer px-4 py-3 text-lg font-bold text-navy-900 dark:text-text-dark-primary">Grilling drills: ITGC, ITAC, Agentic AI, Cloud and Infrastructure</summary>
            <div className="px-4 pb-4"><GrillingTables /></div>
          </details>
          <details id="behaviour-playbook" className="mt-4 rounded-2xl border border-surface-200 dark:border-surface-dark-200 scroll-mt-24">
            <summary className="cursor-pointer px-4 py-3 text-lg font-bold text-navy-900 dark:text-text-dark-primary">Professional Behaviour Playbook</summary>
            <div className="px-4 pb-4"><BehaviourPlaybook /></div>
          </details>
          <div className="mt-8"><Nov2026Questions /></div>
          <CcDownloads groups={['interview']} title="Contact-centre threat modelling interview Q&As" />
        </LockedSection>
      )}

      {activeTab === 'password-policies' && (
        <LockedSection
          title="Password Policies & Authentication Strategies"
          description="Entra ID (Azure AD) password policies, custom banned lists, passwordless options, and SSO/MFA alternatives (Okta, Ping, Auth0, AWS, Google, Keycloak, PAM) with framework-mapped best practices per use case."
          icon={Key}
          showLoginPrompt={false}
        >
          <PasswordPolicies isDark={isDark} />
        </LockedSection>
      )}

      {activeTab === 'access-governance' && (
        <>
          <LockedSection
            title="Mandatory Access Requirements by Persona"
            description="What's required for contractors, interns, full-time employees, and anyone with production access - pre-hire checks, provisioning, governance, offboarding, and production JIT controls mapped to SOC 2, ISO 27001, PCI, HIPAA, NIST, CIS, FedRAMP, GDPR, DPDPA, CJIS."
            icon={ShieldCheck}
            showLoginPrompt={false}
          >
            <div id="access-personas" className="scroll-mt-24"><AccessRequirements isDark={isDark} /></div>
            <DeepDiveLinks context="access control" />
            <div className="mt-8"><AiAgentPersona /></div>
          </LockedSection>
          <LockedSection
            title="User Access Review - Coverage, Users & Frequency"
            description="What systems/applications must be reviewed, which user types (human + machine identities), and review frequency mandated by each framework - with risk-tiered operational guidance and automation strategies."
            icon={ClipboardCheck}
            showLoginPrompt={false}
          >
            <div id="uar-coverage" className="scroll-mt-24"><UserAccessReview isDark={isDark} /></div>
            <ErrorBoundary>
              <AccessReviewByDesign />
            </ErrorBoundary>
            <ErrorBoundary>
              <AccessSod />
            </ErrorBoundary>
            <ErrorBoundary>
              <UnifiedIdentityGovernance />
            </ErrorBoundary>
            <CcDownloads groups={['access']} title="Contact-centre access review checklist" />
            <EngPartnershipLink className="mt-6" only={['eng-access']} />
          </LockedSection>
        </>
      )}

      {activeTab === 'engineering-partnership' && (
        <LockedSection
          title="Engineering & Infrastructure Partnership"
          description="Understand the architecture first, agree the risk with engineers, build the control into the normal workflow, verify it, and expose exceptions."
          icon={Server}
          showLoginPrompt={false}
        >
          <ErrorBoundary>
            <EngineeringPartnership />
          </ErrorBoundary>
        </LockedSection>
      )}

      {/* Unified control matrix teaser - only on last tab or regional */}
      {(activeTab === 'framework-cards' || activeTab === 'access-governance') && (
        <div className="mt-10 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-navy-900 dark:text-text-dark-primary mb-2">How to unify into one policy set</h3>
          <p className="text-gray-700 dark:text-text-dark-secondary mb-4 max-w-3xl">
            Rather than maintaining separate policies per standard, map overlapping controls into a single baseline.
            Most frameworks share common controls - access management, encryption, incident response, logging,
            risk assessment, and vendor management - expressed differently.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { t: 'Map overlaps', d: 'Identify controls shared across frameworks (e.g., encryption appears in ISO 27001, HIPAA, PCI-DSS, SOC 2, GDPR).' },
              { t: 'Build one baseline', d: 'Create a single policy + technical control baseline satisfying the strictest overlapping requirement.' },
              { t: 'Map back', d: 'Document which standard each baseline control satisfies - so one control evidences many frameworks.' },
            ].map(step => (
              <div key={step.t} className="bg-white/70 dark:bg-surface-dark-100/70 rounded-xl p-5 border border-surface-200 dark:border-surface-dark-200">
                <h4 className="font-bold text-navy-900 dark:text-text-dark-primary mb-1">{step.t}</h4>
                <p className="text-sm text-gray-600 dark:text-text-dark-muted">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Short pointer left where a block used to live, so existing links still lead somewhere useful.
function MovedNote({ id, title, to, where }) {
  return (
    <div id={id} className="scroll-mt-24 rounded-xl border border-surface-200 dark:border-surface-dark-200 bg-white dark:bg-surface-dark-100 p-4 text-sm text-gray-700 dark:text-text-dark-secondary">
      <span className="font-semibold text-navy-900 dark:text-text-dark-primary">{title}</span> has moved to {where}. <Link className="ui-link" to={to}>Open it</Link>.
    </div>
  );
}

export default function Home() {
  const isDark = useDark();
  const [activeTab, setActiveTab] = useState(() => {
    // Check URL hash for deep linking
    if (typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash.slice(1);
      const validTab = TABS.find(t => t.id === hash);
      if (validTab) return hash;
    }
    return 'regional';
  });
  const [mobileTabsOpen, setMobileTabsOpen] = useState(false);
  const panelRef = useRef(null);

  // Update URL hash when tab changes (for deep linking)
  useEffect(() => {
    window.location.hash = activeTab;
  }, [activeTab]);

  // Respond to hash changes (e.g. deep links from search results)
  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.slice(1);
      const tab = TABS.find(t => t.id === h);
      if (tab) setActiveTab(h);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Scroll to a section panel + flash-focus it (dispatched by SearchBar deep links)
  useEffect(() => {
    const onScrollTo = (e) => {
      const id = e.detail?.id;
      if (!id) return;
      let tries = 0;
      const fallbacks = ['security-operations', 'framework-cards'];
      const attempt = () => {
        if (revealTarget(id) || revealTarget(`panel-${id}`)) return;
        if (tries++ < 15) { setTimeout(attempt, 100); return; }
        // Sections that moved off the Regional tab: try the tabs they moved to.
        const next = fallbacks.shift();
        if (next) { tries = 0; setActiveTab(next); setTimeout(attempt, 200); }
      };
      attempt();
    };
    window.addEventListener('compliance:scroll-to-section', onScrollTo);
    return () => window.removeEventListener('compliance:scroll-to-section', onScrollTo);
  }, []);

  return (
    <section className="min-h-screen bg-surface-50 dark:bg-dark-bg py-8">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-navy-900 dark:text-text-dark-primary mb-3">
            OneLens: GRC Reference
          </h1>
          <p className="text-gray-600 dark:text-text-dark-secondary max-w-3xl">
            Centralized framework mapping, risk matrices, vendor governance, interview prep, and access controls - organized in discoverable modules.
          </p>
          <p className="mt-2 text-sm text-gray-600 dark:text-text-dark-secondary">Press <kbd className="px-1 border border-gray-300 dark:border-slate-600 rounded">/</kbd> to search, or open the <Link to="/cheat-sheets" className="underline">Cheat Sheets</Link>.</p>
          <div className="mt-4 border border-gray-200 dark:border-slate-700 rounded px-4 py-3 bg-white dark:bg-[#1e293b]" aria-label="What's new">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-slate-400">What's new</p>
            <ul className="mt-1 grid gap-1 md:grid-cols-3 text-sm">
              <li><a href="#regional" onClick={(e) => { e.preventDefault(); setActiveTab('regional'); setTimeout(() => window.dispatchEvent(new CustomEvent('compliance:scroll-to-section', { detail: { id: 'dpdpa-updates' } })), 150); }} className="underline text-gray-900 dark:text-white">DPDPA phased rollout and core rules</a></li>
              <li><Link to="/cheat-sheets" className="underline text-gray-900 dark:text-white">Cheat sheets: breach deadlines, DPO, retention</Link></li>
              <li><Link to="/knowledge?topic=sap-grc" className="underline text-gray-900 dark:text-white">SAP GRC, CSF 2.0 in practice, policy and incident governance</Link></li>
              <li><a href="#ai-privacy" onClick={(e) => { e.preventDefault(); setActiveTab('ai-privacy'); setTimeout(() => window.dispatchEvent(new CustomEvent('compliance:scroll-to-section', { detail: { id: 'ai-updates' } })), 150); }} className="underline text-gray-900 dark:text-white">Agentic AI controls and AI pipeline privacy</a></li>
            </ul>
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-8">
          <nav aria-label="GRC modules" className="mb-5 lg:mb-0">
            <label className="lg:hidden block text-xs font-semibold text-gray-600 dark:text-slate-300">Module
              <select value={activeTab} onChange={(e) => setActiveTab(e.target.value)} className="mt-1 w-full px-3 py-2 border border-gray-300 dark:border-slate-700 rounded text-sm bg-white dark:bg-slate-900">
                {SIDE_TABS.map((id) => <option key={id} value={id}>{TABS.find((t) => t.id === id).label}</option>)}
                {!SIDE_TABS.includes(activeTab) && <option value={activeTab}>{TABS.find((t) => t.id === activeTab)?.label}</option>}
              </select>
            </label>
            <div className="hidden lg:block sticky top-20 w-[220px]" role="tablist" aria-orientation="vertical" aria-label="Home sections">
              {SIDE_TABS.map((id) => { const t = TABS.find((x) => x.id === id); return (
                <button key={id} type="button" role="tab" id={`tab-${id}`} aria-selected={activeTab === id} aria-controls={`panel-${id}`} onClick={() => setActiveTab(id)}
                  className={`w-full text-left px-2 py-2 mb-1 rounded text-sm font-bold ${activeTab === id ? 'bg-[#1e293b] text-white' : 'text-fuchsia-700 dark:text-fuchsia-400 hover:bg-gray-100 dark:hover:bg-slate-800'}`}>
                  {t.label}
                </button>
              ); })}
              {!SIDE_TABS.includes(activeTab) && (
                <p className="px-2 py-2 mb-1 rounded text-sm font-semibold bg-[#1e293b] text-white">{TABS.find((t) => t.id === activeTab)?.label}</p>
              )}
              <p className="mt-3 px-2 text-xs text-gray-600 dark:text-slate-300">All other topics are in the <Link className="ui-link" to="/knowledge">Knowledge Base</Link>.</p>
            </div>
          </nav>

          <div className="min-w-0" ref={panelRef}>
            <div className="mb-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-slate-400">{TABS.find((t) => t.id === activeTab)?.group}</p>
              <h2 className="text-xl font-bold text-navy-900 dark:text-text-dark-primary">{TABS.find((t) => t.id === activeTab)?.label}</h2>
              <p className="text-sm text-gray-600 dark:text-text-dark-secondary mt-1 max-w-3xl">{TABS.find((t) => t.id === activeTab)?.description}</p>
            </div>
            <OnThisPage containerRef={panelRef} watch={activeTab} />
        {/* Tab Panels */}
        <TabPanel isDark={isDark} activeTab={activeTab} />
          </div>
        </div>
      </div>
    </section>
  );
}