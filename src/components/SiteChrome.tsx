import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import placeholders from '../data/placeholders.json';

const NAV_LINKS = [
  { label: 'Overview', href: '#top' },
  { label: 'Modules', href: '#modules' },
  { label: 'Welcome', href: '/welcome' },
  { label: 'System', href: '/design-system' },
];

const FOOTER_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Welcome', href: '/welcome' },
  { label: 'Sign In', href: '/login' },
  { label: 'System', href: '/design-system' },
];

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
  const [open, setOpen] = useState(false);
  const [logoOk, setLogoOk] = useState(true);
  const logoUrl = placeholders.media.logoWhiteUrl;

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate || href.startsWith('#')) return;
    e.preventDefault();
    setOpen(false);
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
              height={28}
              onError={() => setLogoOk(false)}
            />
          ) : (
            <span style={{ color: '#ffffff', fontWeight: 700, fontSize: 15 }}>
              Punyalan
            </span>
          )}
        </a>

        <nav className="pnl-nav" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a key={item.label} href={item.href} onClick={(e) => go(e, item.href)}>
              {item.label}
            </a>
          ))}
        </nav>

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

        <button
          type="button"
          className="pnl-burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="pnl-wrap pnl-drawer">
          {NAV_LINKS.map((item) => (
            <a key={item.label} href={item.href} onClick={(e) => go(e, item.href)}>
              {item.label}
            </a>
          ))}
          {showInstall && (
            <button
              type="button"
              className="pnl-pill-btn"
              onClick={() => {
                setOpen(false);
                onInstallClick?.();
              }}
            >
              <Download size={14} />
              <span>Install PWA</span>
            </button>
          )}
        </div>
      )}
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
        <div className="pnl-ftr-top">
          {logoOk && logoUrl ? (
            <img
              src={logoUrl}
              alt="Punyalan"
              className="pnl-brand-img"
              width={112}
              height={28}
              onError={() => setLogoOk(false)}
            />
          ) : (
            <span style={{ color: '#ffffff', fontWeight: 700, fontSize: 15 }}>
              Punyalan
            </span>
          )}
          <div className="pnl-ftr-links">
            {FOOTER_LINKS.map((item) => (
              <a key={item.label} href={item.href} onClick={(e) => go(e, item.href)}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div className="pnl-ftr-base">
          <span>Prototype · Synthetic data</span>
          <span>© 2027 Punyalan</span>
        </div>
      </div>
    </footer>
  );
};
