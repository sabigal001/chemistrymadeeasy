import React, { useState } from 'react';
import { GitBranch, Lightbulb, Eye, CheckCircle2, XCircle, Lock } from 'lucide-react';
import { LearnLayout } from '../components/dashboard/LearnLayout';
import { IsomerDiagram } from '../components/chemistry/IsomerDiagram';
import { ISOMERS_DATA } from '../data/isomersData';
import { useApp } from '../context/AppContext';

export const IsomersPage: React.FC = () => {
  const { state, isProActive, openProGate, markIsomerExplored, openWhy } = useApp();
  const [activeId, setActiveId] = useState(ISOMERS_DATA[0].id);
  const [highlightDiff, setHighlightDiff] = useState(true);
  const [checkChoice, setCheckChoice] = useState<number | null>(null);

  const active = ISOMERS_DATA.find((i) => i.id === activeId) ?? ISOMERS_DATA[0];

  const handleSelect = (id: string, index: number) => {
    const item = ISOMERS_DATA.find((i) => i.id === id);
    if (!item) return;
    // First 2 categories free preview; all 5 unlocked in Pro Demo
    if (index >= 2 && !isProActive) {
      openProGate(`Isomer Explorer: ${item.title}`);
      return;
    }
    setActiveId(id);
    setCheckChoice(null);
    markIsomerExplored(item.id, item.title);
  };

  return (
    <LearnLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-indigo/10 dark:border-white/10 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-violet font-semibold mb-1">
              <GitBranch className="w-3.5 h-3.5" />
              <span>Visual Isomer Explorer</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-midnight dark:text-surface">
              Same formula. Different molecule.
            </h1>
            <p className="text-sm text-slatec-dark dark:text-slatec-light mt-1">
              Compare all five isomer categories—including cis/trans (E/Z) and chiral optical enantiomers.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setHighlightDiff((h) => !h)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
              highlightDiff
                ? 'bg-cyan-soft dark:bg-cyan/15 text-cyan-deep dark:text-cyan border-cyan/40'
                : 'bg-white dark:bg-midnight-card border-indigo/10 dark:border-white/10 text-slatec'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{highlightDiff ? 'Highlighting differences' : 'Highlight differences'}</span>
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {ISOMERS_DATA.map((iso, idx) => {
            const selected = iso.id === active.id;
            const locked = idx >= 2 && !isProActive;
            const explored = state.exploredIsomerIds.includes(iso.id);
            return (
              <button
                key={iso.id}
                type="button"
                onClick={() => handleSelect(iso.id, idx)}
                className={`shrink-0 px-4 py-2.5 rounded-xl border text-left transition-all ${
                  selected
                    ? 'bg-midnight dark:bg-violet text-white border-transparent'
                    : 'bg-white dark:bg-midnight-card border-indigo/10 dark:border-white/10 hover:border-violet/45'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase opacity-75">
                  <span>{iso.molecularFormula}</span>
                  {explored && <CheckCircle2 className="w-3 h-3 text-success" />}
                  {locked && <Lock className="w-3 h-3" />}
                </div>
                <span className="text-xs font-semibold block whitespace-nowrap">{iso.type}</span>
              </button>
            );
          })}
        </div>

        {/* Intro Card */}
        <div className="chem-surface rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-midnight dark:text-surface">
              {active.title} <span className="font-mono text-sm font-semibold text-violet">({active.molecularFormula})</span>
            </h2>
            <p className="text-sm text-slatec-dark dark:text-slatec-light leading-relaxed max-w-3xl">
              {active.conceptSummary}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              openWhy({
                title: `Why are these ${active.type.toLowerCase()} isomers?`,
                simpleExplanation: active.whyAreTheyIsomers,
                chemicalReasoning: active.educationalInsight,
                ruleCitation: active.keyRule,
              })
            }
            className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-soft dark:bg-violet/15 text-violet text-xs font-semibold border border-violet/25 hover:bg-violet hover:text-white transition-colors"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Why?</span>
          </button>
        </div>

        {/* Side-by-Side Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[active.compoundA, active.compoundB].map((comp, idx) => (
            <div key={comp.name} className="chem-surface rounded-2xl p-5 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-violet">
                    Isomer {idx === 0 ? 'A' : 'B'}
                  </span>
                  <h3 className="font-display text-lg font-bold text-midnight dark:text-surface">
                    {comp.name}
                  </h3>
                  <p className="font-mono text-xs text-slatec mt-0.5">{comp.condensed}</p>
                </div>
                {comp.boilingPoint && (
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-surface dark:bg-midnight border border-indigo/10 dark:border-white/10 shrink-0">
                    bp {comp.boilingPoint}
                  </span>
                )}
              </div>

              <IsomerDiagram diagramKey={comp.diagramKey} highlightDiff={highlightDiff} />

              <div className="space-y-1 text-xs text-slatec-dark dark:text-slatec-light">
                <p><strong className="text-midnight dark:text-surface">Structure:</strong> {comp.structuralType}</p>
                {comp.polarity && <p><strong className="text-midnight dark:text-surface">Polarity:</strong> {comp.polarity}</p>}
                <p className="pt-1 leading-relaxed">{comp.notes}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Differences Table */}
        <div className="chem-surface rounded-2xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-indigo/10 dark:border-white/10">
            <h3 className="font-display font-bold text-sm text-midnight dark:text-surface">
              Key Differences at a Glance
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-surface dark:bg-midnight text-slatec uppercase font-mono text-[10px]">
                <tr>
                  <th className="px-5 py-2.5">Aspect</th>
                  <th className="px-5 py-2.5">{active.compoundA.name}</th>
                  <th className="px-5 py-2.5">{active.compoundB.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-indigo/10 dark:divide-white/10">
                {active.differences.map((d) => (
                  <tr key={d.aspect}>
                    <td className="px-5 py-3 font-semibold text-midnight dark:text-surface">{d.aspect}</td>
                    <td className="px-5 py-3 text-slatec-dark dark:text-slatec-light">{d.a}</td>
                    <td className="px-5 py-3 text-slatec-dark dark:text-slatec-light">{d.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Comparison Check Question */}
        <div className="chem-surface rounded-2xl p-6 space-y-4">
          <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-cyan-deep dark:text-cyan">
            Quick Comparison Check
          </span>
          <p className="text-sm font-semibold text-midnight dark:text-surface">{active.checkQuestion.question}</p>
          <div className="space-y-2">
            {active.checkQuestion.options.map((opt, idx) => {
              const chosen = checkChoice === idx;
              const isRight = idx === active.checkQuestion.correctIndex;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setCheckChoice(idx)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-colors ${
                    checkChoice !== null
                      ? isRight
                        ? 'border-success bg-success-soft dark:bg-success/15 text-success'
                        : chosen
                        ? 'border-danger bg-danger-soft dark:bg-danger/15 text-danger'
                        : 'border-indigo/10 dark:border-white/10 opacity-60'
                      : 'border-indigo/10 dark:border-white/10 bg-surface dark:bg-midnight hover:border-violet/45'
                  }`}
                >
                  <span>{opt}</span>
                  {checkChoice !== null && isRight && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  {checkChoice !== null && chosen && !isRight && <XCircle className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </div>
          {checkChoice !== null && (
            <p className="text-xs text-slatec-dark dark:text-slatec-light leading-relaxed">
              {active.checkQuestion.explanation}
            </p>
          )}
        </div>
      </div>
    </LearnLayout>
  );
};
