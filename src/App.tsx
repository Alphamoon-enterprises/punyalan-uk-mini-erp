import { useCallback, useEffect, useState } from 'react';

import { ErpProvider } from './data/erpStore';

import { AuthPage } from './pages/public/AuthPage';
import { WelcomePage } from './pages/public/WelcomePage';

import { HomePage } from './pages/erp/HomePage';
import { CataloguesPage } from './pages/erp/CataloguesPage';
import { OrdersPage } from './pages/erp/OrdersPage';
import { InventoryPage } from './pages/erp/InventoryPage';
import { KeshuPage } from './pages/erp/KeshuPage';
import { TeamPage } from './pages/erp/TeamPage';
import { ProfilePage } from './pages/erp/ProfilePage';

type ErpRouteKey =
  | 'home'
  | 'catalogues'
  | 'orders'
  | 'inventory'
  | 'keshu'
  | 'team'
  | 'profile';

function AppContent() {
  const [route, setRoute] = useState(
    () => window.location.hash || '#/auth'
  );

  const navigate = useCallback((next: string) => {
    window.location.hash = next.startsWith('#')
      ? next
      : `#${next}`;
  }, []);

  useEffect(() => {
    if (!window.location.hash) {
      window.location.hash = '#/auth';
    }

    const syncRoute = () => {
      setRoute(window.location.hash || '#/auth');
    };

    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  if (route === '#/auth' || route === '') {
    return (
      <AuthPage
        showStatePreview={true}
        initialError="none"
        onGoogleSignIn={async () => navigate('#/welcome')}
        onNavigate={navigate}
      />
    );
  }

  if (route === '#/welcome') {
    return <WelcomePage onNavigate={navigate} />;
  }

  const active = route.replace(/^#\\//, '') as ErpRouteKey;

  const pages: Record<ErpRouteKey, React.ReactNode> = {
    home: <HomePage onNavigate={navigate} />,
    catalogues: <CataloguesPage onNavigate={navigate} />,
    orders: <OrdersPage onNavigate={navigate} />,
    inventory: <InventoryPage onNavigate={navigate} />,
    keshu: <KeshuPage onNavigate={navigate} />,
    team: <TeamPage onNavigate={navigate} />,
    profile: (
      <ProfilePage
        onNavigate={navigate}
        onSignOut={() => navigate('#/auth')}
      />
    ),
  };

  if (!(active in pages)) {
    return <AuthPage showStatePreview={true} onNavigate={navigate} />;
  }

  // ERP pages own their layout; the provider supplies shared ERP state only.
  return <ErpProvider>{pages[active]}</ErpProvider>;
}

export function App() {
  return <AppContent />;
}
