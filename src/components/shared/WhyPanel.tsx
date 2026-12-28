import React, { useEffect } from 'react';
import { X, Lightbulb, BookOpen, AlertTriangle, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const WhyPanel: React.FC = () => {
  const { whyData, closeWhy } = useApp();

  useEffect(() => {
    if (!whyData) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeWhy();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [whyData, closeWhy]);

  if (!whyData) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-midnight/50 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="why-panel-title"
      onClick={closeWhy}
    >
      <aside
        className="w-full max-w-md h-full bg-white dark:bg-midnight-soft border-l border-indigo/10 dark:border-white/10 shadow-2xl overflow-y-auto animate-slide-in-right flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-6 bg-white/95 dark:bg-midnight-soft/95 backdrop-blur border-b border-indigo/10 dark:border-white/10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-violet mb-1.5">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Why this rule exists</span>
            </div>
            <h2
              id="why-panel-title"
              className="font-display text-lg font-bold text-midnight dark:text-surface leading-snug"
            >
              {whyData.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeWhy}
            aria-label="Close explanation panel"
            className="w-8 h-8 rounded-lg border border-indigo/10 dark:border-white/10 flex items-center justify-center text-slatec hover:text-midnight dark:hover:text-white transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 flex-1">
          <div className="p-4 rounded-2xl bg-violet-soft dark:bg-violet/10 border border-violet/20">
            <p className="text-xs font-semibold uppercase tracking-wider text-violet mb-1.5">
              Simple explanation
            </p>
            <p className="text-sm text-midnight dark:text-surface leading-relaxed">
              {whyData.simpleExplanation}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo dark:text-cyan">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Chemical reasoning</span>
            </div>
            <p className="text-sm text-slatec-dark dark:text-slatec-light leading-relaxed">
              {whyData.chemicalReasoning}
            </p>
          </div>

          {whyData.example && (
            <div className="p-4 rounded-2xl bg-surface dark:bg-midnight-card border border-indigo/10 dark:border-white/10">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slatec mb-1">
                Quick example
              </p>
              <p className="font-mono text-sm text-midnight dark:text-cyan font-medium">
                {whyData.example}
              </p>
            </div>
          )}

          {whyData.misconception && (
            <div className="p-4 rounded-2xl bg-danger-soft dark:bg-danger/10 border border-danger/25">
              <div className="flex items-center gap-2 text-xs font-semibold text-danger mb-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Common misconception</span>
              </div>
              <p className="text-sm text-midnight dark:text-surface leading-relaxed">
                {whyData.misconception}
              </p>
            </div>
          )}

          {whyData.ruleCitation && (
            <div className="flex items-start gap-2.5 text-xs text-slatec pt-3 border-t border-indigo/10 dark:border-white/10">
              <BookOpen className="w-4 h-4 shrink-0 mt-0.5 text-indigo dark:text-cyan" />
              <span>{whyData.ruleCitation}</span>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-indigo/10 dark:border-white/10">
          <button
            type="button"
            onClick={closeWhy}
            className="w-full py-2.5 rounded-xl bg-midnight dark:bg-violet text-white text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Got it, continue
          </button>
        </div>
      </aside>
    </div>
  );
};
