import React, { useState } from 'react';
import { Download } from 'lucide-react';
import placeholders from '../data/placeholders.json';

export interface SiteChromeProps {
  onNavigate?: (path: string) => void;
  onInstallClick?: () => void;
  showInstall?: boolean;
}

export const SiteHeader: React.FC<SiteChromeProps> = ({
  onNavigate,
  onInstallClick,
  showInstall = true,
}) => {
  const [logoOk, setLogoOk] = useState(true);
  const logoUrl = placeholders.media.logoWhiteUrl;

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <header className="pnl-hdr">
      <div className="pnl-wrap pnl-hdr-inner">
        <a href="/" className="pnl-brand" onClick={(e) => go(e, '/')}>
          {logoOk && logoUrl ? (
            <img
              src={logoUrl}
              alt="Punyalan"
              className="pnl-brand-img"
              width={112}
              height={26}
              onError={() => setLogoOk(false)}
            />
          ) : (
            <span className="pnl-brand-fallback">Punyalan</span>
          )}
        </a>

        <div className="pnl-hdr-actions">
          <a href="/login" className="pnl-nav-ghost" onClick={(e) => go(e, '/login')}>
            Sign In
          </a>
          {showInstall && (
            <button type="button" className="pnl-pill-btn" onClick={onInstallClick}>
              <Download size={14} />
              <span>Install PWA</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export const SiteFooter: React.FC<{ onNavigate?: (path: string) => void }> = ({
  onNavigate,
}) => {
  const [logoOk, setLogoOk] = useState(true);
  const logoUrl = placeholders.media.logoWhiteUrl;

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="pnl-ftr">
      <div className="pnl-wrap">
        <div className="pnl-ftr-grid">
          <div className="pnl-ftr-col">
            {logoOk && logoUrl ? (
              <img
                src={logoUrl}
                alt="Punyalan"
                className="pnl-brand-img"
                width={112}
                height={26}
                onError={() => setLogoOk(false)}
              />
            ) : (
              <strong className="pnl-brand-fallback">Punyalan</strong>
            )}
            <span>Bento workspace</span>
          </div>

          <div className="pnl-ftr-col">
            <strong>Workspace</strong>
            <a href="/" onClick={(e) => go(e, '/')}>Home</a>
            <a href="/welcome" onClick={(e) => go(e, '/welcome')}>Welcome</a>
            <a href="/design-system" onClick={(e) => go(e, '/design-system')}>System</a>
          </div>

          <div className="pnl-ftr-col">
            <strong>Access</strong>
            <a href="/login" onClick={(e) => go(e, '/login')}>Sign In</a>
            <a href="/welcome" onClick={(e) => go(e, '/welcome')}>Invite</a>
          </div>

          <div className="pnl-ftr-col">
            <strong>Locale</strong>
            <span>GBP · UK VAT</span>
            <span>PWA</span>
          </div>
        </div>

        <div className="pnl-ftr-base">
          <span>Synthetic preview</span>
          <span>© 2027 Punyalan</span>
        </div>
      </div>
    </footer>
  );
};
