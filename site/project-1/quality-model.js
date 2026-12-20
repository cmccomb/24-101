import { needs, specifications } from './case.js?v=1.13.0';

export const ratingScale = [1, 2, 3, 4, 5];
export const relationshipScale = [0, 1, 3, 9];
export const defaultRelationships = [[9, 9, 1], [9, 3, 0], [0, 1, 9]];
export const defaultGoals = [4, 4, 4];

export const benchmarks = [
  {
    id: 'baseline', name: 'Current dispenser', short: 'Current',
    ratings: [2, 2, 4], estimates: { R1: 8, R2: 6.2, R3: 15 },
    feature: 'Uses the original base and cutter.',
  },
  {
    id: 'grip-base', name: 'Wide grip base', short: 'Grip base',
    ratings: [3, 5, 4], estimates: { R1: 3.5, R2: 5.3, R3: 15 },
    feature: 'Adds grip pads and uses more of the acrylic sheet.',
  },
  {
    id: 'cutter-guide', name: 'Close cutter guide', short: 'Cutter guide',
    ratings: [4, 2, 2], estimates: { R1: 7.8, R2: 4.2, R3: 9 },
    feature: 'Brings the guide closer to the cutter and keeps the original footprint.',
  },
];

export const roofScale = [
  { value: 2, symbol: '++', label: 'Strong synergy' },
  { value: 1, symbol: '+', label: 'Synergy' },
  { value: 0, symbol: '0', label: 'No known link' },
  { value: -1, symbol: '−', label: 'Tradeoff' },
  { value: -2, symbol: '−−', label: 'Strong tradeoff' },
];

export const roofPairs = [
  { metrics: ['R1', 'R3'], rating: 0, reason: 'The case gives no direct link between base movement and the length of the tape end.' },
  { metrics: ['R1', 'R2'], rating: 1, reason: 'A steadier base can shorten the tear by reducing the need to reset your grip.' },
  { metrics: ['R2', 'R3'], rating: -1, reason: 'A closer cutter guide can shorten the tear and leave less tape exposed.' },
];

export function technicalPriorities(weights, relationships) {
  const scores = specifications.map((_, column) =>
    weights.reduce((sum, weight, row) => sum + weight * relationships[row][column], 0)
  );
  const total = scores.reduce((sum, score) => sum + score, 0);
  const largest = Math.max(...scores);

  return scores.map((score, index) => ({
    ...specifications[index],
    score,
    share: total ? 100 * score / total : 0,
    leads: score > 0 && Math.abs(score - largest) < 1e-9,
  }));
}

export function adjustedWeights(weights, goals) {
  return weights.map((weight, row) => weight * goals[row] / benchmarks[0].ratings[row]);
}

export function targetShortfall({ maximum, limit }, estimate) {
  return Math.max(0, maximum ? estimate - limit : limit - estimate);
}

export const startingPriorities = technicalPriorities(needs.map(need => need.weight), defaultRelationships);
