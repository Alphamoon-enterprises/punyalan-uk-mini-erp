import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SiteFooter, SiteHeader } from '../components/SiteChrome';
import placeholders from '../data/placeholders.json';
import './PublicPages.css';

export interface LandingPageProps {
  onNavigate?: (path: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const { media, landingPage } = placeholders;
  const [heroImgOk, setHeroImgOk] = useState(true);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div id="top" className="pnl-page">
      <SiteHeader
        onNavigate={onNavigate}
        onInstallClick={() => onNavigate?.('/login')}
      />

      <section className="pnl-hero">
        {heroImgOk && media.heroImageUrl && (
          <img
            src={media.heroImageUrl}
            alt=""
            className="pnl-hero-img"
            onError={() => setHeroImgOk(false)}
          />
        )}
        <div className="pnl-hero-scrim">
          <div className="pnl-wrap">
            <h1 className="pnl-hero-title">
              {landingPage.titleLine1}
              <br />
              {landingPage.titleLine2}
            </h1>
            <p className="pnl-hero-sub">{landingPage.subtitle}</p>
            <button
              type="button"
              className="pnl-pill-btn"
              onClick={() => onNavigate?.('/login')}
            >
              <span>{landingPage.cta}</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <main id="modules" className="pnl-wrap pnl-body">
        <div className="pnl-bento-top">
          <div className="pnl-card">
            <span className="pnl-pill">Bento Workspace</span>
            <h2 style={{ margin: '12px 0 6px', fontSize: 22 }}>
              One shell for daily dispatch.
            </h2>
            <p style={{ margin: 0, color: 'var(--pnl-muted)', fontSize: 14.5 }}>
              Mobile-first cards for orders, stock movement, and balances.
            </p>
          </div>

          <div className="pnl-card-dark">
            <span className="pnl-pill is-dark">Invite Flow</span>
            <div style={{ fontSize: 19, fontWeight: 700 }}>
              New recruit onboarding
            </div>
            <a
              href="/welcome"
              className="pnl-pill-btn"
              style={{ width: 'fit-content', textDecoration: 'none' }}
              onClick={(e) => go(e, '/welcome')}
            >
              <span>Open Welcome</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="pnl-bento-tiles">
          {landingPage.tiles.map((tile) => (
            <div key={tile.id} className="pnl-tile">
              <div className="pnl-tile-thumb" />
              <strong>{tile.label}</strong>
              <span>{tile.tag}</span>
            </div>
          ))}
        </div>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
};
