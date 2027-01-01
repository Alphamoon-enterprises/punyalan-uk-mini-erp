// src/pages/public/LandingPage.tsx
import { SiteChrome } from '../../components/SiteChrome';
import './PublicPages.css';

interface FeatureTile {
  eyebrow: string;
  title: string;
  note: string;
  className: string;
}

const FEATURES: FeatureTile[] = [
  {
    eyebrow: 'Billing',
    title: 'Invoicing',
    note: 'Fast UK VAT bills.',
    className: 'bento-span-8 bento-mobile-full',
  },
  {
    eyebrow: 'Assistant',
    title: 'Keshu AI',
    note: 'Role-scoped in-app help.',
    className: 'bento-span-4 bento-tile--purple-deep',
  },
  {
    eyebrow: 'Stock',
    title: 'Inventory',
    note: 'Live stock levels.',
    className: 'bento-span-4 bento-tile--snow',
  },
  {
    eyebrow: 'Sales',
    title: 'Orders & Sales',
    note: 'Quotes to dispatch.',
    className: 'bento-span-4 bento-tile--charcoal',
  },
  {
    eyebrow: 'Accounts',
    title: 'Ledger',
    note: 'Balanced daily totals.',
    className: 'bento-span-4 bento-tile--purple-soft',
  },
];

export function LandingPage() {
  return (
    <SiteChrome>
      {/* Bento Hero with Rounded Corner Cutout */}
      <section className="landing-hero">
        <div className="container">
          <div className="bento-grid bento-hero">
            <article className="hero-cutout bento-span-8 bento-row-2 bento-mobile-full">
              <div className="hero-cutout__media">
                <img
                  className="hero-cutout__img"
                  src="/assets/punyalan-cargo-hero.webp"
                  alt="Punyalan UK Mini ERP cargo operations"
                />
                <div className="hero-cutout__scrim" aria-hidden="true" />
              </div>

              <div className="hero-cutout__content">
                <span className="hero-cutout__eyebrow">Punyalan UK Mini ERP</span>
                <h1 className="hero-cutout__title">
                  Calm control.
                  <br />
                  Built for trade.
                </h1>
              </div>

              <div className="hero-cutout__notch">
                <a className="hero-cutout__cta" href="#/auth">
                  Sign In <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>

            <article className="bento-tile bento-tile--contrast bento-span-4">
              <span className="bento-eyebrow">Region</span>
              <div>
                <div className="bento-metric">UK · GBP</div>
                <p className="bento-meta" style={{ marginTop: 'var(--space-1)' }}>
                  VAT-ready by default.
                </p>
              </div>
            </article>

            <article className="bento-tile bento-tile--snow bento-span-4">
              <span className="bento-eyebrow">Scope</span>
              <div>
                <div className="bento-title">One quiet system.</div>
                <p className="bento-meta" style={{ marginTop: 'var(--space-1)' }}>
                  Mobile-first PWA.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Minimal Features Bento Grid */}
      <section className="landing-features" aria-label="Core features">
        <div className="container">
          <h2 className="landing-section-label">Features</h2>

          <div className="bento-grid bento-features">
            {FEATURES.map((item) => (
              <article
                key={item.title}
                className={`bento-tile feature-tile ${item.className}`}
              >
                <span className="bento-eyebrow">{item.eyebrow}</span>
                <div>
                  <h3 className="feature-tile__title">{item.title}</h3>
                  <p className="feature-tile__note">{item.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
