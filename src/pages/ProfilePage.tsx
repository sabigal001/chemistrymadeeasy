import React, { useState } from 'react';
import { User, Info, RotateCcw, ShieldCheck } from 'lucide-react';
import { LearnLayout } from '../components/dashboard/LearnLayout';
import { useApp } from '../context/AppContext';
import type { DemoUserProfile, EducationLevel } from '../types';

const LEVELS: EducationLevel[] = [
  'SS1',
  'SS2',
  'SS3 / WAEC / NECO',
  'JAMB / UTME',
  'IJMB / JUPEB',
  'Undergraduate / Self-Study',
];

const GOALS: DemoUserProfile['examGoal'][] = [
  'WAEC',
  'NECO',
  'JAMB',
  'IJMB',
  'General Mastery',
];

export const ProfilePage: React.FC = () => {
  const { state, updateProfile, setDemoPlan, signOutDemo, resetAllProgress, isProActive, pushToast } = useApp();
  const [name, setName] = useState(state.profile.name);
  const [level, setLevel] = useState<EducationLevel>(state.profile.level);
  const [goal, setGoal] = useState<DemoUserProfile['examGoal']>(state.profile.examGoal);
  const [weeklyMins, setWeeklyMins] = useState(state.profile.weeklyGoalMinutes);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || 'Student',
      level,
      examGoal: goal,
      weeklyGoalMinutes: weeklyMins,
      isSignedIn: true,
    });
    pushToast('Profile preferences saved locally.', 'success');
  };

  return (
    <LearnLayout>
      <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
        <div className="border-b border-indigo/10 dark:border-white/10 pb-5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-violet font-semibold mb-1">
            <User className="w-3.5 h-3.5" />
            <span>Demo Student Profile & Local Storage</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-midnight dark:text-surface">
            Profile & Preferences
          </h1>
        </div>

        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-cyan-soft dark:bg-cyan/10 border border-cyan/30 text-xs text-indigo dark:text-cyan">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            This frontend demo simulates authentication locally via <code className="font-mono">localStorage</code>. No data leaves your browser.
          </span>
        </div>

        <form onSubmit={handleSave} className="chem-surface rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="p-name" className="block text-xs font-semibold mb-1.5">Display name</label>
              <input
                id="p-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-indigo/15 dark:border-white/15 bg-surface dark:bg-midnight text-sm"
              />
            </div>
            <div>
              <label htmlFor="p-level" className="block text-xs font-semibold mb-1.5">Education level</label>
              <select
                id="p-level"
                value={level}
                onChange={(e) => setLevel(e.target.value as EducationLevel)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-indigo/15 dark:border-white/15 bg-surface dark:bg-midnight text-sm"
              >
                {LEVELS.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="p-goal" className="block text-xs font-semibold mb-1.5">Primary exam goal</label>
              <select
                id="p-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value as DemoUserProfile['examGoal'])}
                className="w-full px-3.5 py-2.5 rounded-xl border border-indigo/15 dark:border-white/15 bg-surface dark:bg-midnight text-sm"
              >
                {GOALS.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="p-mins" className="block text-xs font-semibold mb-1.5">Weekly study target (minutes)</label>
              <input
                id="p-mins"
                type="number"
                min={30}
                max={1200}
                step={15}
                value={weeklyMins}
                onChange={(e) => setWeeklyMins(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-indigo/15 dark:border-white/15 bg-surface dark:bg-midnight text-sm"
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-violet text-white text-xs font-semibold">
              Save Preferences
            </button>
            {state.profile.isSignedIn && (
              <button
                type="button"
                onClick={signOutDemo}
                className="px-4 py-2.5 rounded-xl border border-indigo/15 dark:border-white/15 text-xs font-semibold"
              >
                Sign out demo session
              </button>
            )}
          </div>
        </form>

        {/* Demo Tier Toggle */}
        <div className="chem-surface rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet">
              <ShieldCheck className="w-4 h-4" />
              <span>Plan Preview Tier (Demo Only)</span>
            </div>
            <p className="text-xs text-slatec-dark dark:text-slatec-light">
              Toggle between Free and Pro Demo Preview locally to test locked lessons, molecules, and isomer modules. No billing occurs.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDemoPlan(isProActive ? 'free' : 'pro')}
            className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
              isProActive
                ? 'bg-success-soft dark:bg-success/15 text-success border border-success/30'
                : 'bg-violet text-white'
            }`}
          >
            {isProActive ? 'Pro Demo Active (Switch to Free)' : 'Enable Pro Demo Preview'}
          </button>
        </div>

        {/* Reset Local Progress */}
        <div className="chem-surface rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-danger/25">
          <div className="space-y-1">
            <h2 className="font-display font-bold text-sm text-danger">Reset local learning data</h2>
            <p className="text-xs text-slatec">Clears completed lessons, XP, streaks, achievements, quiz history, and mistakes from this browser.</p>
          </div>
          <button
            type="button"
            onClick={resetAllProgress}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-danger/35 text-danger text-xs font-semibold hover:bg-danger-soft dark:hover:bg-danger/10"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset All Progress
          </button>
        </div>
      </div>
    </LearnLayout>
  );
};
