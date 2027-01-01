import React, { useEffect, useState } from 'react';
import { LandingPage } from './pages/LandingPage';
import { WelcomePage } from './pages/WelcomePage';
import { DesignSystemPage } from './pages/DesignSystemPage';

function getPathname(): string {
  return window.location.pathname || '/';
}

export const App: React.FC = () => {
  const [pathname, setPathname] = useState<string>(getPathname);

  useEffect(() => {
    const handlePopState = () => setPathname(getPathname());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    if (path === pathname) return;
    window.history.pushState({}, '', path);
    setPathname(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (pathname === '/welcome') return <WelcomePage onNavigate={navigate} />;
  if (pathname === '/design-system') return <DesignSystemPage onNavigate={navigate} />;
  return <LandingPage onNavigate={navigate} />;
};

export default App;
