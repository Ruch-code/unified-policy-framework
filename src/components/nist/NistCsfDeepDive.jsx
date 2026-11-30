import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import GrcAngle from '../kb/GrcAngle.jsx';

// NIST CSF 2.0 deep dive: purpose, profiles and gap assessment, rollout roadmap, ISO 27001 and SOC 2 mapping,
// KPIs per function, interview Q&A and changes from 1.1. Categories and tiers are in "How to apply CSF 2.0" above.
const P = 'text-sm leading-relaxed text-gray-700 dark:text-gray-300';
const H = 'mt-5 mb-2 text-base font-semibold text-gray-900 dark:text-white';

const Cards = ({ items, cols = 'sm:grid-cols-2' }) => (
  <div className={`grid gap-2 ${cols}`}>
    {items.map(([t, ...rest]) => (
      <div key={t} className="rounded-lg border border-gray-200 dark:border-gray-700 p-3 text-sm break-words">
        <p className="font-semibold text-gray-900 dark:text-white">{t}</p>
        {rest.map((r, i) => (Array.isArray(r) ? <p key={i} className="mt-1 text-gray-700 dark:text-gray-300"><strong>{r[0]}:</strong> {r[1]}</p> : <p key={i} className="mt-1 text-gray-700 dark:text-gray-300">{r}</p>))}
      </div>
    ))}
  </div>
);
const Ol = ({ items }) => <ol className={`list-decimal pl-5 space-y-1 ${P}`}>{items.map((x) => <li key={x}>{x}</li>)}</ol>;

const Sec = ({ id, title, children }) => (
  <details id={id} className="rounded-xl border border-gray-200 dark:border-gray-700 p-4 scroll-mt-24">
    <summary className="cursor-pointer font-bold text-gray-900 dark:text-white">{title}</summary>
    <div className="mt-2">{children}</div>
  </details>
);

const FUNCTIONS = [
  ['Govern (GV)', 'Sets and monitors the cybersecurity strategy, expectations and policy. Categories: GV.OC organisational context, GV.RM risk management strategy, GV.RR roles, responsibilities and authorities, GV.PO policy, GV.OV oversight, GV.SC supply chain risk management.'],
  ['Identify (ID)', 'Understands current risks. Categories: ID.AM asset management, ID.RA risk assessment, ID.IM improvement.'],
  ['Protect (PR)', 'Puts safeguards in place. Categories: PR.AA identity, authentication and access control, PR.AT awareness and training, PR.DS data security, PR.PS platform security, PR.IR technology infrastructure resilience.'],
  ['Detect (DE)', 'Finds attacks and compromises. Categories: DE.CM continuous monitoring, DE.AE adverse event analysis.'],
  ['Respond (RS)', 'Acts on detected incidents. Categories: RS.MA incident management, RS.AN incident analysis, RS.CO incident response reporting and communication, RS.MI incident mitigation.'],
  ['Recover (RC)', 'Restores affected assets and operations. Categories: RC.RP incident recovery plan execution, RC.CO incident recovery communication.'],
];

const MAPPING = [
  ['GV.OC, GV.RM', 'Clauses 4.1 to 4.3, 6.1', 'CC3.1, CC3.2'],
  ['GV.RR', 'Clause 5.3, A.5.2, A.5.3', 'CC1.3, CC1.4'],
  ['GV.PO', 'Clause 5.2, A.5.1', 'CC5.3'],
  ['GV.OV', 'Clauses 9.1 to 9.3', 'CC4.1, CC4.2'],
  ['GV.SC', 'A.5.19 to A.5.23', 'CC9.2'],
  ['ID.AM', 'A.5.9 to A.5.12', 'CC6.1'],
  ['ID.RA', 'Clauses 6.1.2, 8.2, A.8.8', 'CC3.2, CC7.1'],
  ['ID.IM', 'Clause 10, A.5.27', 'CC4.2'],
  ['PR.AA', 'A.5.15 to A.5.18, A.8.2 to A.8.5', 'CC6.1 to CC6.3'],
  ['PR.AT', 'A.6.3', 'CC1.4, CC2.2'],
  ['PR.DS', 'A.8.10 to A.8.13, A.8.24', 'CC6.1, CC6.7'],
  ['PR.PS', 'A.8.9, A.8.19, A.8.25 to A.8.32', 'CC7.1, CC8.1'],
  ['PR.IR', 'A.8.14, A.8.20 to A.8.22', 'CC6.6, A1.2'],
  ['DE.CM, DE.AE', 'A.8.15, A.8.16, A.5.25', 'CC7.2, CC7.3'],
  ['RS.MA, RS.AN, RS.MI', 'A.5.24 to A.5.28', 'CC7.3, CC7.4'],
  ['RS.CO, RC.CO', 'A.5.5, A.5.6, A.5.24', 'CC2.3, CC7.4'],
  ['RC.RP', 'A.5.29, A.5.30, A.8.13', 'CC7.5, A1.3'],
];

const KPIS = [
  ['Govern', 'Policies reviewed on schedule (%)', 'Board cyber briefings held vs planned', 'Critical suppliers with a current assessment (%)'],
  ['Identify', 'Assets in the inventory with an owner (%)', 'Risks with an agreed treatment plan (%)', 'Critical vulnerabilities open past SLA'],
  ['Protect', 'Accounts with phishing-resistant MFA (%)', 'Staff completing training on time (%)', 'Systems meeting the hardening baseline (%)'],
  ['Detect', 'Log sources onboarded to the SIEM (%)', 'Mean time to detect', 'Alerts triaged within SLA (%)'],
  ['Respond', 'Mean time to contain', 'Incidents with a completed root cause analysis (%)', 'Notifications sent within legal deadlines (%)'],
  ['Recover', 'Critical systems meeting RTO in tests (%)', 'Successful restore tests', 'Lessons learned actions closed on time (%)'],
];

const QA = [
  ['Is NIST CSF a certification?', 'No. It is a voluntary, outcome-based framework from NIST. Organisations self-assess or ask a third party to assess them, but nobody is certified against it. Teams that need a certificate pair it with ISO 27001.'],
  ['What is the biggest change in CSF 2.0?', 'The new Govern function. It makes cybersecurity governance, risk strategy, roles, policy, oversight and supply chain risk explicit, and it sits across the other five functions. 2.0 also widens the audience from critical infrastructure to every organisation.'],
  ['How would you run a CSF gap assessment?', 'Agree scope, build the Current Profile by rating each category with evidence, set the Target Profile from risk appetite and obligations, compare the two, record the cause of each gap, then produce a prioritised, owned and dated action plan and report it by function.'],
  ['Are tiers a maturity model?', 'Not exactly. Tiers 1 to 4 (Partial, Risk Informed, Repeatable, Adaptive) describe how rigorous governance and risk practices are. The goal is the tier that fits your risk, not automatically Tier 4.'],
  ['How do you use CSF alongside ISO 27001 and SOC 2?', 'Use CSF to set priorities and report to the board in plain language, ISO 27001 to run and certify the management system, and SOC 2 to give customers assurance. Map controls once so one piece of evidence covers all three.'],
  ['How would you report CSF progress to the board?', 'One page by function: current vs target score, trend since last quarter, top three gaps with owners and dates, and two or three outcome metrics such as mean time to detect and restore test results.'],
];

const CHANGES = [
  ['New Govern function', 'Governance outcomes moved from Identify into a new function that informs all others.'],
  ['Wider scope', 'Written for all organisations of any size or sector, not only critical infrastructure.'],
  ['Supply chain', 'Expanded supply chain risk management outcomes (GV.SC).'],
  ['Restructured categories', 'Categories consolidated (for example Protect now has PR.AA, PR.AT, PR.DS, PR.PS and PR.IR) and Identify gained ID.IM improvement.'],
  ['Profiles', 'Framework Profiles renamed Organizational Profiles, with clearer Current and Target Profile guidance and templates.'],
  ['More help', 'Implementation examples, Quick-Start Guides and online informative references (mappings) published alongside the Core.'],
  ['Release', 'CSF 2.0 (NIST CSWP 29) was published in February 2024, replacing version 1.1 from 2018.'],
];

export default function NistCsfDeepDive() {
  useEffect(() => {
    const id = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
    if (!id.startsWith('csf-')) return undefined;
    const t = setTimeout(() => { const el = document.getElementById(id); if (el) { if (el.tagName === 'DETAILS') el.open = true; el.scrollIntoView({ behavior: 'smooth' }); } }, 400);
    return () => clearTimeout(t);
  }, []);
  return (
    <section id="csf-deep-dive" className="max-w-6xl mx-auto px-4 my-8 space-y-3 scroll-mt-24">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">NIST CSF 2.0 deep dive</h2>
      <p className={P}>Builds on the steps, tiers and category table above. Everything here is new to this page.</p>

      <Sec id="csf-overview" title="Overview and purpose">
        <p className={P}>The NIST Cybersecurity Framework is voluntary and outcome-based: it says what good cybersecurity looks like, not exactly how to achieve it. It is not certifiable. It gives leaders, technical teams and suppliers a common language for managing cybersecurity risk, and it works alongside other standards rather than replacing them.</p>
        <h3 className={H}>The six functions</h3>
        <Cards items={FUNCTIONS.map(([t, d]) => [t, d])} cols="sm:grid-cols-2 lg:grid-cols-3" />
        <p className={`mt-2 ${P}`}>What good looks like and example evidence for each category are in the category table in "How to apply CSF 2.0" above.</p>
      </Sec>

      <Sec id="csf-profiles" title="Organizational Profiles and gap assessment, step by step">
        <p className={P}>A Current Profile records the outcomes you achieve today. A Target Profile records the outcomes you need. The gap between them becomes your plan.</p>
        <Ol items={[
          'Set scope: which business units, products, systems and suppliers the profile covers.',
          'Gather inputs: risk appetite, legal and contract obligations, threat intelligence, past incidents and audit findings.',
          'Interview control owners and collect evidence for each category and subcategory.',
          'Rate the Current Profile (for example 0 to 4 per category) and record the evidence behind each rating.',
          'Agree the Target Profile with leadership, category by category, based on risk and obligations.',
          'Compare current and target, and write the cause of each gap (no process, no tool, no owner, not operating).',
          'Prioritise gaps by risk reduction, cost, effort and dependencies.',
          'Turn gaps into actions with an owner, budget and date, and track them in the risk register or a project plan.',
          'Re-assess at least yearly and after major changes, and report movement against the target.',
        ]} />
      </Sec>

      <Sec id="csf-roadmap" title="Practical rollout roadmap">
        <Cards items={[
          ['1. Scoping', 'Agree the business scope, sponsor and success measures; name a programme lead.'],
          ['2. Profiling', 'Build the Current Profile with evidence and agree the Target Profile.'],
          ['3. Gap analysis', 'List gaps by category with their causes and the risk they leave open.'],
          ['4. Prioritisation', 'Rank gaps; group quick wins, funded projects and accepted risks.'],
          ['5. Owners', 'Assign an accountable owner per category and per action; record in a RACI.'],
          ['6. Metrics', 'Choose one or two outcome metrics per function and set targets.'],
          ['7. Board reporting', 'Report quarterly by function: current vs target, trend, top gaps and decisions needed.'],
          ['8. Repeat', 'Refresh profiles yearly and after major change; feed lessons into ID.IM.'],
        ]} cols="sm:grid-cols-2 lg:grid-cols-4" />
        <p className={`mt-2 ${P}`}>A worked 12-month example (Tier 1 to Tier 3) is in "How to apply CSF 2.0" above.</p>
      </Sec>

      <Sec id="csf-mapping" title="Mapping CSF categories to ISO 27001:2022 and SOC 2">
        <Cards items={MAPPING.map(([c, iso, soc]) => [c, ['ISO 27001:2022', iso], ['SOC 2 TSC', soc]])} cols="sm:grid-cols-2 lg:grid-cols-3" />
        <p className={`mt-2 text-xs text-gray-500 dark:text-gray-400`}>Indicative mapping for planning. Check NIST&apos;s published informative references and your auditor&apos;s mapping before relying on it for evidence.</p>
      </Sec>

      <Sec id="csf-kpis" title="Sample KPIs per function">
        <Cards items={KPIS.map(([f, ...k]) => [f, ...k.map((x) => `• ${x}`)])} cols="sm:grid-cols-2 lg:grid-cols-3" />
      </Sec>

      <Sec id="csf-interview" title="Interview questions with model answers">
        <Cards items={QA.map(([q, a]) => [q, a])} />
      </Sec>

      <Sec id="csf-changes" title="What changed from CSF 1.1 to 2.0">
        <Cards items={CHANGES} />
      </Sec>

      <GrcAngle>CSF is the reporting layer: one control set mapped to ISO 27001 Annex A and SOC 2 CC1 to CC9 lets you show CSF outcomes without separate evidence. See also <Link className="ui-link" to="/knowledge?topic=otherfw#cobit-iso-nist-compare">COBIT vs ISO 27001 vs NIST CSF</Link>.</GrcAngle>
    </section>
  );
}
