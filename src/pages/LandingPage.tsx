import React from 'react';
import { ArrowRight, ChevronDown, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import './Pages.css';

export interface LandingPageProps {
  locale: 'EN' | 'ML';
  onToggleLocale: () => void;
  onNavigate: (route: '/' | '/login' | '/welcome' | '/app') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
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
            className="pnl-btn-primary pnl-topbar-cta"
            onClick={() => onNavigate('/login')}
          >
            <span>Sign in</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </header>

      <main className="pnl-container">
        <section className="pnl-hero">
          <span className="pnl-pill-badge">Punyalan ERP · UK Staging</span>
          <h1 className="pnl-display-title">Smart. Simple. Seamless.</h1>
          <p className="pnl-lead">
            Mobile-first UK mini-ERP with Google &amp; biometric sign-in, live
            sales orders, CRM, and VAT-aware accounts sharing your storefront DB.
          </p>
          <div className="pnl-hero-actions">
            <button
              type="button"
              className="pnl-btn-primary"
              onClick={() => onNavigate('/login')}
            >
              <span>Continue with Google</span>
              <ArrowRight size={17} />
            </button>
            <button
              type="button"
              className="pnl-btn-secondary"
              onClick={() => onNavigate('/app')}
            >
              <span>Open ERP Dashboard</span>
            </button>
          </div>
        </section>

        <section className="pnl-grid-3" aria-label="Highlights">
          <article className="pnl-card">
            <Zap size={20} color="#4a3580" />
            <h2>Mobile Sales Orders</h2>
            <p>Create UK orders with 20% / 5% / 0% VAT auto-calculation.</p>
          </article>
          <article className="pnl-card">
            <ShieldCheck size={20} color="#4a3580" />
            <h2>Google &amp; Biometrics</h2>
            <p>No password vaults—fast identity checks for UK operations.</p>
          </article>
          <article className="pnl-card">
            <Sparkles size={20} color="#4a3580" />
            <h2>Shared Storefront DB</h2>
            <p>Stock, customers, and orders aligned with your public shop.</p>
          </article>
        </section>
      </main>
    </div>
  );
};
