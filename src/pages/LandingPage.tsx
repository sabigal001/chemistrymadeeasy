import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  GitBranch,
  ClipboardCheck,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Lightbulb,
} from 'lucide-react';
import { MarketingLayout } from '../components/marketing/MarketingLayout';
import { HeroMolecule } from '../components/chemistry/HeroMolecule';
import { BlueprintMolecule } from '../components/chemistry/BlueprintMolecule';
import { PRICING_METADATA, PRICING_PLANS, formatNaira } from '../data/pricing';

gsap.registerPlugin(ScrollTrigger);

const PROBLEMS = [
  { num: '01', title: 'Not knowing where to start', body: 'Students stare at a condensed formula and guess left-to-right instead of spotting the highest-priority functional group first.' },
  { num: '02', title: 'Confusing parent chains & branches', body: 'Drawing bends trick the eye into picking shorter horizontal chains while ignoring longer continuous paths.' },
  { num: '03', title: 'Wrong numbering direction', body: 'Counting from the left out of habit violates lowest-locant and functional-group priority rules.' },
  { num: '04', title: 'Mixing prefixes & suffixes', body: 'Subordinate groups like –OH must flip into “hydroxy-” prefixes when carboxylic acids take the suffix.' },
  { num: '05', title: 'Memorising without reasoning', body: 'Rote recall collapses the moment an exam swaps one methyl group or turns a straight chain around a corner.' },
];

const METHOD_STEPS = [
  { num: '01', title: 'See', desc: 'Read the molecular connectivity—atoms, bonds, rings, and heteroatoms—clearly.' },
  { num: '02', title: 'Identify', desc: 'Locate the principal functional group that sets the chemical identity and suffix.' },
  { num: '03', title: 'Reason', desc: 'Compare numbering directions and apply IUPAC seniority rules deliberately.' },
  { num: '04', title: 'Build', desc: 'Assemble parent root, alphabetized prefixes, locants, and exact punctuation.' },
  { num: '05', title: 'Understand', desc: 'Tap “Why?” at any step to see the chemical reasoning and common trap.' },
  { num: '06', title: 'Practice', desc: 'Drill edge cases and take timed exam-style assessments aligned to your syllabus.' },
  { num: '07', title: 'Master', desc: 'Track topic accuracy, review mistakes, and watch weak areas turn green.' },
];

export const LandingPage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeMethod, setActiveMethod] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.utils.toArray<HTMLElement>('.scroll-section').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });

      gsap.from('.problem-card', {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.problem-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <MarketingLayout>
      <div ref={rootRef}>
        {/* B. HERO */}
        <section className="relative overflow-hidden border-b border-indigo/10 dark:border-white/10">
          <div className="absolute inset-0 bg-grid-light dark:bg-grid-dark opacity-70 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="hero-reveal inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-violet bg-violet-soft dark:bg-violet/15 border border-violet/25 px-3 py-1.5 rounded-full">
                Organic Chemistry / Learning Reimagined
              </p>

              <h1 className="hero-reveal font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-midnight dark:text-surface leading-[1.07]">
                Chemistry makes sense when you{' '}
                <span className="text-gradient-chem animate-gradient-shift">
                  understand the rules.
                </span>
              </h1>

              <p className="hero-reveal text-base sm:text-lg text-slatec-dark dark:text-slatec-light leading-relaxed max-w-xl">
                Stop memorising organic chemistry names. Learn how to identify, reason through, and build IUPAC names step by step with visual structures and exam-style practice.
              </p>

              <div className="hero-reveal flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  to="/learn"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-violet hover:bg-violet-hover text-white font-semibold text-sm shadow-violet-glow transition-all"
                >
                  <span>Start Learning</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/learn/naming-engine"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-indigo/15 dark:border-white/15 bg-white dark:bg-midnight-card text-midnight dark:text-surface font-semibold text-sm hover:border-violet/45 transition-colors"
                >
                  <FlaskConical className="w-4 h-4 text-violet" />
                  <span>Explore the Naming Engine</span>
                </Link>
              </div>

              <div className="hero-reveal flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs text-slatec font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                  11 structured lessons
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                  Deterministic IUPAC engine
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                  WAEC • NECO • JAMB • IJMB
                </span>
              </div>
            </div>

            <div className="hero-reveal lg:col-span-6">
              <HeroMolecule />
            </div>
          </div>
        </section>

        {/* C. THE PROBLEM */}
        <section id="problem" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 space-y-12">
          <div className="scroll-section max-w-2xl space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-danger font-semibold">
              The real problem
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-midnight dark:text-surface tracking-tight leading-tight">
              Organic chemistry isn’t random. You’re just missing the system.
            </h2>
            <p className="text-base text-slatec-dark dark:text-slatec-light leading-relaxed">
              Most students lose marks for the exact same five reasons—all caused by being handed answers without the decision tree behind them.
            </p>
          </div>

          <div className="problem-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROBLEMS.map((p) => (
              <div
                key={p.num}
                className="problem-card chem-surface rounded-2xl p-6 space-y-3 hover:shadow-card-hover transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-violet">{p.num}</span>
                  <AlertCircle className="w-4 h-4 text-danger/80" />
                </div>
                <h3 className="font-display font-bold text-lg text-midnight dark:text-surface">
                  {p.title}
                </h3>
                <p className="text-sm text-slatec-dark dark:text-slatec-light leading-relaxed">
                  {p.body}
                </p>
              </div>
            ))}
            <div className="problem-card rounded-2xl p-6 bg-midnight text-white flex flex-col justify-between border border-white/10">
              <div className="space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">
                  Our approach
                </span>
                <h3 className="font-display font-bold text-xl leading-snug">
                  One repeatable 7-step rule engine replaces guesswork forever.
                </h3>
              </div>
              <Link
                to="/learn/naming-engine"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:underline"
              >
                <span>See it in action</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* D. THE LEARNING METHOD */}
        <section id="how-it-works" className="bg-midnight text-white py-20 lg:py-24 border-y border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-dark opacity-60 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="scroll-section max-w-2xl space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-cyan font-semibold">
                The learning method
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Seven steps from blank formula to total confidence.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {METHOD_STEPS.map((s, idx) => (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => setActiveMethod(idx)}
                    className={`text-left p-4 rounded-2xl border transition-all ${
                      activeMethod === idx
                        ? 'bg-violet/20 border-violet text-white'
                        : 'bg-white/[0.03] border-white/10 text-white/75 hover:border-white/25'
                    }`}
                  >
                    <span className="font-mono text-xs text-cyan block mb-1">{s.num} —</span>
                    <span className="font-display font-bold text-base block">{s.title}</span>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-5 rounded-3xl bg-white/[0.05] border border-white/10 p-7 space-y-4 lg:sticky lg:top-24">
                <span className="font-mono text-xs text-cyan tracking-widest">
                  STAGE {METHOD_STEPS[activeMethod].num} OF 07
                </span>
                <h3 className="font-display text-3xl font-extrabold">
                  {METHOD_STEPS[activeMethod].title}
                </h3>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  {METHOD_STEPS[activeMethod].desc}
                </p>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden pt-0">
                  <div
                    className="h-full bg-gradient-to-r from-violet to-cyan rounded-full transition-all duration-300"
                    style={{ width: `${((activeMethod + 1) / METHOD_STEPS.length) * 100}%` }}
                  />
                </div>
                <Link
                  to="/learn"
                  className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-cyan hover:underline"
                >
                  <span>Try this cycle in the dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* E. INTERACTIVE NAMING BLUEPRINT */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 space-y-10">
          <div className="scroll-section text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-violet font-semibold">
              Interactive naming blueprint
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-midnight dark:text-surface tracking-tight">
              Every part of an IUPAC name earns its place.
            </h2>
            <p className="text-base text-slatec-dark dark:text-slatec-light">
              Click any piece of <span className="font-mono font-semibold text-midnight dark:text-white">2-methylbutan-1-ol</span> below to highlight the exact atoms it describes.
            </p>
          </div>
          <BlueprintMolecule />
        </section>

        {/* F. FEATURE SHOWCASE */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 lg:pb-24 space-y-10">
          <div className="scroll-section max-w-2xl space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-violet font-semibold">
              Inside the platform
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-midnight dark:text-surface tracking-tight">
              Built like serious EdTech software—not a static PDF.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <Link
              to="/learn/naming-engine"
              className="lg:col-span-7 chem-surface rounded-3xl p-7 hover:shadow-card-hover transition-all flex flex-col justify-between gap-6 group"
            >
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-violet-soft dark:bg-violet/15 text-violet flex items-center justify-center">
                  <FlaskConical className="w-5 h-5" />
                </div>
                <h3 className="font-display text-2xl font-bold text-midnight dark:text-surface">
                  Interactive IUPAC Naming Engine
                </h3>
                <p className="text-sm text-slatec-dark dark:text-slatec-light max-w-xl leading-relaxed">
                  Walk step by step through alkanes, alkenes, alkynes, alcohols, carboxylic acids, esters, haloalkanes, cyclic rings, benzene derivatives, and polyfunctional compounds—with atom inspection and reverse-numbering checks.
                </p>
              </div>
              <div className="rounded-2xl bg-midnight text-white p-4 font-mono text-xs flex flex-wrap items-center justify-between gap-2">
                <span className="text-white/60">CH₃–CH(OH)–CH₂–COOH</span>
                <span className="text-cyan">→ 3-hydroxybutanoic acid</span>
              </div>
            </Link>

            <Link
              to="/learn/lessons"
              className="lg:col-span-5 chem-surface rounded-3xl p-7 hover:shadow-card-hover transition-all flex flex-col justify-between gap-6"
            >
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-cyan-soft dark:bg-cyan/15 text-cyan-deep dark:text-cyan flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="font-display text-2xl font-bold text-midnight dark:text-surface">
                  11 Step-by-Step Lessons
                </h3>
                <p className="text-sm text-slatec-dark dark:text-slatec-light leading-relaxed">
                  Progressive lessons with objectives, worked examples, guided checks, and persistent “Why?” explanations.
                </p>
              </div>
              <div className="space-y-2 text-xs font-medium">
                {['01 Introduction to Nomenclature', '06 Functional Group Priority', '11 Putting Everything Together'].map((l) => (
                  <div key={l} className="px-3 py-2 rounded-xl bg-surface dark:bg-midnight flex items-center justify-between">
                    <span>{l}</span>
                    <Lightbulb className="w-3.5 h-3.5 text-violet" />
                  </div>
                ))}
              </div>
            </Link>

            <Link
              to="/learn/isomers"
              className="lg:col-span-4 chem-surface rounded-3xl p-6 hover:shadow-card-hover transition-all space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-violet-soft dark:bg-violet/15 text-violet flex items-center justify-center">
                <GitBranch className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-midnight dark:text-surface">
                Visual Isomer Explorer
              </h3>
              <p className="text-sm text-slatec-dark dark:text-slatec-light leading-relaxed">
                Compare chain, position, functional group, cis/trans (E/Z), and chiral optical enantiomers side by side.
              </p>
            </Link>

            <Link
              to="/learn/exams"
              className="lg:col-span-4 chem-surface rounded-3xl p-6 hover:shadow-card-hover transition-all space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-success-soft dark:bg-success/15 text-success flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-midnight dark:text-surface">
                Timed Exam Practice
              </h3>
              <p className="text-sm text-slatec-dark dark:text-slatec-light leading-relaxed">
                Original exam-style questions for JAMB, WAEC, NECO, and IJMB with countdown timer, review flags, and mistake notebook.
              </p>
            </Link>

            <Link
              to="/learn/progress"
              className="lg:col-span-4 chem-surface rounded-3xl p-6 hover:shadow-card-hover transition-all space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-soft dark:bg-cyan/15 text-cyan-deep dark:text-cyan flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-midnight dark:text-surface">
                Personal Progress & Mastery
              </h3>
              <p className="text-sm text-slatec-dark dark:text-slatec-light leading-relaxed">
                Track XP, streaks, topic accuracy, and achievement badges—persisted right inside your browser.
              </p>
            </Link>
          </div>
        </section>

        {/* G. PRICING PREVIEW */}
        <section className="border-t border-indigo/10 dark:border-white/10 bg-white dark:bg-midnight-soft py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="scroll-section text-center max-w-xl mx-auto space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-violet font-semibold">
                Simple demo plans
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-midnight dark:text-surface">
                Start free. Upgrade when ready.
              </h2>
              <p className="text-xs text-slatec">{PRICING_METADATA.disclaimer}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PRICING_PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`rounded-3xl p-7 border flex flex-col justify-between gap-6 ${
                    plan.id === 'pro'
                      ? 'bg-midnight text-white border-violet shadow-violet-glow'
                      : 'bg-surface dark:bg-midnight border-indigo/10 dark:border-white/10'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                      {plan.badge && (
                        <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full bg-violet text-white">
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-4xl font-extrabold">
                        {formatNaira(plan.monthlyPriceNGN)}
                      </span>
                      <span className={`text-xs ${plan.id === 'pro' ? 'text-white/60' : 'text-slatec'}`}>
                        / month (demo)
                      </span>
                    </div>
                    <p className={`text-sm ${plan.id === 'pro' ? 'text-white/75' : 'text-slatec-dark dark:text-slatec-light'}`}>
                      {plan.tagline}
                    </p>
                    <ul className="space-y-2.5 text-sm">
                      {plan.features.slice(0, 5).map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    to={plan.id === 'pro' ? '/pricing' : '/learn'}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
                      plan.id === 'pro'
                        ? 'bg-violet hover:bg-violet-hover text-white'
                        : 'bg-midnight dark:bg-white text-white dark:text-midnight hover:opacity-90'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="scroll-section rounded-3xl bg-gradient-to-br from-midnight via-indigo to-midnight text-white p-10 sm:p-14 text-center space-y-6 border border-white/10">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold max-w-2xl mx-auto leading-tight">
              Ready to build every organic name with confidence?
            </h2>
            <p className="text-sm sm:text-base text-white/75 max-w-xl mx-auto">
              Jump straight into the interactive dashboard. No server sign-up, no credit card—just pure chemistry clarity.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link
                to="/learn"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-midnight font-semibold text-sm hover:opacity-95 transition"
              >
                <span>Open Student Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/learn/naming-engine"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition"
              >
                <span>Try Naming Engine</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </MarketingLayout>
  );
};
