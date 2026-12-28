import React from 'react';
import {
  TrendingUp,
  Search,
  GitBranch,
  Hash,
  FlaskConical,
  Award,
  Crown,
  Flame,
  Target,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { LearnLayout } from '../components/dashboard/LearnLayout';
import { useApp } from '../context/AppContext';
import { ACHIEVEMENTS, getMasteryLevel } from '../data/achievements';
import { LESSONS_DATA } from '../data/lessonsData';
import type { AchievementBadge } from '../types';

const ICONS: Record<AchievementBadge['iconKey'], React.ComponentType<{ className?: string }>> = {
  search: Search,
  'git-branch': GitBranch,
  hash: Hash,
  flask: FlaskConical,
  award: Award,
  crown: Crown,
  flame: Flame,
  target: Target,
};

export const ProgressPage: React.FC = () => {
  const { state, overallAccuracy, weakTopics, totalQuestionsAnswered } = useApp();
  const mastery = getMasteryLevel(state.xp);
  const weeklyPct = Math.min(100, Math.round((state.studyMinutesThisWeek / state.profile.weeklyGoalMinutes) * 100));

  return (
    <LearnLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="border-b border-indigo/10 dark:border-white/10 pb-5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-violet font-semibold mb-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Mastery & Retention</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-midnight dark:text-surface">
            Your Learning Progress
          </h1>
        </div>

        {/* Mastery Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 rounded-3xl bg-midnight text-white p-6 border border-white/10 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] uppercase text-cyan">Mastery Level {mastery.current.level}</span>
                <h2 className="font-display text-2xl font-extrabold mt-0.5">{mastery.current.title}</h2>
              </div>
              <span className="font-mono text-xl font-bold text-violet-muted">{state.xp} XP</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet to-cyan rounded-full transition-all duration-500"
                style={{ width: `${mastery.progressPercent}%` }}
              />
            </div>
            <p className="text-xs text-white/70">
              {mastery.next
                ? `${mastery.next.minXp - state.xp} XP until Level ${mastery.next.level}: ${mastery.next.title}`
                : 'Highest mastery level reached!'}
            </p>
          </div>

          <div className="chem-surface rounded-3xl p-6 space-y-3">
            <span className="text-[11px] font-mono uppercase text-slatec font-semibold">Weekly Study Goal</span>
            <p className="font-display text-3xl font-extrabold text-midnight dark:text-surface">
              {state.studyMinutesThisWeek} <span className="text-sm font-medium text-slatec">/ {state.profile.weeklyGoalMinutes} min</span>
            </p>
            <div className="h-2 rounded-full bg-indigo/10 dark:bg-white/10 overflow-hidden">
              <div className="h-full bg-success rounded-full transition-all" style={{ width: `${weeklyPct}%` }} />
            </div>
            <p className="text-xs text-slatec">{weeklyPct}% of weekly target reached</p>
          </div>
        </div>

        {/* Stat Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Lessons completed', value: `${state.completedLessonIds.length} / ${LESSONS_DATA.length}` },
            { label: 'Compounds named', value: String(state.namedCompoundIds.length) },
            { label: 'Questions answered', value: String(totalQuestionsAnswered) },
            { label: 'Overall accuracy', value: state.testHistory.length ? `${overallAccuracy}%` : '—' },
          ].map((stat) => (
            <div key={stat.label} className="chem-surface rounded-2xl p-4">
              <span className="text-[11px] text-slatec block">{stat.label}</span>
              <span className="font-display text-2xl font-bold text-midnight dark:text-surface mt-1 block">{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Topic Accuracy */}
        <div className="chem-surface rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-midnight dark:text-surface">Topic Accuracy Breakdown</h2>
          {weakTopics.length === 0 ? (
            <p className="text-xs text-slatec">Take a practice quiz or timed exam to unlock topic-by-topic insights.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {weakTopics.map((t) => (
                <div key={t.topic} className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="font-semibold text-midnight dark:text-surface">{t.topic}</span>
                    <span className="font-mono text-slatec">{t.accuracy}% ({t.attempts} q)</span>
                  </div>
                  <div className="h-2 rounded-full bg-indigo/10 dark:bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${t.accuracy >= 70 ? 'bg-success' : 'bg-danger'}`}
                      style={{ width: `${t.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Achievement Badges */}
        <div className="space-y-3">
          <h2 className="font-display text-lg font-bold text-midnight dark:text-surface">
            Achievement Badges ({state.unlockedAchievementIds.length} / {ACHIEVEMENTS.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ACHIEVEMENTS.map((badge) => {
              const unlocked = state.unlockedAchievementIds.includes(badge.id);
              const Icon = ICONS[badge.iconKey];
              return (
                <div
                  key={badge.id}
                  className={`rounded-2xl p-4 border space-y-2.5 transition-all ${
                    unlocked
                      ? 'bg-white dark:bg-midnight-card border-violet/45 shadow-card'
                      : 'bg-surface dark:bg-midnight border-indigo/10 dark:border-white/10 opacity-70'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        unlocked ? 'bg-violet text-white' : 'bg-indigo/10 dark:bg-white/10 text-slatec'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    {unlocked ? (
                      <CheckCircle2 className="w-4 h-4 text-success" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-slatec" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-midnight dark:text-surface">
                      {badge.title}
                    </h3>
                    <p className="text-[11px] text-slatec-dark dark:text-slatec-light mt-0.5 leading-relaxed">
                      {badge.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-slatec pt-1 border-t border-indigo/10 dark:border-white/10">
                    <span>{badge.requirementLabel}</span>
                    <span className="text-violet font-bold">+{badge.xpBonus} XP</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </LearnLayout>
  );
};
