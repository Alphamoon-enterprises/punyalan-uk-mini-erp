// src/components/ErpShell.tsx
import { useState, type FormEvent, type MouseEvent, type ReactNode } from 'react';
import { BrandLogo } from './BrandLogo';
import { useErp } from '../data/erpStore';
import { navigateTo } from '../data/erpData';
import {
  IconBox,
  IconClose,
  IconHome,
  IconInventory,
  IconOrders,
  IconSparkle,
  IconUser,
  IconUsers,
} from './ErpIcons';
import '../styles/erp-pages.css';

export type ErpRouteKey =
  | 'home'
  | 'catalogues'
  | 'orders'
  | 'inventory'
  | 'keshu'
  | 'team'
  | 'profile';

export interface ErpShellProps {
  active: ErpRouteKey;
  title: string;
  subtitle?: string;
  headerAction?: ReactNode;
  onNavigate?: (route: string) => void;
  children: ReactNode;
}

const PRIMARY_NAV: Array<{
  key: ErpRouteKey;
  label: string;
  shortLabel: string;
  href: string;
}> = [
  { key: 'home', label: 'Home', shortLabel: 'Home', href: '#/home' },
  { key: 'catalogues', label: 'Catalogues', shortLabel: 'Items', href: '#/catalogues' },
  { key: 'orders', label: 'Sales Orders', shortLabel: 'Orders', href: '#/orders' },
  { key: 'inventory', label: 'Live Inventory', shortLabel: 'Stock', href: '#/inventory' },
  { key: 'keshu', label: 'Keshu AI', shortLabel: 'Keshu', href: '#/keshu' },
];

const WORKSPACE_NAV: Array<{ key: ErpRouteKey; label: string; href: string }> = [
  { key: 'team', label: 'Team', href: '#/team' },
  { key: 'profile', label: 'Profile', href: '#/profile' },
];

function NavIcon({ route }: { route: ErpRouteKey }) {
  if (route === 'home') return <IconHome size={18} />;
  if (route === 'catalogues') return <IconBox size={18} />;
  if (route === 'orders') return <IconOrders size={18} />;
  if (route === 'inventory') return <IconInventory size={18} />;
  if (route === 'keshu') return <IconSparkle size={17} />;
  if (route === 'team') return <IconUsers size={18} />;
  return <IconUser size={18} />;
}

export function ErpShell({
  active,
  title,
  subtitle,
  headerAction,
  onNavigate,
  children,
}: ErpShellProps) {
  const {
    activeUser,
    pendingCount,
    keshuQueue,
    decideKeshuAction,
    runKeshuRead,
  } = useErp();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [reply, setReply] = useState('');
  const [toast, setToast] = useState('');

  const pendingItems = keshuQueue.filter((item) => item.status === 'pending');

  function handleNavClick(
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    if (onNavigate) {
      event.preventDefault();
      navigateTo(href, onNavigate);
    }
  }

  function handleAsk(event: FormEvent) {
    event.preventDefault();
    if (!prompt.trim()) return;
    setReply(runKeshuRead(prompt));
    setPrompt('');
  }

  return (
    <div className="erp-shell">
      <aside className="erp-sidebar" aria-label="Workspace navigation">
        <div className="erp-sidebar__brand">
          <BrandLogo href="#/home" height="26px" alt="Punyalan Ltd" />
          <span className="erp-sidebar__region">UK</span>
        </div>

        <nav className="erp-nav">
          <span className="erp-nav__group">Operations</span>
          {PRIMARY_NAV.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={
                'erp-nav__link' +
                (active === item.key ? ' erp-nav__link--active' : '')
              }
            >
              <NavIcon route={item.key} />
              <span>{item.label}</span>
              {item.key === 'keshu' && pendingCount > 0 ? (
                <span className="erp-nav__badge erp-num">{pendingCount}</span>
              ) : null}
            </a>
          ))}

          <span className="erp-nav__group">Workspace</span>
          {WORKSPACE_NAV.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={
                'erp-nav__link' +
                (active === item.key ? ' erp-nav__link--active' : '')
              }
            >
              <NavIcon route={item.key} />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="erp-sidebar__foot">
          <a
            href="#/profile"
            onClick={(e) => handleNavClick(e, '#/profile')}
            className="erp-sidebar__user"
          >
            <span
              className={'erp-avatar erp-avatar--' + activeUser.tint}
              aria-hidden="true"
            >
              {activeUser.initials}
            </span>
            <span className="erp-sidebar__user-meta">
              <span className="erp-sidebar__user-name">{activeUser.name}</span>
              <span className="erp-sidebar__user-role">{activeUser.role}</span>
            </span>
          </a>
          <a
            href="#/design-system"
            onClick={(e) => handleNavClick(e, '#/design-system')}
            className="erp-sidebar__guidelines"
          >
            Design System
          </a>
        </div>
      </aside>

      <div className="erp-main">
        <header className="erp-topbar">
          <div className="erp-topbar__left">
            <div className="erp-topbar__mobile-logo">
              <BrandLogo href="#/home" height="24px" alt="Punyalan Ltd" />
            </div>
            <div className="erp-topbar__title-wrap">
              <h1 className="erp-topbar__title">{title}</h1>
              {subtitle ? (
                <span className="erp-topbar__sub">{subtitle}</span>
              ) : null}
            </div>
          </div>

          <div className="erp-topbar__right">
            {headerAction}
            <button
              type="button"
              className="erp-btn erp-btn--keshu"
              onClick={() => {
                setToast('');
                setDrawerOpen(true);
              }}
              aria-label="Open Keshu AI drawer"
            >
              <IconSparkle size={14} />
              <span>Keshu</span>
              {pendingCount > 0 ? (
                <span className="erp-keshu-dot erp-num">{pendingCount}</span>
              ) : null}
            </button>
            <a
              href="#/profile"
              onClick={(e) => handleNavClick(e, '#/profile')}
              className="erp-topbar__profile-link"
              aria-label="Open profile"
            >
              <span className={'erp-avatar erp-avatar--' + activeUser.tint}>
                {activeUser.initials}
              </span>
            </a>
          </div>
        </header>

        <main className="erp-content">{children}</main>
      </div>

      <nav className="erp-bottom-nav" aria-label="Mobile navigation">
        {PRIMARY_NAV.map((item) => (
          <a
            key={item.key}
            href={item.href}
            onClick={(e) => handleNavClick(e, item.href)}
            className={
              'erp-bottom-nav__link' +
              (active === item.key ? ' erp-bottom-nav__link--active' : '')
            }
          >
            <NavIcon route={item.key} />
            <span>{item.shortLabel}</span>
            {item.key === 'keshu' && pendingCount > 0 ? (
              <span className="erp-bottom-nav__dot" aria-hidden="true" />
            ) : null}
          </a>
        ))}
      </nav>

      {drawerOpen ? (
        <div
          className="erp-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Keshu AI Quick Assistant"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className="erp-drawer">
            <div className="erp-drawer__head">
              <h2 className="erp-drawer__title">
                <IconSparkle size={16} />
                Keshu AI
              </h2>
              <button
                type="button"
                className="erp-icon-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close Keshu AI drawer"
              >
                <IconClose size={18} />
              </button>
            </div>

            <div className="erp-drawer__body">
              <form className="erp-field" onSubmit={handleAsk}>
                <label htmlFor="erp-keshu-quick" className="erp-label">
                  Quick read (instant)
                </label>
                <div className="erp-profile-input-row">
                  <input
                    id="erp-keshu-quick"
                    type="text"
                    className="erp-input"
                    placeholder="e.g. Check SKU-402 stock"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                  />
                  <button type="submit" className="erp-btn erp-btn--primary">
                    Ask
                  </button>
                </div>
                <span className="erp-helper">
                  Role-scoped: {activeUser.aiAccess}. Writes pause for approval.
                </span>
              </form>

              {reply ? <div className="erp-keshu-reply">{reply}</div> : null}
              {toast ? <div className="erp-banner erp-banner--sage">{toast}</div> : null}

              <div className="erp-card__head">
                <h3 className="erp-card__title">
                  Pending Approvals ({pendingItems.length})
                </h3>
                <a
                  href="#/keshu"
                  onClick={(e) => {
                    setDrawerOpen(false);
                    handleNavClick(e, '#/keshu');
                  }}
                  className="erp-section-link"
                >
                  Open full view
                </a>
              </div>

              {pendingItems.length === 0 ? (
                <div className="erp-empty">No pending write approvals.</div>
              ) : (
                pendingItems.map((item) => (
                  <article key={item.id} className="erp-action-card">
                    <div className="erp-action-card__top">
                      <span
                        className={
                          'erp-pill ' +
                          (item.kind === 'delete'
                            ? 'erp-pill--rose'
                            : item.kind === 'create'
                              ? 'erp-pill--lavender'
                              : 'erp-pill--butter')
                        }
                      >
                        {item.kind === 'delete'
                          ? 'Delete · Approval'
                          : item.kind === 'create'
                            ? 'Create · Approval'
                            : 'Update · Approval'}
                      </span>
                      <span className="erp-action-card__meta">{item.createdAt}</span>
                    </div>
                    <h4 className="erp-action-card__title">{item.title}</h4>
                    <dl className="erp-meta-box">
                      <div className="erp-meta-row">
                        <dt>Target</dt>
                        <dd className="erp-num">{item.target}</dd>
                      </div>
                      <div className="erp-meta-row">
                        <dt>{item.detailLabel}</dt>
                        <dd className="erp-num">{item.detail}</dd>
                      </div>
                      <div className="erp-meta-row">
                        <dt>Impact</dt>
                        <dd className="erp-num">{item.impact}</dd>
                      </div>
                    </dl>
                    <div className="erp-action-card__foot">
                      <button
                        type="button"
                        className={
                          'erp-btn erp-btn--sm ' +
                          (item.kind === 'delete'
                            ? 'erp-btn--danger'
                            : 'erp-btn--primary')
                        }
                        onClick={() => setToast(decideKeshuAction(item.id, 'approved'))}
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        className="erp-btn erp-btn--secondary erp-btn--sm"
                        onClick={() => setToast(decideKeshuAction(item.id, 'rejected'))}
                      >
                        Reject
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
