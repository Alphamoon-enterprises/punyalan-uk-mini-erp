import { useEffect, useState } from 'react';
import { LandingPage } from './pages/public/LandingPage';
import { AuthPage } from './pages/public/AuthPage';
import { WelcomePage } from './pages/public/WelcomePage';
import { HomePage } from './pages/erp/HomePage';
import { AppShell } from './shell/AppShell';
import { SessionProvider } from './core/session';
import { getRoute } from './routes';

export default function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (next: string) => {
    window.history.pushState({}, '', next);
    setPath(next);
  };

  const route = getRoute(path);

  return (
    <SessionProvider>
      {route === 'landing' && <LandingPage onNavigate={navigate} />}
      {route === 'auth' && <AuthPage onNavigate={navigate} />}
      {route === 'welcome' && <WelcomePage onNavigate={navigate} />}
      {route === 'erp' && (
        <AppShell onNavigate={navigate}>
          <HomePage />
        </AppShell>
      )}
    </SessionProvider>
  );
}
