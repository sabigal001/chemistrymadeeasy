import assert from 'node:assert/strict';
import test from 'node:test';
import { solveIupacName, buildAlphabetizedPrefixes } from '../src/features/nomenclature/engine/iupacEngine.ts';
import { NOMENCLATURE_EXAMPLES } from '../src/data/nomenclatureExamples.ts';
import { evaluateQuizAttempt, formatDuration } from '../src/features/assessments/scoring.ts';
import { getMasteryLevel } from '../src/data/achievements.ts';
import { LESSONS_DATA } from '../src/data/lessonsData.ts';
import { ISOMERS_DATA } from '../src/data/isomersData.ts';
import { QUESTIONS_DATA } from '../src/data/questionsData.ts';

test('Every supported nomenclature example resolves to its exact IUPAC name', () => {
  for (const compound of NOMENCLATURE_EXAMPLES) {
    const res = solveIupacName(compound);
    if (compound.supportedScope === 'out_of_scope') {
      assert.equal(res.supported, false, `${compound.id} should be flagged out of scope`);
      assert.ok(res.outOfScopeReason && res.outOfScopeReason.length > 10);
    } else {
      assert.equal(res.supported, true, `${compound.id} should be supported`);
      assert.equal(res.steps.length, 7, `${compound.id} should produce 7 pedagogical steps`);
      if (compound.expectedName) {
        assert.equal(
          res.finalName,
          compound.expectedName,
          `${compound.id}: expected ${compound.expectedName}, got ${res.finalName}`
        );
      }
    }
  }
});

test('buildAlphabetizedPrefixes ignores di-/tri-/tetra- when alphabetizing', () => {
  const { parts } = buildAlphabetizedPrefixes([
    { name: 'methyl', position: 4 },
    { name: 'ethyl', position: 3 },
    { name: 'methyl', position: 2 },
  ]);
  assert.deepEqual(parts, ['3-ethyl', '2,4-dimethyl']);
});

test('buildAlphabetizedPrefixes sorts bromo before chloro regardless of locants', () => {
  const { parts } = buildAlphabetizedPrefixes([
    { name: 'chloro', position: 1 },
    { name: 'bromo', position: 3 },
  ]);
  assert.deepEqual(parts, ['3-bromo', '1-chloro']);
});

test('evaluateQuizAttempt calculates score, percentage, topic breakdown, and recommendations accurately', () => {
  const sample = QUESTIONS_DATA.slice(0, 4);
  const res = evaluateQuizAttempt({
    id: 'test-run',
    timestamp: 1000,
    config: { mode: 'exam', examStyle: 'ALL', topic: 'ALL', difficulty: 'ALL', questionCount: 4, timeLimitMinutes: 5 },
    questions: sample,
    selectedAnswers: {
      [sample[0].id]: sample[0].correctOptionIndex,
      [sample[1].id]: sample[1].correctOptionIndex,
      [sample[2].id]: (sample[2].correctOptionIndex + 1) % sample[2].options.length,
      [sample[3].id]: null,
    },
    timeSpentSeconds: 95,
  });

  assert.equal(res.totalQuestions, 4);
  assert.equal(res.correctAnswers, 2);
  assert.equal(res.wrongAnswers, 1);
  assert.equal(res.unanswered, 1);
  assert.equal(res.percentage, 50);
  assert.equal(formatDuration(res.timeSpentSeconds), '01:35');
  assert.ok(res.recommendedLessonSlugs.includes(sample[2].recommendedLessonSlug));
  assert.ok(res.recommendedLessonSlugs.includes(sample[3].recommendedLessonSlug));
});

test('Curriculum has 11 lessons, 5 isomer categories, and honest original practice questions', () => {
  assert.equal(LESSONS_DATA.length, 11);
  assert.equal(ISOMERS_DATA.length, 5);
  assert.ok(QUESTIONS_DATA.length >= 18);
  for (const q of QUESTIONS_DATA) {
    assert.equal(q.sourceType, 'original_practice');
    assert.ok(q.correctOptionIndex >= 0 && q.correctOptionIndex < q.options.length);
  }
});

test('Mastery level progression computes valid bounds', () => {
  assert.equal(getMasteryLevel(0).current.level, 1);
  assert.equal(getMasteryLevel(250).current.level, 2);
  assert.equal(getMasteryLevel(2500).next, null);
  assert.equal(getMasteryLevel(2500).progressPercent, 100);
});
