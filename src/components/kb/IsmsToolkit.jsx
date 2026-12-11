// ISMS toolkit: a scoping questionnaire that drafts Annex A applicability, a nonconformity and CAPA register,
// and an internal audit report builder. Runs in the browser only; nothing is sent anywhere.
// Suggestions are a starting point. The organisation decides applicability through its risk assessment (Clause 6.1.3).
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ANNEX_A_CONTROLS } from '../../data/iso27001AnnexA.js';

const CARD = 'rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 mb-6 scroll-mt-24';
const P = 'text-sm leading-relaxed text-gray-700 dark:text-gray-300';
const H3 = 'mt-4 mb-2 font-semibold text-gray-900 dark:text-white';
const TH = 'p-2 text-left font-semibold text-gray-900 dark:text-white align-top bg-gray-50 dark:bg-gray-900';
const TD = 'p-2 align-top text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700';
const INPUT = 'w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-gray-100 px-2 py-1';
const BTN = 'rounded-md border border-gray-300 dark:border-gray-600 px-3 py-1.5 text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700';

const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } };
const csvCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
function downloadCsv(name, head, rows) {
  const body = [head, ...rows].map((r) => r.map(csvCell).join(',')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([body], { type: 'text/csv' }));
  a.download = name; a.click(); URL.revokeObjectURL(a.href);
}

/* ---------- 1. Scoping questionnaire ---------- */
const QUESTIONS = [
  ['office', 'Do you operate physical offices or premises that you control?'],
  ['datacentre', 'Do you run your own servers or data centre (not only cloud)?'],
  ['dev', 'Do you build software in-house?'],
  ['outsourcedDev', 'Do you outsource any software development?'],
  ['cloud', 'Do you use cloud services (IaaS, PaaS or SaaS)?'],
  ['remote', 'Do staff work remotely?'],
  ['pii', 'Do you process personal data?'],
];
const RULES = [
  { when: (a) => a.office === 'no', ids: ['A.7.1', 'A.7.2', 'A.7.3', 'A.7.4', 'A.7.5', 'A.7.6'], status: 'Review: possibly not applicable', why: 'No premises under your control. If you use a shared or co-working space, many of these still apply in part; otherwise justify the exclusion and rely on the provider.' },
  { when: (a) => a.datacentre === 'no', ids: ['A.7.11', 'A.7.12', 'A.7.13'], status: 'Review: provider responsibility', why: 'No own servers. Usually met by your cloud provider; record the provider\'s assurance (for example its SOC 2 or ISO 27001 report) as the justification.' },
  { when: (a) => a.dev === 'no', ids: ['A.8.25', 'A.8.26', 'A.8.27', 'A.8.28', 'A.8.29', 'A.8.31', 'A.8.33'], status: 'Review: possibly not applicable', why: 'No in-house development. Keep A.8.26 if you configure or integrate applications, and keep A.8.32 change management in any case.' },
  { when: (a) => a.outsourcedDev === 'no', ids: ['A.8.30'], status: 'Review: possibly not applicable', why: 'No outsourced development. Re-check if contractors write code or scripts for you.' },
  { when: (a) => a.cloud === 'yes', ids: ['A.5.23'], status: 'Applicable', why: 'Cloud services are in use, so information security for cloud services applies.' },
  { when: (a) => a.remote === 'yes', ids: ['A.6.7', 'A.7.9'], status: 'Applicable', why: 'Remote working and assets used off-premises are in scope.' },
  { when: (a) => a.pii === 'yes', ids: ['A.5.34'], status: 'Applicable', why: 'Personal data is processed. Also consider ISO 27701 and the privacy laws that apply.' },
];

function ScopingQuestionnaire() {
  const [ans, setAns] = useState(() => load('isms-toolkit-scoping', {}));
  useEffect(() => save('isms-toolkit-scoping', ans), [ans]);
  const done = QUESTIONS.every(([k]) => ans[k]);
  const rows = useMemo(() => {
    const out = {};
    RULES.forEach((r) => { if (r.when(ans)) r.ids.forEach((id) => { out[id] = { status: r.status, why: r.why }; }); });
    return ANNEX_A_CONTROLS.map((c) => [c.id, c.title, out[c.id]?.status || 'Applicable (default)', out[c.id]?.why || 'Keep unless your risk assessment shows it is not needed.']);
  }, [ans]);
  const flagged = rows.filter((r) => !r[2].startsWith('Applicable')).length;
  return (
    <section id="isms-scoping" className={CARD}>
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">1. Scoping questionnaire: draft Annex A applicability</h2>
      <p className={P}>Answer seven questions to get a first draft of which of the 93 Annex A controls apply. Every control starts as applicable; the answers only flag the ones that may need a justified exclusion. Your risk assessment makes the final decision, and the result goes into the <Link className="ui-link" to="/iso/27001/li">Statement of Applicability workspace</Link>.</p>
      <div className="mt-3 space-y-2">
        {QUESTIONS.map(([k, q]) => (
          <div key={k} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-gray-200 dark:border-gray-700 p-2">
            <span className="text-sm text-gray-800 dark:text-gray-200">{q}</span>
            <span className="flex gap-1">{['yes', 'no'].map((v) => (
              <button key={v} type="button" aria-pressed={ans[k] === v} onClick={() => setAns({ ...ans, [k]: v })} className={`${BTN} ${ans[k] === v ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900' : ''}`}>{v === 'yes' ? 'Yes' : 'No'}</button>
            ))}</span>
          </div>
        ))}
      </div>
      {done && (
        <>
          <p className={`mt-3 ${P}`}><strong>{flagged}</strong> controls flagged for review; {rows.length - flagged} applicable.</p>
          <div className="mt-2 flex gap-2 flex-wrap">
            <button type="button" className={BTN} onClick={() => downloadCsv('draft-soa.csv', ['Control', 'Title', 'Draft status', 'Reason'], rows)}>Download draft SoA (CSV)</button>
            <button type="button" className={BTN} onClick={() => setAns({})}>Start again</button>
          </div>
          <div className="mt-3 overflow-x-auto max-h-96 overflow-y-auto" tabIndex={0} role="region" aria-label="Draft applicability">
            <table className="w-full text-sm" style={{ minWidth: 700 }}>
              <thead className="sticky top-0"><tr>{['Control', 'Title', 'Draft status', 'Reason'].map((h) => <th key={h} className={TH}>{h}</th>)}</tr></thead>
              <tbody>{rows.filter((r) => r[2] !== 'Applicable (default)').map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${TD} ${i === 0 ? 'font-mono whitespace-nowrap' : ''}`}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">The table shows only controls the answers affected; the CSV includes all 93.</p>
        </>
      )}
    </section>
  );
}

/* ---------- 2. NC and CAPA register ---------- */
const TYPES = { Major: 30, Minor: 90, OFI: 180 };
const BLANK = { source: 'Internal audit', type: 'Minor', ref: '', finding: '', rootCause: '', correction: '', action: '', owner: '', raised: '', due: '', status: 'Open', verifiedBy: '', verifiedOn: '' };
const addDays = (d, n) => { if (!d) return ''; const x = new Date(d); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
const today = () => new Date().toISOString().slice(0, 10);

function CapaRegister({ items, setItems }) {
  const [f, setF] = useState({ ...BLANK, raised: today(), due: addDays(today(), TYPES.Minor) });
  const set = (k, v) => setF((p) => ({ ...p, [k]: v, ...(k === 'type' || k === 'raised' ? { due: addDays(k === 'raised' ? v : p.raised, TYPES[k === 'type' ? v : p.type]) } : {}) }));
  const add = () => { if (!f.finding.trim()) return; setItems([...items, { ...f, id: `NC-${String(items.length + 1).padStart(3, '0')}` }]); setF({ ...BLANK, raised: today(), due: addDays(today(), TYPES.Minor) }); };
  const update = (i, k, v) => setItems(items.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const overdue = (x) => x.status !== 'Closed' && x.due && x.due < today();
  const field = (k, label, type = 'text') => (
    <label className="text-xs text-gray-600 dark:text-gray-400">{label}<input type={type} className={INPUT} value={f[k]} onChange={(e) => set(k, e.target.value)} /></label>
  );
  return (
    <section id="isms-capa" className={CARD}>
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">2. Nonconformity and CAPA register</h2>
      <p className={P}>Log major and minor nonconformities and opportunities for improvement (OFIs), with root cause, correction, corrective action, owner and due date. The due date defaults to {TYPES.Major} days for a major, {TYPES.Minor} for a minor and {TYPES.OFI} for an OFI; these are suggested internal targets, so set your own and follow your certification body&apos;s deadlines for external findings. A finding closes only after someone other than the owner verifies the action worked. Entries stay in this browser only; download the CSV to keep a record.</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        <label className="text-xs text-gray-600 dark:text-gray-400">Source<select className={INPUT} value={f.source} onChange={(e) => set('source', e.target.value)}>{['Internal audit', 'External audit', 'Incident', 'Management review', 'Self-identified'].map((o) => <option key={o}>{o}</option>)}</select></label>
        <label className="text-xs text-gray-600 dark:text-gray-400">Type<select className={INPUT} value={f.type} onChange={(e) => set('type', e.target.value)}>{Object.keys(TYPES).map((o) => <option key={o}>{o}</option>)}</select></label>
        {field('ref', 'Clause or control (e.g. 9.2, A.5.15)')}
        <label className="text-xs text-gray-600 dark:text-gray-400 sm:col-span-2 lg:col-span-3">Finding<textarea className={INPUT} rows={2} value={f.finding} onChange={(e) => set('finding', e.target.value)} /></label>
        {field('rootCause', 'Root cause (5 whys result)')}
        {field('correction', 'Correction (immediate fix)')}
        {field('action', 'Corrective action (prevents recurrence)')}
        {field('owner', 'Owner')}
        {field('raised', 'Raised on', 'date')}
        {field('due', 'Due by', 'date')}
      </div>
      <button type="button" className={`${BTN} mt-3`} onClick={add}>Add finding</button>
      {items.length > 0 && (
        <>
          <div className="mt-3 flex flex-wrap gap-2 text-sm text-gray-700 dark:text-gray-300">
            {Object.keys(TYPES).map((t) => <span key={t} className="rounded-full border border-gray-300 dark:border-gray-600 px-2 py-0.5">{t}: {items.filter((x) => x.type === t).length}</span>)}
            <span className="rounded-full border border-red-300 dark:border-red-700 px-2 py-0.5 text-red-700 dark:text-red-300">Overdue: {items.filter(overdue).length}</span>
          </div>
          <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-label="CAPA register">
            <table className="w-full text-sm" style={{ minWidth: 1100 }}>
              <thead><tr>{['ID', 'Type', 'Source', 'Ref', 'Finding', 'Root cause', 'Corrective action', 'Owner', 'Due', 'Status', 'Verified by', 'Verified on'].map((h) => <th key={h} className={TH}>{h}</th>)}</tr></thead>
              <tbody>{items.map((x, i) => (
                <tr key={x.id} className={overdue(x) ? 'bg-red-50 dark:bg-red-900/20' : ''}>
                  <td className={`${TD} font-mono`}>{x.id}</td><td className={TD}>{x.type}</td><td className={TD}>{x.source}</td><td className={TD}>{x.ref}</td><td className={TD}>{x.finding}</td><td className={TD}>{x.rootCause}</td><td className={TD}>{x.action}</td><td className={TD}>{x.owner}</td><td className={`${TD} whitespace-nowrap`}>{x.due}{overdue(x) ? ' (overdue)' : ''}</td>
                  <td className={TD}><select aria-label={`Status ${x.id}`} className={INPUT} value={x.status} onChange={(e) => update(i, 'status', e.target.value)}>{['Open', 'In progress', 'Awaiting verification', 'Closed'].map((o) => <option key={o} disabled={o === 'Closed' && (!x.verifiedBy || x.verifiedBy === x.owner)}>{o}</option>)}</select></td>
                  <td className={TD}><input aria-label={`Verified by ${x.id}`} className={INPUT} value={x.verifiedBy} onChange={(e) => update(i, 'verifiedBy', e.target.value)} /></td>
                  <td className={TD}><input aria-label={`Verified on ${x.id}`} type="date" className={INPUT} value={x.verifiedOn} onChange={(e) => update(i, 'verifiedOn', e.target.value)} /></td>
                </tr>))}</tbody>
            </table>
          </div>
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">"Closed" becomes available once a verifier other than the owner is entered.</p>
          <div className="mt-2 flex gap-2 flex-wrap">
            <button type="button" className={BTN} onClick={() => downloadCsv('capa-register.csv', ['ID', 'Type', 'Source', 'Ref', 'Finding', 'Root cause', 'Correction', 'Corrective action', 'Owner', 'Raised', 'Due', 'Status', 'Verified by', 'Verified on'], items.map((x) => [x.id, x.type, x.source, x.ref, x.finding, x.rootCause, x.correction, x.action, x.owner, x.raised, x.due, x.status, x.verifiedBy, x.verifiedOn]))}>Download register (CSV)</button>
            <button type="button" className={BTN} onClick={() => setItems([])}>Clear register</button>
          </div>
        </>
      )}
      <h3 className={H3}>Escalation rule of thumb</h3>
      <ul className={`list-disc pl-5 space-y-1 ${P}`}>
        <li>Overdue by up to 2 weeks: reminder to the owner and their manager.</li>
        <li>Overdue by more than 2 weeks, or any overdue major: raise to the ISMS steering group or management review.</li>
        <li>An overdue major from a certification audit puts the certificate at risk, so treat it as a top risk until closed.</li>
      </ul>
    </section>
  );
}

/* ---------- 3. Internal audit report builder ---------- */
const RPT_FIELDS = [
  ['org', 'Organisation (use a placeholder if sharing)'], ['scope', 'Audit scope'], ['criteria', 'Audit criteria (e.g. ISO/IEC 27001:2022 Clauses 4 to 10 and the SoA)'],
  ['dates', 'Audit dates'], ['auditors', 'Audit team (independent of the areas audited)'], ['auditees', 'Areas and functions audited'],
  ['summary', 'Summary of what was examined (sampling, interviews, records)'], ['strengths', 'Strengths observed'], ['conclusion', 'Conclusion on ISMS effectiveness'],
];
function AuditReport({ items }) {
  const [r, setR] = useState(() => load('isms-toolkit-report', {}));
  useEffect(() => save('isms-toolkit-report', r), [r]);
  const counts = Object.keys(TYPES).map((t) => `${t}: ${items.filter((x) => x.type === t && x.source === 'Internal audit').length}`).join(', ');
  const findings = items.filter((x) => x.source === 'Internal audit').map((x) => `- ${x.id} (${x.type}, ${x.ref || 'no ref'}): ${x.finding} Owner: ${x.owner || 'TBC'}. Due: ${x.due}.`).join('\n') || '- None logged in the register.';
  const text = `INTERNAL AUDIT REPORT

Organisation: ${r.org || '[organisation]'}
Scope: ${r.scope || '[scope]'}
Criteria: ${r.criteria || '[criteria]'}
Dates: ${r.dates || '[dates]'}
Audit team: ${r.auditors || '[auditors]'}
Areas audited: ${r.auditees || '[areas]'}

1. Summary of the audit
${r.summary || '[summary]'}

2. Strengths
${r.strengths || '[strengths]'}

3. Findings (${counts})
${findings}

4. Conclusion
${r.conclusion || '[conclusion]'}

5. Follow-up
Corrective actions are tracked in the CAPA register and reported to management review (Clause 9.3). Closure is verified by someone other than the action owner.

Report prepared under Clause 9.2. Distribution: top management, ISMS owner, auditees.`;
  const [copied, setCopied] = useState(false);
  const copy = () => { try { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* clipboard unavailable */ } };
  return (
    <section id="isms-audit-report" className={CARD}>
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">3. Internal audit report builder</h2>
      <p className={P}>Fill in the fields; findings logged as "Internal audit" in the register above are pulled in automatically. Copy the result into your report template. A fuller layout is the Internal Audit Report template in the <Link className="ui-link" to="/knowledge?topic=it-audit">IT Audit Toolkit</Link>.</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {RPT_FIELDS.map(([k, l]) => <label key={k} className={`text-xs text-gray-600 dark:text-gray-400 ${['summary', 'strengths', 'conclusion'].includes(k) ? 'sm:col-span-2' : ''}`}>{l}<textarea rows={['summary', 'strengths', 'conclusion'].includes(k) ? 3 : 1} className={INPUT} value={r[k] || ''} onChange={(e) => setR({ ...r, [k]: e.target.value })} /></label>)}
      </div>
      <div className="mt-3 rounded-lg border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 px-3 py-2">
          <p className="text-sm font-semibold text-gray-900 dark:text-white">Report preview</p>
          <button type="button" onClick={copy} className="text-xs font-semibold underline text-gray-700 dark:text-gray-300">{copied ? 'Copied' : 'Copy'}</button>
        </div>
        <pre className="whitespace-pre-wrap break-words p-3 text-xs font-mono text-gray-800 dark:text-gray-200">{text}</pre>
      </div>
    </section>
  );
}

/* ---------- 4. External audit pack ---------- */
const PACK = [
  ['Statement of Applicability', 'Current version, approved and dated, with justification for every inclusion and exclusion.'],
  ['Risk assessment and treatment plan', 'Latest assessment, treatment decisions and risk owner approvals of residual risk.'],
  ['Internal audit report', 'Covering the whole ISMS over the cycle, by auditors independent of the areas audited.'],
  ['Management review minutes', 'Showing all Clause 9.3 inputs and the decisions taken.'],
  ['Nonconformity and CAPA register', 'With root causes, actions and verified closure for each finding.'],
  ['Evidence index', 'A list of evidence per control with dates, so the auditor can sample without asking for everything. Share read-only and time-limited, and keep originals unchanged.'],
];

export default function IsmsToolkit() {
  const [items, setItemsState] = useState(() => load('isms-toolkit-capa', []));
  const setItems = (v) => { setItemsState(v); save('isms-toolkit-capa', v); };
  return (
    <div>
      <section id="isms-toolkit" className={CARD}>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">ISO 27001 ISMS Toolkit</h2>
        <p className={P}>Three working tools for running an ISMS: a scoping questionnaire that drafts Annex A applicability, a nonconformity and CAPA register, and an internal audit report builder, plus the pack to prepare for a certification body. Everything runs in your browser; nothing is uploaded. Saved entries stay in this browser only, so download what you need to keep.</p>
      </section>
      <ScopingQuestionnaire />
      <CapaRegister items={items} setItems={setItems} />
      <AuditReport items={items} />
      <section id="isms-cb-pack" className={CARD}>
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">4. Preparing the certification body audit pack</h2>
        <p className={P}>What external auditors usually ask to see first, so you can give them a read-only pack instead of live access to your systems.</p>
        <div className="mt-2 overflow-x-auto"><table className="w-full text-sm" style={{ minWidth: 560 }}><thead><tr><th className={TH}>Item</th><th className={TH}>What good looks like</th></tr></thead>
          <tbody>{PACK.map(([a, b]) => <tr key={a}><td className={`${TD} font-medium text-gray-900 dark:text-white`}>{a}</td><td className={TD}>{b}</td></tr>)}</tbody></table></div>
        <p className={`mt-2 ${P}`}>Related: <Link className="ui-link" to="/knowledge?topic=control-evidence-catalog">Control Evidence Catalog</Link> for evidence timing per control, and Finding Classification for how auditors grade findings.</p>
      </section>
    </div>
  );
}
