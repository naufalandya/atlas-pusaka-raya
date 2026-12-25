import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
}

/** Tombol persegi bergaris, seirama dengan kendali lain di bilah register. */
export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '' }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      title={isDark ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
      className={`h-9 px-3 border border-garis-2 rounded-md font-sans text-[13px] font-medium text-tinta-2 hover:text-nila hover:border-nila transition-colors cursor-pointer flex items-center gap-2 ${className}`}
    >
      {isDark ? <Sun className="w-3.5 h-3.5 shrink-0" /> : <Moon className="w-3.5 h-3.5 shrink-0" />}
      <span className="hidden md:inline">{isDark ? 'Terang' : 'Gelap'}</span>
    </button>
  );
};
