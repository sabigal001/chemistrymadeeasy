import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ThemeToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { theme, toggleTheme } = useApp();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border border-indigo/10 dark:border-white/10 bg-white dark:bg-midnight-card text-indigo dark:text-surface hover:border-violet/40 transition-colors ${className}`}
    >
      {theme === 'dark' ? <Sun className="w-4 h-4 text-cyan" /> : <Moon className="w-4 h-4 text-indigo" />}
    </button>
  );
};
