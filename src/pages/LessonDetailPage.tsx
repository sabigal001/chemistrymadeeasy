import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  AlertTriangle,
  Sparkles,
  BookOpen,
  Lock,
} from 'lucide-react';
import { LearnLayout } from '../components/dashboard/LearnLayout';
import { LESSONS_DATA } from '../data/lessonsData';
import { useApp } from '../context/AppContext';

export const LessonDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { state, isProActive, openProGate, completeLesson, openWhy } = useApp();

  const lessonIdx = LESSONS_DATA.findIndex((l) => l.slug === slug);
  const lesson = lessonIdx >= 0 ? LESSONS_DATA[lessonIdx] : null;

  const [activityChoice, setActivityChoice] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [checkAnswers, setCheckAnswers] = useState<Record<number, number>>({});

  if (!lesson) {
    return (
      <LearnLayout>
        <div className="chem-surface rounded-2xl p-10 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold">Lesson not found</h1>
          <Link to="/learn/lessons" className="text-sm font-semibold text-violet hover:underline">
            Back to all 11 lessons
          </Link>
        </div>
      </LearnLayout>
    );
  }

  const locked = !lesson.isFreePreview && !isProActive;
  const isCompleted = state.completedLessonIds.includes(lesson.id);
  const nextLesson = LESSONS_DATA[lessonIdx + 1];

  const handleWhy = () => {
    openWhy({
      title: lesson.title,
      simpleExplanation: lesson.keyRule,
      chemicalReasoning: lesson.whyExplanation,
      example: `${lesson.visualExample.condensed} → ${lesson.visualExample.iupacName}`,
      misconception: lesson.misconception,
    });
  };

  if (locked) {
    return (
      <LearnLayout>
        <div className="chem-surface rounded-3xl p-8 sm:p-12 text-center max-w-xl mx-auto space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-violet-soft dark:bg-violet/15 text-violet mx-auto flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-bold text-midnight dark:text-surface">
            Lesson {lesson.number}: {lesson.title}
          </h1>
          <p className="text-sm text-slatec-dark dark:text-slatec-light">
            This lesson is part of the Pro Demo Preview. Unlock it locally for free—no payment required.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => openProGate(lesson.title)}
              className="px-5 py-2.5 rounded-xl bg-violet hover:bg-violet-hover text-white text-sm font-semibold"
            >
              Unlock Pro Demo Preview
            </button>
            <Link
              to="/learn/lessons"
              className="px-5 py-2.5 rounded-xl border border-indigo/15 dark:border-white/15 text-sm font-medium"
            >
              All lessons
            </Link>
          </div>
        </div>
      </LearnLayout>
    );
  }

  return (
    <LearnLayout>
      <div className="max-w-3xl mx-auto space-y-7 animate-fade-in">
        {/* Breadcrumb + Why button */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/learn/lessons"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slatec hover:text-midnight dark:hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All lessons</span>
          </Link>
          <button
            type="button"
            onClick={handleWhy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-soft dark:bg-violet/15 text-violet text-xs font-semibold border border-violet/25 hover:bg-violet hover:text-white transition-colors"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Why?</span>
          </button>
        </div>

        {/* Header */}
        <header className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono font-semibold">
            <span className="px-2.5 py-0.5 rounded-full bg-violet text-white">
              LESSON {String(lesson.number).padStart(2, '0')}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-surface dark:bg-midnight-card border border-indigo/10 dark:border-white/10 text-slatec">
              {lesson.category} • {lesson.difficulty} • {lesson.durationMinutes} min
            </span>
            {isCompleted && (
              <span className="inline-flex items-center gap-1 text-success">
                <CheckCircle2 className="w-3.5 h-3.5" /> Completed
              </span>
            )}
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-midnight dark:text-surface leading-tight">
            {lesson.title}
          </h1>
          <p className="text-sm sm:text-base text-slatec-dark dark:text-slatec-light leading-relaxed">
            {lesson.summary}
          </p>
        </header>

        {/* Objectives */}
        <section className="chem-surface rounded-2xl p-5 space-y-2.5">
          <h2 className="text-xs font-mono uppercase tracking-wider font-semibold text-indigo dark:text-cyan">
            Learning objectives
          </h2>
          <ul className="space-y-1.5 text-sm text-midnight dark:text-surface">
            {lesson.objectives.map((o) => (
              <li key={o} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Core Visual Example */}
        <section className="rounded-2xl bg-midnight text-white p-6 border border-white/10 space-y-4">
          <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">
            Visual Anchor Example
          </span>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="font-mono text-base sm:text-lg font-bold text-white">
              {lesson.visualExample.condensed}
            </p>
            <span className="font-mono text-sm px-3 py-1 rounded-lg bg-violet/25 text-violet-muted border border-violet/40 shrink-0">
              {lesson.visualExample.iupacName}
            </span>
          </div>
          <p className="text-xs text-white/75 leading-relaxed">{lesson.visualExample.caption}</p>
          {lesson.visualExample.highlightParts && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {lesson.visualExample.highlightParts.map((part) => (
                <div key={part.label} className="rounded-xl bg-white/5 border border-white/10 p-2.5">
                  <span className="font-mono text-xs font-bold text-cyan block">{part.label}</span>
                  <span className="text-[11px] text-white/65">{part.role}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Progressive Content Sections */}
        <section className="space-y-4">
          {lesson.sections.map((sec) => (
            <div key={sec.heading} className="chem-surface rounded-2xl p-6 space-y-2.5">
              <h2 className="font-display text-lg font-bold text-midnight dark:text-surface">
                {sec.heading}
              </h2>
              <p className="text-sm text-slatec-dark dark:text-slatec-light leading-relaxed">
                {sec.body}
              </p>
              {sec.callout && (
                <div className="mt-2 p-3 rounded-xl bg-violet-soft dark:bg-violet/10 border border-violet/20 text-xs font-medium text-midnight dark:text-surface">
                  {sec.callout}
                </div>
              )}
            </div>
          ))}
        </section>

        {/* Key Rule */}
        <section className="rounded-2xl bg-violet-soft dark:bg-violet/10 border border-violet/25 p-5 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-violet">
              Golden Rule
            </span>
            <p className="text-sm font-semibold text-midnight dark:text-surface leading-relaxed">
              {lesson.keyRule}
            </p>
          </div>
          <BookOpen className="w-5 h-5 text-violet shrink-0 mt-0.5" />
        </section>

        {/* Worked Examples */}
        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-midnight dark:text-surface">
            Worked Example
          </h2>
          {lesson.workedExamples.map((ex) => (
            <div key={ex.title} className="chem-surface rounded-2xl p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display font-bold text-sm text-midnight dark:text-surface">{ex.title}</h3>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-md bg-surface dark:bg-midnight border border-indigo/10 dark:border-white/10">
                  {ex.formula}
                </span>
              </div>
              <ol className="space-y-1.5 text-xs sm:text-sm text-slatec-dark dark:text-slatec-light list-decimal list-inside">
                {ex.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              <p className="text-xs font-medium text-indigo dark:text-cyan">Tip: {ex.tip}</p>
            </div>
          ))}
        </section>

        {/* Guided Activity */}
        <section className="chem-surface rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider font-semibold text-cyan-deep dark:text-cyan">
              <Sparkles className="w-3.5 h-3.5" /> Guided Activity
            </span>
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="text-xs font-semibold text-violet hover:underline"
            >
              {showHint ? 'Hide hint' : 'Need a hint?'}
            </button>
          </div>
          <p className="text-sm font-semibold text-midnight dark:text-surface">{lesson.guidedActivity.prompt}</p>
          {showHint && (
            <p className="text-xs p-3 rounded-xl bg-cyan-soft dark:bg-cyan/10 border border-cyan/30 text-indigo dark:text-cyan">
              Hint: {lesson.guidedActivity.hint}
            </p>
          )}
          <div className="space-y-2">
            {lesson.guidedActivity.choices.map((c, idx) => {
              const selected = activityChoice === idx;
              return (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => setActivityChoice(idx)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors ${
                    selected
                      ? c.isCorrect
                        ? 'border-success bg-success-soft dark:bg-success/15 text-success'
                        : 'border-danger bg-danger-soft dark:bg-danger/15 text-danger'
                      : 'border-indigo/10 dark:border-white/10 bg-surface dark:bg-midnight hover:border-violet/40'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
          {activityChoice !== null && (
            <p className="text-xs leading-relaxed text-slatec-dark dark:text-slatec-light">
              {lesson.guidedActivity.choices[activityChoice].feedback}
            </p>
          )}
        </section>

        {/* Knowledge Checks */}
        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-midnight dark:text-surface">
            Knowledge Check
          </h2>
          {lesson.knowledgeChecks.map((kc, qIdx) => {
            const chosen = checkAnswers[qIdx];
            return (
              <div key={kc.question} className="chem-surface rounded-2xl p-5 space-y-3">
                <p className="text-sm font-semibold text-midnight dark:text-surface">{kc.question}</p>
                <div className="space-y-2">
                  {kc.options.map((opt, oIdx) => {
                    const isSelected = chosen === oIdx;
                    const isRight = oIdx === kc.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setCheckAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors ${
                          chosen !== undefined
                            ? isRight
                              ? 'border-success bg-success-soft dark:bg-success/15 text-success'
                              : isSelected
                              ? 'border-danger bg-danger-soft dark:bg-danger/15 text-danger'
                              : 'border-indigo/10 dark:border-white/10 opacity-60'
                            : 'border-indigo/10 dark:border-white/10 bg-surface dark:bg-midnight hover:border-violet/40'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {chosen !== undefined && (
                  <p className="text-xs text-slatec-dark dark:text-slatec-light leading-relaxed">
                    {kc.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </section>

        {/* Common Mistakes & Summary */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-danger-soft/70 dark:bg-danger/10 border border-danger/25 p-5 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-danger uppercase tracking-wider">
              <AlertTriangle className="w-3.5 h-3.5" /> Common mistakes
            </div>
            <ul className="space-y-1.5 text-xs text-midnight dark:text-surface list-disc list-inside">
              {lesson.commonMistakes.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-success-soft/70 dark:bg-success/10 border border-success/25 p-5 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-success uppercase tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5" /> Summary takeaways
            </div>
            <ul className="space-y-1.5 text-xs text-midnight dark:text-surface list-disc list-inside">
              {lesson.takeaways.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Completion & Next CTA */}
        <section className="chem-surface rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => completeLesson(lesson.id, lesson.title, lesson.xpReward)}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              isCompleted
                ? 'bg-success-soft dark:bg-success/15 text-success border border-success/30'
                : 'bg-violet hover:bg-violet-hover text-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Lesson Completed' : `Mark Complete (+${lesson.xpReward} XP)`}</span>
          </button>

          {nextLesson ? (
            <button
              type="button"
              onClick={() => {
                if (!nextLesson.isFreePreview && !isProActive) {
                  openProGate(nextLesson.title);
                } else {
                  setActivityChoice(null);
                  setShowHint(false);
                  setCheckAnswers({});
                  navigate(`/learn/lessons/${nextLesson.slug}`);
                }
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-midnight dark:bg-white text-white dark:text-midnight text-sm font-semibold hover:opacity-90"
            >
              <span>Next: Lesson {nextLesson.number}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <Link
              to="/learn/naming-engine"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-midnight dark:bg-white text-white dark:text-midnight text-sm font-semibold"
            >
              <span>Launch Naming Engine</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </section>
      </div>
    </LearnLayout>
  );
};
