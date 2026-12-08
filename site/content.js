// Step-By-Step Process v1. Ordinary source; change it manually or with your agent.
// This guidance explains the starter; the author still controls edits and publication.
// Edit title/introduction and 2-12 stages. Each stage needs a unique id, a label,
// an explanation and a concrete outcome. intervalMs is 1000-10000 milliseconds.
// The diagram, navigation and timing follow these stages, not hard-coded steps.
// No media, AI calls, course progress or learner records are required or saved.
// Save Checkpoint, then Preview. Preserve bindings if you add Project media.
// Ask your author about the real process; do not invent missing procedures.
export const content = {
  title: 'From Question To Clear Explanation',
  introduction: 'Build a useful explanation by separating the question, the evidence, the message and its review.',
  intervalMs: 3500,
  stages: [
    {id: 'question', label: 'Define the question',
      explanation: 'Identify who needs the explanation and what they need to understand or do. A precise question keeps the work focused.',
      outcome: 'One question and a named audience.'},
    {id: 'evidence', label: 'Check the evidence',
      explanation: 'Find the original references and distinguish what they establish from what you still need to ask. Record uncertainties rather than guessing.',
      outcome: 'Relevant references and a short list of unresolved questions.'},
    {id: 'explanation', label: 'Shape the explanation',
      explanation: 'Put the essentials in a useful order. Add an example or figure where it makes the idea easier to understand.',
      outcome: 'A concise explanation that answers the original question.'},
    {id: 'review', label: 'Review with the audience',
      explanation: 'Check whether another person can explain the point back or perform the intended task. Revise the places that caused confusion.',
      outcome: 'A reviewed explanation, with remaining limitations made explicit.'},
  ],
};
