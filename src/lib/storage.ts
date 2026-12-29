import type { PersistedLearningState } from '../types';

export const STORAGE_KEY = 'cme_learning_state_v2';

export interface LearningRepository {
  load(): PersistedLearningState;
  save(state: PersistedLearningState): void;
  reset(): PersistedLearningState;
}

export function createDefaultState(): PersistedLearningState {
  const today = new Date().toISOString().slice(0, 10);
  return {
    profile: {
      name: 'Student',
      level: 'SS3 / WAEC / NECO',
      examGoal: 'WAEC',
      weeklyGoalMinutes: 120,
      plan: 'free',
      isSignedIn: false,
      joinedAt: today,
    },
    completedLessonIds: [],
    namedCompoundIds: [],
    exploredIsomerIds: [],
    completedDrillIds: [],
    completedDailyChallengeIds: [],
    unlockedAchievementIds: [],
    xp: 0,
    streak: 1,
    lastActiveDate: today,
    studyMinutesThisWeek: 15,
    testHistory: [],
    mistakes: [],
    recentActivity: [
      {
        id: 'welcome-entry',
        timestamp: Date.now(),
        type: 'lesson',
        title: 'Welcome to Chemistry Made Easy',
        detail: 'Start with Lesson 1 to build your organic naming intuition.',
      },
    ],
  };
}

/**
 * LocalStorage implementation of LearningRepository.
 * Replace this implementation with an API-backed repository when adding a backend
 * (e.g., Postgres / Supabase / REST endpoints) without changing UI components.
 */
export const localStorageRepository: LearningRepository = {
  load(): PersistedLearningState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = createDefaultState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        return fresh;
      }
      const parsed = JSON.parse(raw) as Partial<PersistedLearningState>;
      const base = createDefaultState();

      const today = new Date().toISOString().slice(0, 10);
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      let streak = typeof parsed.streak === 'number' && parsed.streak >= 1 ? parsed.streak : 1;
      if (parsed.lastActiveDate === yesterday) {
        streak += 1;
      } else if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
        streak = 1;
      }

      return {
        ...base,
        ...parsed,
        profile: { ...base.profile, ...(parsed.profile ?? {}) },
        completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
        namedCompoundIds: Array.isArray(parsed.namedCompoundIds) ? parsed.namedCompoundIds : [],
        exploredIsomerIds: Array.isArray(parsed.exploredIsomerIds) ? parsed.exploredIsomerIds : [],
        completedDrillIds: Array.isArray(parsed.completedDrillIds) ? parsed.completedDrillIds : [],
        completedDailyChallengeIds: Array.isArray(parsed.completedDailyChallengeIds)
          ? parsed.completedDailyChallengeIds
          : [],
        unlockedAchievementIds: Array.isArray(parsed.unlockedAchievementIds)
          ? parsed.unlockedAchievementIds
          : [],
        testHistory: Array.isArray(parsed.testHistory) ? parsed.testHistory : [],
        mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
        recentActivity: Array.isArray(parsed.recentActivity) ? parsed.recentActivity : base.recentActivity,
        streak,
        lastActiveDate: today,
      };
    } catch {
      return createDefaultState();
    }
  },

  save(state: PersistedLearningState): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage quota or private browsing fallback: ignore silently
    }
  },

  reset(): PersistedLearningState {
    const fresh = createDefaultState();
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
    return fresh;
  },
};
