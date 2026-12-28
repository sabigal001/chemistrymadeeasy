import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Flame,
  BookOpen,
  Target,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Lock,
  Play,
  Lightbulb,
  FlaskConical,
  Clock,
  Sparkles,
} from 'lucide-react';
import { LearnLayout } from '../components/dashboard/LearnLayout';
import { useApp } from '../context/AppContext';
import { LESSONS_DATA } from '../data/lessonsData';
import { getTodaysChallenge } from '../data/dailyChallenges';
import { getMasteryLevel } from '../data/achievements';

export const DashboardPage: React.FC = () => {
  const {
    state,
    overallAccuracy,
    isProActive,
    openProGate,
    solveDailyChallenge,
    openWhy,
  } = useApp();

  const challenge = getTodaysChallenge();
  const alreadySolved = state.completedDailyChallengeIds.includes(challenge.id);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(
    alreadySolved ? challenge.correctIndex : null
  );
  const [submittedChallenge, setSubmittedChallenge] = useState<boolean>(alreadySolved);

  const completedCount = state.completedLessonIds.length;
  const totalLessons = LESSONS_DATA.length;
  const progressPct = Math.round((completedCount / totalLessons) * 100);
  const mastery = getMasteryLevel(state.xp);

  const nextLesson =
    LESSONS_DATA.find((l) => !state.completedLessonIds.includes(l.id)) ?? LESSONS_DATA[0];

  const handleChallengeSubmit = () => {
    if (selectedChoice === null) return;
    setSubmittedChallenge(true);
    if (selectedChoice === challenge.correctIndex) {
      solveDailyChallenge(challenge.id, challenge.title, challenge.xpReward);
    }
  };

  return (
    <LearnLayout>
      <div className="space-y-7 animate-fade-in">
        {/* Welcome Panel */}
        <section className="rounded-3xl bg-midnight text-white p-6 sm:p-8 border border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" />
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-cyan">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  Lv.{mastery.current.level} {mastery.current.title} • {state.profile.examGoal} goal
                </span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                Welcome back, {state.profile.name}.
              </h1>
              <p className="text-sm text-white/75 leading-relaxed">
                Current objective: finish <strong className="text-white">{nextLesson.title}</strong> and practice one naming workflow today.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                to={`/learn/lessons/${nextLesson.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet hover:bg-violet-hover text-white text-sm font-semibold transition-colors"
              >
                <Play className="w-4 h-4" />
                <span>Continue Learning</span>
              </Link>
              <Link
                to="/learn/naming-engine"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-semibold border border-white/15 transition-colors"
              >
                <FlaskConical className="w-4 h-4 text-cyan" />
                <span>Naming Engine</span>
              </Link>
            </div>
          </div>

          {/* 4 Stats Row */}
          <div className="relative mt-6 pt-6 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <span className="text-[11px] text-white/60 inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-cyan" /> Learning streak
              </span>
              <p className="font-display text-2xl font-bold mt-0.5">{state.streak} day{state.streak === 1 ? '' : 's'}</p>
            </div>
            <div>
              <span className="text-[11px] text-white/60 inline-flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-violet-muted" /> Lessons completed
              </span>
              <p className="font-display text-2xl font-bold mt-0.5">{completedCount} / {totalLessons}</p>
            </div>
            <div>
              <span className="text-[11px] text-white/60 inline-flex items-center gap-1">
                <Target className="w-3.5 h-3.5 text-success" /> Practice accuracy
              </span>
              <p className="font-display text-2xl font-bold mt-0.5">
                {state.testHistory.length > 0 ? `${overallAccuracy}%` : '—'}
              </p>
            </div>
            <div>
              <span className="text-[11px] text-white/60 inline-flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-cyan" /> Overall progress
              </span>
              <p className="font-display text-2xl font-bold mt-0.5">{progressPct}%</p>
            </div>
          </div>
        </section>

        {/* Continue Learning + Daily Challenge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Continue Card */}
          <div className="lg:col-span-7 chem-surface rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-violet">
                  Continue Lesson {String(nextLesson.number).padStart(2, '0')}
                </span>
                <span className="text-xs text-slatec inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {nextLesson.durationMinutes} min • +{nextLesson.xpReward} XP
                </span>
              </div>
              <h2 className="font-display text-xl font-bold text-midnight dark:text-surface">
                {nextLesson.title}
              </h2>
              <p className="text-sm text-slatec-dark dark:text-slatec-light leading-relaxed">
                {nextLesson.summary}
              </p>
            </div>

            <div className="space-y-3">
              <div className="h-2 rounded-full bg-indigo/10 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet to-cyan rounded-full transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-slatec">{progressPct}% of curriculum completed</span>
                <Link
                  to={`/learn/lessons/${nextLesson.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet hover:underline"
                >
                  <span>Open lesson</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Daily Challenge */}
          <div className="lg:col-span-5 chem-surface rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-cyan-deep dark:text-cyan">
                Daily Challenge
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-violet-soft dark:bg-violet/15 text-violet font-semibold">
                +{challenge.xpReward} XP
              </span>
            </div>
            <div className="space-y-1">
              <h3 className="font-display font-bold text-base text-midnight dark:text-surface">
                {challenge.title}
              </h3>
              <p className="font-mono text-xs px-2.5 py-1.5 rounded-lg bg-surface dark:bg-midnight border border-indigo/10 dark:border-white/10 text-midnight dark:text-cyan">
                {challenge.molecule}
              </p>
              <p className="text-xs text-slatec-dark dark:text-slatec-light pt-1">
                {challenge.prompt}
              </p>
            </div>

            <div className="space-y-2">
              {challenge.options.map((opt, idx) => {
                const isSelected = selectedChoice === idx;
                const isCorrect = idx === challenge.correctIndex;
                let cls = 'border-indigo/10 dark:border-white/10 bg-surface dark:bg-midnight hover:border-violet/40';
                if (submittedChallenge) {
                  if (isCorrect) cls = 'border-success bg-success-soft dark:bg-success/15 text-success';
                  else if (isSelected) cls = 'border-danger bg-danger-soft dark:bg-danger/15 text-danger';
                } else if (isSelected) {
                  cls = 'border-violet bg-violet-soft dark:bg-violet/15 text-violet';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={submittedChallenge}
                    onClick={() => setSelectedChoice(idx)}
                    className={`w-full text-left px-3 py-2 rounded-xl border text-xs font-medium transition-colors ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {!submittedChallenge ? (
              <button
                type="button"
                disabled={selectedChoice === null}
                onClick={handleChallengeSubmit}
                className="w-full py-2 rounded-xl bg-midnight dark:bg-violet text-white text-xs font-semibold disabled:opacity-40"
              >
                Submit answer
              </button>
            ) : (
              <div className="space-y-2">
                <p className="text-xs text-slatec-dark dark:text-slatec-light leading-relaxed">
                  {challenge.explanation}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    openWhy({
                      title: challenge.title,
                      simpleExplanation: challenge.explanation,
                      chemicalReasoning: challenge.whyExplanation,
                      example: challenge.molecule,
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet hover:underline"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Why does this rule apply?</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Visual Learning Path + Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Learning Path */}
          <div className="lg:col-span-7 chem-surface rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-midnight dark:text-surface">
                Learning Path
              </h2>
              <Link to="/learn/lessons" className="text-xs font-semibold text-violet hover:underline">
                View all 11
              </Link>
            </div>

            <div className="space-y-2">
              {LESSONS_DATA.map((lesson) => {
                const done = state.completedLessonIds.includes(lesson.id);
                const isCurrent = lesson.id === nextLesson.id && !done;
                const locked = !lesson.isFreePreview && !isProActive;

                return (
                  <div
                    key={lesson.id}
                    className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border transition-colors ${
                      done
                        ? 'bg-success-soft/60 dark:bg-success/10 border-success/30'
                        : isCurrent
                        ? 'bg-violet-soft/60 dark:bg-violet/10 border-violet/40'
                        : 'bg-surface dark:bg-midnight border-indigo/10 dark:border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-mono font-bold shrink-0 ${
                          done
                            ? 'bg-success text-white'
                            : isCurrent
                            ? 'bg-violet text-white'
                            : locked
                            ? 'bg-indigo/10 dark:bg-white/10 text-slatec'
                            : 'bg-white dark:bg-midnight-card text-indigo dark:text-surface border border-indigo/10 dark:border-white/10'
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : locked ? (
                          <Lock className="w-3.5 h-3.5" />
                        ) : (
                          String(lesson.number).padStart(2, '0')
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-midnight dark:text-surface truncate">
                          {lesson.title}
                        </p>
                        <p className="text-[11px] text-slatec">
                          {lesson.category} • {lesson.durationMinutes} min
                          {isCurrent && ' • Recommended next'}
                        </p>
                      </div>
                    </div>

                    {locked ? (
                      <button
                        type="button"
                        onClick={() => openProGate(lesson.title)}
                        className="text-[11px] font-semibold text-violet hover:underline shrink-0"
                      >
                        Unlock
                      </button>
                    ) : (
                      <Link
                        to={`/learn/lessons/${lesson.slug}`}
                        className="text-[11px] font-semibold text-indigo dark:text-cyan hover:underline shrink-0"
                      >
                        {done ? 'Review' : 'Start'}
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-5 chem-surface rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-midnight dark:text-surface">
              Recent Activity
            </h2>
            <div className="space-y-3">
              {state.recentActivity.slice(0, 6).map((entry) => (
                <div
                  key={entry.id}
                  className="p-3 rounded-xl bg-surface dark:bg-midnight border border-indigo/10 dark:border-white/10 flex items-start justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-midnight dark:text-surface truncate">
                      {entry.title}
                    </p>
                    <p className="text-[11px] text-slatec mt-0.5">{entry.detail}</p>
                  </div>
                  {entry.xpEarned && (
                    <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-violet-soft dark:bg-violet/15 text-violet shrink-0">
                      +{entry.xpEarned}
                    </span>
                  )}
                </div>
              ))}
            </div>
            <Link
              to="/learn/progress"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet hover:underline"
            >
              <span>View full progress & badges</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </LearnLayout>
  );
};
