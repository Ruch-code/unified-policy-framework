import { Eye, KeyRound, Bot, Activity, Wrench, FileCheck2, ArrowRight } from 'lucide-react';

// Unified identity governance: one approach for people, machines (non-human identities) and AI agents.
// Concepts only. Persona rules, non-human identities in access reviews and the AI agent persona are covered elsewhere on this page.
const P = 'text-sm text-navy-700 dark:text-text-dark-secondary';
const H = 'mt-5 mb-2 font-bold text-navy-900 dark:text-text-dark-primary';

const CAPABILITIES = [
  [Eye, 'Unified identity visibility', 'One view of every identity (people, machines and AI agents) across cloud, SaaS, on-premises and custom applications, down to the permissions each holds and whether they are used.'],
  [KeyRound, 'Non-human identity ownership', 'Every service account, API key and machine identity has a named owner, and ownership moves to someone else when that person leaves, so nothing is orphaned.'],
  [Bot, 'AI agent governance', 'Discover the AI agents in use, give each an accountable steward, and set clear limits on what each agent can access and do.'],
  [Activity, 'Usage-aware governance', 'Access reviews, joiner, mover and leaver processes and access requests use real usage data, so unused access is flagged for removal.'],
  [Wrench, 'Remediation at the source', 'Revoke, disable or reduce access directly in the source systems, with a way to roll back if a change breaks something.'],
  [FileCheck2, 'Continuous compliance', 'Keep exportable evidence of reviews, decisions and owners at all times, so audits do not need a scramble.'],
];

const PHASES = [
  ['Assess: discover and connect', 'Benchmark identity maturity across the domains below and build an inventory of identities, systems and access.', 'Identity inventory, ownership baseline, prioritised risk assessment, roadmap'],
  ['Govern: establish accountability', 'Put governance in place alongside the existing identity governance and administration (IGA) tools, or modernise them.', 'Usage-aware access reviews, automated joiner, mover and leaver processes, remediation of excess access'],
  ['Operate: govern continuously', 'Run governance as an ongoing service rather than a yearly project.', 'Continuous reviews, remediation and audit evidence'],
];

const DOMAINS = [
  'Identity strategy and governance', 'Identity sources and directories', 'Joiner, mover and leaver lifecycle', 'Authentication and access',
  'Access reviews and certification', 'Entitlements and roles', 'Privileged access', 'Application coverage',
  'Data access', 'Monitoring and analytics', 'Non-human identities', 'AI agents',
];

const TRENDS = [
  ['AI agents get their own identities', 'Record which agent is acting, who authorised it and what task it is doing.', 'Manage and track AI agents like any other identity.'],
  ['Non-human identity becomes core IAM', 'Service accounts, workloads and APIs, with discovery and a full lifecycle.', 'Bring every machine identity under IAM.'],
  ['Permanent access loses ground', 'Access granted for a task and a time window, then revoked automatically.', 'Move towards zero standing privilege.'],
  ['Authorisation becomes dynamic', 'Decisions use device, location and risk in real time, and are re-checked during the session.', 'A successful login no longer guarantees continued access.'],
  ['Passkeys move from pilots to rollouts', 'Migrate legacy apps, plan account recovery and meet assurance requirements.', 'Scale passwordless with the right controls.'],
  ['IAM merges with identity security', 'IAM, IGA, PAM and identity threat detection and response (ITDR), plus cloud entitlement management.', 'One connected view of identity risk.'],
  ['IAM engineers need new skills', 'APIs, cloud security, automation, policy as code and authorisation for AI agents.', 'Go beyond configuring tools.'],
];

export default function UnifiedIdentityGovernance() {
  return (
    <section id="unified-identity-governance" className="mt-16 scroll-mt-24">
      <details className="rounded-xl border border-gray-200 dark:border-slate-700 p-5">
        <summary className="cursor-pointer text-2xl font-bold text-navy-900 dark:text-text-dark-primary">Unified identity governance for people, machines and AI agents</summary>
        <div className="mt-4 space-y-3">
          <p className={P}>The identity perimeter has moved: the next identity risk may not be a person. Cloud, automation and AI add service accounts, API keys, machine identities and AI agents faster than traditional identity programmes were built to handle. Common problems are AI agents nobody knew about, non-human identities with no clear owner, stolen or misused credentials, and agents going live without a security sign-off. Unified identity governance brings all three identity types into one approach with clear ownership and access that matches actual use.</p>

          <h3 className={H}>Six capabilities</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map(([Icon, t, d]) => (
              <div key={t} className="rounded-lg border border-gray-200 dark:border-slate-700 p-3 break-words">
                <p className="flex items-center gap-2 font-semibold text-navy-900 dark:text-text-dark-primary"><Icon className="w-5 h-5 shrink-0" aria-hidden="true" />{t}</p>
                <p className={`mt-1 ${P}`}>{d}</p>
              </div>
            ))}
          </div>

          <h3 className={H}>Rollout: assess, govern, operate</h3>
          <ol className="grid gap-3 md:grid-cols-3">
            {PHASES.map(([t, d, out], i) => (
              <li key={t} className="relative rounded-lg border border-gray-200 dark:border-slate-700 p-3 break-words">
                <p className="font-semibold text-navy-900 dark:text-text-dark-primary">{i + 1}. {t}</p>
                <p className={`mt-1 ${P}`}>{d}</p>
                <p className={`mt-2 ${P}`}><strong>Deliverables:</strong> {out}</p>
                {i < PHASES.length - 1 && <ArrowRight className="hidden md:block absolute -right-3 top-1/2 w-5 h-5 text-gray-400" aria-hidden="true" />}
              </li>
            ))}
          </ol>

          <h3 className={H}>Twelve identity domains to assess</h3>
          <div className="grid gap-2 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {DOMAINS.map((d) => <div key={d} className="rounded-lg border border-gray-200 dark:border-slate-700 p-2.5 text-sm text-center text-navy-800 dark:text-text-dark-primary break-words">{d}</div>)}
          </div>

          <h3 className={H}>Principles</h3>
          <ul className={`list-disc pl-5 space-y-1 ${P}`}>
            <li>Govern people, machines and AI agents through one approach, not three separate processes.</li>
            <li>Extend existing identity provider and IGA tools rather than replacing them.</li>
            <li>Cover every environment and vendor, not only the systems behind single sign-on.</li>
            <li>Measure outcomes: actionable findings, steady improvement and audit-ready evidence.</li>
          </ul>

          <h3 className={H}>Where IAM is heading: seven shifts</h3>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="IAM trends">
            <table className="w-full text-sm" style={{ minWidth: 680 }}>
              <thead><tr>{['Shift', 'What it involves', 'What to do'].map((h) => <th key={h} className="p-2 text-left font-semibold text-gray-900 dark:text-white">{h}</th>)}</tr></thead>
              <tbody>{TRENDS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`p-2 align-top border-t border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 ${i === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>

          <p className={P}><strong>Related on this page:</strong> persona rules for people, the AI agent persona, and non-human identities in user access reviews.</p>
          <p className={P}><strong>Framework links:</strong> ISO/IEC 27001:2022 A.5.15 to A.5.18 (access control, identity management, authentication information, access rights) and A.8.2 (privileged access); SOC 2 CC6.1 to CC6.3; NIST CSF 2.0 PR.AA; ISO/IEC 42001 for AI agent accountability.</p>
        </div>
      </details>
    </section>
  );
}
