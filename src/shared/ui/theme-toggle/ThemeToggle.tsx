'use client';
import { useTheme } from 'next-themes';
export const ThemeToggle = () => {
  const { setTheme } = useTheme();
  const toggle = () => setTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
  return (
    <button onClick={toggle} className="theme" type="button" aria-label="밝은 화면과 어두운 화면 바꾸기">
      <svg viewBox="0 0 18 18" aria-hidden="true">
        <circle cx="9" cy="9" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 1a8 8 0 0 1 0 16z" fill="currentColor" />
      </svg>
    </button>
  );
};
