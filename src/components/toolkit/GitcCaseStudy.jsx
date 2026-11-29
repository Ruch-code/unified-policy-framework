import GrcAngle from '../kb/GrcAngle.jsx';

// Anonymised GITC (general IT controls) case study: scoping and criticality, walkthrough observations,
// auditor pushback and the evidence to request. Names, company and internal system names removed.
const P = 'text-sm text-gray-700 dark:text-gray-300';
const H = 'mt-5 mb-2 font-semibold text-gray-900 dark:text-white';
const Ul = ({ items }) => <ul className={`list-disc pl-5 space-y-1 ${P}`}>{items.map((x) => <li key={x}>{x}</li>)}</ul>;
const Cards = ({ items, cols = 'sm:grid-cols-2' }) => (
  <div className={`grid gap-2 ${cols}`}>
    {items.map(([t, ...rest]) => (
      <div key={t} className="rounded-lg border border-gray-200 dark:border-gray-700 p-3 text-sm break-words">
        <p className="font-semibold text-gray-900 dark:text-white">{t}</p>
        {rest.map(([k, v]) => <p key={k} className="mt-1 text-gray-700 dark:text-gray-300"><strong>{k}:</strong> {v}</p>)}
      </div>
    ))}
  </div>
);

const SCOPE = [
  ['Full GITC', ['Systems', 'The in-house core platform (customer onboarding and transactions) and the ERP used for the general ledger'], ['Why', 'They initiate, process or record financial transactions, or produce reports used in the financial statements']],
  ['Limited GITC', ['Systems', 'Ticketing (Jira), collaboration (Slack), CRM and helpdesk (Zoho), source control (GitHub), deployment (Argo CD), cloud platform (GCP) and an in-house database change monitoring tool'], ['Why', 'They do not hold financial data themselves, but other controls depend on them: approvals live in tickets, code changes in GitHub, releases in Argo CD and infrastructure in GCP']],
];

const CRITERIA = [
  ['Financial reporting impact', 'Does the system initiate, process, record or report transactions that reach the financial statements?'],
  ['Data handled', 'Customer, financial or regulated data raises criticality.'],
  ['Dependency', 'Does a key control rely on this tool, for example change approvals in a ticketing tool or deployments through a pipeline?'],
  ['Reports used by controls', 'Systems that produce reports (IPE) used in key controls need report and access testing.'],
  ['Built in-house or bought', 'In-house systems need deeper change management and development testing. Bought or SaaS systems can lean on the vendor\'s SOC 1 or SOC 2 report plus your complementary user entity controls.'],
  ['Regulatory and past issues', 'Regulator focus, prior findings or recent incidents push a system up the list.'],
];

const STEPS = [
  'Start from the significant accounts and disclosures in the financial statements.',
  'Map each account to the business processes and the key controls within them.',
  'List the applications those controls run in, and any reports they rely on.',
  'Add the layers underneath each application: database, operating system or containers, cloud and network.',
  'Add the supporting tools that other controls depend on (ticketing, source control, deployment pipeline).',
  'Rate each system against the criteria; high ratings get full GITC, supporting tools get limited GITC on the domains that matter (usually access and change).',
  'Record the result in a scoping memo with the rationale and agree it with the auditor before fieldwork.',
];

const OBS = [
  ['Backup and database management', ['Observation', 'Handled by a separate database team; restore test planned for later in the year'], ['Gap or risk', 'No restore test inside the audit period'], ['Evidence', 'Backup schedule and job logs, restore test record, list of all production databases']],
  ['Monitoring', ['Observation', 'Grafana dashboards for real-time CPU and memory'], ['Gap or risk', 'Shows availability, not security events or unauthorised changes'], ['Evidence', 'Alert rules, on-call routing, sample alerts and responses']],
  ['Configuration', ['Observation', 'Helm values hold application configuration, managed in Git'], ['Gap or risk', 'Configuration changes must follow the same approval path as code'], ['Evidence', 'Git history and approved pull requests for configuration files']],
  ['Change and patch management', ['Observation', 'Releases deployed through Argo CD (GitOps); version numbers show the change type; canary rollout'], ['Gap or risk', 'Emergency changes and direct database changes can bypass the pipeline'], ['Evidence', 'Change population for the period, approvals, test evidence, Argo CD sync history, database change logs']],
  ['Change logging', ['Observation', 'All development and operations changes are logged in an internal portal; database changes are tracked by an in-house monitoring tool'], ['Gap or risk', 'Completeness: prove the portal captures every production change'], ['Evidence', 'Reconcile portal entries to deployment and database logs']],
  ['Business continuity and DR', ['Observation', 'BCP and DR not established for the onboarding system'], ['Gap or risk', 'Design gap: no plan, no RTO or RPO, no test'], ['Evidence', 'Management action plan with owner and date']],
  ['Incident management', ['Observation', 'No defined incident process or SOP; production bugs are treated as incidents; support raises Jira tickets by hand; weekly triage; RCA for every issue'], ['Gap or risk', 'Design gap: no documented severity, escalation or timelines; manual ticket creation risks missed issues'], ['Evidence', 'Production bug population for the period, sample tickets with RCA, triage meeting notes']],
  ['User activity recording', ['Observation', 'A session recording tool captures cursor movements and clicks'], ['Gap or risk', 'Privacy: check consent, masking of sensitive fields and access to recordings'], ['Evidence', 'Masking settings, access list, privacy notice']],
];

const PUSHBACK = [
  ['Access provisioning vs access review', ['Client said', 'Creation, modification, revocation and superuser access are all covered by the quarterly access review'], ['Auditor responded', 'These are separate controls. Creation and modification are sample tested; revocation is tested at 100%. Provide a population for each'], ['Lesson', 'An access review is a detective control; it does not replace approval at the time access is granted or removal at exit']],
  ['Password policy and SSO', ['Client said', 'Policy unchanged from last year; SSO added this year'], ['Auditor responded', 'Prior-year evidence cannot be relied on. Provide the current SSO configuration'], ['Lesson', 'Every audit period needs its own evidence, even when nothing changed']],
  ['Separate test and production', ['Client said', 'Same as last year'], ['Auditor responded', 'Prior-year evidence cannot be relied on'], ['Lesson', 'Provide current screenshots or exports showing separate environments and who can access each']],
  ['Backup and recovery', ['Client said', 'Backup documentation was shared with the financial statement audit team; restore test planned for January'], ['Auditor responded', 'Schedule a call; evidence to be obtained from the other audit team'], ['Lesson', 'Coordinate evidence across audit teams, and test restores inside the audit period']],
  ['Incident management', ['Client said', 'No incidents since inception'], ['Auditor responded', 'Provide evidence for the same'], ['Lesson', 'A nil return still needs proof: a system extract showing no incidents plus a management representation, and a defined process even if unused']],
  ['ERP change management', ['Client said', 'Changes are requested by email, tested internally, then moved to production by the vendor support team after confirmation'], ['Auditor responded', 'Will share a query to extract the change population'], ['Lesson', 'Email approvals are hard to evidence; use a ticketing workflow and keep vendor deployment access controlled and logged']],
  ['Batch job processing', ['Client said', 'Is this a new requirement this year?'], ['Auditor responded', 'Discussed on a call; concluded not applicable'], ['Lesson', 'Confirm early whether scheduled jobs feed financial data; if they do, job changes and failure monitoring are in scope']],
];

export default function GitcCaseStudy() {
  return (
    <details id="gitc-case-study" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
      <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">GITC case study: scoping, criticality, walkthrough and auditor pushback</summary>
      <p className={`mt-2 ${P}`}>An anonymised example from a financial services company with an in-house platform and an off-the-shelf ERP. Names and internal system names have been removed.</p>

      <h3 className={H}>1. Scope: full vs limited GITC</h3>
      <Cards items={SCOPE} />

      <h3 className={H}>2. How criticality was decided</h3>
      <Cards items={CRITERIA.map(([t, d]) => [t, ['Question', d]])} cols="sm:grid-cols-2 lg:grid-cols-3" />

      <h3 className={H}>3. How systems were brought into scope</h3>
      <ol className={`list-decimal pl-5 space-y-1 ${P}`}>{STEPS.map((x) => <li key={x}>{x}</li>)}</ol>

      <h3 className={H}>4. Change management in a GitOps setup</h3>
      <Ul items={[
        'Version numbers show the type of change: the last number changes for a patch, the middle number for a minor release and the first number for a major release (semantic versioning).',
        'Patches are treated as changes and follow change management.',
        'Releases are deployed through Argo CD from Git, so the Git history and pull request approvals are the change record.',
        'Canary rollout: with four pods, one pod moves to the new version first while three stay on the old one; after checks pass, the rest follow. In percentage terms: 25%, pause and evaluate, 50%, and so on to 100%.',
        'Audit view: confirm every production deployment traces to an approved change, that nobody can push to production outside the pipeline, and that rollbacks are recorded.',
      ]} />

      <h3 className={H}>5. Walkthrough observations</h3>
      <Cards items={OBS} />

      <h3 className={H}>6. Auditor pushback and lessons</h3>
      <Cards items={PUSHBACK} />
      <p className={`mt-2 ${P}`}>When the replies show the requirement has been misunderstood, the auditor will ask for a walkthrough call. Ask for one early: it saves weeks of back and forth.</p>

      <h3 className={H}>7. Evidence to request</h3>
      <Ul items={[
        'List of all production databases, not only the main ones',
        'Populations for user creation, modification and revocation for the period',
        'Current SSO and password configuration',
        'Evidence of separate test and production environments and access to each',
        'Change population with approvals, testing and deployment records',
        'Production bug and incident ticket extract for the period, with RCAs',
        'Backup job logs and a restore test inside the period',
        'Scoping memo with criticality ratings',
      ]} />

      <GrcAngle>GITC domains: access to programs and data, program change, computer operations (backup, jobs, incidents) and program development; SOX ITGC and SOC 1 testing. ISO 27001:2022 A.5.15 to A.5.18 (access), A.8.32 (change management), A.8.13 (backup), A.5.24 to A.5.27 (incidents), A.5.29 and A.5.30 (continuity); SOC 2 CC6.1 to CC6.3, CC8.1, CC7.3 to CC7.5, A1.2 and A1.3.</GrcAngle>
    </details>
  );
}
