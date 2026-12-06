// Agentic OCR: a multi-agent document processing pipeline, how it works and what to control.
const STEPS = [
  ['1', 'Orchestrator (manager) agent', 'Receives documents from every channel and routes the work to the right agents.', 'Logs each document, its source and which agents handled it, so every outcome can be traced.'],
  ['2', 'Extraction agent', 'Looks at the document and picks the best route to read it, then produces structured data such as fields and line items.', 'Can run on small open-source models hosted locally, which keeps cost down and keeps data inside your environment.'],
  ['3', 'Validation agent', 'Checks the extracted data against business rules and confidence scores, and flags exceptions.', 'Low-confidence or rule-breaking items go to a human queue instead of moving forward.'],
  ['4', 'Enrichment agent', 'Adds context through lookups, for example matching a supplier to the vendor master or a purchase order number, and fills missing fields.', 'Only reads from approved reference sources.'],
  ['5', 'System action agent', 'Updates business systems such as an ERP or accounting tool (for example QuickBooks, Microsoft Dynamics or SAP) and triggers workflows like payment approval.', 'Uses a scoped service account with write access only to what it needs.'],
];
const PATHS = [
  ['Text path', 'Digital files that already contain text, such as a native PDF.', 'Reads the text directly and maps it to the target schema.'],
  ['Layout path', 'Documents where structure carries meaning, such as invoices with tables and sections.', 'Parses the layout so table rows and section headings stay linked to their values.'],
  ['OCR path', 'Scans, photos and image-only PDFs.', 'Runs optical character recognition to turn the image into text, then extracts fields.'],
];
const CONTROLS = [
  ['Input channels', 'Portal, email and SFTP or API intake are authenticated; files are scanned for malware; email intake is protected against spoofed senders.'],
  ['Data protection', 'Personal and financial data in documents is classified, encrypted and kept only as long as the retention schedule allows.'],
  ['Human oversight', 'Confidence thresholds are documented and approved; exceptions are reviewed by a named role before anything posts.'],
  ['Prompt injection', 'Text inside a document is treated as data, never as instructions to the agents.'],
  ['Segregation of duties', 'The agent that extracts data cannot also approve payment; high-value actions need human sign-off.'],
  ['Evidence', 'Every step keeps a log of input, output, confidence, reviewer and system change, so auditors can trace a posting back to the source document.'],
  ['Monitoring', 'Accuracy, exception rates and straight-through processing are tracked, and drift triggers a review.'],
];

export default function AgenticOcr() {
  const card = 'rounded-lg border border-gray-200 dark:border-gray-700 p-3 text-sm break-words';
  return (
    <details id="agentic-ocr" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
      <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">Agentic AI use case: agentic OCR for document processing</summary>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">Traditional intelligent document processing (IDP) runs one fixed pipeline. Agentic OCR splits the job across specialist agents, each with one task, coordinated by a manager agent. The result is a document that arrives by email or upload and ends up as a validated entry in a business system, with people involved only for exceptions.</p>

      <h3 className="mt-4 mb-2 font-semibold text-gray-900 dark:text-white">How it works, end to end</h3>
      <p className="text-sm text-gray-700 dark:text-gray-300">Document in, then orchestrate, extract, validate, enrich and act. Documents arrive through a portal, email, or SFTP and API feeds.</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {STEPS.map(([n, t, what, note]) => (
          <div key={n} className={card}>
            <p className="font-semibold text-gray-900 dark:text-white">{n}. {t}</p>
            <p className="mt-1 text-gray-700 dark:text-gray-300"><strong>What it does:</strong> {what}</p>
            <p className="mt-1 text-gray-700 dark:text-gray-300"><strong>Design note:</strong> {note}</p>
          </div>
        ))}
      </div>

      <h3 className="mt-4 mb-2 font-semibold text-gray-900 dark:text-white">The three extraction paths</h3>
      <div className="grid gap-2 md:grid-cols-3">
        {PATHS.map(([t, when, how]) => (
          <div key={t} className={card}>
            <p className="font-semibold text-gray-900 dark:text-white">{t}</p>
            <p className="mt-1 text-gray-700 dark:text-gray-300"><strong>Used for:</strong> {when}</p>
            <p className="mt-1 text-gray-700 dark:text-gray-300"><strong>How:</strong> {how}</p>
          </div>
        ))}
      </div>

      <h3 className="mt-4 mb-2 font-semibold text-gray-900 dark:text-white">Worked example: a supplier invoice</h3>
      <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700 dark:text-gray-300">
        <li>A supplier emails a scanned invoice. The orchestrator logs it and sends it to extraction.</li>
        <li>The extraction agent sees an image, so it takes the OCR path, then the layout path to keep the line-item table intact.</li>
        <li>The validation agent checks that line totals add up, the tax rate is valid and confidence is above the threshold. The supplier bank details differ from last month, so it flags an exception.</li>
        <li>A finance reviewer confirms the bank change through a known contact, then releases the item.</li>
        <li>The enrichment agent matches the supplier and purchase order; the system action agent posts the bill to the ERP and starts the approval workflow.</li>
      </ol>

      <h3 className="mt-4 mb-2 font-semibold text-gray-900 dark:text-white">What GRC should check</h3>
      <div className="grid gap-2 sm:grid-cols-2">
        {CONTROLS.map(([t, d]) => <div key={t} className={card}><p className="font-semibold text-gray-900 dark:text-white">{t}</p><p className="text-gray-700 dark:text-gray-300">{d}</p></div>)}
      </div>
      <p className="mt-3 text-sm text-gray-700 dark:text-gray-300"><strong>Related:</strong> agent autonomy controls, the AI risk periodic table and the AI guardrails section on this page.</p>
    </details>
  );
}
