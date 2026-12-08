// Control evidence catalog: SOC 2, HIPAA and ISO 27001 controls with category, test type, evidence timing,
// framework overlap, and common nonconformities with the fix for each.
import { useMemo, useState } from 'react';
import DATA from '../../data/controlEvidenceCatalog.json';

const FWS = ['SOC 2', 'HIPAA', 'ISO 27001'];
const timing = (c) => c.w || (c.t === 'Automated' ? 'Continuous (automated)' : 'Not specified');
const CARD = 'rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 mb-6 scroll-mt-24';
const P = 'text-sm text-gray-700 dark:text-gray-300';
const th = 'p-2 text-left font-semibold text-gray-900 dark:text-white align-top bg-gray-50 dark:bg-gray-900';
const td = 'p-2 align-top text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700';
const sel = 'rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-gray-100 px-2 py-1';

const TIMING_HELP = [
  ['Continuous (automated)', 'A connected tool tests the control all the time. A failure means a live resource is out of policy, for example an unencrypted laptop. Fix the resource, not the paperwork.'],
  ['Anytime', 'Upload the document whenever it is ready, for example a policy, charter or network diagram. Keep it current and re-upload when it changes.'],
  ['During observation window', 'Evidence must come from inside the audit period, for example quarterly access reviews or board minutes. Evidence dated outside the window does not count, so collect it on schedule.'],
  ['Not time-bound', 'Shown as not applicable to timing in the source tracker: a standing document or record with no fixed collection date.'],
  ['Not specified', 'Timing was not recorded. Treat as Anytime unless the auditor asks for period evidence.'],
];

export default function ControlEvidenceCatalog({ lockFw = null }) {
  const [fwState, setFw] = useState('All');
  const fw = lockFw || fwState;
  const [cat, setCat] = useState('All');
  const [type, setType] = useState('All');
  const [when, setWhen] = useState('All');
  const [overlap, setOverlap] = useState('All');
  const [q, setQ] = useState('');
  const cats = useMemo(() => ['All', ...Array.from(new Set(DATA.controls.map((c) => c.c))).sort()], []);
  const rows = DATA.controls.filter((c) => (fw === 'All' || c.f.includes(fw))
    && (cat === 'All' || c.c === cat) && (type === 'All' || c.t === type)
    && (when === 'All' || timing(c) === when)
    && (overlap === 'All' || (overlap === 'All three' ? c.f.length === 3 : overlap === 'Shared' ? c.f.length > 1 : c.f.length === 1))
    && (!q || c.n.toLowerCase().includes(q.toLowerCase())));
  const ncs = DATA.nc.filter((n) => (fw === 'All' || n.f.includes(fw)) && (!q || n.n.toLowerCase().includes(q.toLowerCase())));
  const tally = (key) => { const o = {}; rows.forEach((c) => { const k = key(c); o[k] = (o[k] || 0) + 1; }); return Object.entries(o); };
  const count = (f) => DATA.controls.filter((c) => c.f.includes(f)).length;

  return (
    <div>
      {!lockFw && (<section className={CARD} id="control-evidence-catalog">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Control Evidence Catalog</h2>
        <p className={P}>{DATA.controls.length} unique controls from compliance automation platforms, deduplicated across SOC 2 ({count('SOC 2')}), HIPAA ({count('HIPAA')}) and ISO 27001:2022 ({count('ISO 27001')}). For each control: its category, whether it is an automated test or a document you upload, when the evidence has to be collected, and which frameworks share it so you only work it once. Below the catalog are the most common nonconformities and how to fix each.</p>
        <h3 className="mt-3 mb-1 font-semibold text-gray-900 dark:text-white">Test types</h3>
        <ul className={`list-disc pl-5 space-y-1 ${P}`}>
          <li><strong>Automated test:</strong> the platform checks a connected system (cloud, identity provider, laptops, code repository). It fails when any resource is out of policy.</li>
          <li><strong>Document requirement:</strong> someone uploads a document, screenshot, link or export. It fails when the evidence is missing, out of date or does not show what the control asks for.</li>
        </ul>
        <h3 className="mt-3 mb-1 font-semibold text-gray-900 dark:text-white">Evidence timing</h3>
        <div className="overflow-x-auto"><table className="w-full text-sm" style={{ minWidth: 560 }}><thead><tr><th className={th}>Timing</th><th className={th}>What it means</th></tr></thead>
          <tbody>{TIMING_HELP.map(([a, b]) => <tr key={a}><td className={`${td} font-medium text-gray-900 dark:text-white whitespace-nowrap`}>{a}</td><td className={td}>{b}</td></tr>)}</tbody></table></div>
      </section>)}

      <section className={CARD} id="cec-catalog">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{lockFw ? `${lockFw} controls` : 'Catalog'}</h2>
        <div className="flex flex-wrap gap-2 mb-3">
          <input aria-label="Search controls" className={`${sel} flex-1 min-w-[10rem]`} placeholder="Search controls" value={q} onChange={(e) => setQ(e.target.value)} />
          {!lockFw && <select aria-label="Framework" className={sel} value={fw} onChange={(e) => setFw(e.target.value)}>{['All', ...FWS].map((x) => <option key={x}>{x}</option>)}</select>}
          <select aria-label="Category" className={sel} value={cat} onChange={(e) => setCat(e.target.value)}>{cats.map((x) => <option key={x}>{x}</option>)}</select>
          <select aria-label="Type" className={sel} value={type} onChange={(e) => setType(e.target.value)}>{['All', 'Automated', 'Document'].map((x) => <option key={x}>{x}</option>)}</select>
          <select aria-label="Evidence timing" className={sel} value={when} onChange={(e) => setWhen(e.target.value)}>{['All', ...TIMING_HELP.map((t) => t[0])].map((x) => <option key={x}>{x}</option>)}</select>
          <select aria-label="Overlap" className={sel} value={overlap} onChange={(e) => setOverlap(e.target.value)}>{['All', 'Shared', 'All three', 'One framework only'].map((x) => <option key={x}>{x}</option>)}</select>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{rows.length} controls shown{lockFw ? ` · ${tally((c) => (c.t === 'Automated' ? 'automated tests' : 'document requirements')).map(([k, v]) => `${v} ${k}`).join(', ')}` : ''}</p>
        <div className="overflow-x-auto max-h-[36rem] overflow-y-auto" tabIndex={0} role="region" aria-label="Control catalog">
          <table className="w-full text-sm" style={{ minWidth: 760 }}>
            <thead className="sticky top-0"><tr>{['Control', 'Category', 'Type', 'Evidence timing', 'Frameworks'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
            <tbody>{rows.map((c) => (
              <tr key={c.n}>
                <td className={`${td} font-medium text-gray-900 dark:text-white`}>{c.n}</td>
                <td className={td}>{c.c}</td>
                <td className={td}>{c.t === 'Automated' ? 'Automated test' : 'Document requirement'}</td>
                <td className={td}>{timing(c)}</td>
                <td className={td}>{c.f.join(', ')}</td>
              </tr>))}</tbody>
          </table>
        </div>
      </section>

      <section className={CARD} id={lockFw ? undefined : 'cec-nonconformities'}>
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{lockFw ? `Common ${lockFw} nonconformities and how to fix them` : 'Common nonconformities and how to fix them'}</h2>
        <p className={P}>Real patterns from readiness work, with client details removed. Most fall into four groups: evidence never uploaded, evidence out of date, a live resource out of policy (laptops, repositories, cloud resources), or an owner who has left. The search and framework filters above also apply here.</p>
        <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-label="Nonconformities">
          <table className="w-full text-sm" style={{ minWidth: 860 }}>
            <thead><tr>{['Control', 'Frameworks', 'What is wrong', 'Action needed'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
            <tbody>{ncs.map((n) => <tr key={n.n}><td className={`${td} font-medium text-gray-900 dark:text-white`}>{n.n}</td><td className={td}>{n.f}</td><td className={td}>{n.what}</td><td className={td}>{n.fix}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

// Framework-page wrapper: the catalog locked to one framework, inside a collapsible card.
export function FrameworkControlEvidence({ framework }) {
  return (
    <div className="max-w-6xl mx-auto px-4">
      <details id="framework-control-evidence" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
        <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">{framework} controls: test type and evidence timing</summary>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">Every {framework} control with its category, whether it is an automated test or a document requirement, when the evidence must be collected, and which other frameworks share it. What the types and timings mean, and the cross-framework view, are in the <a className="ui-link" href="/knowledge?topic=control-evidence-catalog">Control Evidence Catalog</a>.</p>
        <div className="mt-3"><ControlEvidenceCatalog lockFw={framework} /></div>
      </details>
    </div>
  );
}
