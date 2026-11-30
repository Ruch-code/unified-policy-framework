import { useEffect } from 'react';
import GrcAngle from '../kb/GrcAngle.jsx';

// SAP GRC deep dive: the four modules, SoD remediation vs mitigation, firefighter lifecycle, access requests and reviews,
// Process Control monitoring, evidence mapping, tool comparison, audit findings and interview Q&A.
// Rule set levels, the firefighter checklist and key transactions are in the SAP GRC Access Control topic above.
const P = 'text-sm leading-relaxed text-gray-700 dark:text-gray-300';
const H = 'mt-4 mb-2 font-semibold text-gray-900 dark:text-white';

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

export default function SapGrcDeepDive() {
  useEffect(() => {
    const id = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
    if (!id.startsWith('sapgrc-')) return undefined;
    const t = setTimeout(() => { const el = document.getElementById(id); if (el) { if (el.tagName === 'DETAILS') el.open = true; el.scrollIntoView({ behavior: 'smooth' }); } }, 500);
    return () => clearTimeout(t);
  }, []);
  return (
    <section id="sapgrc-deep-dive" className="mt-6 space-y-3 scroll-mt-24">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">SAP GRC deep dive</h2>
      <p className={P}>Adds to the Access Control topic above: rule set levels, the firefighter checklist and key transactions are there and are not repeated.</p>

      <Sec id="sapgrc-what" title="What SAP GRC is and where it fits">
        <p className={P}>SAP Governance, Risk and Compliance (GRC) is a suite that runs access governance, control monitoring, enterprise risk and internal audit for organisations that use SAP ERP (ECC or S/4HANA). It sits next to the ERP, reads its users, roles and configuration, and gives the second line (risk and compliance) and third line (internal audit) one place to manage controls and evidence. It is strongest where finance processes run in SAP and SOX or similar financial controls apply.</p>
        <h3 className={H}>The four modules</h3>
        <Cards items={[
          ['Access Control', 'Segregation of duties risk analysis, access request workflow, business role management, emergency (firefighter) access and user access reviews.'],
          ['Process Control', 'Links regulations and policies to controls, runs automated control monitoring and manual control tests, collects sign-offs and tracks issues.'],
          ['Risk Management', 'Enterprise risk register: identify, assess and respond to risks, track key risk indicators and link risks to controls.'],
          ['Audit Management', 'Internal audit lifecycle: audit universe and planning, fieldwork and working papers, findings, reports and follow-up of actions.'],
        ]} />
      </Sec>

      <Sec id="sapgrc-sod" title="Segregation of duties: remediation vs mitigation">
        <p className={P}>Access Risk Analysis compares every user and role with the SoD ruleset. Each conflict is then either removed or controlled.</p>
        <Cards items={[
          ['Remediation (preferred)', 'Remove the conflict: split the role, take away one function or move the duty to another person. Example: an accounts payable clerk who can create vendors and approve payments loses vendor creation.'],
          ['Mitigation (when remediation is not possible)', 'Accept the conflict with a documented compensating control that has an owner, frequency and evidence. Example: in a small team one person must do both, so the finance controller reviews a monthly report of new vendors against payments made.'],
        ]} />
        <h3 className={H}>Common conflict examples</h3>
        <Cards items={[
          ['Create vendor + approve payment', 'Risk: a fake vendor is set up and paid.'],
          ['Create purchase order + post goods receipt', 'Risk: goods recorded as received that never arrived.'],
          ['Maintain customer master + post credit notes', 'Risk: credits issued to a related account.'],
          ['Maintain employee bank details + run payroll', 'Risk: salary redirected to a personal account.'],
          ['Create journal entry + approve journal entry', 'Risk: unauthorised entries in the general ledger.'],
          ['Maintain roles + assign roles to users', 'Risk: a security administrator grants themselves any access.'],
        ]} cols="sm:grid-cols-2 lg:grid-cols-3" />
      </Sec>

      <Sec id="sapgrc-firefighter" title="Emergency (firefighter) access lifecycle">
        <Ol items={[
          'Set up: firefighter IDs are created for defined emergency purposes, each with an owner and a controller who is independent of the user.',
          'Assign: named users are given access to a firefighter ID for a limited period, with approval.',
          'Request and log on: the user states a reason code and description before the session starts.',
          'Session: all transactions, changes and system log entries are recorded.',
          'Review: the controller receives the log and reviews it within the agreed time, questioning anything outside the stated reason.',
          'Close: sign-off is recorded; unexplained activity is raised as an incident; unused assignments are removed.',
        ]} />
        <p className={`mt-2 ${P}`}>What good looks like for each step is in the firefighter governance checklist above.</p>
      </Sec>

      <Sec id="sapgrc-arm-uar" title="Access requests and user access reviews">
        <Cards items={[
          ['Access request (Access Request Management)', 'User or manager raises a request, the risk analysis runs automatically, the manager and role owner approve with the SoD result in front of them, mitigation is assigned if a conflict is accepted, then access is provisioned automatically. Evidence: request ID, approvals, risk analysis result, provisioning log.'],
          ['User access review (UAR)', 'GRC generates review tasks per manager or role owner, reviewers keep or remove each assignment, removals are provisioned automatically, and the campaign report shows completion. Evidence: campaign scope, reviewer decisions, removal confirmations, completion rate.'],
        ]} />
      </Sec>

      <Sec id="sapgrc-pc" title="Automated control monitoring in Process Control">
        <p className={P}>Process Control can test configuration and transaction data on a schedule instead of relying on manual samples.</p>
        <Cards items={[
          ['Configuration controls', 'Example: the three-way match tolerance setting has not changed; vendor bank fields are marked sensitive.'],
          ['Master data controls', 'Example: vendors with changed bank details and payments in the same week.'],
          ['Transaction controls', 'Example: invoices posted above approval limits; duplicate invoices.'],
          ['Access controls', 'Example: users with critical transactions outside approved roles.'],
        ]} />
        <p className={`mt-2 ${P}`}>Each exception creates an issue for the control owner, and results feed sign-off. Auditors still test that the rule logic is correct and that changes to rules are controlled.</p>
      </Sec>

      <Sec id="sapgrc-evidence" title="How SAP GRC evidence supports SOX, SOC 1, SOC 2 and ISO 27001">
        <Cards items={[
          ['SOX ITGC', 'Access provisioning, removal, periodic review, SoD and privileged (firefighter) access over financial systems.'],
          ['SOC 1', 'Same ITGC evidence for a service organisation whose systems affect customers\' financial reporting.'],
          ['SOC 2 CC6', 'CC6.1 to CC6.3: logical access, provisioning, removal and review; firefighter logs support privileged access.'],
          ['ISO 27001:2022', 'A.5.15 access control, A.5.16 identity management, A.5.17 authentication information, A.5.18 access rights, A.8.2 privileged access rights.'],
        ]} />
        <p className={`mt-2 ${P}`}>Before relying on GRC reports, auditors test completeness and accuracy: that the report covers all users and systems in scope and that the ruleset and connectors are configured correctly.</p>
      </Sec>

      <Sec id="sapgrc-compare" title="SAP GRC vs Vanta, Drata, ServiceNow IRM and Archer">
        <Cards items={[
          ['SAP GRC', ['Best for', 'SAP-heavy enterprises with SOX'], ['Strength', 'Deep SAP SoD and firefighter control, automated SAP control monitoring'], ['Limit', 'SAP-centred; heavy to implement and run']],
          ['Vanta and Drata', ['Best for', 'Cloud and SaaS companies seeking SOC 2, ISO 27001 or HIPAA'], ['Strength', 'Automated evidence from cloud, HR and identity tools; fast to set up'], ['Limit', 'No deep ERP SoD analysis; light on enterprise risk and audit management']],
          ['ServiceNow IRM (GRC)', ['Best for', 'Enterprises already on ServiceNow'], ['Strength', 'Policies, risks, controls, vendors and audits in one workflow platform linked to IT operations'], ['Limit', 'ERP SoD usually needs an add-on or integration']],
          ['Archer', ['Best for', 'Large, highly regulated organisations'], ['Strength', 'Flexible enterprise risk, compliance, audit and third-party risk modules'], ['Limit', 'Configuration heavy; needs specialist administrators']],
        ]} />
      </Sec>

      <Sec id="sapgrc-findings" title="Common audit findings">
        <Cards items={[
          ['Ruleset not maintained', 'Delivered ruleset never tuned; custom transactions missing, so real conflicts go unreported.'],
          ['Mitigations without evidence', 'Controls assigned in GRC but no proof the monthly review happened.'],
          ['Firefighter logs not reviewed', 'Reviews late, missing, or done by the firefighter user.'],
          ['Access granted outside GRC', 'Roles assigned directly in the ERP, bypassing the request workflow and risk analysis.'],
          ['UAR rubber-stamping', 'Reviewers approve everything; no removals; campaign incomplete.'],
          ['Connector gaps', 'Some systems or clients not connected, so analysis is incomplete.'],
          ['Leavers not removed on time', 'HR feed not linked; accounts stay active after the last day.'],
          ['Too many critical users', 'SAP_ALL or broad admin access held by more people than needed.'],
        ]} cols="sm:grid-cols-2 lg:grid-cols-4" />
      </Sec>

      <Sec id="sapgrc-interview" title="Interview questions with model answers">
        <Cards items={[
          ['What is the difference between remediation and mitigation?', 'Remediation removes the conflict by changing access. Mitigation keeps the conflict and adds a compensating control with an owner and evidence. Remediate first; mitigate only when the business cannot work otherwise.'],
          ['How do you test firefighter access?', 'Sample sessions in the period and check the reason was recorded, the log was captured, the controller reviewed it within the agreed time, the controller is independent, and any unusual activity was followed up.'],
          ['How do you rely on a GRC SoD report?', 'Check completeness and accuracy first: all users and systems in scope are connected, the ruleset is current and approved, and the report parameters are correct. Then reperform for a sample of users.'],
          ['What goes in an SoD ruleset?', 'Functions made of actions and permissions, risks that pair conflicting functions or flag critical ones, severity agreed with the business, and mitigating controls for accepted risks.'],
          ['How would you clean up a ruleset with thousands of conflicts?', 'Tune it first: remove unused functions, add custom transactions, agree severity. Then fix role design, because most conflicts come from badly built roles, before handling the remaining user-level conflicts.'],
          ['When would you choose SAP GRC over a tool like Vanta?', 'When financial processes run in SAP and SOX or SOC 1 needs ERP-level SoD and privileged access control. For a cloud SaaS company focused on SOC 2 or ISO 27001, a compliance automation tool is usually faster and cheaper.'],
        ]} />
      </Sec>

      <GrcAngle>SOX ITGC access and change; SOC 1; SOC 2 CC6.1 to CC6.3; ISO 27001:2022 A.5.15 to A.5.18 and A.8.2. Process Control monitoring also supports A.8.32 change management and CC8.1.</GrcAngle>
    </section>
  );
}
