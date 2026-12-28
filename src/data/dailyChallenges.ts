import type { DailyChallengeItem } from '../types';

export const DAILY_CHALLENGES: DailyChallengeItem[] = [
  {
    id: 'dc-1',
    title: 'First Point of Difference',
    molecule: 'CH₃–C(CH₃)₂–CH₂–CH(CH₃)–CH₃',
    prompt: 'Which numbering set wins under IUPAC lowest-locant rules?',
    options: ['2,2,4-trimethylpentane', '2,4,4-trimethylpentane', '2,4-dimethylhexane'],
    correctIndex: 0,
    explanation: 'Compare locants one by one from left to right: (2, 2, 4) vs (2, 4, 4). At the second number, 2 is lower than 4, so 2,2,4- wins.',
    whyExplanation: 'IUPAC compares locant sets at the first point of difference rather than adding the numbers together.',
    xpReward: 40,
  },
  {
    id: 'dc-2',
    title: 'Alkene vs Branch Priority',
    molecule: 'CH₃–CH=CH–CH(CH₃)–CH₃',
    prompt: 'What is the systematic IUPAC name of this alkene?',
    options: ['2-methylpent-3-ene', '4-methylpent-2-ene', '4-methylpent-3-ene'],
    correctIndex: 1,
    explanation: 'The double bond outranks the methyl branch. Numbering from the left puts the C=C bond at C-2 (instead of C-3), placing the methyl at C-4.',
    whyExplanation: 'Multiple bonds (C=C and C≡C) are reactive functional sites, so they take numbering priority over simple alkyl substituents.',
    xpReward: 40,
  },
  {
    id: 'dc-3',
    title: 'Seniority Showdown',
    molecule: 'CH₃–CH(OH)–CH₂–COOH',
    prompt: 'When –COOH and –OH appear together, how is the –OH group named?',
    options: ['Suffix “-ol”', 'Prefix “hydroxy-”', 'Ignored in the name'],
    correctIndex: 1,
    explanation: 'Carboxylic acid (–COOH) outranks alcohol (–OH). So –COOH gets the suffix “-oic acid” and –OH is demoted to the prefix “3-hydroxy-”.',
    whyExplanation: 'An IUPAC name can have only one principal characteristic suffix. Subordinate functional groups become prefixes.',
    xpReward: 40,
  },
  {
    id: 'dc-4',
    title: 'Ester Word Order',
    molecule: 'CH₃–CH₂–COO–CH₃',
    prompt: 'Which name correctly identifies this ester?',
    options: ['ethyl methanoate', 'methyl propanoate', 'propyl ethanoate'],
    correctIndex: 1,
    explanation: 'The group attached to the single-bonded oxygen is methyl (–CH₃). The carbonyl side has 3 carbons (CH₃–CH₂–C=O) → propanoate.',
    whyExplanation: 'Esters always follow: [alkyl on single-bonded O] + [acyl chain containing C=O + -oate].',
    xpReward: 40,
  },
];

export function getTodaysChallenge(): DailyChallengeItem {
  const dayIndex = Math.floor(Date.now() / 86400000) % DAILY_CHALLENGES.length;
  return DAILY_CHALLENGES[dayIndex];
}
