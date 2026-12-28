import React, { useMemo, useState } from 'react';
import {
  FlaskConical,
  Lightbulb,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Info,
  Eye,
  EyeOff,
} from 'lucide-react';
import { LearnLayout } from '../components/dashboard/LearnLayout';
import { MoleculeCanvas } from '../components/chemistry/MoleculeCanvas';
import { NOMENCLATURE_EXAMPLES } from '../data/nomenclatureExamples';
import { solveIupacName } from '../features/nomenclature/engine/iupacEngine';
import { useApp } from '../context/AppContext';

export const NamingEnginePage: React.FC = () => {
  const { state, isProActive, openProGate, openWhy, markCompoundNamed, pushToast } = useApp();
  const [selectedId, setSelectedId] = useState(NOMENCLATURE_EXAMPLES[0].id);
  const [stepIdx, setStepIdx] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const compound =
    NOMENCLATURE_EXAMPLES.find((c) => c.id === selectedId) ?? NOMENCLATURE_EXAMPLES[0];

  const solved = useMemo(() => solveIupacName(compound), [compound]);
  const activeStep = solved.steps[stepIdx] ?? null;

  const handleSelectCompound = (id: string) => {
    const target = NOMENCLATURE_EXAMPLES.find((c) => c.id === id);
    if (!target) return;
    if (!target.isFreePreview && !isProActive) {
      openProGate(`Naming Engine: ${target.family}`);
      return;
    }
    setSelectedId(id);
    setStepIdx(0);
    setShowHint(false);
    setRevealed(false);
  };

  const handleNext = () => {
    if (!solved.supported) return;
    if (stepIdx < solved.steps.length - 1) {
      const nextIdx = stepIdx + 1;
      setStepIdx(nextIdx);
      setShowHint(false);
      setRevealed(false);
      if (nextIdx === solved.steps.length - 1) {
        const firstTime = !state.namedCompoundIds.includes(compound.id);
        markCompoundNamed(compound.id, solved.finalName);
        if (firstTime) {
          pushToast(`Completed naming ${solved.finalName}! +30 XP`, 'success');
        }
      }
    }
  };

  const handlePrev = () => {
    if (stepIdx > 0) {
      setStepIdx((p) => p - 1);
      setShowHint(false);
      setRevealed(false);
    }
  };

  return (
    <LearnLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-indigo/10 dark:border-white/10 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-violet font-semibold mb-1">
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Deterministic IUPAC Rules Engine</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-midnight dark:text-surface">
              Interactive Naming Engine
            </h1>
            <p className="text-sm text-slatec-dark dark:text-slatec-light mt-1">
              Solve organic names one rule at a time. Inspect atoms, compare numbering, and tap “Why?” at every step.
            </p>
          </div>
          <span className="font-mono text-xs px-3 py-1.5 rounded-xl bg-white dark:bg-midnight-card border border-indigo/10 dark:border-white/10">
            {state.namedCompoundIds.length} compounds completed
          </span>
        </div>

        {/* Compound Picker */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {NOMENCLATURE_EXAMPLES.map((c) => {
            const active = c.id === compound.id;
            const locked = !c.isFreePreview && !isProActive;
            const done = state.namedCompoundIds.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleSelectCompound(c.id)}
                className={`shrink-0 px-3.5 py-2 rounded-xl border text-left transition-all ${
                  active
                    ? 'bg-midnight dark:bg-violet text-white border-transparent shadow-sm'
                    : 'bg-white dark:bg-midnight-card border-indigo/10 dark:border-white/10 hover:border-violet/45'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase opacity-75">
                  <span>{c.family}</span>
                  {done && <CheckCircle2 className="w-3 h-3 text-success" />}
                  {locked && <Lock className="w-3 h-3" />}
                </div>
                <span className="text-xs font-semibold block mt-0.5 whitespace-nowrap">
                  {c.supportedScope === 'out_of_scope' ? 'Bridged System (Scope)' : c.formula}
                </span>
              </button>
            );
          })}
        </div>

        {/* Out-of-scope transparent handling */}
        {!solved.supported ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7">
              <MoleculeCanvas
                atoms={compound.atoms}
                bonds={compound.bonds}
                showNumbers={false}
                caption={compound.formula}
              />
            </div>
            <div className="lg:col-span-5 chem-surface rounded-2xl p-6 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-cyan-deep dark:text-cyan">
                <Info className="w-4 h-4" />
                <span>Outside Supported Demo Scope</span>
              </div>
              <h2 className="font-display text-xl font-bold text-midnight dark:text-surface">
                {compound.title}
              </h2>
              <p className="text-sm text-slatec-dark dark:text-slatec-light leading-relaxed">
                {solved.outOfScopeReason}
              </p>
              <p className="text-xs text-slatec">
                Supported families: acyclic alkanes, alkenes, alkynes, alcohols, aldehydes, ketones, carboxylic acids, esters, amines, amides, haloalkanes, polyfunctional combinations, basic cyclic rings, and basic aromatic benzene derivatives.
              </p>
              <button
                type="button"
                onClick={() => handleSelectCompound(NOMENCLATURE_EXAMPLES[0].id)}
                className="px-4 py-2 rounded-xl bg-violet text-white text-xs font-semibold"
              >
                Return to 2-methylbutan-1-ol
              </button>
            </div>
          </div>
        ) : (
          /* Full Interactive Workspace */
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* LEFT: Molecular Structure */}
              <div className="lg:col-span-7 space-y-3">
                <MoleculeCanvas
                  atoms={compound.atoms}
                  bonds={compound.bonds}
                  highlightRoles={activeStep?.highlightRoles ?? []}
                  showNumbers={stepIdx >= 2}
                  isAromatic={compound.isAromatic}
                  caption={`${compound.formula} • ${compound.family}`}
                />
                <div className="chem-surface rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-indigo dark:text-cyan font-semibold">
                    {compound.condensedFormula}
                  </span>
                  <span className="text-slatec">{compound.difficulty}</span>
                </div>
              </div>

              {/* RIGHT: Step-by-Step Panel */}
              <div className="lg:col-span-5 chem-surface rounded-2xl p-6 space-y-5">
                {activeStep && (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-violet">
                          Step {activeStep.stepNumber} of {solved.steps.length}
                        </span>
                        <h2 className="font-display text-lg font-bold text-midnight dark:text-surface mt-0.5 leading-snug">
                          {activeStep.title}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          openWhy({
                            title: activeStep.title,
                            simpleExplanation: activeStep.explanation,
                            chemicalReasoning: activeStep.whyItMatters,
                            example: activeStep.example,
                            misconception: activeStep.commonMistake,
                            ruleCitation: activeStep.ruleCitation,
                          })
                        }
                        className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-violet-soft dark:bg-violet/15 text-violet text-xs font-semibold border border-violet/25 hover:bg-violet hover:text-white transition-colors"
                      >
                        <Lightbulb className="w-3.5 h-3.5" />
                        <span>Why?</span>
                      </button>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-slatec block mb-1">
                          What to do
                        </span>
                        <p className="text-midnight dark:text-surface leading-relaxed">
                          {activeStep.whatToDo}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-xl bg-surface dark:bg-midnight border border-indigo/10 dark:border-white/10">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-indigo dark:text-cyan font-semibold">
                            Step result
                          </span>
                          <button
                            type="button"
                            onClick={() => setRevealed((r) => !r)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-violet hover:underline"
                          >
                            {revealed || stepIdx === 6 ? (
                              <>
                                <EyeOff className="w-3 h-3" /> Hide
                              </>
                            ) : (
                              <>
                                <Eye className="w-3 h-3" /> Reveal
                              </>
                            )}
                          </button>
                        </div>
                        {revealed || stepIdx === 6 ? (
                          <div className="space-y-1.5">
                            <p className="font-mono text-sm font-bold text-violet">
                              {activeStep.outputFragment}
                            </p>
                            <p className="text-xs text-slatec-dark dark:text-slatec-light leading-relaxed">
                              {activeStep.explanation}
                            </p>
                          </div>
                        ) : (
                          <p className="text-xs text-slatec">
                            Think through this step first, then click <strong>Reveal</strong> or advance to check your reasoning.
                          </p>
                        )}
                      </div>

                      {/* Hint & Common Mistake toggles */}
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setShowHint((h) => !h)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-soft dark:bg-cyan/10 text-cyan-deep dark:text-cyan border border-cyan/30 text-xs font-semibold"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          <span>{showHint ? 'Hide hint' : 'Show hint'}</span>
                        </button>
                      </div>

                      {showHint && (
                        <p className="text-xs p-3 rounded-xl bg-cyan-soft/70 dark:bg-cyan/10 border border-cyan/25 text-indigo dark:text-cyan leading-relaxed">
                          {activeStep.hint}
                        </p>
                      )}

                      <div className="p-3 rounded-xl bg-danger-soft/70 dark:bg-danger/10 border border-danger/20 flex items-start gap-2 text-xs">
                        <AlertTriangle className="w-3.5 h-3.5 text-danger shrink-0 mt-0.5" />
                        <span className="text-midnight dark:text-surface leading-relaxed">
                          <strong>Watch out:</strong> {activeStep.commonMistake}
                        </span>
                      </div>
                    </div>

                    {/* Step Navigation */}
                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-indigo/10 dark:border-white/10">
                      <button
                        type="button"
                        onClick={handlePrev}
                        disabled={stepIdx === 0}
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-indigo/15 dark:border-white/15 text-xs font-semibold disabled:opacity-35"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Previous</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={stepIdx === solved.steps.length - 1}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet hover:bg-violet-hover text-white text-xs font-semibold disabled:opacity-50"
                      >
                        <span>
                          {stepIdx === solved.steps.length - 1
                            ? 'Completed!'
                            : stepIdx === solved.steps.length - 2
                            ? 'Build Final Name'
                            : 'Next Step'}
                        </span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* BOTTOM: Step Timeline & Assembled Name */}
            <div className="chem-surface rounded-2xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slatec block">
                    Live IUPAC Assembly
                  </span>
                  <p className="font-mono text-lg sm:text-xl font-bold text-midnight dark:text-surface mt-0.5">
                    {stepIdx === solved.steps.length - 1 ? (
                      <span className="text-success">{solved.finalName}</span>
                    ) : (
                      <span className="text-slatec">
                        {stepIdx >= 4 && solved.prefixes.length > 0 ? `${solved.prefixes.join('-')}-` : ''}
                        {stepIdx >= 1 ? solved.parentRoot : '???'}
                        {stepIdx >= 5 ? `${solved.infix}${solved.suffix}` : '…'}
                      </span>
                    )}
                  </p>
                </div>
                <span className="text-xs text-slatec font-medium">
                  {compound.description}
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {solved.steps.map((s, idx) => (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => {
                      setStepIdx(idx);
                      setShowHint(false);
                      setRevealed(false);
                    }}
                    className={`h-2.5 rounded-full transition-colors ${
                      idx === stepIdx
                        ? 'bg-violet'
                        : idx < stepIdx
                        ? 'bg-success'
                        : 'bg-indigo/10 dark:bg-white/10'
                    }`}
                    title={`Step ${s.stepNumber}: ${s.title}`}
                    aria-label={`Jump to step ${s.stepNumber}: ${s.title}`}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </LearnLayout>
  );
};
