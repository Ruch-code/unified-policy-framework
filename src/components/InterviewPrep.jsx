import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { buildDomainRoles } from '../data/interviewDomains.js';
import interviewData from '../data/interview-roles.json';
import MockInterview from './MockInterview.jsx';
import Skeleton from './ui/Skeleton.jsx';

const ROLE_GROUPS = [
  ['GRC and compliance', ['access-governance', 'security-governance-lead', 'grc-analyst', 'compliance-manager', 'grc-program-manager', 'senior-grc-engineering', 'lead-grc-situational', 'grc-deep-dives']],
  ['Security, AI and engineering', ['security-engineer', 'ai-appsec-soc', 'engineering-partnership', 'grilling']],
  ['Risk, vendors and resilience', ['tprm', 'tech-risk-resilience', 'bcms-bia']],
  ['Privacy, leadership and industry', ['privacy-engineer', 'ciso', 'logistics-security-head', 'regulated-gaming-grc', 'behavioral']],
];

export default function InterviewPrep({ isDark = false }) {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeRole, setActiveRole] = useState('grc-analyst');
  const [expandedQ, setExpandedQ] = useState(null);
  const [expandedTip, setExpandedTip] = useState(null);
  const [flash, setFlash] = useState(false);
  const [card, setCard] = useState(0);
  const [flipped, setFlipped] = useState(false);
  // "By role" (default) or "By domain"; remembered for the session.
  const [view, setViewState] = useState(() => {
    try { return sessionStorage.getItem('interviewPrepView') === 'domain' ? 'domain' : 'role'; } catch { return 'role'; }
  });
  const setView = (v) => {
    setViewState(v);
    try { sessionStorage.setItem('interviewPrepView', v); } catch { /* storage unavailable */ }
  };

  // Search results deep-link to a question: id format iq--<roleId>--<index>.
  useEffect(() => {
    const open = (e) => {
      const id = e?.detail?.id || '';
      const m = /^iq--(.+)--(\d+)$/.exec(id);
      const dm = /^iqd--(.+)$/.exec(id);
      if (dm) { setView('domain'); setFlash(false); setActiveRole(`domain-${dm[1]}`); setExpandedQ(null); return; }
      if (!m) return;
      if (!m[1].startsWith('domain-')) setView('role');
      setFlash(false); setActiveRole(m[1]); setExpandedQ(Number(m[2]));
    };
    window.addEventListener('compliance:scroll-to-section', open);
    const m = /^#?iq--(.+)--(\d+)$/.exec(decodeURIComponent(window.location.hash || ''));
    if (m) { setActiveRole(m[1]); setExpandedQ(Number(m[2])); }
    return () => window.removeEventListener('compliance:scroll-to-section', open);
  }, []);

  // Data is bundled with the app. The old fetch('interview-roles.json') used a relative URL that
  // resolved to index.html on Netlify, so the section never loaded.
  useEffect(() => {
    setRoles(interviewData.roles || []);
    setLoading(false);
  }, []);

  const domainRoles = useMemo(() => buildDomainRoles(roles), [roles]);
  // Keep the selection valid for the current view.
  useEffect(() => {
    if (!roles.length) return;
    const isDomain = activeRole.startsWith('domain-');
    if (view === 'domain' && !isDomain) setActiveRole(domainRoles[0]?.id || activeRole);
    if (view === 'role' && isDomain) setActiveRole('grc-analyst');
  }, [view, roles.length]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) {
    return (
      <div className="py-16 bg-surface-50 dark:bg-dark-bg">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <Skeleton lines={4} label="Loading interview data" />
        </div>
      </div>
    );
  }

  const role = roles.find(r => r.id === activeRole) || domainRoles.find(r => r.id === activeRole);

  if (!role) {
    return (
      <div className="py-16 bg-surface-50 dark:bg-dark-bg">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <Skeleton lines={4} label="Loading interview data" />
        </div>
      </div>
    );
  }

  const roleColors = {
    'grc-analyst': { primary: '#415d7d', light: '#eef0fa', dark: '#1f2e40', text: '#415d7d', textDark: '#c6d2e2' },
    'privacy-engineer': { primary: '#415d7d', light: '#f1f4f8', dark: '#2a3d53', text: '#415d7d', textDark: '#d8b4fe' },
    'security-engineer': { primary: '#ef4444', light: '#fef2f2', dark: '#991b1b', text: '#ef4444', textDark: '#fca5a5' },
    'ciso': { primary: '#f59e0b', light: '#fffbeb', dark: '#78350f', text: '#f59e0b', textDark: '#fcd34d' },
    'behavioral': { primary: '#0d9488', light: '#f0fdfa', dark: '#134e4a', text: '#0d9488', textDark: '#5eead4' },
    'compliance-manager': { primary: '#10b981', light: '#ecfdf5', dark: '#064e3b', text: '#10b981', textDark: '#6ee7b7' },
    'dpo': { primary: '#3b82f6', light: '#eff6ff', dark: '#1e3a8a', text: '#3b82f6', textDark: '#bfdbfe' },
    'tprm': { primary: '#0ea5e9', light: '#f0f9ff', dark: '#0c4a6e', text: '#0ea5e9', textDark: '#7dd3fc' },
    'vendor-risk': { primary: '#0ea5e9', light: '#f0f9ff', dark: '#0c4a6e', text: '#0ea5e9', textDark: '#7dd3fc' },
    'ai-governance': { primary: '#557395', light: '#f1f4f8', dark: '#2a3d53', text: '#557395', textDark: '#d8b4fe' },
    'soc-lead': { primary: '#f43f5e', light: '#fff1f2', dark: '#881337', text: '#f43f5e', textDark: '#fda4af' },
    'sox-audit': { primary: '#14b8a6', light: '#f0fdfa', dark: '#134e4a', text: '#14b8a6', textDark: '#5eead4' },
    'bc-dr': { primary: '#f97316', light: '#fff7ed', dark: '#7c2d12', text: '#f97316', textDark: '#fdba74' },
    'cloud-architect': { primary: '#06b6d4', light: '#ecfeff', dark: '#164e63', text: '#06b6d4', textDark: '#67e8f9' },
    'appsec': { primary: '#d946ef', light: '#fdf4ff', dark: '#701a75', text: '#d946ef', textDark: '#f0abfc' },
    'red-team': { primary: '#64748b', light: '#f8fafc', dark: '#0f172a', text: '#64748b', textDark: '#cbd5e1' },
    'engineering-partnership': { primary: '#0f766e', light: '#f0fdfa', dark: '#134e4a', text: '#0f766e', textDark: '#5eead4' },
    'senior-grc-engineering': { primary: '#0f766e', light: '#f0fdfa', dark: '#134e4a', text: '#0f766e', textDark: '#5eead4' },
    'principal-architect': { primary: '#db2777', light: '#fdf2f8', dark: '#831843', text: '#db2777', textDark: '#f9a8d4' },
  };

  const ACTIVE_BADGE = {
    'grc-analyst': 'bg-indigo-600',
    'privacy-engineer': 'bg-violet-600',
    'security-engineer': 'bg-red-600',
    'ciso': 'bg-amber-600',
    'compliance-manager': 'bg-emerald-600',
    'dpo': 'bg-blue-600',
    'tprm': 'bg-sky-600',
    'vendor-risk': 'bg-sky-600',
    'ai-governance': 'bg-purple-600',
    'soc-lead': 'bg-rose-600',
    'sox-audit': 'bg-teal-600',
    'bc-dr': 'bg-orange-600',
    'cloud-architect': 'bg-cyan-600',
    'appsec': 'bg-fuchsia-600',
    'red-team': 'bg-slate-700',
    'principal-architect': 'bg-pink-600',
    'engineering-partnership': 'bg-teal-700',
    'senior-grc-engineering': 'bg-teal-700',
    'lead-grc-situational': 'bg-indigo-700',
    'grc-program-manager': 'bg-teal-700',
    'logistics-security-head': 'bg-indigo-700',
    'grilling': 'bg-rose-700',
    'tech-risk-resilience': 'bg-teal-700',
    'regulated-gaming-grc': 'bg-indigo-700',
    'bcms-bia': 'bg-teal-700',
    'ai-appsec-soc': 'bg-red-700',
    'grc-deep-dives': 'bg-indigo-800',
    'security-governance-lead': 'bg-violet-700',
  };

  return (
    <div className="py-16 bg-surface-50 dark:bg-dark-bg">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-navy-900 dark:text-text-dark-primary mb-4">
            Interview Preparation Hub
          </h2>
          <p className="text-lg text-navy-600 dark:text-text-dark-secondary max-w-2xl mx-auto">
            Role-specific interview questions with conversational answers for GRC, Privacy, Security, Risk, Audit, AI, Cloud, and Leadership roles. 
            Practice real scenarios with expert-level responses.
          </p>
        </div>

        <MockInterview roles={[...roles, ...domainRoles.map((d) => ({ ...d, title: `Domain: ${d.title}` }))].filter((r) => r.questions?.some((q) => q.q && q.a))} />

        {/* Browse by role (default) or by domain */}
        <div className="max-w-5xl mx-auto mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Browse questions by">
          <span className="text-sm font-semibold text-navy-900 dark:text-text-dark-primary">Browse:</span>
          {[['role', 'By role'], ['domain', 'By domain']].map(([v, label]) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => { setView(v); setExpandedQ(null); setFlash(false); }}
              className={`px-3 py-1.5 rounded border text-sm font-semibold ${view === v ? 'bg-[#344c67] text-white border-transparent' : 'border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white'}`}>
              {label}
            </button>
          ))}
        </div>

        {view === 'domain' && (
          <div className="max-w-5xl mx-auto mb-10 grid gap-3 md:grid-cols-2" role="tablist" aria-label="Interview domains">
            {[['IT general controls (ITGC)', 'ITGC'], ['Related GRC domains', 'GRC']].map(([group, g]) => (
              <div key={g} className="rounded-xl border border-surface-300 dark:border-surface-dark-300 p-3">
                <p className="mb-2 text-sm font-extrabold text-fuchsia-700 dark:text-fuchsia-400">{group}</p>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  {domainRoles.filter((d) => d.domain.group === g).map((d) => {
                    const isActive = activeRole === d.id;
                    return (
                      <button key={d.id} type="button" role="tab" aria-selected={isActive} aria-controls={`panel-${d.id}`} id={`tab-${d.id}`}
                        onClick={() => { setActiveRole(d.id); setExpandedQ(null); setExpandedTip(null); setCard(0); setFlipped(false); }}
                        className={`text-sm rounded-lg px-2 py-0.5 transition-colors ${isActive ? 'bg-indigo-600 text-white font-semibold' : 'text-navy-700 dark:text-text-dark-secondary hover:bg-surface-200 dark:hover:bg-surface-dark-200'}`}
                        title={`${d.questions.length} questions`}>
                        {d.title} <span className={`text-xs ${isActive ? 'text-white/80' : 'text-gray-500 dark:text-slate-400'}`}>{d.questions.length}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {view === 'domain' && role?.domain && (
          <div id={`iqd--${role.domain.id}`} className="max-w-3xl mx-auto mb-4 grc-card p-4 text-sm break-words scroll-mt-24">
            <p className="font-semibold text-navy-900 dark:text-text-dark-primary">{role.title}: {role.questions.length} questions{role.also?.length ? `, ${role.also.length} also relevant` : ''}</p>
            {role.domain.test && <p className="mt-1 text-navy-700 dark:text-text-dark-secondary"><strong>What interviewers test:</strong> {role.domain.test}</p>}
            {role.domain.link && <p className="mt-1 text-navy-700 dark:text-text-dark-secondary">Reference: <Link className="ui-link" to={role.domain.link}>{role.domain.linkLabel}</Link></p>}
          </div>
        )}

        {/* Role Tabs, clubbed by theme and sized by number of questions */}
        {view === 'role' && <div className="max-w-5xl mx-auto mb-10 grid gap-3 md:grid-cols-2" role="tablist" aria-label="Interview roles">
          {ROLE_GROUPS.map(([group, ids]) => {
            const items = ids.map((id) => roles.find((r) => r.id === id)).filter(Boolean);
            if (!items.length) return null;
            return (
              <div key={group} className="rounded-xl border border-surface-300 dark:border-surface-dark-300 p-3">
                <p className="mb-2 text-sm font-extrabold text-fuchsia-700 dark:text-fuchsia-400">{group}</p>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  {items.map((r) => {
                    const isActive = activeRole === r.id;
                    const n = r.questions?.length || 0;
                    const size = n >= 25 ? 'text-lg' : n >= 10 ? 'text-base' : 'text-sm';
                    return (
                      <button key={r.id} type="button" role="tab" aria-selected={isActive} aria-controls={`panel-${r.id}`} id={`tab-${r.id}`}
                        onClick={() => { setActiveRole(r.id); setExpandedQ(null); setExpandedTip(null); }}
                        className={`${size} rounded-lg px-2 py-0.5 transition-colors ${isActive ? `${ACTIVE_BADGE[r.id] || 'bg-indigo-600'} text-white font-semibold` : 'text-navy-700 dark:text-text-dark-secondary hover:bg-surface-200 dark:hover:bg-surface-dark-200'}`}
                        title={`${n} questions`}>
                        {r.title} <span className={`text-xs ${isActive ? 'text-white/80' : 'text-gray-500 dark:text-slate-400'}`}>{n}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>}

        <div className="max-w-3xl mx-auto mb-4 flex justify-end">
          <button type="button" aria-pressed={flash} onClick={() => { setFlash(!flash); setCard(0); setFlipped(false); }}
            className="px-3 py-1.5 rounded border border-gray-300 dark:border-slate-600 text-sm font-semibold text-gray-900 dark:text-white">
            {flash ? 'Show list' : 'Flashcard mode'}
          </button>
        </div>

        {flash && role?.questions?.length > 0 && (() => {
          const q = role.questions[Math.min(card, role.questions.length - 1)];
          return (
            <div className="max-w-3xl mx-auto grc-card p-6" aria-live="polite">
              <p className="text-xs text-gray-500 dark:text-slate-400">Card {card + 1} of {role.questions.length}</p>
              <h3 className="grc-card-title font-semibold text-lg mt-2">{q.q}</h3>
              {flipped && <p className="mt-4 whitespace-pre-wrap text-navy-700 dark:text-text-dark-secondary">{q.a}</p>}
              <div className="mt-5 flex flex-wrap gap-2">
                <button type="button" onClick={() => setFlipped(!flipped)} className="px-3 py-1.5 rounded bg-[#344c67] text-white text-sm font-semibold">{flipped ? 'Hide answer' : 'Flip to answer'}</button>
                <button type="button" disabled={card === 0} onClick={() => { setCard(card - 1); setFlipped(false); }} className="px-3 py-1.5 rounded border border-gray-300 dark:border-slate-600 text-sm disabled:opacity-40">Previous</button>
                <button type="button" disabled={card >= role.questions.length - 1} onClick={() => { setCard(card + 1); setFlipped(false); }} className="px-3 py-1.5 rounded border border-gray-300 dark:border-slate-600 text-sm disabled:opacity-40">Next</button>
              </div>
            </div>
          );
        })()}

        {/* Questions */}
        {!flash && <div className="space-y-6 max-w-3xl mx-auto" role="tabpanel" aria-labelledby={`tab-${activeRole}`}>
          {role?.questions?.map((q, i) => (
            <div
              key={q.id || i}
              id={`iq--${activeRole}--${i}`}
              className="grc-card scroll-mt-24"
            >
              <button
                onClick={() => setExpandedQ(expandedQ === i ? null : i)}
                className="w-full p-6 flex items-start gap-4 text-left group"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center
                  bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                  <span className="w-5 h-5"></span>
                </div>
                <div className="flex-1">
                  <h3 className="grc-card-title font-semibold text-lg mb-1">{q.q}</h3>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {q.set && view === 'domain' && (
                      <span className="px-2 py-0.5 text-xs font-medium rounded-full border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-slate-300">{q.set}</span>
                    )}
                    {(q.tags || []).map((tag, ti) => (
                      <span
                        key={ti}
                        className="px-2 py-0.5 text-xs font-medium rounded-full
                          bg-indigo-50 dark:bg-indigo-900/30
                          text-indigo-600 dark:text-indigo-400
                          border border-indigo-100 dark:border-indigo-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-text-dark-muted dark:text-text-dark-muted">
                  {expandedQ === i ? '▲' : '▼'}
                </div>
              </button>

              {expandedQ === i && (
                <div className="border-t border-surface-300 dark:border-surface-dark-300 p-6 duration-200 bg-surface-50 dark:bg-dark-bg">
                  <div className="prose prose-gray max-w-none text-navy-700 dark:text-text-dark-secondary">
                    <p className="whitespace-pre-wrap">{q.a}</p>
                  </div>
                  {q.seeAlso && (
                    <p className="mt-3 text-sm text-navy-700 dark:text-text-dark-secondary break-words">
                      See also:{' '}
                      <a
                        className="ui-link font-semibold"
                        href={`/#${q.seeAlso.tab}`}
                        onClick={(e) => {
                          e.preventDefault();
                          window.location.hash = q.seeAlso.tab;
                          setTimeout(() => window.dispatchEvent(new CustomEvent('compliance:scroll-to-section', { detail: { id: q.seeAlso.anchor } })), 120);
                        }}
                      >
                        {q.seeAlso.label}
                      </a>
                    </p>
                  )}
                  {q.story && (
                    <div className="mt-4 rounded-xl border border-surface-300 dark:border-surface-dark-300 bg-white dark:bg-slate-900/60 p-4">
                      <h5 className="font-bold text-navy-900 dark:text-text-dark-primary mb-2">Answer as a story: challenge, action, learning</h5>
                      <dl className="space-y-2 text-sm text-navy-700 dark:text-text-dark-secondary">
                        <div><dt className="font-semibold text-navy-900 dark:text-text-dark-primary">The challenge</dt><dd>{q.story.challenge}</dd></div>
                        <div><dt className="font-semibold text-navy-900 dark:text-text-dark-primary">The action I took</dt><dd>{q.story.action}</dd></div>
                        <div><dt className="font-semibold text-navy-900 dark:text-text-dark-primary">What I learned</dt><dd>{q.story.learned}</dd></div>
                      </dl>
                      <p className="mt-2 text-xs text-gray-500 dark:text-text-dark-muted">Sample story. Swap in a real example from your own experience before the interview.</p>
                    </div>
                  )}
                  {(view === 'role' || q.example || q.examples?.length > 0) && <div className="mt-4 p-4 rounded-xl
                    bg-emerald-50 dark:bg-alert-success
                    border border-emerald-200 dark:border-alert-success
                    text-emerald-800 dark:text-alert-success">
                    <div className="flex items-start gap-3">
                      <span className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5"></span>
                      <div className="flex-1 min-w-0">
                        <h5 className="font-bold mb-1">Interviewer Follow-up Tip</h5>
                        <div>
                            <p className="text-sm">{q.example}</p>
                            {q.examples?.length > 0 && (
                              <>
                                <button
                                  onClick={() => setExpandedTip(expandedTip === i ? null : i)}
                                  aria-expanded={expandedTip === i}
                                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-2 hover:underline"
                                >
                                  View Example Scenarios
                                  <span className="text-xs">{expandedTip === i ? '▲' : '▼'}</span>
                                </button>
                                {expandedTip === i && (
                                  <ul className="mt-3 space-y-3 list-disc pl-5 text-sm">
                                    {q.examples.map((ex, xi) => (
                                      <li key={xi}>
                                        <span className="font-semibold">{ex.label}:</span> {ex.text}
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </>
                            )}
                          </div>
                      </div>
                    </div>
                  </div>}
                  {q.pitfalls?.length > 0 && (
                    <div className="mt-4 p-4 rounded-xl bg-red-50 dark:bg-alert-danger border border-red-200 dark:border-alert-danger text-red-800 dark:text-alert-danger">
                      <div className="flex items-start gap-3">
                        <span className="w-5 h-5 text-red-500 dark:text-red-400 flex-shrink-0 mt-0.5">!</span>
                        <div className="flex-1 min-w-0">
                          <h5 className="font-bold mb-2">Common Pitfalls</h5>
                          <ul className="space-y-3">
                            {q.pitfalls.map((p, pi) => (
                              <li key={pi} className="text-sm">
                                <p>
                                  <span className="font-semibold">Pitfall: </span>
                                  {p.pitfall}
                                </p>
                                <p className="mt-2">
                                  <span className="font-semibold">For a conversation-style answer: </span>
                                  <span className="italic">{p.reply}</span>
                                </p>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
          {view === 'domain' && role?.also?.length > 0 && (
            <div className="grc-card p-4">
              <h3 className="font-semibold text-navy-900 dark:text-text-dark-primary">Also relevant ({role.also.length})</h3>
              <ul className="mt-2 space-y-2">
                {role.also.map((q) => (
                  <li key={q.key} className="text-sm break-words">
                    <details>
                      <summary className="cursor-pointer text-navy-800 dark:text-text-dark-primary">
                        {q.q} <span className="ml-1 px-2 py-0.5 text-xs rounded-full border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-slate-300">{q.set}</span>
                      </summary>
                      <p className="mt-2 whitespace-pre-wrap text-navy-700 dark:text-text-dark-secondary">{q.a}</p>
                    </details>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>}
      </div>
    </div>
  );
}