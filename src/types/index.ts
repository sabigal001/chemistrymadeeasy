export type EducationLevel =
  | 'SS1'
  | 'SS2'
  | 'SS3 / WAEC / NECO'
  | 'JAMB / UTME'
  | 'IJMB / JUPEB'
  | 'Undergraduate / Self-Study';

export type PlanTier = 'free' | 'pro';

export interface DemoUserProfile {
  name: string;
  email?: string;
  level: EducationLevel;
  examGoal: 'WAEC' | 'NECO' | 'JAMB' | 'IJMB' | 'General Mastery';
  weeklyGoalMinutes: number;
  plan: PlanTier;
  isSignedIn: boolean;
  joinedAt: string;
}

export type ExamStyle = 'JAMB' | 'WAEC' | 'NECO' | 'IJMB';
export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Challenge';

export type LessonTopicId =
  | 'intro_nomenclature'
  | 'parent_roots'
  | 'longest_chain'
  | 'numbering_locants'
  | 'substituents'
  | 'functional_priority'
  | 'alcohols_carbonyls'
  | 'acids_esters'
  | 'halos_aromatics'
  | 'multiple_bonds'
  | 'putting_together';

export interface LessonKnowledgeCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  whyExplanation: string;
}

export interface LessonWorkedExample {
  title: string;
  formula: string;
  name: string;
  steps: string[];
  tip: string;
}

export interface LessonGuidedActivity {
  prompt: string;
  choices: { label: string; isCorrect: boolean; feedback: string }[];
  hint: string;
}

export interface LessonItem {
  id: string;
  number: number;
  slug: string;
  topicId: LessonTopicId;
  title: string;
  category: 'Foundations' | 'Hydrocarbons' | 'Functional Groups' | 'Advanced';
  difficulty: DifficultyLevel;
  durationMinutes: number;
  xpReward: number;
  isFreePreview: boolean;
  summary: string;
  objectives: string[];
  sections: {
    heading: string;
    body: string;
    callout?: string;
  }[];
  keyRule: string;
  whyExplanation: string;
  misconception: string;
  visualExample: {
    condensed: string;
    iupacName: string;
    caption: string;
    highlightParts?: { label: string; role: string }[];
  };
  workedExamples: LessonWorkedExample[];
  guidedActivity: LessonGuidedActivity;
  knowledgeChecks: LessonKnowledgeCheck[];
  commonMistakes: string[];
  takeaways: string[];
}

export type FunctionalGroupType =
  | 'alkane'
  | 'alkene'
  | 'alkyne'
  | 'alcohol'
  | 'aldehyde'
  | 'ketone'
  | 'carboxylic_acid'
  | 'ester'
  | 'amine'
  | 'amide'
  | 'aromatic'
  | 'cyclic_alkane'
  | 'haloalkane';

export interface MoleculeAtom {
  id: string;
  label: string;
  element: 'C' | 'O' | 'N' | 'Cl' | 'Br' | 'F' | 'I' | 'H' | 'Group';
  x: number;
  y: number;
  chainNumber?: number;
  altChainNumber?: number;
  role: 'parent' | 'functional' | 'substituent' | 'oxygen' | 'hydrogen' | 'ring';
  tooltip: string;
}

export interface MoleculeBond {
  from: string;
  to: string;
  order: 1 | 2 | 3 | 'aromatic';
  role?: 'parent' | 'functional' | 'substituent';
}

export interface NamingStepDetail {
  stepNumber: number;
  key: 'functional_group' | 'parent_chain' | 'numbering' | 'substituents' | 'arrange_prefixes' | 'suffix' | 'final';
  title: string;
  whatToDo: string;
  whyItMatters: string;
  example: string;
  commonMistake: string;
  hint: string;
  explanation: string;
  ruleCitation: string;
  highlightRoles: ('parent' | 'functional' | 'substituent' | 'oxygen' | 'ring')[];
  highlightAtomIds?: string[];
  badge: string;
  outputFragment: string;
  choices?: { label: string; isCorrect: boolean; feedback: string }[];
}

export interface IupacCompoundInput {
  id: string;
  title: string;
  formula: string;
  condensedFormula: string;
  family: string;
  difficulty: DifficultyLevel;
  description: string;
  isFreePreview?: boolean;
  isCyclic?: boolean;
  isAromatic?: boolean;
  isEster?: boolean;
  esterAlkyl?: string;
  parentCarbons: number;
  principalGroup: FunctionalGroupType;
  multipleBondPositions?: { type: 'ene' | 'yne'; position: number }[];
  principalGroupPositions?: number[];
  substituents: {
    name: string; // e.g., 'methyl', 'ethyl', 'bromo', 'chloro', 'hydroxy', 'amino', 'oxo', 'nitro'
    position: number;
    atomIds?: string[];
  }[];
  supportedScope: 'supported' | 'out_of_scope';
  outOfScopeReason?: string;
  // Explicit geometry for rich interactive SVG rendering
  atoms: MoleculeAtom[];
  bonds: MoleculeBond[];
  // Optional alternative wrong name to teach trap
  commonTrapName?: string;
  commonTrapReason?: string;
  // Custom pedagogical hints overriding defaults where helpful
  stepNotes?: Partial<Record<NamingStepDetail['key'], {
    explanation?: string;
    hint?: string;
    commonMistake?: string;
    whyItMatters?: string;
  }>>;
  expectedName?: string;
  legacyName?: string;
}

export interface IupacEngineResult {
  supported: boolean;
  outOfScopeReason?: string;
  finalName: string;
  parentRoot: string;
  infix: string;
  suffix: string;
  prefixes: string[];
  principalPriorityRank: number;
  locantSummary: string;
  steps: NamingStepDetail[];
}

export interface IsomerCompoundInfo {
  name: string;
  condensed: string;
  structuralType: string;
  boilingPoint?: string;
  meltingPoint?: string;
  polarity?: string;
  notes: string;
  diagramKey:
    | 'butane'
    | 'isobutane'
    | 'propan-1-ol'
    | 'propan-2-ol'
    | 'ethanol'
    | 'methoxymethane'
    | 'cis-but-2-ene'
    | 'trans-but-2-ene'
    | 's-2-chlorobutane'
    | 'r-2-chlorobutane';
}

export interface IsomerCategoryModel {
  id: string;
  type: 'Chain' | 'Position' | 'Functional Group' | 'Geometrical' | 'Optical';
  title: string;
  subtitle: string;
  molecularFormula: string;
  conceptSummary: string;
  whyAreTheyIsomers: string;
  keyRule: string;
  educationalInsight: string;
  differences: { aspect: string; a: string; b: string }[];
  compoundA: IsomerCompoundInfo;
  compoundB: IsomerCompoundInfo;
  checkQuestion: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface PracticeQuestion {
  id: string;
  sourceType: 'original_practice';
  examStyle: ExamStyle;
  topic: string;
  subtopic: string;
  recommendedLessonSlug: string;
  difficulty: DifficultyLevel;
  question: string;
  condensedMolecule?: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  whyExplanation: string;
  ruleToRemember: string;
  misconception: string;
  steps?: string[];
}

export interface QuizConfig {
  mode: 'practice' | 'exam';
  examStyle: ExamStyle | 'ALL';
  topic: string;
  difficulty: DifficultyLevel | 'ALL';
  questionCount: number;
  timeLimitMinutes: number;
}

export interface QuizAnswerEntry {
  questionId: string;
  selectedOptionIndex: number | null;
  isCorrect: boolean;
  flagged?: boolean;
}

export interface QuizAttemptResult {
  id: string;
  timestamp: number;
  config: QuizConfig;
  totalQuestions: number;
  score: number;
  percentage: number;
  correctAnswers: number;
  wrongAnswers: number;
  unanswered: number;
  timeSpentSeconds: number;
  topicBreakdown: Record<
    string,
    { total: number; correct: number; percentage: number }
  >;
  userAnswers: QuizAnswerEntry[];
  recommendedLessonSlugs: string[];
}

export interface MistakeRecord {
  questionId: string;
  examStyle: ExamStyle;
  topic: string;
  question: string;
  selectedOptionIndex: number;
  correctOptionIndex: number;
  timestamp: number;
  attemptsCount: number;
}

export interface ActivityEntry {
  id: string;
  timestamp: number;
  type: 'lesson' | 'quiz' | 'naming' | 'isomer' | 'challenge' | 'achievement' | 'drill';
  title: string;
  detail: string;
  xpEarned?: number;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  iconKey: 'search' | 'git-branch' | 'hash' | 'flask' | 'award' | 'crown' | 'flame' | 'target';
  xpBonus: number;
  requirementLabel: string;
}

export interface WhyContextData {
  title: string;
  simpleExplanation: string;
  chemicalReasoning: string;
  example?: string;
  misconception?: string;
  ruleCitation?: string;
}

export interface DailyChallengeItem {
  id: string;
  title: string;
  molecule: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  whyExplanation: string;
  xpReward: number;
}

export interface PersistedLearningState {
  profile: DemoUserProfile;
  completedLessonIds: string[];
  namedCompoundIds: string[];
  exploredIsomerIds: string[];
  completedDrillIds: string[];
  completedDailyChallengeIds: string[];
  unlockedAchievementIds: string[];
  xp: number;
  streak: number;
  lastActiveDate: string;
  studyMinutesThisWeek: number;
  testHistory: QuizAttemptResult[];
  mistakes: MistakeRecord[];
  recentActivity: ActivityEntry[];
}
