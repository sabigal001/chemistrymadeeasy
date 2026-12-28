import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, Lock, Clock, ArrowRight } from 'lucide-react';
import { LearnLayout } from '../components/dashboard/LearnLayout';
import { LESSONS_DATA } from '../data/lessonsData';
import { useApp } from '../context/AppContext';

const CATEGORIES = ['All', 'Foundations', 'Hydrocarbons', 'Functional Groups', 'Advanced'] as const;

export const LessonsPage: React.FC = () => {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const { state, isProActive, openProGate } = useApp();

  const filtered = LESSONS_DATA.filter((l) => category === 'All' || l.category === category);

  return (
    <LearnLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-indigo/10 dark:border-white/10 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-violet font-semibold mb-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Structured Curriculum</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-midnight dark:text-surface">
              11 Organic Nomenclature Lessons
            </h1>
            <p className="text-sm text-slatec-dark dark:text-slatec-light mt-1">
              Lessons 1–4 are open on Free. Enable Pro Demo Preview anytime to unlock all 11 lessons.
            </p>
          </div>
          <span className="font-mono text-xs font-semibold px-3 py-1.5 rounded-xl bg-white dark:bg-midnight-card border border-indigo/10 dark:border-white/10">
            {state.completedLessonIds.length} / {LESSONS_DATA.length} completed
          </span>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                category === c
                  ? 'bg-midnight dark:bg-violet text-white border-transparent'
                  : 'bg-white dark:bg-midnight-card border-indigo/10 dark:border-white/10 text-slatec-dark dark:text-slatec-light hover:border-violet/40'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Lessons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((lesson) => {
            const done = state.completedLessonIds.includes(lesson.id);
            const locked = !lesson.isFreePreview && !isProActive;

            return (
              <div
                key={lesson.id}
                className="chem-surface rounded-2xl p-5 flex flex-col justify-between gap-4 hover:shadow-card-hover transition-shadow"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-violet">
                      LESSON {String(lesson.number).padStart(2, '0')} • {lesson.category.toUpperCase()}
                    </span>
                    {done ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-success">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Done
                      </span>
                    ) : locked ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slatec">
                        <Lock className="w-3.5 h-3.5" /> Pro Demo
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-cyan-deep dark:text-cyan">
                        {lesson.difficulty}
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-lg font-bold text-midnight dark:text-surface leading-snug">
                    {lesson.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slatec-dark dark:text-slatec-light leading-relaxed">
                    {lesson.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-indigo/10 dark:border-white/10 flex items-center justify-between text-xs">
                  <span className="text-slatec inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {lesson.durationMinutes} min • +{lesson.xpReward} XP
                  </span>

                  {locked ? (
                    <button
                      type="button"
                      onClick={() => openProGate(lesson.title)}
                      className="inline-flex items-center gap-1 font-semibold text-violet hover:underline"
                    >
                      <span>Unlock preview</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <Link
                      to={`/learn/lessons/${lesson.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-indigo dark:text-cyan hover:underline"
                    >
                      <span>{done ? 'Review lesson' : 'Start lesson'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </LearnLayout>
  );
};
