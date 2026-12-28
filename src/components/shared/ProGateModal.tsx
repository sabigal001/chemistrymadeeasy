import React from 'react';
import { X, Lock, CheckCircle2, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PRICING_METADATA, PRICING_PLANS, formatNaira } from '../../data/pricing';
import { startPaystackCheckoutPlaceholder } from '../../lib/paystack';

export const ProGateModal: React.FC = () => {
  const { proGateFeature, closeProGate, setDemoPlan, pushToast } = useApp();
  if (!proGateFeature) return null;

  const proPlan = PRICING_PLANS.find((p) => p.id === 'pro')!;

  const handleEnableDemo = () => {
    const res = startPaystackCheckoutPlaceholder({
      planId: 'pro',
      billingCycle: 'monthly',
      amountNGN: proPlan.monthlyPriceNGN,
    });
    setDemoPlan('pro');
    pushToast(res.message, 'info');
    closeProGate();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pro-gate-title"
      onClick={closeProGate}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white dark:bg-midnight-card border border-indigo/10 dark:border-white/10 shadow-2xl p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-violet mb-1">
              <Lock className="w-3.5 h-3.5" />
              <span>Pro Module Preview</span>
            </div>
            <h2 id="pro-gate-title" className="font-display text-xl font-bold text-midnight dark:text-surface">
              Unlock {proGateFeature}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeProGate}
            aria-label="Close upgrade dialog"
            className="w-8 h-8 rounded-lg border border-indigo/10 dark:border-white/10 flex items-center justify-center text-slatec hover:text-midnight dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-slatec-dark dark:text-slatec-light leading-relaxed">
          In the proposed plans, this module sits inside <strong>Pro ({formatNaira(proPlan.monthlyPriceNGN)}/month demo pricing)</strong>. Enable Pro Demo Preview locally to test every lesson, molecule, isomer pair, and exam simulation.
        </p>

        <ul className="space-y-2 text-xs text-midnight dark:text-surface">
          {proPlan.features.slice(0, 5).map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-start gap-2 p-3 rounded-xl bg-surface dark:bg-midnight border border-indigo/10 dark:border-white/10 text-[11px] text-slatec">
          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-cyan-deep dark:text-cyan" />
          <span>{PRICING_METADATA.disclaimer}</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={handleEnableDemo}
            className="flex-1 py-2.5 rounded-xl bg-violet hover:bg-violet-hover text-white text-sm font-semibold transition-colors"
          >
            Unlock Pro Demo (Free)
          </button>
          <button
            type="button"
            onClick={closeProGate}
            className="px-4 py-2.5 rounded-xl border border-indigo/15 dark:border-white/15 text-sm font-medium text-indigo dark:text-surface hover:bg-surface dark:hover:bg-midnight"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
};
