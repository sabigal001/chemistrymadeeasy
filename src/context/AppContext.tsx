import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import type {
  ActivityEntry,
  DemoUserProfile,
  PersistedLearningState,
  PracticeQuestion,
  QuizAttemptResult,
  WhyContextData,
} from '../types';
import { localStorageRepository } from '../lib/storage';
import { computeNewAchievements, getAchievementBonusXp } from '../features/gamification/gamification';
import { ACHIEVEMENTS } from '../data/achievements';

export interface ToastMessage {
  id: string;
  title: string;
  tone: 'success' | 'info' | 'violet' | 'error';
}

interface AppContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;

  // Persisted learning state
  state: PersistedLearningState;
  updateProfile: (patch: Partial<DemoUserProfile>) => void;
  signInDemo: (name: string, level: DemoUserProfile['level'], examGoal: DemoUserProfile['examGoal']) => void;
  signOutDemo: () => void;
  setDemoPlan: (plan: 'free' | 'pro') => void;
  resetAllProgress: () => void;

  // Learning actions
  completeLesson: (lessonId: string, lessonTitle: string, xpReward: number) => void;
  markCompoundNamed: (compoundId: string, compoundName: string) => void;
  markIsomerExplored: (isomerId: string, isomerTitle: string) => void;
  markDrillCompleted: (drillId: string, label: string) => void;
  solveDailyChallenge: (challengeId: string, title: string, xpReward: number) => void;
  saveQuizAttempt: (result: QuizAttemptResult, questions: PracticeQuestion[]) => void;
  resolveMistake: (questionId: string) => void;
  clearMistakes: () => void;

  // Computed analytics
  overallAccuracy: number;
  weakTopics: { topic: string; accuracy: number; attempts: number }[];
  totalQuestionsAnswered: number;

  // UI Overlays
  whyData: WhyContextData | null;
  openWhy: (data: WhyContextData) => void;
  closeWhy: () => void;

  authModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;

  proGateFeature: string | null;
  openProGate: (featureName: string) => void;
  closeProGate: () => void;

  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  pushToast: (title: string, tone?: ToastMessage['tone']) => void;

  isProActive: boolean;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function applyThemeClass(theme: 'light' | 'dark') {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
    root.classList.remove('light');
  } else {
    root.classList.remove('dark');
    root.classList.add('light');
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return localStorage.getItem('chem_theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [state, setState] = useState<PersistedLearningState>(() => localStorageRepository.load());
  const [whyData, setWhyData] = useState<WhyContextData | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [proGateFeature, setProGateFeature] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    applyThemeClass(theme);
    try {
      localStorage.setItem('chem_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    localStorageRepository.save(state);
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, tone: ToastMessage['tone'] = 'info') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const commitState = useCallback(
    (updater: (prev: PersistedLearningState) => PersistedLearningState) => {
      setState((prev) => {
        const next = updater(prev);
        const newlyUnlocked = computeNewAchievements(next);
        if (newlyUnlocked.length === 0) return next;

        const bonus = getAchievementBonusXp(newlyUnlocked);
        const newEntries: ActivityEntry[] = newlyUnlocked.map((achId) => {
          const badge = ACHIEVEMENTS.find((a) => a.id === achId);
          return {
            id: `ach-${achId}-${Date.now()}`,
            timestamp: Date.now(),
            type: 'achievement',
            title: `Badge unlocked: ${badge?.title ?? achId}`,
            detail: badge?.description ?? '',
            xpEarned: badge?.xpBonus,
          };
        });

        window.setTimeout(() => {
          newlyUnlocked.forEach((achId) => {
            const badge = ACHIEVEMENTS.find((a) => a.id === achId);
            if (badge) {
              pushToast(`Badge unlocked: ${badge.title} (+${badge.xpBonus} XP)`, 'violet');
            }
          });
        }, 120);

        return {
          ...next,
          xp: next.xp + bonus,
          unlockedAchievementIds: [...next.unlockedAchievementIds, ...newlyUnlocked],
          recentActivity: [...newEntries, ...next.recentActivity].slice(0, 20),
        };
      });
    },
    [pushToast]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const updateProfile = useCallback(
    (patch: Partial<DemoUserProfile>) => {
      commitState((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
    },
    [commitState]
  );

  const signInDemo = useCallback(
    (name: string, level: DemoUserProfile['level'], examGoal: DemoUserProfile['examGoal']) => {
      commitState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          name: name.trim() || 'Student',
          level,
          examGoal,
          isSignedIn: true,
        },
        recentActivity: [
          {
            id: `auth-${Date.now()}`,
            timestamp: Date.now(),
            type: 'lesson' as const,
            title: `Welcome, ${name.trim() || 'Student'}`,
            detail: `Demo session saved locally (${examGoal} focus).`,
          },
          ...prev.recentActivity,
        ].slice(0, 20),
      }));
      setAuthModalOpen(false);
      pushToast(`Welcome, ${name.trim() || 'Student'}! Demo session saved locally.`, 'success');
    },
    [commitState, pushToast]
  );

  const signOutDemo = useCallback(() => {
    commitState((prev) => ({
      ...prev,
      profile: { ...prev.profile, isSignedIn: false },
    }));
    pushToast('Signed out of local demo session.', 'info');
  }, [commitState, pushToast]);

  const setDemoPlan = useCallback(
    (plan: 'free' | 'pro') => {
      commitState((prev) => ({
        ...prev,
        profile: { ...prev.profile, plan },
      }));
      pushToast(
        plan === 'pro'
          ? 'Pro Demo Preview enabled locally (no real billing).'
          : 'Switched back to Free preview tier.',
        'violet'
      );
    },
    [commitState, pushToast]
  );

  const resetAllProgress = useCallback(() => {
    const fresh = localStorageRepository.reset();
    setState(fresh);
    pushToast('Local learning progress reset.', 'info');
  }, [pushToast]);

  const completeLesson = useCallback(
    (lessonId: string, lessonTitle: string, xpReward: number) => {
      let added = false;
      commitState((prev) => {
        if (prev.completedLessonIds.includes(lessonId)) return prev;
        added = true;
        return {
          ...prev,
          completedLessonIds: [...prev.completedLessonIds, lessonId],
          xp: prev.xp + xpReward,
          studyMinutesThisWeek: prev.studyMinutesThisWeek + 6,
          recentActivity: [
            {
              id: `lesson-${lessonId}-${Date.now()}`,
              timestamp: Date.now(),
              type: 'lesson' as const,
              title: `Completed: ${lessonTitle}`,
              detail: `+${xpReward} XP earned`,
              xpEarned: xpReward,
            },
            ...prev.recentActivity,
          ].slice(0, 20),
        };
      });
      if (added) pushToast(`Lesson completed! +${xpReward} XP`, 'success');
    },
    [commitState, pushToast]
  );

  const markCompoundNamed = useCallback(
    (compoundId: string, compoundName: string) => {
      commitState((prev) => {
        if (prev.namedCompoundIds.includes(compoundId)) return prev;
        return {
          ...prev,
          namedCompoundIds: [...prev.namedCompoundIds, compoundId],
          xp: prev.xp + 30,
          studyMinutesThisWeek: prev.studyMinutesThisWeek + 4,
          recentActivity: [
            {
              id: `naming-${compoundId}-${Date.now()}`,
              timestamp: Date.now(),
              type: 'naming' as const,
              title: `Built IUPAC name: ${compoundName}`,
              detail: 'Completed all 7 nomenclature steps',
              xpEarned: 30,
            },
            ...prev.recentActivity,
          ].slice(0, 20),
        };
      });
    },
    [commitState]
  );

  const markIsomerExplored = useCallback(
    (isomerId: string, isomerTitle: string) => {
      commitState((prev) => {
        if (prev.exploredIsomerIds.includes(isomerId)) return prev;
        return {
          ...prev,
          exploredIsomerIds: [...prev.exploredIsomerIds, isomerId],
          xp: prev.xp + 25,
          studyMinutesThisWeek: prev.studyMinutesThisWeek + 3,
          recentActivity: [
            {
              id: `iso-${isomerId}-${Date.now()}`,
              timestamp: Date.now(),
              type: 'isomer' as const,
              title: `Explored: ${isomerTitle}`,
              detail: 'Compared structures & properties',
              xpEarned: 25,
            },
            ...prev.recentActivity,
          ].slice(0, 20),
        };
      });
    },
    [commitState]
  );

  const markDrillCompleted = useCallback(
    (drillId: string, label: string) => {
      commitState((prev) => {
        if (prev.completedDrillIds.includes(drillId)) return prev;
        return {
          ...prev,
          completedDrillIds: [...prev.completedDrillIds, drillId],
          xp: prev.xp + 20,
          studyMinutesThisWeek: prev.studyMinutesThisWeek + 2,
          recentActivity: [
            {
              id: `drill-${drillId}-${Date.now()}`,
              timestamp: Date.now(),
              type: 'drill' as const,
              title: `Solved drill: ${label}`,
              detail: '+20 XP earned',
              xpEarned: 20,
            },
            ...prev.recentActivity,
          ].slice(0, 20),
        };
      });
    },
    [commitState]
  );

  const solveDailyChallenge = useCallback(
    (challengeId: string, title: string, xpReward: number) => {
      commitState((prev) => {
        if (prev.completedDailyChallengeIds.includes(challengeId)) return prev;
        return {
          ...prev,
          completedDailyChallengeIds: [...prev.completedDailyChallengeIds, challengeId],
          xp: prev.xp + xpReward,
          studyMinutesThisWeek: prev.studyMinutesThisWeek + 3,
          recentActivity: [
            {
              id: `dc-${challengeId}-${Date.now()}`,
              timestamp: Date.now(),
              type: 'challenge' as const,
              title: `Daily challenge: ${title}`,
              detail: `+${xpReward} XP earned`,
              xpEarned: xpReward,
            },
            ...prev.recentActivity,
          ].slice(0, 20),
        };
      });
      pushToast(`Daily challenge solved! +${xpReward} XP`, 'success');
    },
    [commitState, pushToast]
  );

  const saveQuizAttempt = useCallback(
    (result: QuizAttemptResult, questions: PracticeQuestion[]) => {
      commitState((prev) => {
        const nextMistakes = [...prev.mistakes];
        for (const ans of result.userAnswers) {
          if (!ans.isCorrect && ans.selectedOptionIndex !== null) {
            const q = questions.find((item) => item.id === ans.questionId);
            if (!q) continue;
            const existingIdx = nextMistakes.findIndex((m) => m.questionId === q.id);
            if (existingIdx >= 0) {
              nextMistakes[existingIdx] = {
                ...nextMistakes[existingIdx],
                selectedOptionIndex: ans.selectedOptionIndex,
                timestamp: Date.now(),
                attemptsCount: nextMistakes[existingIdx].attemptsCount + 1,
              };
            } else {
              nextMistakes.unshift({
                questionId: q.id,
                examStyle: q.examStyle,
                topic: q.topic,
                question: q.question,
                selectedOptionIndex: ans.selectedOptionIndex,
                correctOptionIndex: q.correctOptionIndex,
                timestamp: Date.now(),
                attemptsCount: 1,
              });
            }
          }
        }
        const earned = result.correctAnswers * 15 + 20;
        return {
          ...prev,
          xp: prev.xp + earned,
          studyMinutesThisWeek: prev.studyMinutesThisWeek + Math.max(2, Math.round(result.timeSpentSeconds / 60)),
          testHistory: [result, ...prev.testHistory].slice(0, 30),
          mistakes: nextMistakes.slice(0, 50),
          recentActivity: [
            {
              id: `quiz-${result.id}`,
              timestamp: Date.now(),
              type: 'quiz' as const,
              title: `${result.config.mode === 'exam' ? 'Timed exam' : 'Practice quiz'}: ${result.percentage}%`,
              detail: `${result.correctAnswers}/${result.totalQuestions} correct • +${earned} XP`,
              xpEarned: earned,
            },
            ...prev.recentActivity,
          ].slice(0, 20),
        };
      });
      pushToast(`Assessment saved: ${result.percentage}%`, result.percentage >= 70 ? 'success' : 'info');
    },
    [commitState, pushToast]
  );

  const resolveMistake = useCallback(
    (questionId: string) => {
      commitState((prev) => ({
        ...prev,
        mistakes: prev.mistakes.filter((m) => m.questionId !== questionId),
        xp: prev.xp + 15,
      }));
      pushToast('Mistake marked mastered! +15 XP', 'success');
    },
    [commitState, pushToast]
  );

  const clearMistakes = useCallback(() => {
    commitState((prev) => ({ ...prev, mistakes: [] }));
    pushToast('Mistake notebook cleared.', 'info');
  }, [commitState, pushToast]);

  const { overallAccuracy, weakTopics, totalQuestionsAnswered } = useMemo(() => {
    let total = 0;
    let correct = 0;
    const byTopic: Record<string, { total: number; correct: number }> = {};

    for (const attempt of state.testHistory) {
      total += attempt.totalQuestions;
      correct += attempt.correctAnswers;
      for (const [topic, stats] of Object.entries(attempt.topicBreakdown)) {
        if (!byTopic[topic]) byTopic[topic] = { total: 0, correct: 0 };
        byTopic[topic].total += stats.total;
        byTopic[topic].correct += stats.correct;
      }
    }

    const topics = Object.entries(byTopic)
      .map(([topic, s]) => ({
        topic,
        attempts: s.total,
        accuracy: s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0,
      }))
      .sort((a, b) => a.accuracy - b.accuracy);

    return {
      totalQuestionsAnswered: total,
      overallAccuracy: total > 0 ? Math.round((correct / total) * 100) : 0,
      weakTopics: topics,
    };
  }, [state.testHistory]);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        state,
        updateProfile,
        signInDemo,
        signOutDemo,
        setDemoPlan,
        resetAllProgress,
        completeLesson,
        markCompoundNamed,
        markIsomerExplored,
        markDrillCompleted,
        solveDailyChallenge,
        saveQuizAttempt,
        resolveMistake,
        clearMistakes,
        overallAccuracy,
        weakTopics,
        totalQuestionsAnswered,
        whyData,
        openWhy: (data) => setWhyData(data),
        closeWhy: () => setWhyData(null),
        authModalOpen,
        openAuthModal: () => setAuthModalOpen(true),
        closeAuthModal: () => setAuthModalOpen(false),
        proGateFeature,
        openProGate: (featureName) => setProGateFeature(featureName),
        closeProGate: () => setProGateFeature(null),
        toasts,
        dismissToast,
        pushToast,
        isProActive: state.profile.plan === 'pro',
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
