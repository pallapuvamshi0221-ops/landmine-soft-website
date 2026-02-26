import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme');
      if (stored) return stored;
      const prefers = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      return prefers;
    }
    return 'light';
  });

  const accentOptions = ['blue','teal','purple'];
  const [accent, setAccent] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('accent') || 'blue';
    }
    return 'blue';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const root = window.document.documentElement;
    accentOptions.forEach(c => root.classList.remove(`accent-${c}`));
    root.classList.add(`accent-${accent}`);
    localStorage.setItem('accent', accent);
  }, [accent]);

  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));


  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, accent, setAccent, accentOptions }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
