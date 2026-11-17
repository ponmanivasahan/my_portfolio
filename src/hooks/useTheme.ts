import { useEffect, useState } from 'react';

export type Theme = 'dark';

export function useTheme() {
  const [theme] = useState<Theme>('dark');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('dark');
    root.classList.remove('light');
    localStorage.setItem('portfolio-theme', 'dark');
  }, []);

  const toggleTheme = () => {
    // White theme removed per user requirement; locked permanently to dark
  };

  return { theme, setTheme: () => {}, toggleTheme, isDark: true };
}
