// src/App.tsx
import { useEffect, useState } from 'react';
import { LandingPage } from './pages/public/LandingPage';
import { DesignSystemPage } from './pages/DesignSystemPage';

type ThemeMode = 'light' | 'dark';

function readHashRoute(): string {
  const raw = window.location.hash.replace(/^#/, '');
  return raw || '/';
}

export function App() {
  const [route, setRoute] = useState<string>(() => readHashRoute());
  const [theme, setTheme] = useState<ThemeMode>('light');

  useEffect(() => {
    const onHashChange = () => {
      setRoute(readHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  if (route === '/design-system') {
    return <DesignSystemPage theme={theme} onToggleTheme={toggleTheme} />;
  }

  return <LandingPage />;
}
