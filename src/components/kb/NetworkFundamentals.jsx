import { Link } from 'react-router-dom';
import GrcAngle from './GrcAngle.jsx';
import { Layers, Siren, Shield, Globe, Key, Mail, Workflow, Lock, ArrowRight, Search, Network } from 'lucide-react';

// Network and security fundamentals: one place for defence in depth, OSI attacks, common network attacks,
// IDS and IPS, proxies, API gateways, NAT, VPN protocols, authentication methods and email authentication.
const P = 'text-sm leading-relaxed text-gray-700 dark:text-gray-300';
const H = 'mt-4 mb-1 text-sm font-semibold text-gray-900 dark:text-white';
const TH = 'p-2 text-left font-semibold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-900';
const TD = 'p-2 align-top border-t border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-300';

function Table({ head, rows, min = 640 }) {
  return (
    <div className="overflow-x-auto my-2" tabIndex={0} role="region" aria-label={head.join(', ')}>
      <table className="w-full text-sm" style={{ minWidth: min }}>
        <thead><tr>{head.map((h) => <th key={h} scope="col" className={TH}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, j) => <td key={j} className={`${TD} ${j === 0 ? 'font-medium' : ''}`}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function Flow({ steps }) {
  return (
    <ol className="flex flex-col md:flex-row md:flex-wrap gap-2 my-2">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2 text-sm">
          <span className="rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/20 px-2.5 py-1.5 text-gray-800 dark:text-gray-200"><strong>{i + 1}.</strong> {s}</span>
          {i < steps.length - 1 && <ArrowRight className="hidden md:block w-4 h-4 text-gray-400" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}

function Cards({ items }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2 my-2">
      {items.map(([t, d]) => <div key={t} className="rounded-lg border border-gray-200 dark:border-gray-700 p-2.5 text-sm break-words"><p className="font-semibold text-gray-900 dark:text-white">{t}</p><p className="text-gray-700 dark:text-gray-300">{d}</p></div>)}
    </div>
  );
}

const SECTIONS = [
  ['nf-layers', 'Seven layers of security', Layers],
  ['nf-firewall', 'How a firewall decides', Shield],
  ['nf-attacks', 'Common network attacks', Siren],
  ['nf-ids', 'IDS vs IPS', Shield],
  ['nf-proxy', 'Proxies and API gateways', Globe],
  ['nf-nat', 'NAT', Workflow],
  ['nf-dns', 'DNS: resolution and records', Search],
  ['nf-vpn', 'VPN protocols', Lock],
  ['nf-auth', 'Authentication methods', Key],
  ['nf-email', 'How email is delivered and checked', Mail],
];

function Sec({ id, title, icon: Icon, children }) {
  return (
    <details id={id} className="rounded-xl border border-gray-200 dark:border-gray-700 p-4 scroll-mt-24">
      <summary className="cursor-pointer flex items-center gap-2 font-bold text-gray-900 dark:text-white"><Icon className="w-5 h-5 text-indigo-600" aria-hidden="true" />{title}</summary>
      <div className="mt-2">{children}</div>
    </details>
  );
}

export default function NetworkFundamentals() {
  const open = (id) => { const el = document.getElementById(id); if (el) { el.open = true; el.scrollIntoView({ behavior: 'smooth' }); } };
  const S = Object.fromEntries(SECTIONS.map(([id, t, ic]) => [id, { id, title: t, icon: ic }]));
  return (
    <div className="space-y-3">
      <section className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Network and security fundamentals</h2>
        <p className={P}>Plain-language explainers that build on the audit tables above (network basics and devices, OSI layers with attacks, firewall types, ports, email security and cryptography). Jump to a topic:</p>
        <nav aria-label="Topics on this page" className="mt-3 flex flex-wrap gap-2">
          {SECTIONS.map(([id, t, Icon]) => (
            <button key={id} type="button" onClick={() => open(id)} className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 dark:border-indigo-800 px-3 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30">
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />{t}
            </button>
          ))}
        </nav>
        <p className="mt-3 text-xs text-gray-600 dark:text-gray-400">Related: <Link className="ui-link" to="/knowledge?topic=edp">How HTTPS works and symmetric vs asymmetric encryption</Link> · <Link className="ui-link" to="/knowledge?topic=crypto-algorithms">Cryptographic algorithms</Link> · <Link className="ui-link" to="/knowledge?topic=infra-review">VPN, allow-lists, ingress, egress and default deny</Link></p>
      </section>

      <Sec {...S['nf-layers']}>
        <p className={P}>No single control stops every attack, so controls are stacked in layers. If one fails, the next still protects you.</p>
        <Table head={['Layer', 'What it protects', 'Example controls']} rows={[
          ['Physical', 'Buildings, data centres and hardware', 'Badge access, CCTV, locked racks, visitor logs'],
          ['Perimeter', 'The edge where your network meets others', 'Firewalls, VPN gateways, DDoS protection, email gateway'],
          ['Network', 'Traffic inside the network', 'Segmentation, IDS and IPS, network access control'],
          ['Endpoint', 'Laptops, servers and mobiles', 'EDR, patching, disk encryption, device management'],
          ['Application', 'Software and APIs', 'Secure coding, WAF, code and dependency scanning, API gateway'],
          ['Data', 'Stored and transmitted data', 'Encryption, DLP, backups, access control on data'],
          ['People', 'Staff behaviour', 'Awareness training, phishing simulations, clear reporting routes'],
        ]} />
        <h3 className={H}>Defence check by layer</h3>
        <p className={P}>Ask one question per layer. If the answer is no, that layer is the weak point.</p>
        <Cards items={[
          ['Data', 'Controls: encryption at rest and in transit, key management, data access permissions, DLP, masking, integrity verification, immutable backups and recovery validation (restores actually tested). Check: if an attacker copies the database or encrypts it, is the data still unreadable and recoverable?'],
          ['Application', 'Controls: input validation, parameterised queries, secrets management, dependency scanning, API authorisation on every call, verified software builds and workload isolation. Check: can a single malformed request or leaked secret expose data?'],
          ['Endpoint', 'Controls: EDR, OS patching, secure boot, application allow-listing, macro restrictions, exploit protection, host firewalls, USB device controls. Check: would a malicious download be blocked or caught and the device isolated?'],
          ['Network', 'Controls: segmentation and micro-segmentation, IDS and IPS, ingress and egress filtering, DNS filtering, network access control, encrypted transport, flow monitoring. Check: can a compromised laptop reach production servers or call out to an attacker?'],
          ['People and access', 'Controls: FIDO2 or passkeys, least privilege, time-limited (just-in-time) admin, separate admin accounts, prompt account revocation, separation of duties, facility access controls, phishing exercises. Check: could one phished password or one person alone cause serious harm?'],
        ]} />
        <p className={`${P} mt-2`}>Every layer also needs governance, monitoring, incident response and regular control testing; a control nobody watches or tests gives false comfort.</p>
        <GrcAngle>ISO 27001:2022 Annex A themes A.5 to A.8 (organisational, people, physical, technological) together; SOC 2 CC6 (logical and physical access) and CC7 (system operations). Auditors look for layers that back each other up, not a single control.</GrcAngle>
      </Sec>


      <Sec {...S['nf-firewall']}>
        <p className={P}>A firewall checks each connection against its rules and allows or blocks it. The firewall types (packet filtering, stateful, proxy, WAF, next generation) are compared in the table above; this is the decision path.</p>
        <Flow steps={['Client sends a request', 'Firewall checks source, destination, port and protocol against the rules', 'Stateful check: is this a new connection or part of an existing one?', 'Application checks where supported: URL, content, file type, intrusion signatures', 'Match an allow rule: forward. No match: default deny drops and logs it', 'Reply comes back through the firewall and is checked against the connection state']} />
        <Table head={['Inspection level', 'Checks']} rows={[
          ['Packet filtering', 'Allow or block by IP address, port, protocol, source and destination; default deny rule'],
          ['Stateful inspection', 'Tracks connection state, verifies new connections, applies timeouts, checks sequence numbers'],
          ['Application layer', 'Content inspection, URL and file type filtering, intrusion detection and prevention, anomaly detection'],
        ]} min={560} />
        <GrcAngle>ISO 27001:2022 A.8.20 (networks security), A.8.22 (segregation of networks), A.8.23 (web filtering); SOC 2 CC6.6 (boundary protection). Evidence: approved rule set, default-deny final rule, periodic rule review.</GrcAngle>
      </Sec>

      <Sec {...S['nf-attacks']}>
        <Table head={['Attack', 'How it works', 'Key defences']} rows={[
          ['Man in the middle (MITM)', 'The attacker sits between two parties and reads or changes traffic while both think they are talking directly.', 'TLS everywhere, certificate validation, HSTS, avoid untrusted Wi-Fi without VPN'],
          ['ARP spoofing', 'On a local network the attacker answers ARP requests with its own MAC address, so traffic meant for another device goes to the attacker.', 'Dynamic ARP inspection, segmentation, encrypted protocols'],
          ['IP spoofing', 'Packets carry a fake source IP to hide the sender or impersonate a trusted host. Common in reflection DDoS.', 'Ingress and egress filtering of spoofed addresses, do not trust IP alone'],
          ['DNS spoofing', 'A false DNS answer sends the victim to a fake server.', 'DNSSEC, trusted resolvers, TLS certificate checks'],
          ['Botnet', 'Many infected devices controlled from command-and-control servers, used for DDoS, spam or credential stuffing.', 'Patching, EDR, egress filtering to block command-and-control traffic'],
          ['Rootkit', 'Malware that hides itself in the operating system and keeps a backdoor open.', 'Secure boot, EDR, integrity monitoring, rebuild rather than clean'],
          ['DDoS', 'Traffic from many sources overwhelms a service.', 'DDoS protection service, CDN, rate limiting, capacity planning'],
        ]} min={820} />
        <h3 className={H}>Example: SSDP reflection and amplification DDoS</h3>
        <p className={P}>SSDP (Simple Service Discovery Protocol, part of Universal Plug and Play) lets devices such as cameras, printers and TVs announce themselves on a local network, using UDP port 1900. When these devices are exposed to the internet, attackers abuse them:</p>
        <Flow steps={['Attacker scans the internet for devices answering SSDP', 'Sends small discovery requests with the victim\'s IP as the fake source', 'Each device replies with a much larger response to the victim', 'The combined replies flood the victim']} />
        <p className={P}>Defences: do not expose UPnP or SSDP to the internet, block inbound UDP 1900 at the perimeter, filter spoofed source addresses, and use a DDoS protection service.</p>
      </Sec>

      <Sec {...S['nf-ids']}>
        <Table head={['', 'IDS (intrusion detection system)', 'IPS (intrusion prevention system)']} rows={[
          ['What it does', 'Watches traffic or hosts and raises alerts', 'Watches traffic and also blocks what it judges malicious'],
          ['Where it sits', 'Out of band, on a copy of traffic (network IDS) or on the host (host IDS)', 'Inline, usually behind the firewall, so traffic passes through it'],
          ['Logging', 'Detailed alerts and logs for investigation', 'Records blocks; focuses on stopping threats, so alert detail can be lighter'],
          ['Effect of a false positive', 'An unnecessary alert', 'Legitimate traffic is blocked, which can stop business services'],
          ['Typical use', 'Visibility and investigation, sensitive segments where blocking is risky', 'Stopping known attacks at the perimeter and between key segments'],
        ]} />
        <p className={P}>Many organisations run both, often as features of a next-generation firewall, and send alerts to the SIEM. Place sensors where traffic matters: behind the internet edge, in front of public services, and between user and server networks. Start an IPS in detect-only mode, tune it, then switch on blocking. Audit check: signatures are updated, alerts reach the SOC, and tuning decisions are recorded.</p>
      </Sec>

      <Sec {...S['nf-proxy']}>
        <Table head={['', 'Forward proxy', 'Reverse proxy']} rows={[
          ['Sits in front of', 'Your users', 'Your servers'],
          ['Acts on behalf of', 'Clients going out to the internet', 'Servers receiving requests from the internet'],
          ['Used for', 'Web filtering, malware scanning, egress control, logging user browsing', 'Load balancing, TLS termination, WAF, caching, hiding internal servers'],
          ['Example', 'Secure web gateway for staff', 'Load balancer or CDN in front of a website'],
        ]} />
        <h3 className={H}>API gateway</h3>
        <p className={P}>An API gateway is a specialised reverse proxy that is the single entry point for API calls. It routes each request to the right backend (microservices, databases, external APIs) and applies common controls in one place:</p>
        <Table head={['Function', 'What it does']} rows={[
          ['Authentication and authorisation', 'Checks API keys, OAuth tokens or mutual TLS before a request reaches a backend'],
          ['Rate limiting and usage plans', 'Throttles clients to stop abuse and protect capacity'],
          ['Request validation and transformation', 'Rejects malformed requests and converts formats between client and backend'],
          ['Logging and metrics', 'Records every call for monitoring, troubleshooting and audit'],
          ['Caching', 'Returns repeat responses quickly and reduces backend load'],
          ['Versioning and staging', 'Runs several API versions and test stages side by side'],
        ]} min={560} />
        <p className={P}>Audit check: no backend is reachable around the gateway, authentication is enforced on every route, and gateway logs go to the SIEM.</p>
      </Sec>

      <Sec {...S['nf-nat']}>
        <p className={P}>Network address translation (NAT) lets many devices with private IP addresses (for example 192.168.x.x) share one public IP address. The router rewrites the source address and port on the way out, records the mapping in a NAT table, and reverses it for the reply.</p>
        <Flow steps={['Laptop 192.168.3.6 sends to a web server', 'Router swaps the source to its public IP and a port', 'Mapping saved in the NAT table', 'Reply arrives at the public IP and port', 'Router looks up the table and forwards to the laptop']} />
        <p className={P}>Security notes: NAT hides internal addresses but is not a firewall; inbound connections still need explicit firewall rules. Fixed outbound NAT addresses are useful for supplier allow-lists. Keep NAT and firewall logs so you can trace a public IP and port back to the internal device during an investigation.</p>
        <h3 className={H}>Example NAT table</h3>
        <Cards items={[
          ['Laptop A', 'Inside private 192.168.3.6:5733 → inside public 203.0.113.1:5733 → outside 198.51.100.24:443'],
          ['Laptop B', 'Inside private 192.168.3.7:6812 → inside public 203.0.113.1:6812 → outside 198.51.100.24:443'],
          ['Laptop C', 'Inside private 192.168.3.8:7888 → inside public 203.0.113.1:7888 → outside 198.51.100.24:443'],
        ]} />
        <p className={P}>All three devices share one public IP; the port tells the router which reply belongs to which device. (Addresses are documentation examples.)</p>
        <GrcAngle>ISO 27001:2022 A.8.20 (networks security) and A.8.15 (logging, to trace NAT translations); SOC 2 CC6.6 and CC7.2. NAT is not a security control on its own.</GrcAngle>
      </Sec>

      <Sec {...S['nf-dns']}>
        <h3 className={H}>How a name is resolved</h3>
        <Flow steps={['Browser cache', 'Operating system cache and hosts file', 'Recursive resolver (ISP, company or public DNS) checks its cache', 'Root server points to the TLD server (for example .com)', 'TLD server points to the domain\'s authoritative name server', 'Authoritative server returns the record', 'Resolver caches the answer for its TTL and returns it']} />
        <p className={P}>The TTL (time to live) on each record says how long resolvers may cache it. Short TTLs make changes take effect quickly; long TTLs reduce load but slow down changes.</p>
        <h3 className={H}>Record types</h3>
        <Table head={['Record', 'Purpose', 'Example', 'Security note']} rows={[
          ['A', 'Maps a name to an IPv4 address', 'www.example.com to 192.0.2.10', 'Remove records pointing to retired IPs'],
          ['AAAA', 'Maps a name to an IPv6 address', 'www.example.com to 2001:db8::10', 'Same as A'],
          ['CNAME', 'Alias from one name to another', 'shop.example.com to a hosted provider', 'Dangling CNAMEs to deleted cloud resources allow subdomain takeover'],
          ['MX', 'Mail servers for the domain', 'example.com to mail.example.com', 'Only approved mail providers'],
          ['NS', 'Authoritative name servers for the domain', 'example.com to ns1.provider.net', 'Protect the registrar account with MFA and registry lock'],
          ['TXT', 'Free text, used for verification and email policies', 'SPF, DKIM keys, DMARC, domain verification', 'Review regularly; old verification records can be removed'],
          ['PTR', 'Reverse lookup from IP to name', '192.0.2.10 to mail.example.com', 'Mail servers need matching reverse DNS'],
          ['SRV', 'Location of a service (host and port)', 'SIP or directory services', 'Expose only what external users need'],
          ['SOA', 'Zone details: primary server, admin contact, serial number', 'One per zone', 'Restrict zone transfers'],
          ['CAA', 'Which certificate authorities may issue certificates for the domain', 'example.com allows one named CA', 'Stops unapproved CAs issuing certificates'],
        ]} min={900} />
        <h3 className={H}>What good DNS looks like: recommended values</h3>
        <p className={P}>Values use example.com; replace with your domain and providers. Check them with dig, nslookup or an online DNS checker.</p>
        <Table head={['Record or setting', 'Recommended value', 'Why', 'How to check']} rows={[
          ['SPF (TXT on the root domain)', 'v=spf1 include:<your mail provider> -all', 'Lists who may send mail for the domain; -all rejects everyone else. Stay under 10 DNS lookups.', 'dig TXT example.com'],
          ['SPF on domains that send no mail', 'v=spf1 -all', 'Stops attackers spoofing parked or unused domains.', 'dig TXT parked-domain.com'],
          ['DKIM (TXT at selector._domainkey)', 'v=DKIM1; k=rsa; p=<public key>, 2048-bit key', 'Lets receivers verify messages were signed by you. Rotate keys periodically.', 'dig TXT selector._domainkey.example.com'],
          ['DMARC (TXT at _dmarc)', 'v=DMARC1; p=reject; rua=mailto:dmarc@example.com; adkim=s; aspf=s (start at p=none, move to quarantine, then reject)', 'Tells receivers what to do with mail that fails SPF and DKIM, and sends you reports.', 'dig TXT _dmarc.example.com'],
          ['MTA-STS (TXT at _mta-sts plus policy file)', 'v=STSv1; id=<date>, with policy mode: enforce at https://mta-sts.example.com/.well-known/mta-sts.txt', 'Forces TLS for incoming mail and blocks downgrade attacks.', 'dig TXT _mta-sts.example.com and open the policy URL'],
          ['TLS-RPT (TXT at _smtp._tls)', 'v=TLSRPTv1; rua=mailto:tls-reports@example.com', 'Reports TLS delivery failures to you.', 'dig TXT _smtp._tls.example.com'],
          ['CAA', 'example.com CAA 0 issue "<your CA>" and 0 iodef "mailto:security@example.com"', 'Only your chosen certificate authorities can issue certificates.', 'dig CAA example.com'],
          ['DNSSEC', 'Enabled, with a DS record at the registrar', 'Protects against forged DNS answers.', 'dig +dnssec example.com and check the AD flag on a validating resolver'],
          ['Zone transfers (AXFR)', 'Denied to everyone except your own secondary name servers', 'Stops attackers downloading your full list of hostnames.', 'dig AXFR example.com @ns1 should fail'],
          ['Name servers (NS)', 'At least two, on separate networks or providers', 'Resilience if one provider fails.', 'dig NS example.com'],
          ['TTL', '300 to 3600 seconds for most records; lower a day before planned changes', 'Balances cache load and how fast changes take effect.', 'TTL shown in dig output'],
          ['Registrar account', 'MFA on, registrar or registry lock on, auto-renew on, contacts current', 'Domain hijack or expiry takes everything down.', 'Registrar settings screenshot; WHOIS for lock status'],
          ['Dangling records', 'None: every CNAME, A and AAAA points to a resource you still own', 'Prevents subdomain takeover.', 'Regular scan of all records against your asset inventory'],
          ['Internal resolvers', 'Not open to the internet; DNS filtering and logging on; DNS over HTTPS or TLS to trusted resolvers', 'Blocks malicious domains and gives investigation logs.', 'Resolver configuration, SIEM DNS logs'],
        ]} min={1000} />
        <h3 className={H}>IPv6: what to check</h3>
        <p className={P}>IPv6 is often enabled by default on devices, cloud networks and ISPs even when nobody planned for it. If security controls only cover IPv4, IPv6 can become an unmonitored path in or out.</p>
        <Table head={['Area', 'What good looks like']} rows={[
          ['Decide deliberately', 'Either run dual stack (IPv4 and IPv6) with equal controls, or disable IPv6 where it is not needed and document why.'],
          ['Firewall parity', 'Every IPv4 rule has a matching IPv6 rule; default deny applies to both; cloud security groups cover ::/0 as well as 0.0.0.0/0.'],
          ['Address plan', 'Documented IPv6 prefixes per site and VPC, recorded in the IP address management tool.'],
          ['ICMPv6', 'Allow the types IPv6 needs to work (neighbour discovery, packet too big) and block the rest; do not block ICMPv6 entirely.'],
          ['Rogue router advertisements', 'RA Guard and DHCPv6 snooping on access switches so a rogue device cannot become the gateway.'],
          ['Tunnelling', 'Block unneeded transition tunnels (6to4, Teredo) that can bypass perimeter controls.'],
          ['Monitoring and logging', 'IDS, SIEM, flow logs and vulnerability scans include IPv6 addresses.'],
          ['DNS', 'AAAA records only for services meant to be reachable over IPv6, with matching PTR records for mail servers.'],
        ]} min={700} />
        <GrcAngle>ISO 27001:2022 A.8.20 (networks security), A.8.21 (security of network services), A.8.23 (web filtering via DNS filtering); SOC 2 CC6.6 and CC7.2. Evidence: DNS change records, registrar MFA, DNS filtering logs.</GrcAngle>
      </Sec>

      <Sec {...S['nf-vpn']}>
        <h3 className={H}>How tunnelling works</h3>
        <Flow steps={['User\'s device starts a request', 'VPN client encrypts it', 'Encrypted traffic crosses the internet in the tunnel', 'VPN server decrypts it and forwards it to the destination', 'The response returns to the VPN server, is encrypted, and travels back through the tunnel', 'The client decrypts it for the user']} />
        <p className={P}>Types: site-to-site (office to office or cloud), remote access (one user), cloud VPN (gateway run as a cloud service), SSL VPN (over HTTPS, often browser based) and double VPN (two hops, mainly for privacy). How a VPN works and how to secure it is in the <Link className="ui-link" to="/knowledge?topic=infra-review">Infrastructure Security Review Playbook</Link>. This table covers the protocols you will see.</p>
        <Table head={['Protocol', 'Notes', 'Use today?']} rows={[
          ['IPsec (IKEv2)', 'Standard for site-to-site and many remote access VPNs', 'Yes'],
          ['OpenVPN', 'Open source, TLS-based, widely supported', 'Yes'],
          ['WireGuard', 'Modern, small code base, fast, uses current cryptography', 'Yes'],
          ['SSL/TLS VPN', 'Runs over HTTPS (port 443), often browser or client based', 'Yes, keep the gateway patched'],
          ['SSTP', 'Microsoft protocol that tunnels over TLS', 'Mainly in Windows environments'],
          ['L2TP', 'Provides no encryption itself; used together with IPsec', 'Legacy; prefer IKEv2'],
          ['PPTP', 'Old protocol with known weaknesses', 'No, retire it'],
          ['SoftEther', 'Open source, multi-protocol VPN software', 'Possible; check it is centrally managed'],
          ['GRE and MPLS', 'Tunnelling and carrier network technologies that do not encrypt by themselves', 'Only with IPsec or another encryption layer'],
        ]} min={600} />
        <h3 className={H}>SSL/TLS VPN vs IPsec VPN</h3>
        <Table head={['', 'SSL/TLS VPN', 'IPsec VPN']} rows={[
          ['Works at', 'Transport and application layers, over HTTPS', 'Network layer: all IP traffic'],
          ['Client', 'Browser or light client', 'Installed client or a router at a remote site'],
          ['Gives access to', 'Specific applications such as web apps, email or portals', 'Whole networks or subnets'],
          ['Best for', 'Remote staff needing a few internal apps', 'Site-to-site links and full network access'],
          ['Encryption', 'TLS with modern ciphers such as AES-GCM', 'IPsec with modern ciphers such as AES-GCM; retire 3DES'],
          ['NAT and firewall traversal', 'Easy: uses TCP 443, which most networks allow', 'Needs UDP 500 and 4500 (NAT traversal) and ESP to be allowed; can be blocked by hotel or guest networks'],
        ]} min={700} />
        <p className={P}>Other names you will see: cloud VPN (a VPN gateway run as a cloud service) and double VPN (traffic routed through two VPN servers, mainly a consumer privacy feature).</p>
        <p className={P}>Neither is inherently stronger: both can use strong modern ciphers. Security depends on configuration, patching and authentication, not on the VPN family.</p>
        <GrcAngle>ISO 27001:2022 A.6.7 (remote working), A.8.20 (networks security), A.8.24 (use of cryptography), A.8.5 (secure authentication); SOC 2 CC6.1, CC6.6 and CC6.7 (data in transit). Evidence: MFA enforcement, approved protocol and cipher settings, gateway patch status.</GrcAngle>
      </Sec>

      <Sec {...S['nf-auth']}>
        <Table head={['Method', 'How it works', 'Strengths', 'Watch out for']} rows={[
          ['Username and password', 'The client sends credentials over an encrypted channel; the server compares them with a stored salted hash.', 'Simple and universal', 'Phishing and reuse; always add MFA'],
          ['SSH keys', 'The client holds a private key and the server stores its public key. The server sends a challenge only the private key holder can answer, so the key itself never travels.', 'No password to steal or guess', 'Unmanaged keys, keys without passphrases, keys left after people leave'],
          ['OAuth 2.0', 'The resource owner approves access, an authorisation server issues an access token, and the app uses the token to call the resource server.', 'Apps never see the user\'s password; access can be scoped and revoked', 'Over-broad scopes, long-lived tokens, unreviewed third-party app grants'],
          ['Certificates and mutual TLS', 'The server proves its identity with a certificate issued by a certificate authority. In mutual TLS the client presents a certificate too, and each side checks the other.', 'Strong machine-to-machine authentication', 'Expired certificates, weak certificate lifecycle management'],
        ]} min={900} />
        <p className={P}>Note: OAuth 2.0 is an authorisation framework. When it is used to sign users in, OpenID Connect adds the identity layer on top.</p>
        <GrcAngle>ISO 27001:2022 A.5.17 (authentication information), A.8.5 (secure authentication), A.5.15 (access control); SOC 2 CC6.1 and CC6.2. Evidence: MFA coverage, password policy, SSO and OAuth app reviews, certificate inventory.</GrcAngle>
        <h3 id="nf-ssh" className={`${H} scroll-mt-24`}>How SSH works</h3>
        <Flow steps={['Client opens a TCP connection to the server (port 22)', 'Both sides exchange versions and agree algorithms', 'Key exchange (for example Diffie-Hellman) creates a shared session key; the server proves its identity with its host key', 'User authenticates: the server checks the user\'s public key in authorized_keys and the client proves it holds the private key', 'Encrypted session: commands and output travel encrypted']} />
        <p className={P}>Local port forwarding (ssh -L 8080:internal-host:80 user@jump-host) sends a local port through the encrypted session to a host the server can reach. Useful for admins, but it can bypass network controls, so restrict it on jump hosts where it is not needed.</p>
        <GrcAngle>ISO 27001:2022 A.8.2 (privileged access rights), A.8.5 (secure authentication), A.8.24 (use of cryptography); SOC 2 CC6.1 and CC6.7. Evidence: SSH key inventory, removal of keys for leavers, password login disabled on servers.</GrcAngle>
      </Sec>

      <Sec {...S['nf-email']}>
        <h3 className={H}>Delivery</h3>
        <Table head={['Component or protocol', 'Role']} rows={[
          ['Mail user agent (MUA)', 'The email app the person uses, such as Outlook or a webmail client'],
          ['SMTP submission (587 with STARTTLS, or 465)', 'The app sends the message to the sender\'s mail server, with authentication'],
          ['Mail transfer agent (MTA) and SMTP (25)', 'The sender\'s server finds the recipient\'s server from its MX record and relays the message, with STARTTLS where supported'],
          ['IMAP (993) or POP3 (995)', 'The recipient\'s app fetches the message; use the TLS versions'],
        ]} min={600} />
        <h3 className={H}>Checks on arrival</h3>
        <Flow steps={['Email arrives', 'Receiver checks SPF', 'Receiver checks DKIM signature', 'DMARC checks alignment with the From domain', 'Pass: inbox. Fail: apply the policy (none, quarantine or reject)', 'Reports sent to the domain owner']} />
        <p className={P}>What SPF, DKIM and DMARC each do, and what good looks like, is in the email security table above. Remember domains that never send mail: publish SPF -all and DMARC reject for them too.</p>
      </Sec>
    </div>
  );
}
