import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS = [
  { label: 'Overview', href: '#hero' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Modules', href: '#modules' },
  { label: 'Design System', href: '/design-system' },
];

const FOOTER_LINKS = [
  { label: 'Landing', href: '/' },
  { label: 'Welcome Invite', href: '/welcome' },
  { label: 'Sign In', href: '/login' },
  { label: 'Design System', href: '/design-system' },
];

export interface SiteHeaderProps {
  onNavigate?: (path: string) => void;
  onInstallClick?: () => void;
  showInstall?: boolean;
}

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  onNavigate,
  onInstallClick,
  showInstall = true,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate || path.startsWith('#')) return;
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="pnl-site-header">
      <div className="pnl-site-wrap pnl-site-header-inner">
        <a href="/" onClick={(e) => go(e, '/')} style={{ textDecoration: 'none' }}>
          <BrandLogo variant="header" subtitle="UK Mini ERP" />
        </a>
        <nav className="pnl-site-nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a key={item.label} href={item.href} onClick={(e) => go(e, item.href)}>{item.label}</a>
          ))}
        </nav>
        <div className="pnl-site-header-actions">
          <a href="/login" className="pnl-btn-ghost" onClick={(e) => go(e, '/login')}>Sign In</a>
          {showInstall && (
            <button type="button" className="pnl-btn-primary" onClick={onInstallClick}>
              <Download size={15} /><span>Install App</span>
            </button>
          )}
        </div>
        <button
          type="button"
          className="pnl-btn-secondary pnl-site-menu-btn"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {menuOpen && (
        <div className="pnl-site-wrap pnl-site-mobile-menu">
          {NAV_ITEMS.map((item) => (
            <a key={item.label} href={item.href} className="pnl-btn-ghost" onClick={(e) => go(e, item.href)}>{item.label}</a>
          ))}
          <a href="/login" className="pnl-btn-secondary" onClick={(e) => go(e, '/login')}>Sign In</a>
          {showInstall && (
            <button type="button" className="pnl-btn-primary" onClick={() => { setMenuOpen(false); onInstallClick?.(); }}>
              <Download size={15} /><span>Install App</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
};

export interface SiteFooterProps {
  onNavigate?: (path: string) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="pnl-site-footer">
      <div className="pnl-site-wrap">
        <div className="pnl-site-footer-top">
          <div style={{ maxWidth: 420 }}>
            <BrandLogo variant="dark" subtitle="UK Mini ERP" />
            <p className="pnl-site-footer-note">
              Punyalan UK Mini ERP UI prototype using synthetic data only. No
              live database, Google SSO, or AI execution is active in this build.
            </p>
          </div>
          <div className="pnl-site-footer-links">
            {FOOTER_LINKS.map((link) => (
              <a key={link.label} href={link.href} onClick={(e) => go(e, link.href)}>{link.label}</a>
            ))}
          </div>
        </div>
        <div className="pnl-site-footer-bottom">
          <span>© 2027 Punyalan UK Mini ERP · UI Prototype</span>
          <span>Dark Purple · Charcoal · White · Snow</span>
        </div>
      </div>
    </footer>
  );
};
