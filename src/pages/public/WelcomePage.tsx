// src/pages/public/WelcomePage.tsx
import type { MouseEvent } from 'react';
import { SiteChrome } from '../../components/SiteChrome';
import { IconArrowRight } from '../../components/ErpIcons';
import { INITIAL_USERS, INITIAL_PROFILE, navigateTo } from '../../data/erpData';
import './WelcomePage.css';

export interface WelcomePageProps {
  userName?: string;
  userRole?: string;
  aiAccess?: string;
  onNavigate?: (route: string) => void;
}

const DEFAULT_USER =
  INITIAL_USERS.find((u) => u.id === INITIAL_PROFILE.userId) || INITIAL_USERS[0];

const MODULE_TILES = [
  {
    key: 'Catalogues',
    tag: '01 · Catalogue',
    desc: 'Search SKUs, variants, and trade pricing.',
    tone: 'butter',
  },
  {
    key: 'Sales Orders',
    tag: '02 · Orders',
    desc: 'Track Draft through Dispatched cleanly.',
    tone: 'lavender',
  },
  {
    key: 'Live Inventory',
    tag: '03 · Stock',
    desc: 'On hand, reserved, and reorder watch.',
    tone: 'slate',
  },
  {
    key: 'Keshu AI',
    tag: '04 · Assistant',
    desc: 'Instant reads. Approval-gated CRUD.',
    tone: 'sage',
  },
];

export function WelcomePage({
  userName = DEFAULT_USER.name,
  userRole = DEFAULT_USER.role,
  aiAccess = DEFAULT_USER.aiAccess,
  onNavigate,
}: WelcomePageProps) {
  function go(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (onNavigate) {
      event.preventDefault();
      navigateTo(href, onNavigate);
    }
  }

  return (
    <SiteChrome>
      <section className="welcome-page" aria-labelledby="welcome-heading">
        <div className="container">
          <div className="welcome-shell">
            <article className="welcome-hero">
              <div className="welcome-pill-row">
                <span className="welcome-pill">Punyalan Ltd · UK · GBP</span>
                <span className="welcome-pill welcome-pill--sage">Google SSO Verified</span>
              </div>

              <h1 id="welcome-heading" className="welcome-title">
                {'Welcome, ' + userName.split(' ')[0] + '.'}
              </h1>

              <p className="welcome-lead">
                {'Signed in as ' +
                  userRole +
                  '. Your Keshu AI scope is set to ' +
                  aiAccess +
                  '—all creates, updates, and deletes pause for explicit approval.'}
              </p>

              <div className="welcome-actions">
                <a
                  href="#/home"
                  className="welcome-btn-primary"
                  onClick={(e) => go(e, '#/home')}
                >
                  Open workspace <IconArrowRight size={16} />
                </a>
                <a
                  href="#/design-system"
                  className="welcome-btn-ghost"
                  onClick={(e) => go(e, '#/design-system')}
                >
                  Design System
                </a>
              </div>
            </article>

            <div className="welcome-grid" aria-label="Workspace modules">
              {MODULE_TILES.map((tile) => (
                <article
                  key={tile.key}
                  className={'welcome-tile welcome-tile--' + tile.tone}
                >
                  <span className="welcome-tile__label">{tile.tag}</span>
                  <h2 className="welcome-tile__title">{tile.key}</h2>
                  <p className="welcome-tile__desc">{tile.desc}</p>
                </article>
              ))}
            </div>

            <div className="welcome-install-card">
              <div>
                <h2 className="welcome-install-card__title">Quick mobile access</h2>
                <p className="welcome-install-card__desc">
                  Add Punyalan Workspace to your home screen from Chrome or Safari menu for faster daily checks.
                </p>
              </div>
              <a
                href="#/profile"
                onClick={(e) => go(e, '#/profile')}
                style={{
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  color: '#241436',
                  textDecoration: 'none',
                }}
              >
                Check preferences →
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
