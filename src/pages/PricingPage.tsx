import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Info, ArrowRight } from 'lucide-react';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { PRICING_METADATA, PRICING_PLANS, formatNaira } from '../data/pricing';
import { useApp } from '../context/AppContext';
import { startPaystackCheckoutPlaceholder } from '../lib/paystack';

export const PricingPage: React.FC = () => {
  const [billing, setBilling] = useState<'monthly' | 'term'>('monthly');
  const { isProActive, setDemoPlan, pushToast } = useApp();

  const handlePreviewPro = () => {
    const proPlan = PRICING_PLANS.find((p) => p.id === 'pro')!;
    const res = startPaystackCheckoutPlaceholder({
      planId: 'pro',
      billingCycle: billing,
      amountNGN: billing === 'monthly' ? proPlan.monthlyPriceNGN : proPlan.termPriceNGN,
    });
    setDemoPlan('pro');
    pushToast(res.message, 'info');
  };

  return (
    <MarketingLayout>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-violet font-semibold bg-violet-soft dark:bg-violet/15 px-3 py-1 rounded-full">
            Editable Demo Pricing
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-midnight dark:text-surface">
            Plans designed for exam mastery.
          </h1>
          <p className="text-sm sm:text-base text-slatec-dark dark:text-slatec-light">
            Compare proposed Free and Pro plans. Payment processing is intentionally disabled in this frontend preview.
          </p>

          <div className="inline-flex p-1 rounded-xl bg-white dark:bg-midnight-card border border-indigo/10 dark:border-white/10">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                billing === 'monthly' ? 'bg-violet text-white' : 'text-slatec'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling('term')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                billing === 'term' ? 'bg-violet text-white' : 'text-slatec'
              }`}
            >
              Per Term (3 mo)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRICING_PLANS.map((plan) => {
            const price = billing === 'monthly' ? plan.monthlyPriceNGN : plan.termPriceNGN;
            return (
              <div
                key={plan.id}
                className={`rounded-3xl p-8 border flex flex-col justify-between gap-8 ${
                  plan.id === 'pro'
                    ? 'bg-midnight text-white border-violet shadow-violet-glow'
                    : 'bg-white dark:bg-midnight-card border-indigo/10 dark:border-white/10'
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl font-bold">{plan.name}</h2>
                    {plan.badge && (
                      <span className="text-[10px] font-mono uppercase font-bold px-2.5 py-1 rounded-full bg-violet text-white">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-extrabold">{formatNaira(price)}</span>
                    <span className={`text-xs ${plan.id === 'pro' ? 'text-white/60' : 'text-slatec'}`}>
                      / {billing === 'monthly' ? 'month' : 'term'} (demo)
                    </span>
                  </div>
                  <p className={`text-sm ${plan.id === 'pro' ? 'text-white/75' : 'text-slatec-dark dark:text-slatec-light'}`}>
                    {plan.tagline}
                  </p>
                  <ul className="space-y-3 text-sm">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {plan.id === 'free' ? (
                  <Link
                    to="/learn"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-midnight dark:bg-white text-white dark:text-midnight text-sm font-semibold hover:opacity-90"
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={handlePreviewPro}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-violet hover:bg-violet-hover text-white text-sm font-semibold transition-colors"
                  >
                    <span>{isProActive ? 'Pro Demo Preview Active' : 'Enable Pro Demo Preview (Free)'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-start gap-3 p-4 rounded-2xl bg-cyan-soft dark:bg-cyan/10 border border-cyan/30 text-xs text-indigo dark:text-cyan">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold">Future Paystack Integration Boundary</p>
            <p>{PRICING_METADATA.disclaimer}</p>
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
};
