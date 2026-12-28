import type {
  PracticeQuestion,
  QuizAnswerEntry,
  QuizAttemptResult,
  QuizConfig,
} from '../../types';

export function evaluateQuizAttempt(params: {
  id: string;
  timestamp: number;
  config: QuizConfig;
  questions: PracticeQuestion[];
  selectedAnswers: Record<string, number | null>;
  flaggedIds?: Set<string>;
  timeSpentSeconds: number;
}): QuizAttemptResult {
  const { id, timestamp, config, questions, selectedAnswers, flaggedIds, timeSpentSeconds } = params;

  let correctAnswers = 0;
  let wrongAnswers = 0;
  let unanswered = 0;

  const topicTotals: Record<string, { total: number; correct: number }> = {};
  const recommendedSet = new Set<string>();
  const userAnswers: QuizAnswerEntry[] = [];

  for (const q of questions) {
    const chosen = selectedAnswers[q.id] ?? null;
    const isCorrect = chosen !== null && chosen === q.correctOptionIndex;

    if (!topicTotals[q.topic]) {
      topicTotals[q.topic] = { total: 0, correct: 0 };
    }
    topicTotals[q.topic].total += 1;

    if (chosen === null) {
      unanswered += 1;
      recommendedSet.add(q.recommendedLessonSlug);
    } else if (isCorrect) {
      correctAnswers += 1;
      topicTotals[q.topic].correct += 1;
    } else {
      wrongAnswers += 1;
      recommendedSet.add(q.recommendedLessonSlug);
    }

    userAnswers.push({
      questionId: q.id,
      selectedOptionIndex: chosen,
      isCorrect,
      flagged: flaggedIds ? flaggedIds.has(q.id) : false,
    });
  }

  const totalQuestions = questions.length;
  const percentage = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;

  const topicBreakdown: QuizAttemptResult['topicBreakdown'] = {};
  for (const [topic, stats] of Object.entries(topicTotals)) {
    topicBreakdown[topic] = {
      total: stats.total,
      correct: stats.correct,
      percentage: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
    };
  }

  return {
    id,
    timestamp,
    config,
    totalQuestions,
    score: correctAnswers,
    percentage,
    correctAnswers,
    wrongAnswers,
    unanswered,
    timeSpentSeconds: Math.max(0, Math.round(timeSpentSeconds)),
    topicBreakdown,
    userAnswers,
    recommendedLessonSlugs: Array.from(recommendedSet),
  };
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
