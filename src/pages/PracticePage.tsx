import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PenTool, CheckCircle2, XCircle, Lightbulb, ArrowRight, RotateCcw } from 'lucide-react';
import { LearnLayout } from '../components/dashboard/LearnLayout';
import { useApp } from '../context/AppContext';

interface Drill {
  id: string;
  category: string;
  molecule: string;
  prompt: string;
  options: { label: string; isCorrect: boolean; feedback: string }[];
  why: string;
  rule: string;
}

const DRILLS: Drill[] = [
  {
    id: 'drill-chain-bend',
    category: 'Parent Chain',
    molecule: 'CH₃–CH₂–CH(CH₂CH₃)–CH₂–CH₂–CH₃',
    prompt: 'What is the length of the longest continuous carbon chain?',
    options: [
      { label: '5 carbons (pentane)', isCorrect: false, feedback: 'Trap! Tracing horizontally misses the longer bent path.' },
      { label: '6 carbons (hexane)', isCorrect: true, feedback: 'Exact! The longest unbroken carbon path has 6 carbons.' },
      { label: '7 carbons (heptane)', isCorrect: false, feedback: 'Too high—you cannot double back across a branch.' },
    ],
    why: 'Single C–C bonds rotate freely in 3D solution. Drawing orientation never changes which carbon chain is longest.',
    rule: 'Parent chain = longest unbroken continuous carbon chain.',
  },
  {
    id: 'drill-alkene-prio',
    category: 'Numbering Priority',
    molecule: 'CH₃–CH=CH–CH(CH₃)–CH₃',
    prompt: 'Which numbering direction follows IUPAC rules?',
    options: [
      { label: 'Left-to-right (double bond gets C-2)', isCorrect: true, feedback: 'Yes! Multiple bonds outrank simple alkyl branches.' },
      { label: 'Right-to-left (methyl branch gets C-2)', isCorrect: false, feedback: 'Wrong—alkyl branches never beat C=C double bonds.' },
    ],
    why: 'The pi bond in C=C is a reactive site and takes numbering precedence over inert saturated alkyl branches.',
    rule: 'Multiple bonds beat alkyl branches and halogens.',
  },
  {
    id: 'drill-seniority',
    category: 'Seniority Ladder',
    molecule: 'CH₃–CH(OH)–CH₂–COOH',
    prompt: 'Which group determines the principal suffix?',
    options: [
      { label: '–COOH → suffix “-oic acid”', isCorrect: true, feedback: 'Spot on! –OH is demoted to the prefix “3-hydroxy-”.' },
      { label: '–OH → suffix “-ol”', isCorrect: false, feedback: 'Incorrect—carboxylic acid outranks alcohol.' },
      { label: 'Both groups get suffixes', isCorrect: false, feedback: 'Never! A name may only have ONE principal suffix.' },
    ],
    why: 'IUPAC seniority assigns a single chemical family suffix so reactivity remains unambiguous.',
    rule: '–COOH > –COOR > –CONH₂ > –CHO > –CO– > –OH > –NH₂.',
  },
  {
    id: 'drill-alpha',
    category: 'Alphabetical Order',
    molecule: 'CH₃–CH(Br)–CH₂–CH₂–Cl',
    prompt: 'How are the two halogen prefixes ordered in the final name?',
    options: [
      { label: '3-bromo-1-chlorobutane', isCorrect: true, feedback: 'Correct! Lowest locants (1,3) + alphabetical order (b before c).' },
      { label: '1-chloro-3-bromobutane', isCorrect: false, feedback: 'Prefixes are alphabetized, not sorted by locant number.' },
    ],
    why: 'Locant numbering and prefix ordering are two separate steps in IUPAC nomenclature.',
    rule: 'Sort base prefix names alphabetically (ignore di-/tri-/tetra-).',
  },
  {
    id: 'drill-punctuation',
    category: 'Punctuation',
    molecule: 'CH₃–CH(CH₃)–CH₂–CH(CH₃)–CH₃',
    prompt: 'Which written form uses exact IUPAC punctuation?',
    options: [
      { label: '2,4-dimethylpentane', isCorrect: true, feedback: 'Perfect! Comma between numbers, hyphen before letters, no spaces.' },
      { label: '2-4 dimethyl pentane', isCorrect: false, feedback: 'Punctuation error—use commas between numbers and no spaces.' },
      { label: '2,4-methylpentane', isCorrect: false, feedback: 'Missing the multiplier prefix “di-”.' },
    ],
    why: 'Exact punctuation removes ambiguity when structures have multiple branches or complex locants.',
    rule: 'Commas between digits • hyphens between digits and letters.',
  },
];

export const PracticePage: React.FC = () => {
  const { markDrillCompleted, openWhy } = useApp();
  const [idx, setIdx] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const drill = DRILLS[idx];

  const handleChoose = (optIdx: number) => {
    if (choice !== null) return;
    setChoice(optIdx);
    if (drill.options[optIdx].isCorrect) {
      setScore((s) => s + 1);
      markDrillCompleted(drill.id, drill.category);
    }
  };

  const reset = () => {
    setIdx(0);
    setChoice(null);
    setScore(0);
  };

  return (
    <LearnLayout>
      <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-indigo/10 dark:border-white/10 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-violet font-semibold mb-1">
              <PenTool className="w-3.5 h-3.5" />
              <span>Skill-Building Drills</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-midnight dark:text-surface">
              Interactive Practice Drills
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold px-3 py-1.5 rounded-xl bg-white dark:bg-midnight-card border border-indigo/10 dark:border-white/10">
              Score: <strong className="text-success">{score}/{DRILLS.length}</strong>
            </span>
            <button
              type="button"
              onClick={reset}
              aria-label="Reset drills"
              className="w-8 h-8 rounded-xl border border-indigo/10 dark:border-white/10 flex items-center justify-center text-slatec hover:text-midnight dark:hover:text-white"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Drill Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {DRILLS.map((d, i) => (
            <button
              key={d.id}
              type="button"
              onClick={() => {
                setIdx(i);
                setChoice(null);
              }}
              className={`shrink-0 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                i === idx
                  ? 'bg-violet text-white border-violet'
                  : 'bg-white dark:bg-midnight-card border-indigo/10 dark:border-white/10 text-slatec-dark dark:text-slatec-light'
              }`}
            >
              {i + 1}. {d.category}
            </button>
          ))}
        </div>

        {/* Drill Card */}
        <div className="chem-surface rounded-3xl p-6 sm:p-7 space-y-5">
          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase font-semibold text-cyan-deep dark:text-cyan">
              {drill.category}
            </span>
            <h2 className="font-display text-xl font-bold text-midnight dark:text-surface">
              {drill.prompt}
            </h2>
            <p className="font-mono text-sm px-4 py-3 rounded-xl bg-midnight text-cyan border border-white/10">
              {drill.molecule}
            </p>
          </div>

          <div className="space-y-2.5">
            {drill.options.map((opt, optIdx) => {
              const selected = choice === optIdx;
              return (
                <button
                  key={opt.label}
                  type="button"
                  disabled={choice !== null}
                  onClick={() => handleChoose(optIdx)}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium flex items-center justify-between gap-3 transition-colors ${
                    choice !== null
                      ? opt.isCorrect
                        ? 'border-success bg-success-soft dark:bg-success/15 text-success'
                        : selected
                        ? 'border-danger bg-danger-soft dark:bg-danger/15 text-danger'
                        : 'border-indigo/10 dark:border-white/10 opacity-55'
                      : 'border-indigo/10 dark:border-white/10 bg-surface dark:bg-midnight hover:border-violet/45'
                  }`}
                >
                  <span>{opt.label}</span>
                  {choice !== null && opt.isCorrect && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  {choice !== null && selected && !opt.isCorrect && <XCircle className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </div>

          {choice !== null && (
            <div className="p-4 rounded-2xl bg-surface dark:bg-midnight border border-indigo/10 dark:border-white/10 space-y-3 animate-fade-in">
              <p className="text-sm text-midnight dark:text-surface">
                {drill.options[choice].feedback}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-indigo/10 dark:border-white/10">
                <button
                  type="button"
                  onClick={() =>
                    openWhy({
                      title: drill.category,
                      simpleExplanation: drill.why,
                      chemicalReasoning: drill.rule,
                      example: drill.molecule,
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet hover:underline"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Why?</span>
                </button>

                {idx < DRILLS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setIdx((i) => i + 1);
                      setChoice(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet text-white text-xs font-semibold"
                  >
                    <span>Next drill</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <Link
                    to="/learn/exams"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-midnight dark:bg-violet text-white text-xs font-semibold"
                  >
                    <span>Try Timed Exam Simulator</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </LearnLayout>
  );
};
