import { pullForce, specifications } from './case.js?v=1.14.0';

const number = String.raw`[+-]?(?:\d+(?:\.\d+)?|\.\d+)`;
const lengthUnits = 'mm|cm|m|inches|inch|in|millimet(?:er|re)s?|centimet(?:er|re)s?|met(?:er|re)s?';

export function checkNeed(statement) {
  const hasTask = /\b(tear|cut|rip|dispense|detach|separate|break)\b/i.test(statement) && /\btape\b/i.test(statement);
  const hasConstraint = /\b(?:one|single|1)[ -]+hand(?:ed)?\b|\b(?:free|other) hand\b/i.test(statement);
  const hasContext = /\b(?:hold(?:s|ing)?|held|grip(?:s|ping)?|stabili[sz](?:e|ing)|secur(?:e|ing)|keep(?:s|ing)?)\b.*\b(?:jig|pieces?|workpiece|assembly|work)\b/i.test(statement);
  const namesFeature = /\b(?:weight(?:ed)? base|rubber|suction|ballast|clamp|serrated|feet|pads?|bolts?|acrylic)\b/i.test(statement);

  return {
    task: hasTask,
    constraint: hasConstraint && hasContext,
    feature: namesFeature,
  };
}

export function checkRequirement(statement) {
  const text = statement.trim().replace(/\s+/g, ' ');
  const parts = text.match(/^when\s+(.+?),\s*the\s+([^,]+?)\s+shall\s+([^.!?].*)$/i);
  const trigger = parts?.[1] ?? text.split(/\bshall\b/i)[0];
  const response = parts?.[3] ?? (text.split(/\bshall\b/i)[1] || text);
  const force = trigger.match(new RegExp(`(?<![\\w.])(${number})\\s*(?:n|newtons?)\\b`, 'i'));
  const bound = response.match(new RegExp(`(no more than|at most|less than or equal to|shall not exceed|not exceed(?:ing)?|up to|<=|≤|maximum(?: of)?|less than|under|<|at least|>=|≥|more than|>)\\s*(${number})(?:\\s*(${lengthUnits})\\b)?(?![\\w.])`, 'i'));
  const length = bound?.[3] ?? response.match(new RegExp(`(${number})\\s*(${lengthUnits})\\b`, 'i'))?.[2];
  const pull = /\bpull(?:s|ed|ing)?\b|\bappl(?:y|ies|ied|ying)\b/i;
  const horizontal = /\bhorizontal\s+(?:[\d.]+\s*N\s+)?(?:pull|force|load)\b|\bpull(?:s|ed|ing)?(?:\s+\w+){0,3}\s+horizontally\b/i;
  const onWorkbench = /\bdry(?:[ -]+[\w-]+){0,2}\s+laminate\b.*\b(?:workbench|bench|work surface)\b/i;
  const slideMetric = /\b(slide(?:s|d)?|sliding|displacement|mov(?:e|es|ement|ing)|shift(?:s|ed|ing)?|travel)\b/i;
  const inclusiveMaximum = /^(no more than|at most|less than or equal to|shall not exceed|not exceed(?:ing)?|up to|<=|≤|maximum(?: of)?)$/i;

  return {
    syntax: Boolean(parts),
    condition: pull.test(trigger) && /\btape\b/i.test(trigger) && horizontal.test(trigger) &&
      Number(force?.[1]) === pullForce && onWorkbench.test(text),
    metric: slideMetric.test(response),
    threshold: Boolean(bound && inclusiveMaximum.test(bound[1]) && Number(bound[2]) === specifications[0].limit),
    units: /^(?:mm|millimet(?:er|re)s?)$/i.test(length ?? ''),
  };
}
