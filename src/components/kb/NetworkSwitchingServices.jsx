// Network Security topic: switching, remote access, device administration, network services and the physical layer, from an audit angle.
const GROUPS = [
  { id: 'ns-switching', title: 'Switching and resilience', rows: [
    ['VLANs', 'Split one physical network into separate logical networks, for example users, servers, management and guests.', 'VLAN list matches the segmentation design; management VLAN not reachable from user VLANs; unused ports shut and placed in an unused VLAN.'],
    ['ACLs on switches and routers', 'Allow or deny traffic between networks at layer 3, alongside the firewall.', 'ACLs documented with owners and reviewed like firewall rules; no "permit any any".'],
    ['STP (Spanning Tree Protocol)', 'Prevents network loops that can bring a network down.', 'Root bridge set deliberately; BPDU guard on user ports so a rogue switch cannot take over.'],
    ['LACP (link aggregation)', 'Bundles several links into one for capacity and redundancy.', 'Critical uplinks are aggregated across two physical paths; failover tested.'],
    ['vPC (virtual port channel)', 'Lets a device connect to two switches as if they were one, removing a single point of failure.', 'Peer link and keepalive configured; design shows no single switch can isolate critical servers.'],
    ['QoS (quality of service)', 'Prioritises important traffic such as voice or trading data.', 'Policy documented and matches business priorities; not used to hide congestion that needs capacity.'],
    ['Firmware and IOS upgrades', 'Keeps network operating systems supported and patched.', 'See "What to check when there is a version upgrade" above.'],
  ]},
  { id: 'ns-remote-access', title: 'Remote access and encryption', rows: [
    ['IPsec VPN', 'Encrypts traffic between sites or from a client at the network layer.', 'Strong algorithms (AES-GCM, SHA-2, Diffie-Hellman group 14 or higher); no aggressive mode with pre-shared keys; tunnels inventoried.'],
    ['SSL/TLS VPN', 'Remote user access through the browser or a client over TLS.', 'MFA required; TLS 1.2 or higher; gateway patched quickly, since VPN gateways are a frequent target of exploited vulnerabilities.'],
    ['IDS/IPS and DDoS protection', 'Detect or block attacks inline; absorb volumetric attacks.', 'Signatures updated; IPS in blocking mode where agreed; DDoS service or runbook tested.'],
  ]},
  { id: 'ns-device-admin', title: 'Device administration (AAA)', rows: [
    ['TACACS+', 'Central login for network device administrators, with per-command authorisation and logging.', 'Admins log in with named accounts through TACACS+ (for example via FortiAuthenticator or Cisco ISE); local accounts only for break-glass, with vaulted passwords.'],
    ['RADIUS', 'Central authentication for network access, such as Wi-Fi and VPN users (802.1X).', 'MFA for VPN; shared secrets strong and rotated; accounting logs kept.'],
    ['Access reviews', 'Check who can change network devices.', 'Quarterly review of the TACACS+ admin group, with leavers removed.'],
  ]},
  { id: 'ns-services', title: 'Network services and monitoring', rows: [
    ['DDI (DNS, DHCP, IP address management)', 'Platforms such as Infoblox manage IP addresses, DHCP leases and internal DNS.', 'Used as an asset inventory source: unknown devices with leases are investigated; DNS changes go through change control; DNS logs forwarded to the SIEM.'],
    ['Network monitoring', 'Tools such as Zabbix track availability, capacity and device health.', 'All critical devices monitored; alert thresholds agreed; alerts reach an owner who responds; capacity trends reviewed.'],
    ['Cloud DNS', 'Route 53 or equivalent hosts public DNS.', 'See the DNS evidence row in the Cloud Control Testing Guide (dangling records, DNSSEC, logging).'],
  ]},
  { id: 'ns-physical', title: 'Physical layer', rows: [
    ['Structured cabling', 'Organised, labelled copper and fibre runs between racks, floors and buildings.', 'Cables labelled and documented; patch panels tidy; records updated after changes.'],
    ['Copper and fibre', 'Copper for short runs; fibre for backbone and longer distances, less open to interference.', 'Backbone links have diverse physical paths; cable routes protected from damage and tapping (ISO 27001 A.7.12).'],
    ['Data centre infrastructure', 'Racks, power, cooling and access to server rooms.', 'See data centre physical security in the Linux server audit; maintenance records for UPS and cooling (A.7.11, A.7.13).'],
  ]},
];
const th = 'p-2 text-left font-semibold text-gray-900 dark:text-white align-top bg-gray-50 dark:bg-gray-900';
const td = 'p-2 align-top text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700';

export default function NetworkSwitchingServices() {
  const jump = (id) => { const el = document.getElementById(id); if (el) { el.open = true; el.scrollIntoView({ behavior: 'smooth' }); } };
  return (
    <section id="ns-infrastructure" className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 mb-6 scroll-mt-24">
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Switching, access, network services and physical layer</h2>
      <p className="text-sm text-gray-700 dark:text-gray-300">What each technology does in one line, and what an auditor checks. Jump to:</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {GROUPS.map((g) => <button key={g.id} type="button" onClick={() => jump(g.id)} className="rounded-full border border-indigo-200 dark:border-indigo-800 px-3 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300">{g.title}</button>)}
      </div>
      <div className="mt-3 space-y-2">
        {GROUPS.map((g) => (
          <details key={g.id} id={g.id} className="rounded-xl border border-gray-200 dark:border-gray-700 p-3 scroll-mt-24">
            <summary className="cursor-pointer font-semibold text-gray-900 dark:text-white">{g.title}</summary>
            <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-label={g.title}>
              <table className="w-full text-sm" style={{ minWidth: 720 }}>
                <thead><tr>{['Technology', 'What it does', 'What an auditor checks'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
                <tbody>{g.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${td} ${i === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
              </table>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
