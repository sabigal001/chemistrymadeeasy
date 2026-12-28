import React, { useState } from 'react';
import { X, UserCheck, Info } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { DemoUserProfile, EducationLevel } from '../../types';

const LEVELS: EducationLevel[] = [
  'SS1',
  'SS2',
  'SS3 / WAEC / NECO',
  'JAMB / UTME',
  'IJMB / JUPEB',
  'Undergraduate / Self-Study',
];

const EXAM_GOALS: DemoUserProfile['examGoal'][] = [
  'WAEC',
  'NECO',
  'JAMB',
  'IJMB',
  'General Mastery',
];

export const DemoAuthModal: React.FC = () => {
  const { authModalOpen, closeAuthModal, signInDemo, state } = useApp();
  const [name, setName] = useState(state.profile.isSignedIn ? state.profile.name : '');
  const [level, setLevel] = useState<EducationLevel>(state.profile.level);
  const [examGoal, setExamGoal] = useState<DemoUserProfile['examGoal']>(state.profile.examGoal);

  if (!authModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signInDemo(name.trim() || 'Student', level, examGoal);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-auth-title"
      onClick={closeAuthModal}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white dark:bg-midnight-card border border-indigo/10 dark:border-white/10 shadow-2xl p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-violet mb-1">
              <UserCheck className="w-3.5 h-3.5" />
              <span>Local Demo Account</span>
            </div>
            <h2 id="demo-auth-title" className="font-display text-xl font-bold text-midnight dark:text-surface">
              Personalize your workspace
            </h2>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Close sign in dialog"
            className="w-8 h-8 rounded-lg border border-indigo/10 dark:border-white/10 flex items-center justify-center text-slatec hover:text-midnight dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-cyan-soft dark:bg-cyan/10 border border-cyan/30 text-xs text-indigo dark:text-cyan">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Simulated frontend-only sign-in. Your profile, XP, and quiz history stay in your browser’s local storage—no password or server required.
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="student-name" className="block text-xs font-semibold text-indigo dark:text-surface mb-1.5">
              Student name
            </label>
            <input
              id="student-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Amina, Tunde, Chidi"
              className="w-full px-3.5 py-2.5 rounded-xl border border-indigo/15 dark:border-white/15 bg-surface dark:bg-midnight text-sm text-midnight dark:text-surface placeholder:text-slatec focus:border-violet"
              maxLength={40}
              required
            />
          </div>

          <div>
            <label htmlFor="education-level" className="block text-xs font-semibold text-indigo dark:text-surface mb-1.5">
              Education level
            </label>
            <select
              id="education-level"
              value={level}
              onChange={(e) => setLevel(e.target.value as EducationLevel)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-indigo/15 dark:border-white/15 bg-surface dark:bg-midnight text-sm text-midnight dark:text-surface focus:border-violet"
            >
              {LEVELS.map((lv) => (
                <option key={lv} value={lv}>
                  {lv}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-xs font-semibold text-indigo dark:text-surface mb-1.5">
              Primary exam goal
            </span>
            <div className="flex flex-wrap gap-2">
              {EXAM_GOALS.map((goal) => (
                <button
                  key={goal}
                  type="button"
                  onClick={() => setExamGoal(goal)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    examGoal === goal
                      ? 'bg-violet text-white border-violet'
                      : 'bg-surface dark:bg-midnight border-indigo/10 dark:border-white/10 text-indigo dark:text-slatec-light hover:border-violet/40'
                  }`}
                >
                  {goal}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-violet hover:bg-violet-hover text-white text-sm font-semibold shadow-violet-glow transition-all"
          >
            Save & continue to dashboard
          </button>
        </form>
      </div>
    </div>
  );
};
