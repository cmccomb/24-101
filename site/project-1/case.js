const system = 'One-handed tape dispenser';

export const projectOneMethods = [
  {
    id: 'interview-requirement',
    system,
    project: 1,
    title: 'Interview to testable requirement',
    chapter: 'Chapters 5–6 · Customer Needs and Product Specifications',
    claim: 'Turn one interview observation into a user need and a requirement another person can test.',
    evidence: 'A classmate needs to tear tape with one hand while holding a workpiece. The case supplies one pull condition and a displacement limit.',
    question: 'Can a teammate reproduce the check and decide whether the dispenser passes?',
    limit: 'The checker recognizes a restricted event-driven pattern and common phrasings for this practice case.',
    application: 'Use an interview about a real task to write one user need and one requirement another person could test.',
    deliverable: 'P1: use your partner interview and selected concept to write one priority need and one testable requirement for Week 1 Integration.',
    steps: ['Read the interview and write the task as a user need.', 'Draft a requirement and inspect the syntax and case feedback.', 'Revise the statement before using the same approach on your own project.'],
  },
  {
    id: 'house-of-quality',
    system,
    project: 1,
    title: 'House of Quality',
    chapter: 'Chapter 6 · Product Specifications',
    claim: 'Use weighted needs and engineering metrics to decide what to change first.',
    evidence: 'Three needs and their provisional relationships to slide distance, tear time, and exposed tape length.',
    question: 'Which metric deserves attention, and what feature will you change or keep before cutting?',
    limit: 'Weights and relationship strengths are judgments. Test results establish whether the prototype meets the targets.',
    application: 'Use a technical priority and your user evidence to confirm a feature decision before making cut files.',
    deliverable: 'P1: bring partner evidence and draft CAD on January 27. Confirm one build decision before exporting the DXFs due that evening.',
    steps: ['Adjust one need weight and one relationship, then compare the metric priorities.', 'Explain a tradeoff and decide which feature to change or keep.', 'Apply that reasoning to your project CAD before exporting.'],
  },
  {
    id: 'test-coverage',
    system,
    project: 1,
    title: 'Prototype test coverage',
    chapter: 'Chapter 14 · Prototyping, using Chapter 6 targets',
    claim: 'Choose a set of tests that fits the available time and shows what evidence is missing.',
    evidence: 'Three specification targets from Week 2 and timed test options, including an uncoached partner task trial.',
    question: 'What can you test in eight minutes, and what change would the results support?',
    limit: 'Coverage means a selected test can check a target. The synthetic results represent one prototype and one partner trial.',
    application: 'On a real prototype, record one target, the measured result, what happened when your partner tried the task, and a revision to test.',
    deliverable: 'P1: bring your Week 2 Integration test plan to the Week 3 lab. Report one target, measured result, partner observation, and proposed revision in the design memo.',
    steps: ['Select tests, including a partner task trial, and inspect uncovered targets.', 'Reveal the results and compare a measurement with its target.', 'Propose one revision and identify a retest.'],
  },
];

export const interview = '“The last time I taped a small jig, I held the pieces together with one hand. I pulled the tape with the other, but the dispenser slid toward me. I had to set the jig down to finish the tear. Once it tore, I could barely get hold of the new tape end.”';

export const needs = [
  { name: 'Tear tape while holding a workpiece', weight: 5 },
  { name: 'Keep the dispenser in place while pulling', weight: 4 },
  { name: 'Find and grasp the tape end for the next use', weight: 2 },
];

export const pullForce = 10;
export const workSurface = 'dry laminate workbench';

export const specifications = [
  {
    id: 'R1', metric: 'Slide distance', unit: 'mm', limit: 5, maximum: true,
    condition: `Horizontal ${pullForce} N tape pull on a ${workSurface}`,
  },
  {
    id: 'R2', metric: 'One-handed tear time', unit: 's', limit: 5, maximum: true,
    condition: 'Start with the tape end exposed and time one complete tear, without coaching or using a second hand, on the same workbench',
  },
  {
    id: 'R3', metric: 'Exposed tape length', unit: 'mm', limit: 12, maximum: false,
    condition: 'Measure the free tape end immediately after a one-handed tear on the same workbench',
  },
];

export const slideRequirement = `When tape is pulled horizontally with a force of ${pullForce} N, the dispenser shall slide no more than ${specifications[0].limit} ${specifications[0].unit} on a ${workSurface}.`;

export const requirementComparisons = [
  {
    statement: `When tape is pulled horizontally at ${pullForce} N on a ${workSurface}, the dispenser shall move at most ${specifications[0].limit} millimeters.`,
    classification: 'duplicate',
    explanation: 'The conditions, measured outcome, and limit are equivalent. Keep one requirement and link the evidence to it.',
  },
  {
    statement: `When tape is pulled horizontally with a force from 8 N through 12 N, the dispenser shall slide no more than ${specifications[0].limit} mm on a ${workSurface}.`,
    classification: 'overlap',
    explanation: `The range includes ${pullForce} N, so the wider requirement includes the original check. Confirm the intended range with your partner and plan measurements across it. One result at ${pullForce} N only checks that load.`,
  },
  {
    statement: `When the tape end is exposed on a ${workSurface}, the dispenser shall allow a complete uncoached one-handed tear within ${specifications[1].limit} s.`,
    classification: 'distinct',
    explanation: 'Slide distance and tear time support the same need. Each limit calls for its own measurement.',
  },
];

export function targetLabel({ maximum, limit, unit }) {
  return `${maximum ? '≤' : '≥'} ${limit} ${unit}`;
}

export const relationshipScale = [0, 1, 3, 9];
export const defaultRelationships = [[9, 9, 1], [9, 3, 0], [0, 1, 9]];

export function technicalPriorities(weights, relationships) {
  const scores = specifications.map((_, column) =>
    weights.reduce((sum, weight, row) => sum + weight * relationships[row][column], 0)
  );
  const total = scores.reduce((sum, score) => sum + score, 0);

  return scores.map((score, index) => ({
    ...specifications[index],
    score,
    share: total ? 100 * score / total : 0,
    leads: score > 0 && score === Math.max(...scores),
  }));
}

export const testBudget = 8;

export const testOptions = [
  { id: 'pull', name: 'Controlled pull', minutes: 3, results: { R1: 7 }, protocol: `Pull the tape horizontally to ${pullForce} N and measure maximum base movement from a reference mark.` },
  { id: 'tear', name: 'Timed bench tear', minutes: 3, results: { R2: 5.7 }, protocol: 'Time an uncoached, one-handed tear by a lab peer, with the other hand off the device.' },
  { id: 'tab', name: 'Tape-end measurement', minutes: 2, results: { R3: 14 }, protocol: 'Measure the free tape left immediately after a one-handed tear.' },
  { id: 'tear-tab', name: 'Combined bench tear and tape-end measurement', minutes: 4, results: { R2: 5.7, R3: 14 }, protocol: 'Time the bench tear and measure the exposed tape end from the same run.' },
  {
    id: 'partner', name: 'Partner task trial', minutes: 4, results: { R2: 6.8 },
    protocol: 'Have the intended user tear tape with one hand while holding their workpiece. Time the tear and ask what got in the way.',
    observation: 'The partner completed the task without setting down the workpiece. The base shifted during the pull. “I had to reset my grip.”',
  },
];

export function planTests(selectedIds) {
  const selected = testOptions.filter(test => selectedIds.includes(test.id));
  const minutes = selected.reduce((sum, test) => sum + test.minutes, 0);
  const coverage = specifications.map(spec => ({
    ...spec,
    tests: selected.filter(test => Object.hasOwn(test.results, spec.id)),
  }));

  return {
    selected,
    minutes,
    remaining: testBudget - minutes,
    coverage,
    validatesTask: selected.some(test => test.observation),
  };
}

export function passes({ maximum, limit }, result) {
  return maximum ? result <= limit : result >= limit;
}
