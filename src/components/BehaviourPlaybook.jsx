import { useMemo, useState } from 'react';
import { BEHAVIOUR_AREAS, BEHAVIOUR_INTRO } from '../data/behaviourPlaybook.ts';

// Professional Behaviour Playbook: keyword search, area filter chips and one card per behaviour area.
// TODO: optional ComplianceJolly "behaviour coach" mode (map a described situation to the closest area). Not wired yet to avoid affecting the existing chatbot.
const L = 'text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-slate-400';
const T = 'text-sm text-navy-700 dark:text-text-dark-secondary';
const Ul = ({ items }) => <ul className={`list-disc pl-5 space-y-0.5 ${T}`}>{items.map((x) => <li key={x}>{x}</li>)}</ul>;
const Field = ({ label, children }) => <div className="mt-3"><p className={L}>{label}</p>{children}</div>;

export default function BehaviourPlaybook() {
  const [q, setQ] = useState('');
  const [area, setArea] = useState('all');
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return BEHAVIOUR_AREAS.filter((b) => (area === 'all' || b.id === area)
      && (!s || JSON.stringify(b).toLowerCase().includes(s)));
  }, [q, area]);

  return (
    <div className="space-y-4">
      <p className="text-base text-navy-800 dark:text-text-dark-primary">{BEHAVIOUR_INTRO}</p>
      <input
        type="search" value={q} onChange={(e) => setQ(e.target.value)}
        placeholder="Search behaviours, situations or questions"
        aria-label="Search the behaviour playbook"
        className="w-full rounded-lg border border-surface-300 dark:border-surface-dark-300 bg-white dark:bg-dark-bg px-3 py-2 text-sm text-navy-900 dark:text-text-dark-primary"
      />
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by behaviour area">
        {[{ id: 'all', area: 'All areas' }, ...BEHAVIOUR_AREAS].map((b) => (
          <button key={b.id} type="button" aria-pressed={area === b.id} onClick={() => setArea(b.id)}
            className={`px-2.5 py-1 rounded-full border text-xs font-medium ${area === b.id ? 'bg-indigo-600 text-white border-transparent' : 'border-gray-300 dark:border-slate-600 text-gray-800 dark:text-slate-200'}`}>
            {b.area}
          </button>
        ))}
      </div>
      <p className="text-xs text-gray-500 dark:text-slate-400">{shown.length} of {BEHAVIOUR_AREAS.length} areas</p>
      <div className="grid gap-4 lg:grid-cols-2">
        {shown.map((b) => (
          <article key={b.id} id={`bp-${b.id}`} className="grc-card p-4 break-words scroll-mt-24">
            <Field label="Behaviour area"><h3 className="text-lg font-bold text-navy-900 dark:text-text-dark-primary">{b.area}</h3></Field>
            <Field label="Core principle"><p className={T}>{b.principle}</p></Field>
            <Field label="How to act"><Ul items={b.act} /></Field>
            <Field label="Avoid"><Ul items={b.avoid} /></Field>
            <Field label="In practice"><p className={T}>{b.practice}</p></Field>
            {b.balance && <Field label="Balance note"><p className={T}>{b.balance}</p></Field>}
            <Field label="Interview question"><Ul items={b.questions} /></Field>
            <details className="mt-3">
              <summary className={`cursor-pointer ${L}`}>STAR outline</summary>
              <dl className="mt-2 space-y-2">
                {[['Situation', b.star.situation], ['Task', b.star.task], ['Action', b.star.action], ['Result', b.star.result]].map(([k, v]) => (
                  <div key={k}><dt className="text-sm font-semibold text-navy-900 dark:text-text-dark-primary">{k}</dt><dd className={T}>{v}</dd></div>
                ))}
              </dl>
            </details>
          </article>
        ))}
      </div>
      {!shown.length && <p className={T}>No areas match. Try another word or clear the filter.</p>}
    </div>
  );
}
