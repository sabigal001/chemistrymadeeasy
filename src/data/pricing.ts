export interface PricingPlan {
  id: 'free' | 'pro';
  name: string;
  tagline: string;
  monthlyPriceNGN: number;
  termPriceNGN: number;
  badge?: string;
  features: string[];
  limitations?: string[];
  ctaLabel: string;
}

export const PRICING_METADATA = {
  isDemoPricing: true,
  currency: 'NGN',
  currencySymbol: '₦',
  disclaimer:
    'Demo pricing only. No real payment is collected in this frontend preview. Final plans and billing will be confirmed before launch.',
  billingProviderPlaceholder: 'paystack' as const,
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'Build your foundation with guided organic naming.',
    monthlyPriceNGN: 0,
    termPriceNGN: 0,
    features: [
      'Introductory lessons (Lessons 1–4)',
      'Core Naming Engine preview (alkanes, alkenes & alcohols)',
      'Basic progress tracking & daily challenge',
      'Sample exam-style practice quizzes',
      'Contextual “Why?” explanations on every included step',
    ],
    limitations: [
      'Full 11-lesson curriculum unlocks in Pro demo',
      'Advanced polyfunctional, aromatic & ester modules locked in Free preview',
    ],
    ctaLabel: 'Start Learning Free',
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'Full mastery for WAEC, NECO, JAMB/UTME & IJMB preparation.',
    monthlyPriceNGN: 2500,
    termPriceNGN: 6000,
    badge: 'Demo Preview',
    features: [
      'All 11 structured organic nomenclature lessons',
      'Full Interactive IUPAC Naming Engine (all supported families)',
      'Unlimited practice drills in the demo',
      'Complete Visual Isomer Explorer (all 5 categories)',
      'Full exam-style practice & timed exam simulator',
      'Detailed mistake notebook & topic accuracy analysis',
      'Advanced learning insights & achievement tracking',
    ],
    ctaLabel: 'Preview Pro Access',
  },
];

export function formatNaira(amount: number): string {
  if (amount === 0) return '₦0';
  return `${PRICING_METADATA.currencySymbol}${amount.toLocaleString('en-NG')}`;
}
