import { useEffect, useState } from 'react';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { WelcomePage } from './pages/WelcomePage';
import { DashboardPage } from './pages/DashboardPage';
import { NotFoundPage } from './pages/NotFoundPage';

type Route = '/' | '/login' | '/welcome' | '/app' | '/404';

function resolveRoute(pathname: string): Route {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (clean === '/') return '/';
  if (clean === '/login') return '/login';
  if (clean === '/welcome') return '/welcome';
  if (clean === '/app') return '/app';
  return '/404';
}

export function App() {
  const [route, setRoute] = useState<Route>(() =>
    resolveRoute(window.location.pathname)
  );
  const [locale, setLocale] = useState<'EN' | 'ML'>('EN');

  useEffect(() => {
    const onPopState = () => setRoute(resolveRoute(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (target: '/' | '/login' | '/welcome' | '/app') => {
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setRoute(resolveRoute(target));
  };

  const toggleLocale = () =>
    setLocale((prev) => (prev === 'EN' ? 'ML' : 'EN'));

  if (route === '/') {
    return (
      <LandingPage
        locale={locale}
        onToggleLocale={toggleLocale}
        onNavigate={navigate}
      />
    );
  }

  if (route === '/welcome') {
    return (
      <WelcomePage
        locale={locale}
        onToggleLocale={toggleLocale}
        onNavigate={navigate}
      />
    );
  }

  if (route === '/app') {
    return (
      <DashboardPage
        locale={locale}
        onToggleLocale={toggleLocale}
        onNavigate={navigate}
      />
    );
  }

  if (route === '/404') {
    return (
      <NotFoundPage
        locale={locale}
        onToggleLocale={toggleLocale}
        onNavigate={navigate}
      />
    );
  }

  return (
    <LoginPage
      locale={locale}
      onToggleLocale={toggleLocale}
      onNavigate={navigate}
      onGoogleContinue={(rememberMe) => {
        console.log('Continue with Google', { rememberMe });
        navigate('/app');
      }}
      onBiometricSignIn={() => {
        console.log('Biometric sign-in');
        navigate('/app');
      }}
    />
  );
}

export default App;
