// NIST SI RMF 2.0 initial public draft (NIST SP 2400-101 ipd, December 2026): what changed from AI RMF 1.0 and what to do.
const CHANGES = [
  ['Name', 'AI Risk Management Framework (AI RMF 1.0, January 2023)', 'SI Risk Management Framework 2.0. "SI" stands for super intelligence; the rename follows a September 2026 executive order and is policy-driven, not a claim that superintelligence exists.'],
  ['Trustworthiness characteristics', 'Seven, with "Valid and reliable" shown as the base and "Accountable and transparent" spanning the rest', 'Eight, presented side by side without a hierarchy'],
  ['Fairness', '"Fair, with harmful bias managed"', '"Fair"'],
  ['Accuracy', 'Part of "Valid and reliable"', 'New standalone characteristic: "Accurate, with systematic error managed"'],
  ['Core structure', 'Govern, Map, Measure, Manage; 19 categories; 72 subcategories', 'Unchanged: same functions, categories and subcategory identifiers, so existing mappings still work'],
  ['Selected subcategory edits', 'MEASURE 2.12 on environmental impact; GOVERN 4.1 included safety-first; MANAGE 2.1 referenced non-AI alternatives', 'MEASURE 2.12 moves to resource use and efficiency; MEASURE 3.3 now tracks and measures overrides of system outputs; safety-first removed from GOVERN 4.1; non-AI alternatives removed from MANAGE 2.1'],
  ['Lifecycle model', 'Six stages', 'Five stages'],
  ['Agentic AI', 'Technology-agnostic; autonomy considered in general terms', 'Agentic architectures discussed explicitly in Section 3.3 and Appendix B; no Core subcategory dedicated to them'],
];
const EMPHASIS = [
  'Risk-aware culture and workforce competencies',
  'Cost-benefit and resource-efficiency considerations',
  'Clearer communication of residual risk and when a system needs reauthorisation',
];
const TODO = [
  'Do not rebuild: keep your AI RMF 1.0 mappings, since subcategory identifiers are unchanged.',
  'Update your trustworthiness criteria to the eight characteristics, adding an explicit accuracy and systematic-error check.',
  'Review policies, metrics and evidence tied to MEASURE 2.12, MEASURE 3.3, GOVERN 4.1 and MANAGE 2.1.',
  'Keep bias testing in place where other laws still require it (for example the EU AI Act, ISO/IEC 42001 or anti-discrimination law), even though the wording changed.',
  'Add the agentic material from Section 3.3 and Appendix B to your agent risk assessments.',
  'Track the final version; this is a draft and may change after the comment period.',
];
const th = 'p-2 text-left font-semibold text-gray-900 dark:text-white align-top bg-gray-50 dark:bg-gray-900';
const td = 'p-2 align-top text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700';

export default function NistSiRmfDraft() {
  return (
    <details id="nist-si-rmf" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
      <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">NIST AI RMF 1.0 vs SI RMF 2.0 draft: what changed</summary>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">NIST released the SI Risk Management Framework 2.0 as an initial public draft (NIST SP 2400-101 ipd) on 9 December 2026, as the first revision of the AI RMF. Comments are open until 8 February 2027. It is a draft, so treat AI RMF 1.0 as current until the final version is published.</p>
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="AI RMF vs SI RMF">
        <table className="w-full text-sm" style={{ minWidth: 820 }}>
          <thead><tr>{['Area', 'AI RMF 1.0', 'SI RMF 2.0 draft'].map((h) => <th key={h} className={th}>{h}</th>)}</tr></thead>
          <tbody>{CHANGES.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={`${td} ${i === 0 ? 'font-medium text-gray-900 dark:text-white' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <h3 className="mt-4 mb-1 font-semibold text-gray-900 dark:text-white">The eight trustworthiness characteristics in the draft</h3>
      <p className="text-sm text-gray-700 dark:text-gray-300">Valid and reliable; safe; secure and resilient; accountable and transparent; explainable and interpretable; privacy-enhanced; fair; accurate, with systematic error managed.</p>
      <h3 className="mt-4 mb-1 font-semibold text-gray-900 dark:text-white">Themes reported to get more emphasis</h3>
      <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{EMPHASIS.map((x) => <li key={x}>{x}</li>)}</ul>
      <h3 className="mt-4 mb-1 font-semibold text-gray-900 dark:text-white">What to do if you already use AI RMF 1.0</h3>
      <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">{TODO.map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">Sources: <a className="ui-link" href="https://www.nist.gov/itl/si-risk-management-framework" target="_blank" rel="noopener noreferrer">NIST SI RMF page</a>, <a className="ui-link" href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.2400-101.ipd.pdf" target="_blank" rel="noopener noreferrer">NIST SP 2400-101 ipd</a>, <a className="ui-link" href="https://labs.cloudsecurityalliance.org/research/csa-research-note-nist-si-rmf-2-0-draft-20261211-csa-styled/" target="_blank" rel="noopener noreferrer">CSA research note</a>.</p>
    </details>
  );
}
