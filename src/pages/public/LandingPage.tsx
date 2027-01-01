// src/pages/public/LandingPage.tsx
import { SiteChrome } from '../../components/SiteChrome';
import './PublicPages.css';

const MODULES = ['Sales', 'Invoicing', 'Inventory', 'Purchases', 'Ledger', 'Keshu AI'];

const PILLARS = [
  {
    index: '01',
    title: 'Connected by default',
    body: 'Orders, invoices, stock movements, and balances live in one workflow instead of drifting across separate spreadsheets.',
  },
  {
    index: '02',
    title: 'Built for daily UK trade',
    body: 'GBP formatting, VAT-ready invoice layouts, and clean records designed for quick checks on both desktop and phone.',
  },
  {
    index: '03',
    title: 'Scoped assistance with Keshu',
    body: 'Every user gets an in-app assistant limited strictly to their own role, records, and explicit confirmation gates.',
  },
];

export function LandingPage() {
  return (
    <SiteChrome>
      {/* Bento Hero */}
      <section className="landing-hero">
        <div className="container">
          <div className="bento-grid bento-hero">
            {/* Tile 1: Anchor */}
            <article className="bento-tile bento-tile--anchor bento-span-8 bento-row-2">
              <div className="landing-anchor-top">
                <span className="bento-eyebrow">Punyalan UK Mini ERP</span>
                <h1 className="landing-headline">
                  Every operation. One calm workspace.
                </h1>
                <p className="landing-subhead">
                  Minimalist business software for invoicing, stock control, and
                  daily accounts—fast on mobile and quiet on desktop.
                </p>
              </div>

              <div className="landing-actions">
                <a className="btn btn-primary btn-lg" href="#/auth">
                  Sign In
                </a>
                <a className="btn btn-ghost" href="#overview">
                  Learn more →
                </a>
              </div>
            </article>

            {/* Tile 2: Real HTML Micro-UI Invoice */}
            <article
              className="bento-tile bento-span-4 bento-mobile-full"
              aria-label="Sample invoice preview"
            >
              <div className="mini-invoice">
                <div className="mini-invoice__head">
                  <span className="mono text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                    INV-2027-014
                  </span>
                  <span className="badge badge-success">
                    <span className="badge-dot" aria-hidden="true" />
                    Paid
                  </span>
                </div>

                <div className="mini-invoice__rows">
                  <div className="mini-invoice__row">
                    <span>Subtotal</span>
                    <span className="tabular-nums">£1,200.00</span>
                  </div>
                  <div className="mini-invoice__row">
                    <span>VAT (20%)</span>
                    <span className="tabular-nums">£240.00</span>
                  </div>
                  <div className="mini-invoice__row mini-invoice__row--total">
                    <span>Total Due</span>
                    <span className="tabular-nums">£1,440.00</span>
                  </div>
                </div>
              </div>
            </article>

            {/* Tile 3: Core Modules */}
            <article className="bento-tile bento-tile--snow bento-span-4 bento-mobile-full">
              <span className="bento-eyebrow">Modules</span>
              <div className="chip-group">
                {MODULES.map((item) => (
                  <span
                    key={item}
                    className={`chip ${item === 'Keshu AI' ? 'chip--accent' : ''}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>

            {/* Tile 4: Region / Compliance */}
            <article className="bento-tile bento-span-4">
              <span className="bento-eyebrow">Region</span>
              <div>
                <div className="bento-metric">UK · GBP</div>
                <p className="bento-meta" style={{ marginTop: 'var(--space-2)' }}>
                  VAT-ready documents and structured totals.
                </p>
              </div>
            </article>

            {/* Tile 5: Signal */}
            <article className="bento-tile bento-span-4">
              <span className="bento-eyebrow">Architecture</span>
              <div>
                <div className="bento-metric">1</div>
                <p className="bento-meta" style={{ marginTop: 'var(--space-2)' }}>
                  Unified ledger for sales, stock, and balances.
                </p>
              </div>
            </article>

            {/* Tile 6: Dark Purple Contrast Tile */}
            <article className="bento-tile bento-tile--contrast bento-span-4 bento-tablet-full bento-mobile-full">
              <span className="bento-eyebrow">Role-Scoped</span>
              <div>
                <h2 className="bento-title">Built to stay quiet.</h2>
                <p className="bento-meta" style={{ marginTop: 'var(--space-2)' }}>
                  Each team member sees only what their role permits—including inside
                  Keshu AI.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Large Editorial Text & Content Section */}
      <section className="landing-statement" id="overview">
        <div className="container">
          <p className="manifesto-text">
            Most ERPs bury simple work under endless menus and clutter. We built
            a workspace where <strong>numbers stay readable</strong>,{' '}
            <strong>daily entries take seconds</strong>, and{' '}
            <strong>every action respects scope</strong>.
          </p>

          <div className="proof-grid">
            {PILLARS.map((pillar) => (
              <div key={pillar.index} className="proof-item">
                <span className="proof-index">{pillar.index}</span>
                <h3 className="proof-title">{pillar.title}</h3>
                <p className="proof-body">{pillar.body}</p>
              </div>
            ))}
          </div>

          <div className="landing-cta-strip">
            <div>
              <h2 className="landing-cta-strip__title">Ready to open your workspace?</h2>
              <p className="bento-meta" style={{ marginTop: 'var(--space-1)' }}>
                Sign in with your account or review the component guideline first.
              </p>
            </div>
            <div className="landing-actions">
              <a className="btn btn-primary" href="#/auth">
                Sign In
              </a>
              <a className="btn btn-secondary" href="#/design-system">
                UI Guidelines
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
