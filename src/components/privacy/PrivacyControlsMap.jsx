import { useEffect } from 'react';
import { Landmark, Scale, Users, Database, ShieldCheck, Users as UsersIcon, Siren, GraduationCap, Bot, TrendingUp } from 'lucide-react';
import GrcAngle from '../kb/GrcAngle.jsx';

// 50 operational privacy controls in ten areas, grouped under three hubs: governance, operations, risk and assurance.
const AREAS = [
  ['Governance', 'governance', Landmark, 'border-violet-300 dark:border-violet-800', ['Privacy policy framework', 'Roles and accountability', 'Privacy steering forum', 'Record of processing (RoPA) and processing inventory', 'Metrics and reporting']],
  ['Transparency and lawful use', 'governance', Scale, 'border-orange-300 dark:border-orange-800', ['Privacy notices', 'Lawful basis mapping', 'Consent management', 'Sensitive data rules', "Children's data safeguards"]],
  ['Individual rights', 'governance', Users, 'border-lime-300 dark:border-lime-800', ['Access process', 'Correction process', 'Erasure workflow', 'Objection and restriction handling', 'Grievance and complaint handling']],
  ['Data lifecycle', 'operational', Database, 'border-sky-300 dark:border-sky-800', ['Collection minimisation', 'Purpose limitation', 'Data classification', 'Retention schedule', 'Deletion and disposal']],
  ['Security and privacy by design', 'operational', ShieldCheck, 'border-pink-300 dark:border-pink-800', ['Access control', 'Encryption', 'Pseudonymisation', 'Secure development and privacy by design', 'Logging and monitoring']],
  ['Vendors and sharing', 'risk', UsersIcon, 'border-indigo-300 dark:border-indigo-800', ['Vendor due diligence', 'Data processing agreement and contractual controls', 'Sub-processor oversight', 'Cross-border transfer review', 'Third-party sharing register']],
  ['Incidents and response', 'operational', Siren, 'border-teal-300 dark:border-teal-800', ['Breach identification', 'Escalation criteria', 'Incident response workflow', 'Notification assessment', 'Root cause and remediation']],
  ['Training and culture', 'operational', GraduationCap, 'border-amber-300 dark:border-amber-800', ['Staff awareness', 'Role-based training', 'Joiner, mover and leaver controls', 'Internal guidance and playbooks', 'Speak-up and escalation culture']],
  ['AI and emerging tech', 'risk', Bot, 'border-blue-300 dark:border-blue-800', ['AI use-case intake', 'Training-data review', 'Model and tool risk assessment', 'Human oversight', 'Output monitoring']],
  ['Assurance and improvement', 'risk', TrendingUp, 'border-purple-300 dark:border-purple-800', ['DPIA and PIA process', 'Control testing', 'Audit and assurance review', 'Issue remediation tracking', 'Continuous improvement']],
];
const HUBS = [
  ['governance', 'Governance hub', 'Sets direction, embeds accountability and enables oversight.'],
  ['operational', 'Operational privacy hub', 'Turns privacy into day-to-day practice across people, processes and systems.'],
  ['risk', 'Risk and assurance hub', 'Tests, responds and keeps improving effectiveness.'],
];

export default function PrivacyControlsMap() {
  useEffect(() => {
    if (typeof window === 'undefined' || window.location.hash !== '#privacy-controls-map') return undefined;
    const t = setTimeout(() => { const el = document.getElementById('privacy-controls-map'); if (el) { el.open = true; el.scrollIntoView({ behavior: 'smooth' }); } }, 500);
    return () => clearTimeout(t);
  }, []);
  let n = 0;
  return (
    <section className="max-w-6xl mx-auto px-4 my-8">
      <details id="privacy-controls-map" className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
        <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">50 operational privacy controls in ten areas</summary>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">Policies matter, but privacy works only when controls exist in systems, teams and workflows. Start where your highest-risk data flows are: the gaps usually sit between control design and how work actually happens.</p>
        {HUBS.map(([id, hub, desc]) => (
          <div key={id} className="mt-4">
            <p className="font-bold text-gray-900 dark:text-white">{hub}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">{desc}</p>
            <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {AREAS.filter((a) => a[1] === id).map(([title, , Icon, border, controls]) => (
                <div key={title} className={`rounded-xl border-2 ${border} p-3 break-words`}>
                  <p className="flex items-center gap-2 font-semibold text-gray-900 dark:text-white"><Icon className="w-5 h-5 shrink-0" aria-hidden="true" />{title}</p>
                  <ol className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-300">
                    {controls.map((c) => { n += 1; return <li key={c} className="flex gap-2"><span className="text-xs font-mono text-gray-400 w-5 shrink-0">{n}</span>{c}</li>; })}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        ))}
        <p className="mt-4 text-sm text-gray-700 dark:text-gray-300">Privacy maturity is not one control: it is the network of controls working together. Use the list as a gap check, mark each control as in place, partly in place or missing, and fix the highest-risk gaps first.</p>
        <GrcAngle>ISO 27701 privacy controls for controllers and processors, ISO 27001:2022 A.5.34 (privacy and protection of PII), GDPR accountability and records of processing, DPDP Act duties of data fiduciaries, and SOC 2 Privacy criteria.</GrcAngle>
      </details>
    </section>
  );
}
