import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { BrandMark } from '../shared/BrandMark';
import { ThemeToggle } from '../shared/ThemeToggle';

const NAV_LINKS = [
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Lessons', to: '/learn/lessons' },
  { label: 'Naming Engine', to: '/learn/naming-engine' },
  { label: 'Practice', to: '/learn/practice' },
  { label: 'Pricing', to: '/pricing' },
];

export const MarketingLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const handleNavClick = (to: string) => {
    setMobileOpen(false);
    if (to.startsWith('/#') && pathname === '/') {
      const id = to.slice(2);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface dark:bg-midnight text-midnight dark:text-surface">
      {/* Sticky Navigation */}
      <header className="sticky top-0 z-40 border-b border-indigo/10 dark:border-white/10 bg-surface/85 dark:bg-midnight/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" aria-label="Chemistry Made Easy home">
            <BrandMark subtitle="Naming Coach" />
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slatec-dark dark:text-slatec-light" aria-label="Primary navigation">
            {NAV_LINKS.map((item) =>
              item.to.startsWith('/#') ? (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={(e) => {
                    if (pathname === '/') {
                      e.preventDefault();
                      handleNavClick(item.to);
                    }
                  }}
                  className="hover:text-midnight dark:hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`hover:text-midnight dark:hover:text-white transition-colors ${
                    pathname === item.to ? 'text-violet font-semibold' : ''
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              to="/learn"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-midnight dark:bg-violet text-white text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm"
            >
              <span>Start Learning</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-9 h-9 rounded-xl border border-indigo/10 dark:border-white/10 bg-white dark:bg-midnight-card flex items-center justify-center"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-indigo/10 dark:border-white/10 bg-white dark:bg-midnight-soft px-4 py-4 space-y-2 animate-fade-in">
            {NAV_LINKS.map((item) =>
              item.to.startsWith('/#') ? (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={(e) => {
                    if (pathname === '/') {
                      e.preventDefault();
                    }
                    handleNavClick(item.to);
                  }}
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-midnight dark:text-surface hover:bg-surface dark:hover:bg-midnight-card"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-midnight dark:text-surface hover:bg-surface dark:hover:bg-midnight-card"
                >
                  {item.label}
                </Link>
              )
            )}
            <Link
              to="/learn"
              onClick={() => setMobileOpen(false)}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-violet text-white text-sm font-semibold"
            >
              <span>Start Learning</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Editorial Footer — no invented social handles or emails */}
      <footer className="border-t border-indigo/10 dark:border-white/10 bg-white dark:bg-midnight-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <BrandMark subtitle="Organic Chemistry Naming Coach" />
            <p className="text-sm text-slatec-dark dark:text-slatec-light max-w-md leading-relaxed">
              Stop memorising organic chemistry names. Learn how to build them step by step with visual structures, contextual “Why?” explanations, and exam-style practice.
            </p>
            <p className="text-xs text-slatec">
              Aligned with WAEC, NECO, JAMB/UTME & IJMB syllabuses. Frontend learning demo—progress is saved locally in your browser.
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <h3 className="font-display font-bold text-midnight dark:text-surface text-xs uppercase tracking-wider">
              Learning Resources
            </h3>
            <ul className="space-y-2 text-slatec-dark dark:text-slatec-light">
              <li><Link to="/learn/lessons" className="hover:text-violet transition-colors">11 Guided Lessons</Link></li>
              <li><Link to="/learn/naming-engine" className="hover:text-violet transition-colors">IUPAC Naming Engine</Link></li>
              <li><Link to="/learn/isomers" className="hover:text-violet transition-colors">Visual Isomer Explorer</Link></li>
              <li><Link to="/learn/exams" className="hover:text-violet transition-colors">Exam Practice Simulator</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5 text-sm">
            <h3 className="font-display font-bold text-midnight dark:text-surface text-xs uppercase tracking-wider">
              Platform
            </h3>
            <ul className="space-y-2 text-slatec-dark dark:text-slatec-light">
              <li><Link to="/pricing" className="hover:text-violet transition-colors">Demo Pricing</Link></li>
              <li><Link to="/learn/progress" className="hover:text-violet transition-colors">Progress Tracker</Link></li>
              <li><Link to="/learn/profile" className="hover:text-violet transition-colors">Profile & Local Data</Link></li>
              <li className="text-xs text-slatec pt-1">Terms, Privacy & Contact pages will be published before commercial launch.</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-indigo/10 dark:border-white/10 py-5 px-4 sm:px-6 lg:px-8 text-center text-xs text-slatec">
          Chemistry Made Easy • See → Identify → Reason → Build → Understand → Practice → Master
        </div>
      </footer>
    </div>
  );
};
