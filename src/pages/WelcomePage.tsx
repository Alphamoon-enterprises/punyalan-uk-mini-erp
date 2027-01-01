import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SiteFooter, SiteHeader } from '../components/SiteChrome';
import placeholders from '../data/placeholders.json';
import './PublicPages.css';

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
              className="pnl-pill-btn"
              onClick={() => onNavigate?.('/login')}
            >
              <span>{welcomePage.cta}</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <main className="pnl-wrap pnl-body">
        <div className="pnl-bento-top">
          <div className="pnl-card">
            <span className="pnl-pill">Invited Member</span>
            <h2 style={{ margin: '12px 0 6px', fontSize: 22 }}>
              {welcomePage.invite.member}
            </h2>
            <p style={{ margin: 0, color: 'var(--pnl-muted, #5c5768)', fontSize: 14.5 }}>
              {welcomePage.invite.workspace}
            </p>
          </div>

          <div className="pnl-card-dark">
            <span className="pnl-pill is-dark">Assigned Role</span>
            <div style={{ fontSize: 19, fontWeight: 700 }}>
              {welcomePage.invite.role}
            </div>
            <button
              type="button"
              className="pnl-pill-btn"
              style={{ width: 'fit-content' }}
              onClick={() => onNavigate?.('/login')}
            >
              <span>{welcomePage.cta}</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </main>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
};
