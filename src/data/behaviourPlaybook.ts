// Professional Behaviour Playbook: how a GRC professional thinks and acts at work.
// Add a new area by appending an object to BEHAVIOUR_AREAS; the UI reads every field from here.
// STAR outlines use only verified career facts; "[add specific example]" marks details still to fill in.

export interface BehaviourArea {
  id: string;
  area: string;
  principle: string;
  act: string[];
  avoid: string[];
  practice: string;
  balance?: string;
  questions: string[];
  star: { situation: string; task: string; action: string; result: string };
}

const ADD = '[add specific example]';

export const BEHAVIOUR_INTRO = 'How strong GRC professionals behave: steady, structured, evidence-led, open, and reliable.';

export const BEHAVIOUR_AREAS: BehaviourArea[] = [
  {
    id: 'openness', area: 'Openness to other views',
    principle: 'Consider views you disagree with before deciding; change your mind when the evidence is better.',
    act: ['Listen fully before responding.', 'Ask what evidence supports the other view.', 'Separate the idea from the person.', 'Acknowledge good points openly.'],
    avoid: ['Taking a fixed stand in every argument.', 'Dismissing input from junior or non-technical people.'],
    practice: 'An engineer proposes a compensating control instead of the standard one; you assess it against the control objective before deciding.',
    balance: 'Open-minded does not mean giving in on mandatory requirements.',
    questions: ['Tell me about a time you changed your position after hearing another view.', 'How do you handle an engineer who disagrees with a control you recommended?'],
    star: { situation: `As Senior GRC Engineer at Workstreet, supporting clients on SOC 2 and ISO 27001, an engineer at one client challenged a control requirement. ${ADD}`, task: 'Decide whether their alternative met the control objective.', action: `Listened to the proposal, asked for evidence of how it worked, and assessed it against the objective rather than the standard wording. ${ADD}`, result: ADD },
  },
  {
    id: 'feedback', area: 'Receiving feedback and criticism',
    principle: 'Treat criticism as information, not an attack.',
    act: ['Thank the person.', 'Clarify the specifics.', 'Fix it and confirm the fix.', 'Follow up.'],
    avoid: ['Getting defensive.', 'Arguing in the moment.', 'Taking auditor findings personally.'],
    practice: 'An auditor rejects your evidence sample; you ask exactly what is missing, re-pull it and confirm acceptance.',
    questions: ['Tell me about a time an auditor or manager criticised your work. What did you do?'],
    star: { situation: `During a client audit while at Workstreet, the auditor rejected an evidence sample. ${ADD}`, task: 'Get the evidence accepted without delaying fieldwork.', action: 'Asked the auditor exactly what was missing, re-pulled the evidence from the source system and confirmed it met the request.', result: ADD },
  },
  {
    id: 'prioritisation', area: 'Prioritisation and planning',
    principle: 'Plan before you act, even when time is short.',
    act: ['List all tasks.', 'Rank by deadline, risk and dependency.', 'Keep a live tracker.', 'Re-plan when priorities shift.'],
    avoid: ['Working on whatever you remember first.', 'Relying on memory instead of lists.'],
    practice: 'Three client audits peak in one week; you map fieldwork dates and evidence due dates and sequence work accordingly.',
    balance: 'Planning should enable action, not delay it.',
    questions: ['How do you manage several audits with overlapping deadlines?', 'Tell me about a time you had more work than time.'],
    star: { situation: 'At Workstreet I supported 9 clients across healthcare, legal and AI, working US Eastern hours from India.', task: 'Keep several audits on schedule at the same time.', action: `Built audit and DRL trackers, mapped fieldwork and evidence due dates, and sequenced work by deadline and risk. ${ADD}`, result: ADD },
  },
  {
    id: 'proactive', area: 'Proactive, forward-looking thinking',
    principle: 'Anticipate problems instead of reacting to them.',
    act: ['Identify risks early.', 'Flag dependencies before they block you.', 'Build buffers into timelines.', 'Think about the next audit cycle, not just this one.'],
    avoid: ['"We will deal with it when it comes up."', 'Focusing only on today\'s deliverable.'],
    practice: 'You notice a quarterly access review will fall during the observation window and schedule it early with the owner.',
    balance: 'Plan for likely risks; do not worry over every remote possibility.',
    questions: ['Tell me about a time you spotted a problem before it happened.'],
    star: { situation: `On a SOC 2 engagement at Workstreet, a recurring control was due inside the observation window. ${ADD}`, task: 'Make sure the control ran on time with evidence.', action: 'Flagged it early to the control owner and scheduled it in advance.', result: ADD },
  },
  {
    id: 'process', area: 'Process discipline and integrity',
    principle: 'Follow every step of a process, especially when others want shortcuts.',
    act: ['Follow documented procedures fully.', 'Push back respectfully on skipped steps.', 'Document exceptions formally.', 'Explain why the step matters.'],
    avoid: ['Skipping "minor" steps under deadline pressure.', 'Undocumented workarounds.'],
    practice: 'A client wants to skip a change-approval step for a hotfix; you route it through the emergency change process instead.',
    balance: 'Process discipline, not perfectionism; if a step adds no value, propose changing the process formally.',
    questions: ['Tell me about a time someone asked you to cut a corner. What did you do?'],
    star: { situation: `A client wanted to bypass a required step to meet a deadline. ${ADD}`, task: 'Keep the control intact without blocking the business.', action: 'Explained why the step mattered and routed the change through the documented exception or emergency path.', result: ADD },
  },
  {
    id: 'detail', area: 'Attention to detail and quality',
    principle: 'Small errors erode trust with auditors and clients.',
    act: ['Self-review before sending.', 'Check formatting, dates, names and versions.', 'Use checklists.', 'Get a second pair of eyes on critical documents.'],
    avoid: ['"It is fine, the content is good."', 'Ignoring small errors.'],
    practice: 'Before submitting a policy set, you verify version numbers, approval dates and owner names match across documents.',
    balance: 'Quality first, but do not let polishing delay delivery.',
    questions: ['How do you make sure your deliverables are accurate before they reach an auditor?'],
    star: { situation: `Preparing a client policy set for audit at Workstreet. ${ADD}`, task: 'Submit a consistent, audit-ready set.', action: 'Checked versions, approval dates and owner names across every document before submission.', result: ADD },
  },
  {
    id: 'evidence', area: 'Evidence-based decision making',
    principle: 'Lead with data; use judgement to fill genuine gaps.',
    act: ['Gather the facts first.', 'State assumptions clearly.', 'Document the rationale.', 'Revisit when new data arrives.'],
    avoid: ['Deciding on gut feel alone.', 'Waiting forever for perfect data.'],
    practice: 'Rating a vendor\'s risk with an incomplete questionnaire, you use their SOC 2 report and public trust center, note the gaps and set a follow-up.',
    questions: ['Tell me about a decision you made with incomplete information.'],
    star: { situation: `A vendor risk assessment at Workstreet with an incomplete questionnaire. ${ADD}`, task: 'Give a risk rating without stalling procurement.', action: 'Used the vendor\'s SOC 2 report and public trust center, recorded the gaps and assumptions, and set a follow-up date.', result: ADD },
  },
  {
    id: 'composure', area: 'Emotional composure',
    principle: 'Stay calm and professional; express feelings at the right time and in the right way.',
    act: ['Pause before reacting.', 'Address issues privately and calmly.', 'Keep tone neutral in writing.', 'Know what you are feeling and why.'],
    avoid: ['Showing irritation in the moment.', 'Getting carried away.', 'Bottling everything up until it spills over.'],
    practice: 'A client is curt on a call about delayed evidence; you stay neutral, restate next steps and address the tone later if it continues.',
    questions: ['Tell me about a time a client or colleague was difficult with you.'],
    star: { situation: `A client was frustrated on a call about delayed evidence. ${ADD}`, task: 'Keep the call productive and the engagement on track.', action: 'Stayed neutral, restated the next steps in writing and raised the tone privately later.', result: ADD },
  },
  {
    id: 'pressure', area: 'Working under pressure',
    principle: 'Stay productive and clear-headed when stakes and workload are high.',
    act: ['Break work into small steps.', 'Focus on what moves things forward.', 'Communicate status early.', 'Protect focus time.'],
    avoid: ['Freezing when too much is stalled.', 'Going silent under pressure.'],
    practice: 'Fieldwork starts in two days with evidence gaps; you triage by control criticality and give the client a clear daily plan.',
    questions: ['Tell me about the most pressure you have worked under.'],
    star: { situation: `At Workstreet I picked up my manager's responsibilities when that gap appeared, on top of my own client work. ${ADD}`, task: 'Keep client deliverables moving without the usual support.', action: 'Triaged work by risk and deadline, communicated status early and kept a daily plan.', result: ADD },
  },
  {
    id: 'adaptability', area: 'Adaptability to change',
    principle: 'Adjust quickly when priorities, scope or tools change.',
    act: ['Understand the reason for the change.', 'Re-plan quickly.', 'Stay open to new tools and methods.', 'Learn fast in unfamiliar situations.'],
    avoid: ['Resisting change.', 'Irritation when plans shift because of others.', 'Sticking to old methods by default.'],
    practice: 'A client adds ISO 42001 mid-engagement; you map overlaps with existing SOC 2 controls instead of starting from scratch.',
    balance: 'Check new methods carefully before relying on them.',
    questions: ['Tell me about a time the scope or tools changed partway through your work.'],
    star: { situation: 'I have worked across Vanta, Scrut, ServiceNow and Azure DevOps, and across SOC 2, ISO 27001, HIPAA and ISO 42001.', task: `Adapt when a client changed scope or tooling. ${ADD}`, action: 'Mapped overlaps with existing controls and evidence instead of starting again.', result: ADD },
  },
  {
    id: 'onthespot', area: 'Problem solving on the spot',
    principle: 'Think clearly and offer practical solutions when issues come up live.',
    act: ['Clarify the problem.', 'Offer an interim fix.', 'Follow up with a proper solution.'],
    avoid: ['Panicking.', 'Promising fixes you have not checked.'],
    practice: 'An auditor asks for a population you did not prepare; you explain where it comes from, pull it during the call or commit to a time.',
    questions: ['Tell me about a time you were asked something in a meeting you had not prepared for.'],
    star: { situation: `During an audit walkthrough, the auditor asked for a population that had not been prepared. ${ADD}`, task: 'Respond without losing credibility or time.', action: 'Explained the source system, then pulled it live or committed to a delivery time.', result: ADD },
  },
  {
    id: 'initiative', area: 'Initiative',
    principle: 'Do not wait to be told; improve things that need improving.',
    act: ['Spot gaps and act on them.', 'Suggest better ways of working.', 'Build tools or templates that save time.', 'Keep your manager informed.'],
    avoid: ['Waiting for instructions.', 'Changing processes without alignment.'],
    practice: 'Building a unified compliance knowledge base (OneLens) and a RAG tool to speed up control guidance.',
    questions: ['Tell me about something you built or improved without being asked.'],
    star: { situation: 'Control guidance was scattered across frameworks and sources.', task: 'Make guidance faster to find and reuse.', action: 'On my own initiative, built OneLens, a unified compliance knowledge base, and a RAG-powered compliance knowledge tool.', result: ADD },
  },
  {
    id: 'reliability', area: 'Reliability and realistic commitment',
    principle: 'Commit only to what you can deliver, then deliver it.',
    act: ['Estimate honestly.', 'Say no or negotiate timelines when needed.', 'Raise risks to deadlines early.'],
    avoid: ['Overcommitting to look enthusiastic.', 'Accepting missed deadlines as normal.'],
    practice: 'Asked to take on a tenth client mid-cycle, you agree a start date after current fieldwork ends.',
    questions: ['Tell me about a time you had to push back on a deadline or extra work.'],
    star: { situation: `While supporting 9 clients at Workstreet, more work was requested. ${ADD}`, task: 'Protect delivery on existing commitments.', action: 'Gave an honest estimate and agreed a realistic start date.', result: ADD },
  },
  {
    id: 'ownership', area: 'Ownership and accountability',
    principle: 'Own outcomes end to end, and make sure the work does not depend only on you.',
    act: ['Take responsibility for results.', 'Document so others can step in.', 'Focus on fixing rather than blaming.'],
    avoid: ['Deflecting blame.', 'Being a single point of failure.'],
    practice: 'When a team deliverable slips, you focus on recovery and the process fix, not on whose fault it was.',
    questions: ['Tell me about a time something went wrong on your watch.'],
    star: { situation: `A deliverable slipped on a project where I led a 3-person team. ${ADD}`, task: 'Recover the deliverable and stop it happening again.', action: 'Focused the team on recovery, then fixed the process and documented it so others could step in.', result: ADD },
  },
  {
    id: 'team', area: 'Team orientation',
    principle: 'Team success comes before individual credit.',
    act: ['Share credit.', 'Help teammates who are stuck.', 'Address uneven effort directly and fairly.'],
    avoid: ['Chasing personal recognition.', 'Complaining about group work.'],
    practice: 'A teammate is stuck on an evidence request before a deadline; you help unblock it and credit them in the status update.',
    balance: 'It is fine to make your contribution visible; just not at the team\'s expense.',
    questions: ['Tell me about a time you helped a teammate succeed.'],
    star: { situation: `On a project where I led a 3-person team. ${ADD}`, task: 'Deliver as a team, not as individuals.', action: 'Helped teammates who were stuck, shared credit and raised uneven effort directly and fairly.', result: ADD },
  },
  {
    id: 'client', area: 'Client handling',
    principle: 'Stay engaged, patient and professional with demanding clients.',
    act: ['Listen actively.', 'Set clear expectations.', 'Keep momentum with written next steps.', 'Deliver unwelcome findings respectfully.'],
    avoid: ['Showing disinterest when meetings drag.', 'Avoiding difficult clients.'],
    practice: 'A client pushes back on a finding; you walk through the evidence, agree the remediation plan and send written next steps the same day.',
    balance: 'Aim for client trust, not keeping everyone happy at the cost of honest findings.',
    questions: ['Tell me about your most demanding client and how you handled them.', 'How do you deliver a finding a client does not want to hear?'],
    star: { situation: `A demanding client during a Workstreet engagement in healthcare, legal or AI. ${ADD}`, task: 'Keep the engagement on track and the relationship intact.', action: 'Set clear expectations, kept written next steps after every call and delivered findings with the evidence behind them.', result: ADD },
  },
  {
    id: 'assertive', area: 'Assertive, direct communication',
    principle: 'Be clear and honest, with tact.',
    act: ['State findings plainly.', 'Voice your view in meetings.', 'Back opinions with evidence.', 'Adjust tone to the audience.'],
    avoid: ['Sugar-coating risks.', 'Being blunt to the point of hurting relationships.', 'Commenting on politics or controversial non-work topics at work.'],
    practice: 'In a status meeting you state that a key control is not operating, show the evidence and propose the fix, rather than softening it into "minor concerns".',
    questions: ['Tell me about a time you had to tell a senior stakeholder something they did not want to hear.'],
    star: { situation: `At EY India I carried out responsible AI and information security risk assessments, including on loan to Microsoft on EU AI Act and NIST AI 600-1 work. ${ADD}`, task: 'Communicate a significant risk clearly to stakeholders.', action: 'Stated the risk plainly, backed it with evidence and proposed a practical way forward.', result: ADD },
  },
  {
    id: 'consistency', area: 'Consistency over flashes',
    principle: 'Reliable, repeatable performance builds trust.',
    act: ['Use standard templates and checklists.', 'Deliver the same quality every time.'],
    avoid: ['Brilliant one week, missed deadline the next.'],
    practice: 'Every client gets the same evidence tracker, naming convention and weekly status format, so quality does not depend on how busy the week is.',
    questions: ['How do you keep quality consistent across many clients or projects?'],
    star: { situation: 'Across SOC 1, SOC 2, ITGC and risk-based audits at EXL, and later many clients at Workstreet.', task: 'Deliver the same standard regardless of workload.', action: `Used standard templates, checklists and trackers for every engagement. ${ADD}`, result: ADD },
  },
];
