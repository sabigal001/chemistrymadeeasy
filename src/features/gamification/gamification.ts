import type { PersistedLearningState } from '../../types';
import { ACHIEVEMENTS } from '../../data/achievements';

export function computeNewAchievements(state: PersistedLearningState): string[] {
  const unlocked = new Set(state.unlockedAchievementIds);
  const newlyUnlocked: string[] = [];

  const grant = (id: string) => {
    if (!unlocked.has(id)) {
      unlocked.add(id);
      newlyUnlocked.push(id);
    }
  };

  if (state.completedLessonIds.length >= 1) grant('carbon-detective');

  const coreLessons = ['lesson-1-intro', 'lesson-2-roots', 'lesson-3-longest-chain'];
  if (coreLessons.every((id) => state.completedLessonIds.includes(id))) {
    grant('chain-master');
  }

  if (state.testHistory.some((t) => t.percentage >= 80)) {
    grant('locant-specialist');
  }

  if (state.exploredIsomerIds.length >= 5) {
    grant('functional-group-expert');
  }

  if (state.namedCompoundIds.length >= 3) {
    grant('naming-apprentice');
  }

  if (state.completedLessonIds.length >= 11) {
    grant('iupac-master');
  }

  if (state.streak >= 3) {
    grant('streak-starter');
  }

  if (state.completedDailyChallengeIds.length >= 1) {
    grant('daily-solver');
  }

  return newlyUnlocked;
}

export function getAchievementBonusXp(ids: string[]): number {
  return ids.reduce((sum, id) => {
    const found = ACHIEVEMENTS.find((a) => a.id === id);
    return sum + (found ? found.xpBonus : 0);
  }, 0);
}
