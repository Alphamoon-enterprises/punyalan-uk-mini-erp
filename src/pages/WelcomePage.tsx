import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SiteFooter, SiteHeader } from '../components/SiteChrome';
import placeholders from '../data/placeholders.json';

export interface WelcomePageProps {
  onNavigate?: (path: string) => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({ onNavigate }) => {
  const { media, welcomePage } = placeholders;
  const [heroImgOk, setHeroImgOk] = useState(true);

  return (
    <div id="top" className="pnl-page">
      <SiteHeader onNavigate={onNavigate} showInstall={false} />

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
              {welcomePage.titleLine1}
              <br />
              {welcomePage.titleLine2}
            </h1>
            <p className="pnl-hero-sub">{welcomePage.subtitle}</p>
            <button
              type="button"
              className="pnl-pill-btn is-light"
              onClick={() => onNavigate?.('/login')}
            >
              <span>{welcomePage.cta}</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <main className="pnl-surface">
        <div className="pnl-wrap pnl-surface-stack">
          <div className="pnl-bento-3">
            <ul className="pnl-index-list">
              <li className="is-active">{welcomePage.invite.workspace}</li>
              <li>{welcomePage.invite.role}</li>
              <li>UK VAT</li>
            </ul>

            <div className="pnl-mid-col">
              <h2 className="pnl-mid-title">{welcomePage.invite.member}</h2>
              <p className="pnl-mid-copy">{welcomePage.invite.workspace}</p>
              <button
                type="button"
                className="pnl-pill-btn"
                onClick={() => onNavigate?.('/login')}
              >
                <span>{welcomePage.cta}</span>
                <ArrowUpRight size={14} />
              </button>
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
                <h3 className="pnl-feature-title">{welcomePage.invite.role}</h3>
                <p className="pnl-feature-copy">Ready for sign-in.</p>
                <button
                  type="button"
                  className="pnl-pill-btn is-light"
                  onClick={() => onNavigate?.('/login')}
                >
                  <span>{welcomePage.cta}</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
};
