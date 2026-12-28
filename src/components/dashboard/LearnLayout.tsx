import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  FlaskConical,
  GitBranch,
  PenTool,
  ClipboardCheck,
  TrendingUp,
  User,
  Flame,
  Sparkles,
  Menu,
  X,
  ArrowLeft,
  PanelRightOpen,
  PanelRightClose,
} from 'lucide-react';
import { BrandMark } from '../shared/BrandMark';
import { ThemeToggle } from '../shared/ThemeToggle';
import { useApp } from '../../context/AppContext';
import { getMasteryLevel } from '../../data/achievements';

const SIDEBAR_ITEMS = [
  { to: '/learn', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/learn/lessons', label: 'Lessons', icon: BookOpen },
  { to: '/learn/naming-engine', label: 'Naming Engine', icon: FlaskConical },
  { to: '/learn/isomers', label: 'Isomers', icon: GitBranch },
  { to: '/learn/practice', label: 'Practice Drills', icon: PenTool },
  { to: '/learn/exams', label: 'Exam Practice', icon: ClipboardCheck },
  { to: '/learn/progress', label: 'Progress', icon: TrendingUp },
  { to: '/learn/profile', label: 'Profile', icon: User },
];

const MOBILE_TABS = [
  { to: '/learn', label: 'Home', icon: LayoutDashboard, end: true },
  { to: '/learn/lessons', label: 'Lessons', icon: BookOpen },
  { to: '/learn/naming-engine', label: 'Engine', icon: FlaskConical },
  { to: '/learn/exams', label: 'Exams', icon: ClipboardCheck },
  { to: '/learn/progress', label: 'Progress', icon: TrendingUp },
];

export const LearnLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state, isProActive, openAuthModal, weakTopics } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showInsights, setShowInsights] = useState(false);
  const mastery = getMasteryLevel(state.xp);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
      isActive
        ? 'bg-violet text-white shadow-sm'
        : 'text-slatec-dark dark:text-slatec-light hover:bg-surface dark:hover:bg-midnight-card hover:text-midnight dark:hover:text-white'
    }`;

  return (
    <div className="min-h-screen flex bg-surface dark:bg-midnight text-midnight dark:text-surface">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-indigo/10 dark:border-white/10 bg-white dark:bg-midnight-soft sticky top-0 h-screen">
        <div className="p-5 border-b border-indigo/10 dark:border-white/10">
          <Link to="/" aria-label="Back to marketing homepage">
            <BrandMark subtitle="Student Studio" />
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="Learning navigation">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Mastery Status Footer */}
        <div className="p-4 border-t border-indigo/10 dark:border-white/10 space-y-3">
          <div className="p-3 rounded-xl bg-surface dark:bg-midnight-card border border-indigo/10 dark:border-white/10">
            <div className="flex items-center justify-between text-[11px] font-semibold mb-1.5">
              <span className="text-indigo dark:text-cyan">Lv.{mastery.current.level} {mastery.current.title}</span>
              <span className="font-mono text-violet">{state.xp} XP</span>
            </div>
            <div className="h-1.5 rounded-full bg-indigo/10 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet to-cyan rounded-full transition-all duration-500"
                style={{ width: `${mastery.progressPercent}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-slatec">
              <span className="inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-violet" />
                {state.streak}-day streak
              </span>
              <span className={isProActive ? 'text-success font-semibold' : ''}>
                {isProActive ? 'Pro Demo' : 'Free Tier'}
              </span>
            </div>
          </div>

          <Link
            to="/"
            className="flex items-center gap-2 text-xs font-medium text-slatec hover:text-midnight dark:hover:text-white px-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to homepage</span>
          </Link>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-14 px-4 sm:px-6 border-b border-indigo/10 dark:border-white/10 bg-white/85 dark:bg-midnight-soft/85 backdrop-blur-xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden w-9 h-9 rounded-xl border border-indigo/10 dark:border-white/10 flex items-center justify-center shrink-0"
            >
              <Menu className="w-4 h-4" />
            </button>
            <Link to="/learn" className="lg:hidden">
              <BrandMark showWordmark={false} />
            </Link>
            <span className="text-xs font-medium text-slatec truncate hidden sm:inline">
              Local demo workspace • Progress saves automatically in your browser
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-violet-soft dark:bg-violet/15 text-violet text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="font-mono">{state.xp} XP</span>
            </div>
            <button
              type="button"
              onClick={() => setShowInsights((v) => !v)}
              aria-label="Toggle learning insights panel"
              className="hidden xl:inline-flex items-center justify-center w-9 h-9 rounded-xl border border-indigo/10 dark:border-white/10 bg-white dark:bg-midnight-card text-indigo dark:text-surface hover:border-violet/40"
              title="Toggle insights panel"
            >
              {showInsights ? <PanelRightClose className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={openAuthModal}
              className="px-3 py-1.5 rounded-xl bg-midnight dark:bg-white text-white dark:text-midnight text-xs font-semibold hover:opacity-90 truncate max-w-[130px]"
            >
              {state.profile.isSignedIn ? state.profile.name : 'Demo Sign In'}
            </button>
          </div>
        </header>

        {/* Content + Optional Right Insights Rail */}
        <div className="flex-1 flex min-w-0">
          <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-10 max-w-6xl w-full mx-auto">
            {children}
          </main>

          {showInsights && (
            <aside className="hidden xl:flex flex-col w-72 shrink-0 border-l border-indigo/10 dark:border-white/10 bg-white dark:bg-midnight-soft p-5 space-y-5">
              <div>
                <h3 className="font-display font-bold text-sm text-midnight dark:text-surface mb-1">
                  Learning Insights
                </h3>
                <p className="text-xs text-slatec">Updated live from your local practice history.</p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="p-3 rounded-xl bg-surface dark:bg-midnight-card border border-indigo/10 dark:border-white/10">
                  <span className="text-slatec block">Lessons completed</span>
                  <span className="font-display text-lg font-bold text-midnight dark:text-surface">
                    {state.completedLessonIds.length} / 11
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-surface dark:bg-midnight-card border border-indigo/10 dark:border-white/10">
                  <span className="text-slatec block">Open mistakes to review</span>
                  <span className="font-display text-lg font-bold text-danger">
                    {state.mistakes.length}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-indigo dark:text-cyan uppercase tracking-wider mb-2">
                  Focus topics
                </h4>
                {weakTopics.length === 0 ? (
                  <p className="text-xs text-slatec leading-relaxed">
                    Complete a practice quiz to see topic-level accuracy recommendations here.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {weakTopics.slice(0, 3).map((t) => (
                      <li key={t.topic} className="text-xs">
                        <div className="flex justify-between mb-1">
                          <span className="font-medium text-midnight dark:text-surface truncate">{t.topic}</span>
                          <span className="font-mono text-slatec">{t.accuracy}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-indigo/10 dark:bg-white/10 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${t.accuracy >= 70 ? 'bg-success' : 'bg-danger'}`}
                            style={{ width: `${t.accuracy}%` }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-midnight/60 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="w-72 max-w-[85vw] h-full bg-white dark:bg-midnight-soft border-r border-indigo/10 dark:border-white/10 p-4 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-indigo/10 dark:border-white/10">
              <BrandMark subtitle="Student Studio" />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation drawer"
                className="w-8 h-8 rounded-lg border border-indigo/10 dark:border-white/10 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto py-4 space-y-1">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setDrawerOpen(false)}
                    className={navLinkClass}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
            <Link
              to="/"
              onClick={() => setDrawerOpen(false)}
              className="flex items-center gap-2 text-xs font-medium text-slatec py-2 border-t border-indigo/10 dark:border-white/10"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to homepage</span>
            </Link>
          </aside>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-16 bg-white/95 dark:bg-midnight-soft/95 backdrop-blur-xl border-t border-indigo/10 dark:border-white/10 flex items-center justify-around px-2"
        aria-label="Mobile navigation"
      >
        {MOBILE_TABS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 px-2 py-1 rounded-xl text-[10px] font-semibold transition-colors min-w-[56px] ${
                  isActive ? 'text-violet' : 'text-slatec'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};
