import type { AchievementBadge } from '../types';

export const ACHIEVEMENTS: AchievementBadge[] = [
  {
    id: 'carbon-detective',
    title: 'Carbon Detective',
    description: 'Complete your first organic nomenclature lesson.',
    iconKey: 'search',
    xpBonus: 50,
    requirementLabel: '1 lesson completed',
  },
  {
    id: 'chain-master',
    title: 'Chain Master',
    description: 'Complete the foundational chain & numbering lessons (Lessons 1–3).',
    iconKey: 'git-branch',
    xpBonus: 100,
    requirementLabel: 'Lessons 1–3 completed',
  },
  {
    id: 'locant-specialist',
    title: 'Locant Specialist',
    description: 'Score 80% or higher on any exam-style practice quiz or timed exam.',
    iconKey: 'hash',
    xpBonus: 120,
    requirementLabel: '80%+ quiz score',
  },
  {
    id: 'functional-group-expert',
    title: 'Functional Group Expert',
    description: 'Explore all 5 categories in the Visual Isomer Explorer.',
    iconKey: 'flask',
    xpBonus: 150,
    requirementLabel: '5 isomer types explored',
  },
  {
    id: 'naming-apprentice',
    title: 'Naming Apprentice',
    description: 'Walk through 3 compounds in the Interactive IUPAC Naming Engine.',
    iconKey: 'award',
    xpBonus: 100,
    requirementLabel: '3 compounds named',
  },
  {
    id: 'iupac-master',
    title: 'IUPAC Master',
    description: 'Complete all 11 lessons in the organic nomenclature curriculum.',
    iconKey: 'crown',
    xpBonus: 300,
    requirementLabel: '11 / 11 lessons completed',
  },
  {
    id: 'streak-starter',
    title: 'Consistent Learner',
    description: 'Maintain a learning streak of 3 or more days.',
    iconKey: 'flame',
    xpBonus: 75,
    requirementLabel: '3-day streak',
  },
  {
    id: 'daily-solver',
    title: 'Daily Sharpener',
    description: 'Solve a Daily Chemistry Challenge.',
    iconKey: 'target',
    xpBonus: 50,
    requirementLabel: '1 daily challenge solved',
  },
];

export interface MasteryLevel {
  level: number;
  title: string;
  minXp: number;
  maxXp: number;
}

export const MASTERY_LEVELS: MasteryLevel[] = [
  { level: 1, title: 'Curious Beginner', minXp: 0, maxXp: 199 },
  { level: 2, title: 'Chain Spotter', minXp: 200, maxXp: 499 },
  { level: 3, title: 'Structure Builder', minXp: 500, maxXp: 899 },
  { level: 4, title: 'Rule Analyst', minXp: 900, maxXp: 1399 },
  { level: 5, title: 'Nomenclature Specialist', minXp: 1400, maxXp: 1999 },
  { level: 6, title: 'IUPAC Strategist', minXp: 2000, maxXp: 99999 },
];

export function getMasteryLevel(xp: number): {
  current: MasteryLevel;
  next: MasteryLevel | null;
  progressPercent: number;
} {
  let idx = 0;
  for (let i = 0; i < MASTERY_LEVELS.length; i++) {
    if (xp >= MASTERY_LEVELS[i].minXp) idx = i;
  }
  const current = MASTERY_LEVELS[idx];
  const next = MASTERY_LEVELS[idx + 1] ?? null;
  if (!next) {
    return { current, next: null, progressPercent: 100 };
  }
  const span = next.minXp - current.minXp;
  const progressPercent = Math.min(100, Math.max(0, Math.round(((xp - current.minXp) / span) * 100)));
  return { current, next, progressPercent };
}
