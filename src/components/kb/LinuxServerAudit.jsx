// Auditing Linux servers and MySQL databases: what administrators do, what can go wrong, what an auditor checks, and the evidence.
const AREAS = [
  ['Access and SSH', 'Named accounts only; root login over SSH disabled; key-based login; sudo granted by group with logging.', 'sshd_config shows PermitRootLogin no and PasswordAuthentication no; /etc/sudoers and sudoers.d reviewed; list of users with UID 0 (should be only root).', 'ISO 27001 A.8.2, A.8.5; SOC 2 CC6.1'],
  ['File permissions', 'Sensitive files readable only by their owners; shared directories such as /tmp use the sticky bit so users cannot delete each other\'s files; setuid and world-writable files kept to a known, reviewed list.', 'find / -perm -4000 (setuid files) and find / -perm -0002 -type f (world-writable files) compared with the approved baseline; ls -ld /tmp shows the t (sticky) flag; permissions on /etc/shadow and SSH keys.', 'ISO 27001 A.8.3, A.8.9; SOC 2 CC6.1'],
  ['File transfer', 'SCP, SFTP or rsync over SSH only; Telnet and FTP disabled.', 'Listening services (ss -tulpn) show no telnet or ftp; package list.', 'ISO 27001 A.5.14, A.8.20; SOC 2 CC6.7'],
  ['Patching', 'Security updates applied within the agreed window; end-of-life distributions (for example CentOS 7, CentOS 8) replaced or under extended support.', 'Package update history (dnf/yum history, apt history.log); OS version and support status; vulnerability scan results.', 'ISO 27001 A.8.8; SOC 2 CC7.1'],
  ['Hardening baseline', 'Servers built from a hardened image against CIS Benchmarks or the DISA STIG for RHEL; unused services removed; SELinux or AppArmor enforcing.', 'CIS or OpenSCAP scan report; getenforce output; list of listening services (ss -tulpn).', 'ISO 27001 A.8.9; SOC 2 CC7.1'],
  ['Logging', 'auditd and system logs capture logins, sudo use and changes to key files, and are forwarded to a central log platform or SIEM.', 'auditd rules; rsyslog or journald forwarding configuration; sample events in the SIEM.', 'ISO 27001 A.8.15, A.8.16; SOC 2 CC7.2'],
  ['Change management', 'Production changes go through a ticket; configuration managed as code (Ansible, Puppet) where possible.', 'Change tickets matched to server changes; configuration repository history.', 'ISO 27001 A.8.32; SOC 2 CC8.1'],
  ['Production vs staging', 'Separate environments, separate credentials, no real personal data in staging unless masked.', 'Network separation, separate accounts, data masking procedure for staging refreshes.', 'ISO 27001 A.8.31, A.8.33'],
  ['Backups and recovery', 'Regular backups of servers and databases, encrypted, stored separately, with restore tests.', 'Backup job logs; restore test records.', 'ISO 27001 A.8.13; SOC 2 A1.2'],
  ['Data centre physical security', 'Restricted entry to the server room, visitor logs, environmental controls.', 'Access lists and logs, CCTV, maintenance records for power and cooling.', 'ISO 27001 A.7.1 to A.7.4, A.7.11'],
];
const MYSQL = [
  ['Accounts', 'No anonymous users; no remote root; each application has its own account with only the privileges it needs.', 'SELECT user, host FROM mysql.user; SHOW GRANTS for application accounts.'],
  ['Direct data changes', 'Manual UPDATE or DELETE on production data is rare, approved and logged.', 'Change or data-fix tickets matched to audit log entries; who holds write access.'],
  ['Encryption', 'TLS for client connections; encryption at rest where data is sensitive.', 'require_secure_transport setting; tablespace or disk encryption configuration.'],
  ['Audit logging', 'Logins and privileged statements logged and sent to the SIEM.', 'Audit plugin configuration and sample log entries.'],
  ['Patching and version', 'Supported MySQL version, patched on schedule.', 'SELECT VERSION(); vendor support status.'],
];
const th = 'p-2 text-left font-semibold text-gray-900 dark:text-white align-top bg-gray-50 dark:bg-gray-900';
const td = 'p-2 align-top text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700';
const T = ({ head, rows, min }) => (
  <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-label={head.join(', ')}>
    <table className="w-full text-sm" style={{ minWidth: min }}>
      <thead><tr>{head.map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${td} ${i === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

export default function LinuxServerAudit() {
  return (
    <details id="linux-server-audit" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
      <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">Auditing Linux servers and MySQL databases</summary>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">Linux administrators running Red Hat, CentOS, Fedora or Ubuntu servers in a data centre configure and troubleshoot production machines, manage MySQL, and maintain staging environments. This is what an auditor or GRC reviewer checks in that work, and the evidence that answers each question. If you come from a system administration background, this is also how to describe that experience in GRC terms.</p>
      <h3 className="mt-4 font-semibold text-gray-900 dark:text-white">Linux servers</h3>
      <T head={['Area', 'What good looks like', 'Evidence and how to get it', 'Control reference']} rows={AREAS} min={980} />
      <h3 className="mt-4 font-semibold text-gray-900 dark:text-white">MySQL databases</h3>
      <T head={['Area', 'What good looks like', 'Evidence']} rows={MYSQL} min={760} />
      <h3 className="mt-4 mb-1 font-semibold text-gray-900 dark:text-white">Common findings</h3>
      <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">
        <li>Shared root or admin passwords, with no way to tell who made a change.</li>
        <li>Servers on end-of-life CentOS versions with no patch source.</li>
        <li>Developers with write access to the production database, and data fixes made without tickets.</li>
        <li>Staging refreshed with real customer data and weaker access controls.</li>
        <li>Logs kept only on the server itself, so an attacker with root can erase them.</li>
      </ul>
      <p className="mt-3 text-sm text-gray-700 dark:text-gray-300"><strong>Translating sysadmin experience for GRC roles:</strong> "configured and troubleshot RHEL production servers" becomes "operated and evidenced hardening, patching and access controls on production Linux servers"; "updated MySQL data" becomes "performed controlled data changes under change management"; "maintained staging" becomes "maintained environment separation".</p>
    </details>
  );
}
