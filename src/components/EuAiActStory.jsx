// EU AI Act told as a conversation: a non-EU founder and a GRC advisor walk the six-stop compliance route.
const LINES = [
  ['stop', 'Stop 1: what kind of AI is this?'],
  ['A', 'Maya', 'So, I run a small AI company in Sydney. We have never set foot in Europe. Why does everyone keep telling me to read the EU AI Act?'],
  ['B', 'Ravi', 'Because the Act cares less about where you sit and more about where your AI lands. Before we get to that, tell me what the product does.'],
  ['A', 'Maya', 'It scores job applicants and suggests who to interview.'],
  ['B', 'Ravi', 'Then the first question is the label. Banned, high risk, transparency only, or nothing special. Scoring people for jobs is one of the listed high-risk uses, so you are not in the light-touch group.'],
  ['stop', 'Stop 2: who are you in this story?'],
  ['A', 'Maya', 'Fine. But I just build it. Surely the companies using it carry the risk?'],
  ['B', 'Ravi', 'You both do, just different parts. You built it and sell it under your name, so you are the provider. The employer using it at work is the deployer. And the label sticks to what you do, not your job title: if a client rebrands your tool as their own, they can become the provider too.'],
  ['stop', 'Stop 3: is there an EU link?'],
  ['A', 'Maya', 'Here is where I lose the thread. We are Australian. Where does the EU come in?'],
  ['B', 'Ravi', 'Think of five doors. If you sell the tool into the EU yourself, you walk in as the provider. If an EU company buys it from you and your scores are used on candidates in the EU, the output crossing the border is enough to pull you in. If a Berlin firm imports your branded tool, they are the importer and they will check your paperwork before they touch it. If you appoint someone in the EU in writing to act for you, they become your authorised representative. And if your AI is only used in Australia and nothing it produces is used in the EU, you are generally outside the Act.'],
  ['A', 'Maya', 'So "we are not European" is not an answer.'],
  ['B', 'Ravi', 'Not on its own. The question is whether your system or its output reaches people in the EU.'],
  ['stop', 'Stop 4: put the controls in'],
  ['A', 'Maya', 'Say we are in. What do I actually build?'],
  ['B', 'Ravi', 'Three things carry most of the weight. First, a risk process that never really ends: find the risks, test for them, reduce them, repeat with every release. Second, look hard at your training data, the examples your model learned from. Is it relevant to the job markets you serve, does it represent the people being scored, and where could bias creep in? That checking is what the Act calls data governance. Third, design it so a recruiter can understand a score, question it, override it or switch the tool off. That is human oversight in practice, not a checkbox.'],
  ['A', 'Maya', 'And if the model underneath is someone else\'s large model?'],
  ['B', 'Ravi', 'Then the model maker has its own duties. Very large models, the ones trained with more than about ten to the power of twenty-five operations, are presumed to carry systemic risk and face extra testing and reporting. That is their problem to carry, but you should ask them for the documentation they owe downstream users like you.'],
  ['stop', 'Stop 5: prove it'],
  ['A', 'Maya', 'How does anyone know we did all this?'],
  ['B', 'Ravi', 'You write it down and you get it checked before launch. The technical documentation is your record of how the system was designed, tested and controlled. The conformity assessment is the formal check that you meet the rules before the product goes on the EU market. Then you add the notices: candidates should know AI is involved in decisions about them.'],
  ['stop', 'Stop 6: keep watching'],
  ['A', 'Maya', 'And once it is live, we are done?'],
  ['B', 'Ravi', 'That is when the real work starts. You keep monitoring how it performs and what goes wrong in the field, which the Act calls post-market monitoring. And if something serious happens, for example the system contributes to serious harm to someone\'s health or rights, or a major disruption, you report it to the authorities. You do not wait for a customer to complain.'],
  ['A', 'Maya', 'So: know what it is, know who I am, check the EU link, build the controls, prove them, and keep watching.'],
  ['B', 'Ravi', 'Exactly. Six stops. Miss the first two and everything after is guesswork.'],
];

export default function EuAiActStory() {
  return (
    <details id="eu-ai-act-story" className="my-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5 scroll-mt-24">
      <summary className="cursor-pointer text-lg font-bold text-gray-900 dark:text-white">The EU AI Act as a conversation: a founder outside Europe walks the six stops</summary>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Maya runs an AI hiring startup in Sydney. Ravi is her GRC advisor. The risk levels, roles, timeline and obligations are set out in the overview above; this is how they come together in a real conversation.</p>
      <div className="mt-4 space-y-3">
        {LINES.map((l, i) => (l[0] === 'stop'
          ? <h3 key={i} className="pt-2 font-semibold text-gray-900 dark:text-white">{l[1]}</h3>
          : (
            <div key={i} className={`flex ${l[0] === 'B' ? 'justify-end' : ''}`}>
              <div className={`max-w-[92%] sm:max-w-[80%] rounded-2xl px-4 py-2 text-sm break-words ${l[0] === 'B' ? 'bg-emerald-50 dark:bg-emerald-900/30 text-gray-800 dark:text-gray-100' : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100'}`}>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-0.5">{l[1]}</p>
                <p>{l[2]}</p>
              </div>
            </div>
          )))}
      </div>
    </details>
  );
}
