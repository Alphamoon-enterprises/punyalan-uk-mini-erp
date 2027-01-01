import React from 'react';
import { SiteFooter, SiteHeader } from '../components/SiteChrome';
import './PublicPages.css';

export interface DesignSystemPageProps {
  onNavigate?: (path: string) => void;
}

export const DesignSystemPage: React.FC<DesignSystemPageProps> = ({ onNavigate }) => (
  <div className="pnl-site-shell">
    <SiteHeader onNavigate={onNavigate} showInstall={false} />
    <main className="pnl-site-main pnl-site-wrap">
      <section className="pnl-hero-card">
        <span className="pnl-pill">Punyalan UK Mini ERP</span>
        <h1 className="pnl-hero-title">Design System</h1>
        <p className="pnl-hero-lead">The shared visual language for the Punyalan UK Mini ERP interface.</p>
        <div className="pnl-capabilities-grid">
          <article className="pnl-cap-card"><h3>Primary</h3><p>Dark purple · #4A3580</p></article>
          <article className="pnl-cap-card"><h3>Surfaces</h3><p>Charcoal, white and snow.</p></article>
        </div>
      </section>
    </main>
    <SiteFooter onNavigate={onNavigate} />
  </div>
);
