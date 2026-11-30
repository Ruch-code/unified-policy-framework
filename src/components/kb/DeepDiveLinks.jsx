import { Link } from 'react-router-dom';

// Cross-links to the NIST CSF 2.0 and SAP GRC deep dives from related pages.
export default function DeepDiveLinks({ context = '' }) {
  return (
    <div className="my-6 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/20 p-4 text-sm break-words">
      <p className="font-semibold text-gray-900 dark:text-white">Related deep dives{context ? ` for ${context}` : ''}</p>
      <ul className="mt-1 list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300">
        <li><Link className="ui-link" to="/knowledge?topic=sap-grc#sapgrc-deep-dive">SAP GRC</Link>: segregation of duties, firefighter access, access requests and reviews, Process Control monitoring, audit findings</li>
        <li><Link className="ui-link" to="/nist#csf-deep-dive">NIST CSF 2.0</Link>: profiles and gap assessment, rollout roadmap, ISO 27001 and SOC 2 mapping, KPIs per function</li>
      </ul>
    </div>
  );
}
