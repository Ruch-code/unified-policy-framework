import { Link } from 'react-router-dom';
import ToolkitModule, { ModuleTable } from './ToolkitModule.jsx';
import SortableGrid from '../kb/SortableGrid.jsx';

// Infrastructure management consulting: assess, optimise, migrate, secure, report and support.
const P = 'text-sm text-gray-700 dark:text-gray-300';
const H3 = 'mt-4 mb-1 font-semibold text-gray-900 dark:text-white';
const Ul = ({ items }) => <ul className={`list-disc pl-5 space-y-1 ${P}`}>{items.map((x) => <li key={x}>{x}</li>)}</ul>;

const WORKSTREAMS = [
  ['1. Performance assessment', 'SolarWinds, Nagios, Zabbix, PRTG', 'Baseline CPU, memory, disk, network and application response; find bottlenecks and single points of failure', 'Assessment report with findings ranked by business impact', 'ISO 27001 A.8.6 capacity, A.8.16 monitoring; SOC 2 A1.1, CC7.2'],
  ['2. Virtualisation optimisation', 'VMware vSphere, Microsoft Hyper-V', 'Right-size VMs, consolidate hosts, set HA and load balancing, remove idle and orphaned VMs, plan capacity growth', 'Optimisation plan with savings and risk per change', 'A.8.6, A.8.14 redundancy, A.8.9 configuration'],
  ['3. Cloud migration', 'AWS, Azure (migration and landing zone tooling)', 'Discover workloads and dependencies, pick a strategy per workload, design the landing zone, migrate in waves, validate and cut over', 'Migration plan, wave schedule, runbooks, rollback plans', 'A.5.23 cloud services, A.8.32 change, A.5.30 ICT continuity; SOC 2 CC8.1'],
  ['4. Network security posture', 'Cisco, Fortinet firewalls and network devices', 'Review segmentation, firewall rules, VPN and remote access, device hardening, firmware and logging', 'Security posture report with prioritised fixes', 'A.8.20 to A.8.22 network security, A.8.9; SOC 2 CC6.6; PCI DSS Req 1'],
  ['5. Documentation and reporting', 'Microsoft Office (Word, Excel, PowerPoint, Visio)', 'Write architecture, current and target state, runbooks, status reports and executive summaries', 'Reports, decks, diagrams, RAID log', 'A.5.37 documented operating procedures'],
  ['6. Operations support', 'ServiceNow with ITIL 4 practices', 'Work incidents, problems and changes through the service desk; find root causes and prevent repeats', 'Tickets, problem records, known errors, change records', 'A.5.24 to A.5.27, A.8.32; SOC 2 CC7.3 to CC7.5, CC8.1'],
];


// Controls explained in plain language: [workstream index, control ID, short label, control name, risk it reduces, in plain words].
const CONTROLS = [
  [0, 'ISO 27001 A.8.6', 'A.8.6', 'Capacity management', 'Systems slow down or stop because they run out of processing power, memory or storage.', 'Keep track of how full the systems are and add room before they run out, the way you check the fuel tank before a long drive.'],
  [0, 'ISO 27001 A.8.16', 'A.8.16', 'Monitoring activities', 'An outage, attack or fault goes unnoticed until customers complain or data is lost.', 'Watch systems all the time, raise an alert when something looks unusual, and make sure a named person responds to it.'],
  [0, 'SOC 2 A1.1', 'SOC 2 A1.1', 'Capacity planning for availability', 'The service is unavailable when customers need it because demand outgrew what the systems can handle.', 'Measure usage, forecast growth and plan extra capacity so the service stays up as the business grows.'],
  [0, 'SOC 2 CC7.2', 'CC7.2', 'Monitoring for anomalies', 'Hacking, mistakes or failures are not detected in time to limit the damage.', 'Look for anything abnormal in the systems and investigate it quickly.'],
  [1, 'ISO 27001 A.8.6', 'A.8.6', 'Capacity management', 'Servers are either overloaded (slow, crashing) or oversized (paying for capacity nobody uses).', 'Give each virtual server the resources it actually needs, no more and no less.'],
  [1, 'ISO 27001 A.8.14', 'A.8.14', 'Redundancy of information processing facilities', 'One failed server or component takes the whole service down.', 'Have a backup ready to take over automatically, like a spare tyre, so one failure does not stop the business.'],
  [1, 'ISO 27001 A.8.9', 'A.8.9', 'Configuration management', 'Settings are changed without anyone knowing, leaving systems insecure or inconsistent and hard to rebuild.', 'Agree on the correct settings for each system, write them down, and check regularly that nothing has drifted from them.'],
  [2, 'ISO 27001 A.5.23', 'A.5.23', 'Information security for use of cloud services', 'Moving to the cloud without clear security rules, so data is exposed, responsibilities between the company and the provider are unclear, or the company cannot leave the provider cleanly.', 'Decide upfront what security the cloud must provide, who is responsible for what, and how you would exit if needed.'],
  [2, 'ISO 27001 A.8.32', 'A.8.32', 'Change management', 'An untested or unapproved change breaks a live system or opens a security hole.', 'Every change is planned, approved, tested and can be undone before it touches the live environment.'],
  [2, 'ISO 27001 A.5.30', 'A.5.30', 'ICT readiness for business continuity', 'A failed migration or disaster leaves the business without its systems for longer than it can afford.', 'Have a tested plan to get systems back (or roll back a migration) within an agreed time.'],
  [2, 'SOC 2 CC8.1', 'SOC 2 CC8.1', 'Change management', 'Unauthorised or faulty changes during the migration cause outages, data loss or security gaps.', 'No change goes live without approval, testing and a record of what was done.'],
  [3, 'ISO 27001 A.8.20', 'A.8.20', 'Networks security', 'Attackers get in through poorly secured firewalls, routers or switches.', 'Lock down and manage the network equipment the way you would lock and monitor the doors of an office.'],
  [3, 'ISO 27001 A.8.21', 'A.8.21', 'Security of network services', 'Network services such as VPN or internet links (often from third parties) are weaker than the business assumes.', 'Agree what security each network service must have and check that it actually delivers it.'],
  [3, 'ISO 27001 A.8.22', 'A.8.22', 'Segregation of networks', 'Once an attacker gets into one part of the network, they can reach everything else.', 'Split the network into separate zones (production, staff, guests) so a problem in one zone stays there.'],
  [3, 'ISO 27001 A.8.9', 'A.8.9', 'Configuration management', 'Firewalls and network devices run with default passwords, old firmware or rules nobody remembers adding.', 'Set secure settings on every device, keep them documented, and review them regularly.'],
  [3, 'SOC 2 CC6.6', 'SOC 2 CC6.6', 'Protection against external threats', 'Outsiders reach internal systems over the internet.', 'Firewalls, VPN with MFA and similar controls stop people outside the company from getting in.'],
  [3, 'PCI DSS Req 1', 'PCI DSS Req 1', 'Install and maintain network security controls', 'Card payment data is reachable from untrusted networks.', 'Put strong network barriers around anything that handles card data (applies only where card data is processed).'],
  [4, 'ISO 27001 A.5.37', 'A.5.37', 'Documented operating procedures', 'Only one person knows how to run or fix a system, so mistakes happen or work stops when they are away.', 'Write down how systems are run and recovered, and make sure the people who need it can find it.'],
  [5, 'ISO 27001 A.5.24', 'A.5.24', 'Information security incident management planning and preparation', 'When an incident hits, nobody knows who does what, so the response is slow and confused.', 'Agree the incident process and who owns each step before anything goes wrong.'],
  [5, 'ISO 27001 A.5.25', 'A.5.25', 'Assessment and decision on information security events', 'Real incidents are ignored, or minor alerts get treated as emergencies.', 'Look at each alert and decide quickly whether it is a real incident and how serious it is.'],
  [5, 'ISO 27001 A.5.26', 'A.5.26', 'Response to information security incidents', 'Incidents are handled inconsistently, so damage spreads or evidence is lost.', 'Follow the written playbook to contain, fix and record each incident.'],
  [5, 'ISO 27001 A.5.27', 'A.5.27', 'Learning from information security incidents', 'The same incident keeps happening because the root cause was never fixed.', 'After each incident, find out why it happened and change something so it does not repeat (this is what ITIL problem management does).'],
  [5, 'ISO 27001 A.8.32', 'A.8.32', 'Change management', 'A rushed fix during an incident causes a bigger outage.', 'Even urgent changes are approved, tested and recorded through the change process.'],
  [5, 'SOC 2 CC7.3', 'SOC 2 CC7.3', 'Evaluating security events', 'A genuine security incident is missed or misjudged.', 'Someone reviews each event and decides whether it needs an incident response.'],
  [5, 'SOC 2 CC7.4', 'CC7.4', 'Responding to incidents', 'An incident is not contained in time and affects more systems or customers.', 'Once something is confirmed as an incident, the team follows a set plan to stop and fix it.'],
  [5, 'SOC 2 CC7.5', 'CC7.5', 'Recovering from incidents', 'Systems stay down or data stays lost long after the incident is over.', 'Get services and data back to normal and confirm everything works again.'],
  [5, 'SOC 2 CC8.1', 'SOC 2 CC8.1', 'Change management', 'Changes made to resolve tickets introduce new problems.', 'Every change raised from an incident or problem is approved and tested before it goes live.'],
];
const ctlAnchor = (ws, id) => `ctl-${ws}-${id.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
const goToControl = (anchor) => {
  const el = typeof document !== 'undefined' && document.getElementById(anchor);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.add('ring-2', 'ring-indigo-400');
  setTimeout(() => el.classList.remove('ring-2', 'ring-indigo-400'), 2000);
};
const FIELD = 'text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-slate-400 md:hidden';

export default function InfraConsultingTopic() {
  const m = {
    title: 'Infrastructure Management Consulting',
    what: 'Helping clients get more from their IT environment: assess performance, optimise virtualised and cloud resources, migrate workloads, strengthen network security, report clearly and support operations, all tied back to business goals.',
    when: 'At the start of an engagement (assessment), before major changes (optimisation or migration), after incidents, and as an annual health check.',
    tags: ['Infrastructure', 'Cloud migration', 'Virtualisation', 'ITIL', 'Monitoring'],
    intro: (
      <>
        <h3 className={H3}>Engagement lifecycle</h3>
        <ModuleTable head={['Phase', 'What happens', 'Output']} rows={[
          ['Discover', 'Stakeholder interviews, business goals, scope, current inventory and diagrams', 'Scope and success measures'],
          ['Assess', 'Monitoring data, configuration reviews, capacity and security posture', 'Findings ranked by business impact'],
          ['Recommend', 'Options with cost, risk and effort; a roadmap', 'Solution recommendations and business case'],
          ['Implement', 'Changes delivered through change management in planned waves', 'Change records, test results, cut-over evidence'],
          ['Handover', 'Runbooks, training, monitoring thresholds and support model', 'Operational documentation and sign-off'],
        ]} />

        <h3 className={H3}>Six workstreams, tools and controls</h3>
        <SortableGrid
          label="Infrastructure consulting workstreams"
          headers={['Workstream', 'Example tools', 'What you do', 'Deliverable', 'Control link']}
          rows={WORKSTREAMS}
          file="infra-consulting-workstreams"
          min={1100}
          renderCell={(c, row, j) => {
            if (j !== 4) return c;
            const ws = WORKSTREAMS.indexOf(row);
            const items = CONTROLS.filter((x) => x[0] === ws);
            return items.map((x, k) => (
              <span key={x[1]}>{k ? ', ' : ''}<a href={`#${ctlAnchor(ws, x[1])}`} className="ui-link" title={x[3]} onClick={(e) => { e.preventDefault(); goToControl(ctlAnchor(ws, x[1])); }}>{x[2]}</a></span>
            ));
          }}
          extraSheets={[{ name: 'Controls explained', title: 'Controls explained', headers: ['Workstream', 'Control ID', 'Control name', 'Risk it reduces', 'In plain words'], rows: CONTROLS.map((x) => [WORKSTREAMS[x[0]][0], x[1], x[3], x[4], x[5]]) }]}
        />
        <p className="text-xs text-gray-500 dark:text-slate-400">Tool names are examples of what clients commonly use, not endorsements.</p>

        <h3 id="controls-explained" className={`${H3} scroll-mt-24`}>Controls explained in plain language</h3>
        {WORKSTREAMS.map((w, ws) => (
          <div key={w[0]} className="mt-3">
            <p className="font-semibold text-gray-900 dark:text-white">{w[0]} <span className="font-normal text-gray-500 dark:text-slate-400">({w[1]})</span></p>
            <div className="mt-1 hidden md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.6fr)_minmax(0,1.8fr)] gap-2 px-2.5 text-xs font-semibold text-gray-900 dark:text-white">
              <span>Control ID</span><span>Control name</span><span>Risk it reduces</span><span>In plain words</span>
            </div>
            <div className="space-y-2 md:space-y-0">
              {CONTROLS.filter((x) => x[0] === ws).map((x) => (
                <div key={x[1]} id={ctlAnchor(ws, x[1])} className="scroll-mt-24 rounded border border-gray-200 dark:border-slate-700 p-2.5 md:rounded-none md:border-x-0 md:border-b-0 grid gap-1 md:gap-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.6fr)_minmax(0,1.8fr)] text-sm break-words transition-shadow">
                  <div><p className={FIELD}>Control ID</p><p className="font-semibold text-gray-900 dark:text-white">{x[1]}</p></div>
                  <div><p className={FIELD}>Control name</p><p className="text-gray-800 dark:text-slate-200">{x[3]}</p></div>
                  <div><p className={FIELD}>Risk it reduces</p><p className="text-gray-700 dark:text-slate-300">{x[4]}</p></div>
                  <div><p className={FIELD}>In plain words</p><p className="text-gray-700 dark:text-slate-300">{x[5]}</p></div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <h3 className={H3}>Performance assessment with monitoring tools</h3>
        <Ul items={[
          'Collect at least two to four weeks of data so peaks such as month-end are captured.',
          'Watch sustained CPU and memory pressure, disk latency and queue depth, network errors and saturation, and application response time.',
          'Set alert thresholds from the baseline, not defaults, and make sure every alert has an owner.',
          'Check monitoring coverage against the asset inventory: unmonitored systems are a finding on their own.',
        ]} />

        <h3 className={H3}>Virtualisation optimisation</h3>
        <Ul items={[
          'Right-size: reduce VMs with consistently low use; add resources where demand is constantly high.',
          'Watch over-commitment of CPU and memory and its effect on performance (for example CPU ready time in VMware).',
          'Use HA and resource balancing (for example vSphere HA and DRS, or Hyper-V failover clustering) for critical workloads.',
          'Remove old snapshots, idle and orphaned VMs, and unsupported host and guest versions.',
          'Licensing changes can drive platform decisions, so include cost and support dates in the plan.',
        ]} />

        <h3 className={H3}>Cloud migration strategies</h3>
        <ModuleTable head={['Strategy', 'Meaning', 'Use when']} rows={[
          ['Retire', 'Switch it off', 'No longer needed'],
          ['Retain', 'Keep it where it is for now', 'Not ready, or constraints such as latency or regulation'],
          ['Rehost', 'Lift and shift to cloud VMs', 'Speed matters more than optimisation'],
          ['Relocate', 'Move a virtualised platform as-is (for example VMware to a cloud-hosted VMware service)', 'Large VMware estates needing a fast move'],
          ['Repurchase', 'Replace with SaaS', 'A commercial product does the job'],
          ['Replatform', 'Small changes to use managed services, such as a managed database', 'Quick wins without a rewrite'],
          ['Refactor', 'Re-architect for cloud-native services', 'Scalability or agility justifies the effort'],
        ]} />
        <Ul items={[
          'Map dependencies before planning waves, so linked systems move together.',
          'Build a landing zone first: account or subscription structure, identity, network, logging, guardrails and cost tags.',
          'Every wave has a tested rollback plan and a cut-over checklist.',
          'Use the AWS and Azure Well-Architected Frameworks to review the target design.',
        ]} />

        <h3 className={H3}>Network security posture review</h3>
        <Ul items={[
          'Segmentation: production, user, management and guest networks separated, with rules between them.',
          'Firewall rules: owner and reason for each rule, no any-any rules, unused rules removed.',
          'Remote access: VPN with MFA, limited admin access to network devices, logging to the SIEM.',
          'Device hygiene: supported firmware, patched against known vulnerabilities, hardened configurations, backups of configurations.',
        ]} />
        <p className={P}>The detailed rule review, port tables and auditor evidence are in the <Link className="ui-link" to="/knowledge?topic=infra-review">Infrastructure Security Review Playbook</Link>.</p>

        <h3 className={H3}>ITIL 4 practices in ServiceNow</h3>
        <ModuleTable head={['Practice', 'Purpose', 'Good sign']} rows={[
          ['Incident management', 'Restore normal service quickly', 'Priority based on impact and urgency; SLAs met'],
          ['Problem management', 'Find and remove root causes', 'Known errors recorded; repeat incidents fall'],
          ['Change enablement', 'Make changes safely', 'Risk-based approval; low failed change rate'],
          ['Service request management', 'Handle standard requests', 'Catalogue items with approvals built in'],
          ['Monitoring and event management', 'Turn alerts into action', 'Monitoring tools create tickets automatically'],
        ]} />
      </>
    ),
    steps: [
      'Agree business goals and scope with the client sponsor.',
      'Collect inventory, diagrams and monitoring data; interview operations teams.',
      'Analyse performance, capacity, cost and security posture.',
      'Write recommendations with cost, risk and effort, and a phased roadmap.',
      'Support implementation through change management, in waves with rollback plans.',
      'Hand over runbooks, monitoring thresholds and reports, and agree success measures.',
    ],
    test: [
      'Compare before and after metrics such as utilisation, response time and incident volume.',
      'Confirm monitoring covers every system in the inventory.',
      'Check that changes were approved, tested and reversible.',
      'Re-run the network posture checks after fixes.',
    ],
    evidence: ['Assessment report and monitoring exports', 'Optimisation and migration plans', 'Change records and test results', 'Network review results and remediation tickets', 'Status reports and stakeholder sign-off'],
    pitfalls: ['Recommending tools before understanding business goals.', 'Migrating without a dependency map.', 'Using default monitoring thresholds that create noise.', 'Skipping rollback plans for cut-over.', 'Reports full of data but no clear recommendation or owner.'],
    maps: ['ISO 27001:2022 A.5.23, A.5.30, A.5.37, A.8.6, A.8.9, A.8.14, A.8.16, A.8.20 to A.8.22, A.8.32', 'SOC 2 A1.1, CC6.6, CC7.2, CC8.1', 'ITIL 4', 'AWS and Azure Well-Architected Frameworks', <a key="ctl-explained-link" href="#controls-explained" className="ui-link" onClick={(e) => { e.preventDefault(); goToControl('controls-explained'); }}>See Controls explained in plain language above</a>],
    source: 'ITIL 4 (AXELOS); AWS migration strategies; AWS and Azure Well-Architected Frameworks',
    verified: '4 Dec 2026',
  };
  return <ToolkitModule m={m} />;
}
