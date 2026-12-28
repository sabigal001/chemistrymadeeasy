import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardCheck,
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Lightbulb,
  BookOpen,
  RotateCcw,
  Info,
  Trash2,
  AlertCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { LearnLayout } from '../components/dashboard/LearnLayout';
import { QUESTIONS_DATA, ALL_QUESTION_TOPICS } from '../data/questionsData';
import { LESSONS_DATA } from '../data/lessonsData';
import { evaluateQuizAttempt, formatDuration } from '../features/assessments/scoring';
import { useApp } from '../context/AppContext';
import type { ExamStyle, PracticeQuestion, QuizAttemptResult, QuizConfig } from '../types';

type ViewMode = 'setup' | 'active' | 'results' | 'mistakes';

export const ExamsPage: React.FC = () => {
  const { state, saveQuizAttempt, resolveMistake, clearMistakes, openWhy } = useApp();

  const [view, setView] = useState<ViewMode>('setup');
  const [config, setConfig] = useState<QuizConfig>({
    mode: 'practice',
    examStyle: 'ALL',
    topic: 'ALL',
    difficulty: 'ALL',
    questionCount: 8,
    timeLimitMinutes: 0,
  });

  const [sessionQuestions, setSessionQuestions] = useState<PracticeQuestion[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [flagged, setFlagged] = useState<Set<string>>(new Set());
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [result, setResult] = useState<QuizAttemptResult | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'correct'>('all');
  const startTimeRef = useRef<number>(0);

  const availablePool = useMemo(() => {
    return QUESTIONS_DATA.filter((q) => {
      if (config.examStyle !== 'ALL' && q.examStyle !== config.examStyle) return false;
      if (config.topic !== 'ALL' && q.topic !== config.topic) return false;
      if (config.difficulty !== 'ALL' && q.difficulty !== config.difficulty) return false;
      return true;
    });
  }, [config.examStyle, config.topic, config.difficulty]);

  const finishSession = (overrideQuestions?: PracticeQuestion[]) => {
    const qs = overrideQuestions ?? sessionQuestions;
    const spent = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
    const evaluated = evaluateQuizAttempt({
      id: `attempt-${Date.now()}`,
      timestamp: Date.now(),
      config,
      questions: qs,
      selectedAnswers: answers,
      flaggedIds: flagged,
      timeSpentSeconds: spent,
    });
    setResult(evaluated);
    saveQuizAttempt(evaluated, qs);
    setConfirmSubmit(false);
    setView('results');
    if (evaluated.percentage >= 75) {
      try {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
      } catch {
        // ignore in headless/reduced environments
      }
    }
  };

  useEffect(() => {
    if (view !== 'active') return;
    const id = window.setInterval(() => {
      setElapsedSeconds(Math.round((Date.now() - startTimeRef.current) / 1000));
      if (config.mode === 'exam' && config.timeLimitMinutes > 0) {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(id);
            finishSession();
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(id);
  });

  const startQuiz = (customQuestions?: PracticeQuestion[], modeOverride?: 'practice' | 'exam') => {
    const pool = customQuestions ?? availablePool;
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const chosen = customQuestions
      ? customQuestions
      : shuffled.slice(0, Math.min(config.questionCount, shuffled.length));
    if (chosen.length === 0) return;

    const effectiveMode = modeOverride ?? config.mode;
    setConfig((prev) => ({ ...prev, mode: effectiveMode }));
    setSessionQuestions(chosen);
    setAnswers({});
    setFlagged(new Set());
    setQIndex(0);
    setConfirmSubmit(false);
    setResult(null);
    setElapsedSeconds(0);
    startTimeRef.current = Date.now();
    if (effectiveMode === 'exam' && config.timeLimitMinutes > 0) {
      setSecondsLeft(config.timeLimitMinutes * 60);
    } else {
      setSecondsLeft(0);
    }
    setView('active');
  };

  const toggleFlag = (id: string) => {
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const activeQ = sessionQuestions[qIndex];
  const answeredCount = Object.values(answers).filter((v) => v !== null && v !== undefined).length;

  return (
    <LearnLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header & Mode Switch */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-indigo/10 dark:border-white/10 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-violet font-semibold mb-1">
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>Original Exam-Style Assessment Engine</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-midnight dark:text-surface">
              Exam Practice & Mistake Notebook
            </h1>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-white dark:bg-midnight-card border border-indigo/10 dark:border-white/10 shrink-0">
            <button
              type="button"
              onClick={() => setView('setup')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
                view === 'setup' || view === 'active' || view === 'results'
                  ? 'bg-violet text-white'
                  : 'text-slatec'
              }`}
            >
              Assessments
            </button>
            <button
              type="button"
              onClick={() => setView('mistakes')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${
                view === 'mistakes' ? 'bg-danger text-white' : 'text-slatec'
              }`}
            >
              <span>Mistakes</span>
              <span className="font-mono text-[10px] px-1.5 py-0.2 rounded-full bg-black/15">
                {state.mistakes.length}
              </span>
            </button>
          </div>
        </div>

        {/* Honest Content Notice */}
        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-cyan-soft dark:bg-cyan/10 border border-cyan/30 text-xs text-indigo dark:text-cyan">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            These are <strong>original exam-style practice questions</strong> aligned to JAMB/UTME, WAEC, NECO, and IJMB syllabuses—not reproduced official past examination papers.
          </span>
        </div>

        {/* SETUP VIEW */}
        {view === 'setup' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 chem-surface rounded-3xl p-6 sm:p-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-indigo dark:text-surface mb-1.5">
                    Session mode
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setConfig((c) => ({ ...c, mode: 'practice', timeLimitMinutes: 0 }))}
                      className={`py-2.5 rounded-xl border text-xs font-semibold ${
                        config.mode === 'practice'
                          ? 'bg-violet text-white border-violet'
                          : 'bg-surface dark:bg-midnight border-indigo/10 dark:border-white/10'
                      }`}
                    >
                      Practice Mode
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfig((c) => ({ ...c, mode: 'exam', timeLimitMinutes: 10 }))}
                      className={`py-2.5 rounded-xl border text-xs font-semibold ${
                        config.mode === 'exam'
                          ? 'bg-midnight dark:bg-violet text-white border-transparent'
                          : 'bg-surface dark:bg-midnight border-indigo/10 dark:border-white/10'
                      }`}
                    >
                      Timed Exam
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="exam-style" className="block text-xs font-semibold text-indigo dark:text-surface mb-1.5">
                    Syllabus style
                  </label>
                  <select
                    id="exam-style"
                    value={config.examStyle}
                    onChange={(e) => setConfig((c) => ({ ...c, examStyle: e.target.value as ExamStyle | 'ALL' }))}
                    className="w-full px-3 py-2.5 rounded-xl border border-indigo/15 dark:border-white/15 bg-surface dark:bg-midnight text-xs font-medium"
                  >
                    <option value="ALL">All styles (Mixed)</option>
                    <option value="JAMB">JAMB / UTME style</option>
                    <option value="WAEC">WAEC style</option>
                    <option value="NECO">NECO style</option>
                    <option value="IJMB">IJMB style</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="topic-select" className="block text-xs font-semibold text-indigo dark:text-surface mb-1.5">
                    Topic filter
                  </label>
                  <select
                    id="topic-select"
                    value={config.topic}
                    onChange={(e) => setConfig((c) => ({ ...c, topic: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl border border-indigo/15 dark:border-white/15 bg-surface dark:bg-midnight text-xs font-medium"
                  >
                    <option value="ALL">All topics (Random mix)</option>
                    {ALL_QUESTION_TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="count-select" className="block text-xs font-semibold text-indigo dark:text-surface mb-1.5">
                    Questions ({availablePool.length} matching)
                  </label>
                  <select
                    id="count-select"
                    value={config.questionCount}
                    onChange={(e) => setConfig((c) => ({ ...c, questionCount: Number(e.target.value) }))}
                    className="w-full px-3 py-2.5 rounded-xl border border-indigo/15 dark:border-white/15 bg-surface dark:bg-midnight text-xs font-medium"
                  >
                    <option value={5}>5 questions</option>
                    <option value={8}>8 questions</option>
                    <option value={12}>12 questions</option>
                    <option value={18}>18 questions (Full bank)</option>
                  </select>
                </div>
              </div>

              {config.mode === 'exam' && (
                <div>
                  <label htmlFor="time-select" className="block text-xs font-semibold text-indigo dark:text-surface mb-1.5">
                    Time limit
                  </label>
                  <select
                    id="time-select"
                    value={config.timeLimitMinutes}
                    onChange={(e) => setConfig((c) => ({ ...c, timeLimitMinutes: Number(e.target.value) }))}
                    className="w-full sm:w-56 px-3 py-2.5 rounded-xl border border-indigo/15 dark:border-white/15 bg-surface dark:bg-midnight text-xs font-medium"
                  >
                    <option value={5}>5 minutes</option>
                    <option value={10}>10 minutes</option>
                    <option value={15}>15 minutes</option>
                    <option value={20}>20 minutes</option>
                  </select>
                </div>
              )}

              <button
                type="button"
                disabled={availablePool.length === 0}
                onClick={() => startQuiz()}
                className="w-full sm:w-auto px-7 py-3 rounded-xl bg-violet hover:bg-violet-hover text-white text-sm font-semibold shadow-violet-glow disabled:opacity-40"
              >
                {config.mode === 'exam' ? 'Start Timed Examination' : 'Start Practice Session'}
              </button>
            </div>

            <div className="lg:col-span-4 chem-surface rounded-3xl p-6 space-y-4">
              <h2 className="font-display font-bold text-base text-midnight dark:text-surface">
                Quick Launch
              </h2>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => startQuiz(QUESTIONS_DATA.slice(0, 5), 'practice')}
                  className="w-full text-left p-3.5 rounded-xl bg-surface dark:bg-midnight border border-indigo/10 dark:border-white/10 hover:border-violet/45 transition-colors"
                >
                  <p className="text-xs font-bold text-midnight dark:text-surface">5-Question Quick Warmup</p>
                  <p className="text-[11px] text-slatec">Untimed mixed practice with instant Why?</p>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfig((c) => ({ ...c, mode: 'exam', timeLimitMinutes: 10 }));
                    startQuiz([...QUESTIONS_DATA].sort(() => Math.random() - 0.5).slice(0, 10), 'exam');
                  }}
                  className="w-full text-left p-3.5 rounded-xl bg-surface dark:bg-midnight border border-indigo/10 dark:border-white/10 hover:border-violet/45 transition-colors"
                >
                  <p className="text-xs font-bold text-midnight dark:text-surface">10-Minute Mock Sprint</p>
                  <p className="text-[11px] text-slatec">10 random questions under exam timer</p>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ACTIVE QUIZ / EXAM */}
        {view === 'active' && activeQ && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-8 chem-surface rounded-3xl p-6 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-violet">
                  Question {qIndex + 1} of {sessionQuestions.length} • {activeQ.examStyle}-style
                </span>
                <div className="flex items-center gap-2">
                  {config.mode === 'exam' && secondsLeft > 0 ? (
                    <span className={`font-mono text-xs font-bold px-2.5 py-1 rounded-lg inline-flex items-center gap-1 ${
                      secondsLeft < 60 ? 'bg-danger-soft text-danger' : 'bg-surface dark:bg-midnight text-midnight dark:text-surface'
                    }`}>
                      <Clock className="w-3.5 h-3.5" /> {formatDuration(secondsLeft)}
                    </span>
                  ) : (
                    <span className="font-mono text-xs text-slatec inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {formatDuration(elapsedSeconds)}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleFlag(activeQ.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1 border ${
                      flagged.has(activeQ.id)
                        ? 'bg-violet-soft dark:bg-violet/20 text-violet border-violet/40'
                        : 'border-indigo/10 dark:border-white/10 text-slatec'
                    }`}
                  >
                    <Flag className="w-3 h-3" />
                    <span>{flagged.has(activeQ.id) ? 'Flagged' : 'Mark for review'}</span>
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-deep dark:text-cyan">
                  {activeQ.topic} • {activeQ.subtopic}
                </span>
                <h2 className="font-display text-lg sm:text-xl font-bold text-midnight dark:text-surface leading-snug">
                  {activeQ.question}
                </h2>
                {activeQ.condensedMolecule && (
                  <p className="font-mono text-sm px-4 py-2.5 rounded-xl bg-midnight text-cyan border border-white/10">
                    {activeQ.condensedMolecule}
                  </p>
                )}
              </div>

              <div className="space-y-2.5">
                {activeQ.options.map((opt, idx) => {
                  const chosen = answers[activeQ.id];
                  const isSelected = chosen === idx;
                  const showInstantFeedback = config.mode === 'practice' && chosen !== undefined && chosen !== null;
                  const isRight = idx === activeQ.correctOptionIndex;

                  let cls = 'border-indigo/10 dark:border-white/10 bg-surface dark:bg-midnight hover:border-violet/45';
                  if (showInstantFeedback) {
                    if (isRight) cls = 'border-success bg-success-soft dark:bg-success/15 text-success';
                    else if (isSelected) cls = 'border-danger bg-danger-soft dark:bg-danger/15 text-danger';
                  } else if (isSelected) {
                    cls = 'border-violet bg-violet-soft dark:bg-violet/15 text-violet';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [activeQ.id]: idx }))}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium flex items-center justify-between gap-3 transition-colors ${cls}`}
                    >
                      <span>
                        <strong className="font-mono mr-2">{String.fromCharCode(65 + idx)}.</strong>
                        {opt}
                      </span>
                      {showInstantFeedback && isRight && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                      {showInstantFeedback && isSelected && !isRight && <XCircle className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {config.mode === 'practice' && answers[activeQ.id] !== undefined && answers[activeQ.id] !== null && (
                <div className="p-4 rounded-xl bg-surface dark:bg-midnight border border-indigo/10 dark:border-white/10 space-y-2 text-xs">
                  <p className="text-midnight dark:text-surface leading-relaxed">{activeQ.explanation}</p>
                  <button
                    type="button"
                    onClick={() =>
                      openWhy({
                        title: activeQ.subtopic,
                        simpleExplanation: activeQ.explanation,
                        chemicalReasoning: activeQ.whyExplanation,
                        misconception: activeQ.misconception,
                        ruleCitation: activeQ.ruleToRemember,
                      })
                    }
                    className="inline-flex items-center gap-1.5 font-semibold text-violet hover:underline"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>Why?</span>
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-indigo/10 dark:border-white/10">
                <button
                  type="button"
                  disabled={qIndex === 0}
                  onClick={() => setQIndex((p) => p - 1)}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-indigo/15 dark:border-white/15 text-xs font-semibold disabled:opacity-35"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>
                {qIndex < sessionQuestions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setQIndex((p) => p + 1)}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-violet text-white text-xs font-semibold"
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmSubmit(true)}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-success text-white text-xs font-semibold"
                  >
                    Submit Assessment
                  </button>
                )}
              </div>
            </div>

            {/* Question Navigator */}
            <aside className="lg:col-span-4 chem-surface rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <h3 className="font-display font-bold text-midnight dark:text-surface">Question Map</h3>
                <span className="font-mono text-slatec">{answeredCount}/{sessionQuestions.length}</span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {sessionQuestions.map((q, i) => {
                  const isAns = answers[q.id] !== undefined && answers[q.id] !== null;
                  const isFlg = flagged.has(q.id);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setQIndex(i)}
                      className={`h-9 rounded-lg font-mono text-xs font-bold border relative transition-colors ${
                        i === qIndex
                          ? 'bg-violet text-white border-violet'
                          : isAns
                          ? 'bg-success-soft dark:bg-success/15 text-success border-success/40'
                          : 'bg-surface dark:bg-midnight border-indigo/10 dark:border-white/10 text-slatec'
                      }`}
                    >
                      {i + 1}
                      {isFlg && (
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan border border-white dark:border-midnight" />
                      )}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setConfirmSubmit(true)}
                className="w-full py-2.5 rounded-xl bg-midnight dark:bg-white text-white dark:text-midnight text-xs font-semibold"
              >
                Finish & Submit
              </button>
            </aside>
          </div>
        )}

        {/* Confirmation Modal */}
        {confirmSubmit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight/60 backdrop-blur-sm">
            <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-midnight-card border border-indigo/10 dark:border-white/10 p-6 space-y-4">
              <div className="flex items-center gap-2 text-midnight dark:text-surface">
                <AlertCircle className="w-5 h-5 text-violet" />
                <h3 className="font-display font-bold text-lg">Submit assessment?</h3>
              </div>
              <p className="text-xs text-slatec-dark dark:text-slatec-light leading-relaxed">
                You answered <strong>{answeredCount}</strong> of <strong>{sessionQuestions.length}</strong> questions.
                {flagged.size > 0 && ` (${flagged.size} marked for review.)`}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => finishSession()}
                  className="flex-1 py-2.5 rounded-xl bg-violet text-white text-xs font-semibold"
                >
                  Confirm & Score
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmSubmit(false)}
                  className="px-4 py-2.5 rounded-xl border border-indigo/15 dark:border-white/15 text-xs font-medium"
                >
                  Keep working
                </button>
              </div>
            </div>
          </div>
        )}

        {/* RESULTS VIEW */}
        {view === 'results' && result && (
          <div className="space-y-6">
            <div className="rounded-3xl bg-midnight text-white p-6 sm:p-8 border border-white/10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-6 space-y-2">
                <span className="font-mono text-xs uppercase text-cyan tracking-wider">Assessment Complete</span>
                <h2 className="font-display text-4xl sm:text-5xl font-extrabold">
                  {result.percentage}%
                </h2>
                <p className="text-sm text-white/75">
                  {result.correctAnswers} correct • {result.wrongAnswers} wrong • {result.unanswered} unanswered • {formatDuration(result.timeSpentSeconds)}
                </p>
              </div>
              <div className="md:col-span-6 flex flex-wrap gap-3 md:justify-end">
                <button
                  type="button"
                  onClick={() => setView('setup')}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-violet text-white text-xs font-semibold"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> New Session
                </button>
                <button
                  type="button"
                  onClick={() => setView('mistakes')}
                  className="px-5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white text-xs font-semibold"
                >
                  Review Mistakes ({state.mistakes.length})
                </button>
              </div>
            </div>

            {/* Topic breakdown + Recommended Lessons */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="chem-surface rounded-2xl p-5 space-y-3">
                <h3 className="font-display font-bold text-sm text-midnight dark:text-surface">Topic Performance</h3>
                {Object.entries(result.topicBreakdown).map(([topic, s]) => (
                  <div key={topic} className="text-xs space-y-1">
                    <div className="flex justify-between">
                      <span className="font-medium">{topic}</span>
                      <span className="font-mono">{s.correct}/{s.total} ({s.percentage}%)</span>
                    </div>
                    <div className="h-2 rounded-full bg-indigo/10 dark:bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${s.percentage >= 70 ? 'bg-success' : 'bg-danger'}`}
                        style={{ width: `${s.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="chem-surface rounded-2xl p-5 space-y-3">
                <h3 className="font-display font-bold text-sm text-midnight dark:text-surface">Suggested Lessons to Revisit</h3>
                {result.recommendedLessonSlugs.length === 0 ? (
                  <p className="text-xs text-success font-medium">Perfect score! Jump ahead to the Naming Engine or a harder exam set.</p>
                ) : (
                  <ul className="space-y-2">
                    {result.recommendedLessonSlugs.map((slug) => {
                      const lesson = LESSONS_DATA.find((l) => l.slug === slug);
                      if (!lesson) return null;
                      return (
                        <li key={slug}>
                          <Link
                            to={`/learn/lessons/${slug}`}
                            className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-surface dark:bg-midnight border border-indigo/10 dark:border-white/10 text-xs font-semibold hover:border-violet/45"
                          >
                            <span className="inline-flex items-center gap-2">
                              <BookOpen className="w-3.5 h-3.5 text-violet" />
                              Lesson {lesson.number}: {lesson.title}
                            </span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>

            {/* Answer Review */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-base">Answer Explanations</h3>
                <div className="flex gap-1.5 text-xs">
                  {(['all', 'wrong', 'correct'] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setReviewFilter(f)}
                      className={`px-3 py-1 rounded-lg capitalize font-semibold border ${
                        reviewFilter === f
                          ? 'bg-midnight dark:bg-violet text-white border-transparent'
                          : 'border-indigo/10 dark:border-white/10 text-slatec'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {result.userAnswers
                .filter((a) =>
                  reviewFilter === 'all' ? true : reviewFilter === 'wrong' ? !a.isCorrect : a.isCorrect
                )
                .map((ans) => {
                  const q = sessionQuestions.find((item) => item.id === ans.questionId);
                  if (!q) return null;
                  return (
                    <div key={ans.questionId} className="chem-surface rounded-2xl p-5 space-y-2 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold text-sm text-midnight dark:text-surface">{q.question}</p>
                        {ans.isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-danger shrink-0" />
                        )}
                      </div>
                      <p className="text-success font-medium">Correct: {q.options[q.correctOptionIndex]}</p>
                      {!ans.isCorrect && ans.selectedOptionIndex !== null && (
                        <p className="text-danger">Your choice: {q.options[ans.selectedOptionIndex]}</p>
                      )}
                      <p className="text-slatec-dark dark:text-slatec-light leading-relaxed">{q.explanation}</p>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* MISTAKE NOTEBOOK */}
        {view === 'mistakes' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-slatec-dark dark:text-slatec-light">
                Every missed question is saved locally so you can re-practice until mastered.
              </p>
              <div className="flex gap-2">
                {state.mistakes.length > 0 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const qs = state.mistakes
                          .map((m) => QUESTIONS_DATA.find((q) => q.id === m.questionId))
                          .filter(Boolean) as PracticeQuestion[];
                        startQuiz(qs, 'practice');
                      }}
                      className="px-4 py-2 rounded-xl bg-violet text-white text-xs font-semibold"
                    >
                      Practice All Mistakes
                    </button>
                    <button
                      type="button"
                      onClick={clearMistakes}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-danger/30 text-danger text-xs font-semibold"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Clear
                    </button>
                  </>
                )}
              </div>
            </div>

            {state.mistakes.length === 0 ? (
              <div className="chem-surface rounded-2xl p-10 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-success mx-auto" />
                <p className="font-display font-bold text-base">Your mistake notebook is clean!</p>
                <p className="text-xs text-slatec">Any missed question from future quizzes will appear here for targeted review.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {state.mistakes.map((m) => {
                  const q = QUESTIONS_DATA.find((item) => item.id === m.questionId);
                  return (
                    <div key={m.questionId} className="chem-surface rounded-2xl p-5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                        <span className="text-violet font-semibold">{m.examStyle}-style • {m.topic}</span>
                        <button
                          type="button"
                          onClick={() => resolveMistake(m.questionId)}
                          className="text-success font-semibold hover:underline"
                        >
                          Mark mastered (+15 XP)
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-midnight dark:text-surface">{m.question}</p>
                      {q && (
                        <>
                          <p className="text-xs text-success font-medium">
                            Answer: {q.options[q.correctOptionIndex]}
                          </p>
                          <p className="text-xs text-slatec-dark dark:text-slatec-light leading-relaxed">
                            {q.explanation}
                          </p>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </LearnLayout>
  );
};
