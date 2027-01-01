import React from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, LogOut } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import './Pages.css';

export interface WelcomePageProps {
  locale: 'EN' | 'ML';
  onToggleLocale: () => void;
  onNavigate: (route: '/' | '/login' | '/welcome' | '/app') => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({
  locale,
  onToggleLocale,
  onNavigate,
}) => {
  return (
    <div className="pnl-page">
      <header className="pnl-topbar">
        <BrandLogo variant="header" />
        <div className="pnl-topbar-actions">
          <button
            type="button"
            className="pnl-locale-pill"
            onClick={onToggleLocale}
          >
            <span>{locale}</span>
            <ChevronDown size={13} strokeWidth={2} />
          </button>
          <button
            type="button"
            className="pnl-btn-secondary pnl-topbar-cta"
            onClick={() => onNavigate('/login')}
          >
            <LogOut size={15} />
            <span>Switch account</span>
          </button>
        </div>
      </header>

      <main className="pnl-container">
        <section className="pnl-welcome-banner">
          <div className="pnl-status-row">
            <CheckCircle2 size={18} color="#4a3580" />
            <span>Authenticated Session · Biometrics Ready</span>
          </div>
          <h1 className="pnl-display-title pnl-display-sm">
            Welcome to Punyalan.
          </h1>
          <p className="pnl-lead">
            Connected to erp-mini.pages.dev staging. Jump into Overview, Sales
            Orders, CRM, or Accounts.
          </p>
          <div className="pnl-hero-actions">
            <button
              type="button"
              className="pnl-btn-primary"
              onClick={() => onNavigate('/app')}
            >
              <span>Enter Dashboard</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};
