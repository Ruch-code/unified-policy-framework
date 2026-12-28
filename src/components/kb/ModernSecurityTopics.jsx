import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Factory, Bot, Cloud, KeyRound, Gauge, Workflow, HardDrive, Code2, ArrowLeft, Cpu } from 'lucide-react';
import GrcAngle from './GrcAngle.jsx';

// Modern and emerging security topics not covered elsewhere on OneLens, as plain-language explainers with a GRC angle.
const P = 'text-sm leading-relaxed text-gray-700 dark:text-gray-300';
const H = 'mt-4 mb-1 text-sm font-semibold text-gray-900 dark:text-white';

const Cards = ({ items, cols = 'sm:grid-cols-2' }) => (
  <div className={`grid gap-2 my-2 ${cols}`}>
    {items.map(([t, d]) => (
      <div key={t} className="rounded-lg border border-gray-200 dark:border-gray-700 p-2.5 text-sm break-words">
        <p className="font-semibold text-gray-900 dark:text-white">{t}</p>
        <p className="text-gray-700 dark:text-gray-300">{d}</p>
      </div>
    ))}
  </div>
);
const TONE = { red: 'border-red-300 bg-red-50 dark:border-red-800 dark:bg-red-900/20', amber: 'border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/20', green: 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/20' };
const PqcFlow = ({ steps }) => (
  <ol className="my-2 space-y-1">
    {steps.map(([t, what, risk, fix, tone], i) => (
      <li key={t}>
        <div className={`rounded-lg border p-3 text-sm ${TONE[tone]}`}>
          <p className="font-semibold text-gray-900 dark:text-white">{t}</p>
          <p className="text-gray-700 dark:text-gray-300">{what}</p>
          <p className="mt-1 text-gray-800 dark:text-gray-200"><b>{risk.split(':')[0]}:</b>{risk.slice(risk.indexOf(':') + 1)}</p>
          <p className="text-gray-800 dark:text-gray-200"><b>{fix.split(':')[0]}{fix.includes(':') ? ':' : ''}</b>{fix.includes(':') ? fix.slice(fix.indexOf(':') + 1) : ''}</p>
        </div>
        {i < steps.length - 1 && <div aria-hidden="true" className="text-center text-gray-400 leading-none py-0.5">↓</div>}
      </li>
    ))}
  </ol>
);
const PqcSteps = ({ steps }) => (
  <ol className="my-2 space-y-1">
    {steps.map((t, i) => (
      <li key={t}>
        <div className="rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-2 text-sm text-indigo-900 dark:text-indigo-100"><b>{i + 1}.</b> {t}</div>
        {i < steps.length - 1 && <div aria-hidden="true" className="text-center text-gray-400 leading-none py-0.5">↓</div>}
      </li>
    ))}
  </ol>
);
const Ul = ({ items }) => <ul className={`list-disc pl-5 space-y-1 ${P}`}>{items.map((x) => <li key={x}>{x}</li>)}</ul>;

const SECTIONS = [
  ['mst-pqc', 'Quantum computing and post-quantum cryptography', Sparkles],
  ['mst-ot', 'OT and ICS security', Factory],
  ['mst-autonomous', 'Autonomous systems security', Cpu],
  ['mst-cnapp', 'CNAPP', Cloud],
  ['mst-fido', 'FIDO, WebAuthn and passkeys', KeyRound],
  ['mst-adaptive', 'Risk-adaptive access control', Gauge],
  ['mst-soar', 'SOAR architecture', Workflow],
  ['mst-backups', 'Immutable and encrypted backups', HardDrive],
  ['mst-ssdf', 'Secure Software Development Framework (SSDF)', Code2],
  ['mst-shiftleft', 'Shift-left security', ArrowLeft],
  ['mst-memory', 'Memory-safe programming', Bot],
  ['mst-pets', 'Protecting data in use: privacy-enhancing technologies', KeyRound],
];

function Sec({ id, title, icon: Icon, children }) {
  return (
    <details id={id} className="rounded-xl border border-gray-200 dark:border-gray-700 p-4 scroll-mt-24">
      <summary className="cursor-pointer flex items-center gap-2 font-bold text-gray-900 dark:text-white"><Icon className="w-5 h-5 text-indigo-600 shrink-0" aria-hidden="true" />{title}</summary>
      <div className="mt-2">{children}</div>
    </details>
  );
}

export default function ModernSecurityTopics() {
  const S = Object.fromEntries(SECTIONS.map(([id, t, ic]) => [id, { id, title: t, icon: ic }]));
  const open = (id) => { const el = document.getElementById(id); if (el) { el.open = true; el.scrollIntoView({ behavior: 'smooth' }); } };
  useEffect(() => {
    const id = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
    if (!id.startsWith('mst-')) return undefined;
    const t = setTimeout(() => open(id), 400);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="space-y-3">
      <section className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Modern and emerging security topics</h2>
        <p className={P}>Short explainers on newer technologies and controls, each with what to check and a GRC angle. Jump to a topic:</p>
        <nav aria-label="Topics on this page" className="mt-3 flex flex-wrap gap-2">
          {SECTIONS.map(([id, t, Icon]) => (
            <button key={id} type="button" onClick={() => open(id)} className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 dark:border-indigo-800 px-3 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30">
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />{t}
            </button>
          ))}
        </nav>
        <p className="mt-3 text-xs text-gray-600 dark:text-gray-400 break-words">Covered elsewhere: <Link className="ui-link" to="/ai-governance">AI governance, ethics and adversarial AI</Link> · <Link className="ui-link" to="/knowledge?topic=edp#edr-explained">EDR and XDR</Link> · <Link className="ui-link" to="/knowledge?topic=bom">SBOM and software supply chain</Link> · <Link className="ui-link" to="/knowledge?topic=zerotrust">Zero trust</Link></p>
      </section>

      <Sec {...S['mst-pqc']}>
        <p className={P}>A large enough quantum computer could break today&apos;s public-key algorithms (RSA and elliptic curve), which protect key exchange and digital signatures. Symmetric encryption such as AES-256 and hashes such as SHA-256 are much less affected. The urgent risk is &quot;harvest now, decrypt later&quot;: attackers copy encrypted traffic today to read it once quantum computers exist.</p>
        <Cards items={[
          ['FIPS 203: ML-KEM', 'Key encapsulation (key exchange), based on CRYSTALS-Kyber.'],
          ['FIPS 204: ML-DSA', 'Digital signatures, based on CRYSTALS-Dilithium.'],
          ['FIPS 205: SLH-DSA', 'Hash-based digital signatures, based on SPHINCS+.'],
          ['Published', 'NIST released these three standards in August 2024 and has proposed retiring RSA and elliptic-curve algorithms by 2035.'],
        ]} />
        <h3 id="nist-pqc-standards" className={`${H} scroll-mt-24`}>NIST post-quantum standards at a glance</h3>
        <Cards items={[
          ['FIPS 203 (ML-KEM), final', 'General-purpose key establishment; the main replacement for RSA and elliptic-curve key exchange.'],
          ['FIPS 204 (ML-DSA), final', 'Primary digital signature standard for most uses.'],
          ['FIPS 205 (SLH-DSA), final', 'Hash-based signatures; a conservative backup that relies only on hash function security.'],
          ['FIPS 206 (FN-DSA), in progress', 'Signatures based on FALCON, with smaller signatures; still being finalised by NIST.'],
          ['HQC, selected', 'Chosen in March 2025 as a backup key establishment algorithm built on different maths from ML-KEM; a draft standard is to follow.'],
          ['SP 800-208', 'Stateful hash-based signatures (LMS and XMSS), already approved for uses such as firmware and code signing where state can be managed carefully.'],
          ['Transition guidance (NIST IR 8547)', 'Sets out the move away from RSA and elliptic-curve algorithms, with deprecation proposed after 2030 and disallowance by 2035.'],
        ]} />
        <h3 className={H}>What to do now</h3>
        <Ul items={[
          'Build a cryptographic inventory: where RSA and elliptic-curve keys are used (TLS, VPN, code signing, certificates, HSMs, vendor products).',
          'Prioritise long-lived sensitive data that must stay secret for 10 or more years.',
          'Design for crypto agility so algorithms can be swapped without rebuilding systems.',
          'Pilot hybrid key exchange (classical plus ML-KEM) in TLS, which major browsers and cloud providers already support.',
          'Ask vendors for their post-quantum roadmap.',
        ]} />
        <h3 id="pqc-saas" className={`${H} scroll-mt-24`}>Post-quantum readiness for a SaaS provider</h3>
        <p className={P}>Customers, especially banks, now ask SaaS vendors about their post-quantum plans. The main near-term risk is &quot;harvest now, decrypt later&quot;: traffic recorded today could be decrypted once a large quantum computer exists, so key exchange protecting long-lived data comes first.</p>
        <h3 className={H}>Flow 1: how an encrypted connection works, and where quantum attacks hit</h3>
        <PqcFlow steps={[
          ['1. Agree a secret key', 'Client and server create a shared session key. Today: RSA or elliptic-curve (ECDHE) key exchange.', 'At risk: Shor\'s algorithm breaks RSA and ECC, so recorded traffic could be decrypted later.', 'Fix: hybrid key exchange, ECDHE plus ML-KEM (for example X25519MLKEM768) in TLS 1.3.', 'red'],
          ['2. Prove who the server is', 'The server signs with its certificate key (RSA or ECDSA) so the client knows it is genuine.', 'At risk: Shor\'s algorithm could forge signatures once a large quantum computer exists.', 'Fix: plan for ML-DSA certificates as certificate authorities, browsers and libraries support them.', 'amber'],
          ['3. Encrypt the data', 'The shared key feeds AES-256-GCM, which encrypts every message and stored record.', 'Safe: Grover\'s algorithm only halves AES-256 to about 128-bit strength, still far beyond reach.', 'Action: keep AES-256, and move any AES-128 used for long-term secrets to AES-256.', 'green'],
        ]} />
        <h3 className={H}>Why ML-KEM is not &quot;more secure than AES-256&quot;</h3>
        <p className={P}>They do different jobs, so one does not replace the other. ML-KEM safely delivers the key; AES-256 uses that key to lock the data. A quantum-safe system needs both: if the key delivery (RSA or ECDH) is broken, the attacker gets the AES key and the strength of AES-256 no longer matters.</p>
        <div className="overflow-x-auto my-2 rounded border border-gray-200 dark:border-gray-700">
          <table className="w-full text-sm" style={{ minWidth: 560 }}>
            <thead className="bg-gray-50 dark:bg-gray-900/40"><tr>{['', 'AES-256 (symmetric)', 'RSA and ECC (today\'s public key)', 'ML-KEM and ML-DSA (post-quantum)'].map((h) => <th key={h} className="text-left p-2 font-semibold text-gray-900 dark:text-white">{h}</th>)}</tr></thead>
            <tbody>{[
              ['Job', 'Encrypts the data itself', 'Key exchange and signatures', 'Key exchange (ML-KEM) and signatures (ML-DSA)'],
              ['Quantum attack', 'Grover: halves effective strength', 'Shor: breaks it completely', 'No known efficient quantum attack'],
              ['Status', 'Approved; required in NSA CNSA 2.0', 'NIST plans deprecation after 2030, disallowed by 2035', 'NIST standards FIPS 203 and 204 (2024)'],
              ['Action', 'Keep', 'Replace or wrap in hybrid', 'Adopt, starting with TLS key exchange'],
            ].map((r) => <tr key={r[0]} className="border-t border-gray-100 dark:border-gray-700 align-top">{r.map((c, i) => <td key={i} className={`p-2 ${i === 0 ? 'font-semibold text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <h3 className={H}>Flow 2: post-quantum roadmap for a SaaS provider</h3>
        <PqcSteps steps={[
          'Build a crypto inventory: TLS endpoints, VPNs, certificates, code and JWT signing keys, KMS and HSM key hierarchies, SDKs.',
          'Prioritise data that must stay secret for 10 or more years, and internet-facing traffic.',
          'Enable hybrid post-quantum key exchange on load balancers, CDN and API gateways as providers support it.',
          'Confirm data at rest stays on AES-256-GCM and check how KMS or HSM wraps keys.',
          'Collect PQC roadmaps from cloud, CDN, KMS, HSM and SDK vendors.',
          'Build crypto agility: central libraries and configuration so algorithms change without rewrites.',
          'Plan certificate and signing migration to ML-DSA in line with NIST IR 8547.',
          'Keep evidence: inventory, policy naming approved algorithms, roadmap with dates, TLS scan results.',
        ]} />
        <h3 className={H}>How to answer a customer PQC question</h3>
        <PqcSteps steps={[
          'Current position: AES-256 at rest, TLS 1.2 minimum and TLS 1.3 preferred, and where hybrid key exchange is already on.',
          'Show the crypto inventory and roadmap with dates aligned to NIST IR 8547.',
          'Name dependencies (cloud, CDN, KMS) and their published PQC status.',
          'Do not claim to be fully quantum safe until key exchange and signatures have moved.',
        ]} />
        <GrcAngle>ISO 27001:2022 A.8.24 (use of cryptography) and A.5.9 (inventory of assets, here the crypto inventory); SOC 2 CC6.1 and CC6.7. Evidence: crypto inventory, cryptography policy naming approved algorithms, migration roadmap.</GrcAngle>
      </Sec>

      <Sec {...S['mst-ot']}>
        <p className={P}>Operational technology (OT) and industrial control systems (ICS), such as SCADA, PLCs and HMIs, run physical processes in plants, utilities and logistics. Safety and availability come first, equipment lasts decades, and many devices cannot be patched or scanned like IT systems.</p>
        <Cards items={[
          ['Segmentation', 'Separate IT and OT with an industrial DMZ, following the Purdue model levels; allow only named flows.'],
          ['Asset visibility', 'Use passive monitoring to inventory devices and protocols without disrupting them.'],
          ['Secure remote access', 'Vendor access through a jump host with MFA, approval and session recording; no direct internet exposure.'],
          ['Patching with care', 'Patch in maintenance windows after vendor approval; use compensating controls where patching is not possible.'],
          ['Safety and incident plans', 'Incident response plans that include engineers and safety teams, and manual fallback procedures.'],
          ['Standards', 'IEC 62443 (industrial automation security) and NIST SP 800-82 (guide to OT security).'],
        ]} />
        <GrcAngle>ISO 27001:2022 A.8.20 to A.8.22 (network security and segregation), A.8.8 (vulnerabilities), A.5.21 (supply chain); IEC 62443 for OT-specific requirements. Evidence: OT asset inventory, zone and conduit diagram, remote access logs.</GrcAngle>
      </Sec>

      <Sec {...S['mst-autonomous']}>
        <p className={P}>Autonomous systems, such as self-driving vehicles, drones, delivery robots and warehouse robots, sense their environment and act without a human in the loop. A cyberattack can become a physical safety incident.</p>
        <Cards items={[
          ['Sensor spoofing', 'Fake GPS signals, blinded cameras or adversarial patches that fool vision models.'],
          ['Command and control hijack', 'Taking over the radio or network link that sends missions or overrides.'],
          ['Tampered software updates', 'Malicious over-the-air updates; require signed updates and secure boot.'],
          ['Fail-safe behaviour', 'Safe stop or return home when sensors disagree or connectivity is lost.'],
          ['Fleet monitoring', 'Central logging and anomaly detection across the fleet.'],
          ['Standards and law', 'ISO/SAE 21434 and UN Regulations 155 and 156 for vehicle cybersecurity and software updates; the EU AI Act treats AI safety components in regulated products as high risk.'],
        ]} />
        <p className={P}>Agentic AI software agents are covered in <Link className="ui-link" to="/ai-governance">AI Governance</Link>.</p>
        <GrcAngle>ISO 27001:2022 A.8.25 to A.8.29 (secure development and testing), A.8.32 (change management for updates), A.5.24 (incident planning); add safety risk to the risk assessment alongside security risk.</GrcAngle>
      </Sec>

      <Sec {...S['mst-cnapp']}>
        <p className={P}>A cloud-native application protection platform (CNAPP) combines several cloud security tools into one platform that covers code, cloud configuration and running workloads.</p>
        <Cards items={[
          ['CSPM', 'Cloud security posture management: finds misconfigurations against benchmarks such as CIS.'],
          ['CWPP', 'Cloud workload protection: protects VMs, containers and serverless at runtime.'],
          ['CIEM', 'Cloud infrastructure entitlement management: finds excessive cloud permissions.'],
          ['IaC and image scanning', 'Checks Terraform, templates and container images before deployment.'],
          ['KSPM and DSPM', 'Kubernetes posture and data security posture: where sensitive data sits in the cloud.'],
          ['Attack path analysis', 'Links findings, for example a public VM with a critical vulnerability and an admin role, to rank what matters.'],
        ]} />
        <GrcAngle>ISO 27001:2022 A.5.23 (cloud services), A.8.9 (configuration management), A.8.8 (vulnerabilities), A.8.2 (privileged access); SOC 2 CC6.1, CC7.1 and CC7.2. Evidence: posture score trend, critical findings closed within SLA.</GrcAngle>
      </Sec>

      <Sec {...S['mst-fido']}>
        <p className={P}>FIDO2 is the standard behind passwordless, phishing-resistant sign-in. It has two parts: WebAuthn (a W3C browser standard) and CTAP (how a browser talks to a security key or phone). Passkeys are FIDO credentials that users can sync across their devices.</p>
        <Cards items={[
          ['How it works', 'The device creates a key pair for each site. The private key never leaves the device; the site stores only the public key and checks a signed challenge.'],
          ['Why it resists phishing', 'The credential is bound to the real website address, so a look-alike site cannot use it.'],
          ['Synced vs device-bound', 'Synced passkeys are easier for users; device-bound security keys give the highest assurance for admins.'],
          ['Weak point', 'Account recovery and fallback methods; if SMS codes remain as a backup, attackers will target them.'],
        ]} />
        <GrcAngle>ISO 27001:2022 A.8.5 (secure authentication), A.5.17 (authentication information); SOC 2 CC6.1. Evidence: share of users and all admins on phishing-resistant MFA, recovery procedure.</GrcAngle>
      </Sec>

      <Sec {...S['mst-adaptive']}>
        <p className={P}>Risk-adaptive access control decides each access request using live risk signals instead of a fixed rule, and can re-check during the session.</p>
        <Cards items={[
          ['Signals', 'Device health, location, impossible travel, unusual time or behaviour, sensitivity of the resource, threat intelligence.'],
          ['Decisions', 'Allow, ask for step-up MFA, limit to read-only, or block.'],
          ['Continuous evaluation', 'Sessions are cut or re-checked when risk changes, for example a password reset or a device falls out of compliance.'],
          ['Tuning', 'Start in report-only mode, review the impact, then enforce; document exceptions.'],
        ]} />
        <p className={P}>It is the policy engine behind zero trust; see the <Link className="ui-link" to="/knowledge?topic=zerotrust">zero trust access models</Link>.</p>
        <GrcAngle>ISO 27001:2022 A.5.15 (access control), A.8.5 (secure authentication), A.8.16 (monitoring); SOC 2 CC6.1 and CC6.6. Evidence: conditional access policies, change history, sign-in risk reports.</GrcAngle>
      </Sec>

      <Sec {...S['mst-soar']}>
        <p className={P}>Security orchestration, automation and response (SOAR) connects security tools and runs playbooks so routine response steps happen in seconds and the same way every time.</p>
        <Cards items={[
          ['Inputs', 'Alerts from the SIEM, EDR, email security and cloud tools.'],
          ['Enrichment', 'Automatically adds context: user, device, reputation of IPs, domains and file hashes.'],
          ['Playbooks', 'Step-by-step logic, for example phishing triage: extract links, check reputation, remove matching emails, block the sender.'],
          ['Actions', 'Isolate a device, disable an account, block an IP, open a ticket; destructive actions wait for human approval.'],
          ['Case management', 'One record of evidence, decisions and timeline for each incident.'],
          ['Metrics', 'Mean time to respond, alerts handled automatically, analyst time saved.'],
        ]} />
        <GrcAngle>ISO 27001:2022 A.5.24 to A.5.26 (incident management), A.8.16 (monitoring); SOC 2 CC7.3 and CC7.4. Evidence: approved playbooks, change control on playbooks, case records.</GrcAngle>
      </Sec>

      <Sec {...S['mst-backups']}>
        <p className={P}>Ransomware groups try to delete or encrypt backups first. Immutable backups cannot be changed or deleted until their retention period ends, and encrypted backups stay unreadable if copied.</p>
        <Cards items={[
          ['3-2-1-1-0', 'Three copies, two media types, one off-site, one immutable or offline, zero errors in restore tests.'],
          ['Immutability', 'Write once, read many storage or object lock in compliance mode, so even an admin cannot delete early.'],
          ['Separation', 'Backups in a separate account or tenant with separate credentials and MFA; production admins cannot delete them.'],
          ['Encryption', 'Encrypt at rest and in transit; keep the keys outside the environment being backed up, with their own backup.'],
          ['Restore testing', 'Regular restores of critical systems, timed against the RTO; a backup that has never been restored is unproven.'],
        ]} />
        <GrcAngle>ISO 27001:2022 A.8.13 (information backup), A.8.24 (cryptography), A.5.30 (ICT readiness for business continuity); SOC 2 A1.2 and A1.3. Evidence: backup configuration showing immutability, restore test records.</GrcAngle>
      </Sec>

      <Sec {...S['mst-ssdf']}>
        <p className={P}>NIST SP 800-218, the Secure Software Development Framework (version 1.1, 2022), lists outcome-based secure development practices in four groups. US federal agencies ask software suppliers to attest to these practices, and NIST SP 800-218A adds practices for AI models.</p>
        <Cards items={[
          ['PO: Prepare the organisation', 'Roles, training, security requirements and secure toolchains.'],
          ['PS: Protect the software', 'Protect code and builds from tampering; keep provenance and signed releases.'],
          ['PW: Produce well-secured software', 'Threat modelling, secure design, code review, testing and secure defaults.'],
          ['RV: Respond to vulnerabilities', 'Receive reports, fix and disclose, and find root causes to prevent repeats.'],
        ]} />
        <GrcAngle>ISO 27001:2022 A.8.25 to A.8.29 (secure development lifecycle, requirements, architecture, coding, testing), A.8.8 (vulnerabilities); SOC 2 CC8.1. Related: <Link className="ui-link" to="/knowledge?topic=bom">SBOM</Link> and <Link className="ui-link" to="/knowledge?topic=cicd">CI/CD pipelines</Link>.</GrcAngle>
      </Sec>

      <Sec {...S['mst-shiftleft']}>
        <p className={P}>Shift-left means moving security checks earlier in development, where fixes are cheaper, instead of finding issues just before or after release.</p>
        <Cards items={[
          ['Design', 'Security requirements and threat modelling for new features.'],
          ['Coding', 'IDE security linting and pre-commit secret scanning.'],
          ['Pull request', 'SAST, dependency (SCA) and IaC scanning, with results shown to the developer.'],
          ['Build', 'Container image scanning, SBOM generation and signed artefacts.'],
          ['Balance', 'Tune rules to avoid alert fatigue, block only on high-confidence findings, and keep runtime protection: shift left does not replace monitoring in production.'],
        ]} cols="sm:grid-cols-2 lg:grid-cols-3" />
        <GrcAngle>ISO 27001:2022 A.8.25 (secure development lifecycle), A.8.28 (secure coding), A.8.29 (security testing); SOC 2 CC8.1. Evidence: pipeline configuration, scan results on merged changes, exception approvals.</GrcAngle>
      </Sec>

      <Sec {...S['mst-memory']}>
        <p className={P}>Memory-safety bugs, such as buffer overflows and use-after-free, let attackers run code or crash systems. Microsoft and Google have each reported that about 70% of their serious security vulnerabilities were memory-safety issues in C and C++ code.</p>
        <Cards items={[
          ['Memory-safe languages', 'Rust, Go, Java, C#, Swift and Python manage memory for the developer and remove most of these bug classes.'],
          ['Government guidance', 'CISA, NSA and partner agencies urge software makers to publish a memory-safety roadmap and to use memory-safe languages for new code.'],
          ['Practical path', 'Write new components in a memory-safe language, rewrite the riskiest parsing and network code first, and harden remaining C and C++ with compiler protections, fuzzing and sanitizers.'],
        ]} cols="sm:grid-cols-3" />
        <GrcAngle>ISO 27001:2022 A.8.28 (secure coding) and A.8.27 (secure architecture); a language choice can be recorded as a secure coding standard. Evidence: approved languages list, roadmap, fuzzing results.</GrcAngle>
      </Sec>
      <Sec {...S['mst-pets']}>
        <p className={P}>Encryption at rest (AES, transparent database encryption) and in transit (TLS) is standard, and keys sit in HSMs or secrets vaults. The gap is data in use: to search, match or analyse personal data, most systems decrypt it in memory, where an insider, a compromised server or a cloud operator could see it. Privacy-enhancing technologies (PETs) close that gap.</p>
        <h3 className={H}>Two broad approaches</h3>
        <Cards items={[
          ['Hardware: confidential computing', 'Processing runs inside a trusted execution environment (TEE), a protected area of the CPU that even the host or cloud operator cannot read. Offered by the major cloud providers.'],
          ['Software: cryptographic PETs', 'The data stays encrypted or split while it is processed, so plain values are never exposed to the system doing the work.'],
        ]} />
        <h3 className={H}>Common techniques</h3>
        <Cards items={[
          ['Tokenisation', 'Replace an identifier such as a PAN or account number with a token; the real value is kept in a separate vault.'],
          ['Format-preserving encryption (FPE)', 'Encrypts a value but keeps its format, such as 16 digits, so legacy systems and validations still work.'],
          ['Searchable encryption', 'Lets a system search or match on encrypted values, including fuzzy matching in some products, without decrypting them.'],
          ['Fully homomorphic encryption (FHE)', 'Allows calculations on encrypted data; the result is decrypted only by the key holder. Powerful but still slow for many workloads.'],
          ['Secure multi-party computation (SMPC)', 'Several parties compute a joint result, for example fraud matching across banks, without revealing their inputs to each other.'],
          ['Differential privacy', 'Adds calibrated noise to statistics so individuals cannot be singled out from published results.'],
        ]} cols="sm:grid-cols-3" />
        <h3 className={H}>Where it helps</h3>
        <Ul items={[
          'Banks, NBFCs, insurers and telecoms matching customer records for KYC, de-duplication or fraud without exposing full identifiers.',
          'Sharing data with analytics teams or partners while keeping identifiers hidden.',
          'Reducing what counts as exposed personal data if a system is breached, which supports the security safeguards duty under DPDPA Section 8(5) and Rule 6, and GDPR Article 32.',
        ]} />
        <h3 className={H}>What to check before buying</h3>
        <Ul items={[
          'Which data states it really protects: at rest, in transit and in use.',
          'Whether claims rest on standard, reviewed algorithms or on proprietary cryptography with no independent review.',
          'Who holds the keys, and whether the vendor can ever see plain data.',
          'Performance on your real volumes, and what happens to search accuracy.',
          'Whether tokens or encrypted values count as personal data under the laws that apply. Usually they still do if re-identification is possible.',
        ]} />
        <GrcAngle>ISO 27001:2022 A.8.24 (use of cryptography), A.8.11 (data masking) and A.5.34 (privacy and PII protection); ISO 27701 PII controls; SOC 2 CC6.1 and C1.1. Evidence: data flow diagrams showing where data is decrypted, key management records, and the vendor&apos;s cryptographic review or certification.</GrcAngle>
      </Sec>
    </div>
  );
}
