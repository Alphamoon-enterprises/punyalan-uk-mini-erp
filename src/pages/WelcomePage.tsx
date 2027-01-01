import React from 'react';
import { ArrowRight, UserPlus } from 'lucide-react';
import { SiteFooter, SiteHeader } from '../components/SiteChrome';
import placeholders from '../data/placeholders.json';
import './PublicPages.css';

export interface WelcomePageProps {
  onNavigate?: (path: string) => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({ onNavigate }) => {
  const { welcomePage } = placeholders;
  const { invite } = welcomePage;

  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pnl-site-shell">
      <SiteHeader onNavigate={onNavigate} showInstall={false} />
      <main className="pnl-site-main pnl-site-wrap">
        <section className="pnl-spotlight-row">
          <div className="pnl-spotlight-art">
            <span className="pnl-pill is-dark"><UserPlus size={14} /><span>New Member Access</span></span>
            <svg viewBox="0 0 280 160" fill="none" aria-hidden="true" style={{ width: '100%', height: 'auto' }}>
              <circle cx="140" cy="58" r="30" fill="#6347ad" fillOpacity="0.8" />
              <path d="M84 138c0-26 25-44 56-44s56 18 56 44" stroke="rgba(255,255,255,0.6)" strokeWidth="12" strokeLinecap="round" />
            </svg>
            <span style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.72)' }}>Single-section onboarding · Demo invite data</span>
          </div>
          <div className="pnl-spotlight-copy">
            <span className="pnl-pill" style={{ width: 'fit-content' }}>{welcomePage.badge}</span>
            <h2>{welcomePage.headline}</h2>
            <p className="pnl-spotlight-slogan">{welcomePage.slogan}</p>
            <p>{welcomePage.supportText}</p>
            <div className="pnl-invite-meta">
              <div className="pnl-invite-field"><span>Invited Member</span><strong>{invite.name}</strong></div>
              <div className="pnl-invite-field"><span>Email / Contact</span><strong>{invite.email}</strong></div>
              <div className="pnl-invite-field"><span>Workspace</span><strong>{invite.workspace}</strong></div>
              <div className="pnl-invite-field"><span>Role &amp; Status</span><strong>{invite.role} · {invite.expires}</strong></div>
            </div>
            <div className="pnl-hero-cta-row" style={{ marginTop: 10 }}>
              <a href="/login" className="pnl-btn-primary" onClick={(e) => go(e, '/login')}><span>Accept Invite &amp; Continue</span><ArrowRight size={16} /></a>
              <a href="/" className="pnl-btn-secondary" onClick={(e) => go(e, '/')}>Not you? Go Back</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
};
