// Interview Prep "By domain" view. Reads the same question sources as the role view and groups them
// using QUESTION_DOMAINS. No question text is copied here: questions are looked up from their files.
import { QUESTION_DOMAINS } from './interviewDomainMap.js';
import { QUESTIONS as VP_Q, SCENARIOS as VP_S, LAST_ROUND as VP_L } from './vpEngGuide.js';
import { EM_SECTIONS } from './emGrillingGuide.js';
import { GRILL_SECTIONS, GRILL_EXCHANGE } from './grillingTables.js';
import { NOV2026_QUESTIONS } from './nov2026Updates.js';
import { NETWORK_QUESTIONS } from './networkInterview.js';

// [id, name, group, what interviewers test (ITGC only), reference link label, reference link path]
export const INTERVIEW_DOMAINS = [
  ['access', 'Access Management', 'ITGC', 'Whether you can prove only approved people and identities have access: joiners, movers, leavers, access reviews, privileged access and segregation of duties.', 'Persona and Access Governance', '/#access-governance'],
  ['auth', 'Authentication and Passwords', 'ITGC', 'How sign-in is protected and evidenced: password rules, MFA, single sign-on, and how service account credentials and secrets are managed.', 'Password Policies and Authentication', '/#password-policies'],
  ['change', 'Change Management', 'ITGC', 'Whether every production change was requested, approved, tested and deployed by the right people, including emergency changes and pipeline controls.', 'Change Management', '/knowledge?topic=change'],
  ['sdlc', 'Program Development and SDLC', 'ITGC', 'How security is built into development: code review, security testing and release governance.', 'CI/CD Pipelines', '/knowledge?topic=cicd'],
  ['itops', 'IT Operations', 'ITGC', 'Whether systems keep running reliably: backups and restore tests, job scheduling, patching and problem management.', 'Infrastructure Security Review Playbook', '/knowledge?topic=infra-review'],
  ['logging', 'Logging and Monitoring', 'ITGC', 'Whether the right events are logged, kept and actually reviewed, and how alerts turn into action.', 'Security Operations', '/#security-operations'],
  ['network', 'Network Security', 'ITGC', 'Whether you can review firewall rules and ports, test segmentation, and check that network device changes and upgrades were controlled.', 'Network Security', '/knowledge?topic=infranet'],
  ['physical', 'Physical and Environmental Security', 'ITGC', 'How sites, equipment and data centres are protected, and how you would check it on a walkthrough.', 'Awareness and Physical Checks', '/knowledge?topic=awareness'],
  ['itac', 'Application Controls (ITAC)', 'GRC'],
  ['incident', 'Incident Management and Response', 'GRC'],
  ['bcdr', 'Business Continuity and Disaster Recovery', 'GRC'],
  ['tprm', 'Third-Party and Vendor Risk', 'GRC'],
  ['risk', 'Risk Management and Governance', 'GRC'],
  ['privacy', 'Data Protection and Privacy', 'GRC'],
  ['ai', 'AI Governance and AI Security', 'GRC'],
  ['cloud', 'Cloud and Infrastructure Security', 'GRC'],
  ['audit', 'Audit Readiness and Evidence', 'GRC'],
  ['leadership', 'Leadership and Behavioural', 'GRC'],
].map(([id, name, group, test, linkLabel, link]) => ({ id, name, group, test, linkLabel, link }));

export const DOMAIN_NAME = Object.fromEntries(INTERVIEW_DOMAINS.map((d) => [d.id, d.name]));

// Questions outside interview-roles.json, keyed the same way as QUESTION_DOMAINS.
function extraQuestions() {
  const out = [];
  VP_Q.forEach((q, i) => out.push({ key: `vpq:${i}`, q: q.q, a: q.a, set: 'VP Engineering Guide' }));
  VP_S.forEach((r, i) => out.push({ key: `vps:${i}`, q: r[0], a: r[1], set: 'VP Engineering Guide' }));
  VP_L.forEach((r, i) => out.push({ key: `vpl:${i}`, q: r[1], a: r[2], set: 'VP Engineering Guide' }));
  EM_SECTIONS.forEach((s) => s.items.forEach((it, i) => out.push({ key: `em:${s.id}:${i}`, q: it.q, a: it.a, set: 'EM Super-Grilling Guide' })));
  GRILL_SECTIONS.forEach((s) => s.rows.forEach((r, i) => out.push({ key: `gr:${s.id}:${i}`, q: r[1], a: r[2], set: `Grilling drills: ${s.title}` })));
  GRILL_EXCHANGE.forEach((r, i) => out.push({ key: `grx:${i}`, q: r[0], a: r[1], set: 'Grilling drills' }));
  NOV2026_QUESTIONS.forEach((q, i) => out.push({ key: `nov:${i}`, q: q.q, a: q.a, set: 'Current topics' }));
  NETWORK_QUESTIONS.forEach((q, i) => out.push({ key: `net:${i}`, q: q.q, a: q.a, set: 'Network Security' }));
  return out;
}

// Domain names for a role question, for search keywords.
export function domainNamesFor(roleId, index) {
  return (QUESTION_DOMAINS[`role:${roleId}:${index}`] || []).map((d) => DOMAIN_NAME[d]).filter(Boolean);
}

// Builds one pseudo-role per domain: questions (primary) and also (secondary), each tagged with its source set.
export function buildDomainRoles(roles) {
  const all = [];
  (roles || []).forEach((r) => (r.questions || []).forEach((q, i) => all.push({ ...q, key: `role:${r.id}:${i}`, set: r.title })));
  extraQuestions().forEach((q) => all.push(q));
  return INTERVIEW_DOMAINS.map((d) => {
    const questions = [];
    const also = [];
    all.forEach((q) => {
      const m = QUESTION_DOMAINS[q.key];
      if (!m) return;
      if (m[0] === d.id) questions.push(q);
      else if (m.slice(1).includes(d.id)) also.push(q);
    });
    return { id: `domain-${d.id}`, title: d.name, domain: d, questions, also };
  });
}
