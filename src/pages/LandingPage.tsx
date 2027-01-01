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
              className="pnl-pill-btn is-light"
              onClick={() => onNavigate?.('/login')}
            >
              <span>{landingPage.cta}</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <main className="pnl-surface">
        <div className="pnl-wrap" style={{ display: 'grid', gap: 28 }}>
          <div className="pnl-bento-3">
            <ul className="pnl-index-list">
              <li className="is-active">Sales Orders</li>
              <li>Dispatch Queue</li>
              <li>Stock &amp; SKU</li>
              <li>VAT Ledger</li>
              <li>Customers</li>
              <li>Suppliers</li>
            </ul>

            <div className="pnl-mid-col">
              <h2>Bento Dispatch</h2>
              <p>Orders, stock movement, and balances in one clean pass.</p>
              <a
                href="/login"
                className="pnl-pill-btn"
                style={{ width: 'fit-content' }}
                onClick={(e) => go(e, '/login')}
              >
                <span>Open App</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="pnl-feature-dark">
              {heroImgOk && media.heroImageUrl && (
                <img
                  src={media.heroImageUrl}
                  alt=""
                  onError={() => setHeroImgOk(false)}
                />
              )}
              <div className="pnl-feature-content">
                <h3 style={{ margin: '0 0 6px', fontSize: 22 }}>
                  Invite your team in seconds.
                </h3>
                <p style={{ margin: '0 0 14px', fontSize: 13.5, opacity: 0.82 }}>
                  Role-scoped onboarding links for warehouse and accounts.
                </p>
                <a
                  href="/welcome"
                  className="pnl-pill-btn is-light"
                  style={{ width: 'fit-content' }}
                  onClick={(e) => go(e, '/welcome')}
                >
                  <span>Welcome Flow</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

          <section id="modules">
            <div className="pnl-row-head">
              <h2>Core Modules</h2>
              <a
                href="/design-system"
                className="pnl-pill-btn"
                onClick={(e) => go(e, '/design-system')}
              >
                <span>System</span>
              </a>
            </div>

            <div className="pnl-bento-tiles">
              {landingPage.tiles.map((tile, idx) => (
                <div key={tile.id} className="pnl-tile">
                  <div className="pnl-tile-thumb">
                    <span className="pnl-tile-code">0{idx + 1}</span>
                  </div>
                  <strong>{tile.label}</strong>
                  <span>{tile.tag}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
};
