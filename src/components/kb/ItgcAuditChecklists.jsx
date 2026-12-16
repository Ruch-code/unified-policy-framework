// ITGC audit checklists by domain with hover detail and Excel export (one domain or all).
import { useMemo, useState } from 'react';
import { ITGC_DOMAINS, ITGC_HEADERS } from '../../data/itgcChecklists.js';
import { downloadXlsx } from '../../utils/xlsxExport.js';

const TXT = 'text-gray-700 dark:text-gray-300';
const BTN = 'px-3 py-1.5 rounded border text-xs font-semibold';

function sheetFor(d) {
  return {
    name: d.name.slice(0, 31).replace(/[\\/?*[\]:]/g, ' '),
    title: `ITGC checklist: ${d.name}`,
    notes: ['Status: use Not started, In progress, Effective, Exception. Notes: record sample size and evidence references.'],
    headers: ITGC_HEADERS,
    rows: d.items.map((r) => [d.name, ...r, '', '']),
  };
}

function Row({ r }) {
  const [open, setOpen] = useState(false);
  const [q, check, why, ev, flag, map] = r;
  return (
    <tr className="border-t border-gray-100 dark:border-gray-700 align-top">
      <td className="p-2">
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} title={`Why it matters: ${why}\nRed flag: ${flag}`}
          className="text-left font-semibold text-gray-900 dark:text-white underline decoration-dotted underline-offset-4 cursor-help">{q}</button>
        {open && <div className="mt-1 text-xs rounded bg-amber-50 dark:bg-amber-900/30 p-2 text-gray-800 dark:text-amber-100"><b>Why it matters:</b> {why}<br /><b>Red flag:</b> {flag}</div>}
      </td>
      <td className={`p-2 ${TXT}`}>{check}</td>
      <td className={`p-2 ${TXT}`}>{ev}</td>
      <td className={`p-2 text-xs ${TXT}`}>{map}</td>
    </tr>
  );
}

export default function ItgcAuditChecklists() {
  const [sel, setSel] = useState(ITGC_DOMAINS[0].id);
  const [term, setTerm] = useState('');
  const domain = ITGC_DOMAINS.find((d) => d.id === sel);
  const rows = useMemo(() => {
    const t = term.trim().toLowerCase();
    if (!t) return domain.items.map((r) => [domain.name, r]);
    return ITGC_DOMAINS.flatMap((d) => d.items.filter((r) => `${d.name} ${r.join(' ')}`.toLowerCase().includes(t)).map((r) => [d.name, r]));
  }, [domain, term]);
  const total = ITGC_DOMAINS.reduce((n, d) => n + d.items.length, 0);

  return (
    <section id="itgc-checklists" className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 mb-6 scroll-mt-24">
      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">ITGC audit checklists</h2>
      <p className={`text-sm ${TXT}`}>{ITGC_DOMAINS.length} areas, {total} checks. Each row gives the question an auditor asks, what to check, and the evidence to request. Hover over a question (or tap it on mobile) to see why it matters and the red flag to look for. Export one area or all areas to Excel, with Status and Notes columns ready for fieldwork.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {ITGC_DOMAINS.map((d) => (
          <button key={d.id} type="button" onClick={() => { setSel(d.id); setTerm(''); }} aria-pressed={sel === d.id && !term}
            className={`${BTN} ${sel === d.id && !term ? 'bg-[#1e293b] text-white border-[#1e293b]' : `border-gray-200 dark:border-gray-700 ${TXT}`}`}>{d.name}</button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <input type="search" value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search all checks" aria-label="Search all checks"
          className="w-full sm:w-64 px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded text-sm bg-white dark:bg-gray-900" />
        <button type="button" onClick={() => downloadXlsx([sheetFor(domain)], `itgc-checklist-${domain.id}`)} className={`${BTN} border-indigo-300 text-indigo-700 dark:text-indigo-300`}>Export {domain.name} (.xlsx)</button>
        <button type="button" onClick={() => downloadXlsx(ITGC_DOMAINS.map(sheetFor), 'itgc-checklists-all-areas')} className={`${BTN} bg-indigo-600 text-white border-indigo-600`}>Export all areas (.xlsx)</button>
      </div>
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{term ? `${rows.length} matching checks across all areas` : `${domain.name}: ${rows.length} checks`}</p>
      <div className="mt-2 overflow-x-auto rounded border border-gray-200 dark:border-gray-700" tabIndex={0} role="region" aria-label="ITGC checklist">
        <table className="w-full text-sm" style={{ minWidth: 820 }}>
          <thead className="bg-gray-50 dark:bg-gray-900/40"><tr>{['Auditor question (hover for why)', 'What to check', 'Evidence to request', 'Mapping'].map((h) => <th key={h} className="text-left p-2 font-semibold text-gray-900 dark:text-white">{h}</th>)}</tr></thead>
          <tbody>{rows.map(([dn, r]) => <Row key={dn + r[0]} r={r} />)}</tbody>
        </table>
      </div>
    </section>
  );
}
