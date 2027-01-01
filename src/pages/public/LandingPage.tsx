// src/pages/public/LandingPage.tsx
import { SiteChrome } from '../../components/SiteChrome';
import './PublicPages.css';

export function LandingPage() {
  return (
    <SiteChrome>
      {/* Hero */}
      <section className="landing-hero" aria-label="Introduction">
        <div className="container">
          <div className="bento-grid bento-hero">
            <article className="hero-cutout bento-span-8 bento-row-2 bento-mobile-full">
              <div className="hero-cutout__media">
                <img
                  className="hero-cutout__img"
                  src="/assets/punyalan-cargo-hero.png"
                  alt="Punyalan Ltd UK trade cargo operations"
                />
                <div className="hero-cutout__scrim" aria-hidden="true" />
              </div>

              <div className="hero-cutout__content">
                <span className="hero-cutout__badge">
                  <span className="hero-live-dot" aria-hidden="true" />
                  Punyalan Ltd · UK
                </span>

                <h1 className="hero-cutout__title">
                  Right stock.
                  <br />
                  <span className="hero-cutout__title-accent">Ready orders.</span>
                </h1>

                <p className="hero-cutout__lead">
                  Catalogues, sales orders, live inventory, and Keshu AI—for our internal
                  team.
                </p>
              </div>

              <div className="hero-cutout__notch">
                <a className="hero-cutout__cta" href="#/auth">
                  Sign In <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>

            <article className="bento-tile hero-side hero-side--violet bento-span-4">
              <svg
                className="hero-side__art"
                viewBox="0 0 160 160"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="110" cy="110" r="34" stroke="#E9D5FF" strokeWidth="1.5" />
                <circle cx="110" cy="110" r="58" stroke="#C4B5FD" strokeWidth="1.5" />
                <circle cx="110" cy="110" r="82" stroke="#A5B4FC" strokeWidth="1.2" />
              </svg>
              <span className="bento-eyebrow">Trade Flow</span>
              <div className="hero-side__body">
                <div className="hero-side__value">Browse → Dispatch</div>
                <p className="bento-meta">Internal UK · GBP</p>
              </div>
            </article>

            <article className="bento-tile hero-side hero-side--obsidian bento-span-4">
              <svg
                className="hero-side__art"
                viewBox="0 0 160 160"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="54"
                  y="36"
                  width="92"
                  height="92"
                  rx="20"
                  transform="rotate(14 54 36)"
                  stroke="#A78BFA"
                  strokeWidth="1.5"
                />
                <rect
                  x="72"
                  y="56"
                  width="76"
                  height="76"
                  rx="16"
                  transform="rotate(6 72 56)"
                  stroke="#34D399"
                  strokeWidth="1.2"
                />
              </svg>
              <span className="bento-eyebrow">Keshu AI</span>
              <div className="hero-side__body">
                <div className="hero-side__value">CRUD on approval.</div>
                <p className="bento-meta">Role-scoped assistant.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Single Section: Core Capabilities */}
      <section className="landing-features" aria-labelledby="capabilities-heading">
        <div className="container">
          <div className="landing-section-head">
            <span className="landing-section-eyebrow">Workspace</span>
            <h2 id="capabilities-heading" className="landing-section-title">
              Four tools. One flow.
            </h2>
          </div>

          <div className="features-bento">
            {/* Row 1: 4 + 8 */}
            <article className="showcase-card showcase-card--catalogues features-bento__narrow">
              <svg
                className="showcase-art showcase-art--catalogues"
                viewBox="0 0 220 220"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="70"
                  y="32"
                  width="112"
                  height="136"
                  rx="18"
                  transform="rotate(10 70 32)"
                  stroke="#6366F1"
                  strokeOpacity="0.26"
                  strokeWidth="2"
                />
                <rect
                  x="48"
                  y="62"
                  width="116"
                  height="136"
                  rx="18"
                  transform="rotate(-4 48 62)"
                  fill="#EDE9FE"
                  fillOpacity="0.6"
                  stroke="#7C3AED"
                  strokeOpacity="0.32"
                  strokeWidth="2"
                />
              </svg>

              <div className="showcase-card__content">
                <span className="showcase-card__badge">Catalogues</span>
                <h3 className="showcase-card__title">Product Catalogues</h3>
                <p className="showcase-card__desc">
                  SKUs, variants, and pack sizes—ready to search.
                </p>
              </div>
            </article>

            <article className="showcase-card showcase-card--ai features-bento__wide">
              <svg
                className="showcase-art showcase-art--ai"
                viewBox="0 0 300 300"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="110"
                  y="70"
                  width="170"
                  height="170"
                  rx="24"
                  transform="rotate(14 110 70)"
                  stroke="#C4B5FD"
                  strokeOpacity="0.22"
                  strokeWidth="1.5"
                />
                <rect
                  x="138"
                  y="102"
                  width="150"
                  height="150"
                  rx="22"
                  transform="rotate(6 138 102)"
                  stroke="#A855F7"
                  strokeOpacity="0.28"
                  strokeWidth="1.5"
                />
                <rect
                  x="166"
                  y="134"
                  width="132"
                  height="132"
                  rx="20"
                  transform="rotate(-4 166 134)"
                  stroke="#34D399"
                  strokeOpacity="0.22"
                  strokeWidth="1.5"
                />
              </svg>

              <div className="showcase-card__content showcase-card__content--wide">
                <span className="showcase-card__badge">
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
                  </svg>
                  Keshu AI
                </span>
                <h3 className="showcase-card__title">Role-scoped AI, full CRUD.</h3>
                <p className="showcase-card__desc">
                  Read live data straight away. Every create, update, or delete waits for
                  your approval.
                </p>
              </div>

              <div className="showcase-card__footer">
                <div className="ai-cap-pills">
                  <span className="ai-cap-pill">Create</span>
                  <span className="ai-cap-pill">Read</span>
                  <span className="ai-cap-pill">Update</span>
                  <span className="ai-cap-pill">Delete</span>
                  <span className="ai-cap-pill ai-cap-pill--gate">Approval-gated</span>
                </div>
              </div>
            </article>

            {/* Row 2: 8 + 4 */}
            <article className="showcase-card showcase-card--orders features-bento__wide">
              <svg
                className="showcase-art showcase-art--orders"
                viewBox="0 0 300 300"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="190"
                  cy="150"
                  r="48"
                  stroke="#7C3AED"
                  strokeOpacity="0.22"
                  strokeWidth="12"
                />
                <circle
                  cx="190"
                  cy="150"
                  r="88"
                  stroke="#6366F1"
                  strokeOpacity="0.16"
                  strokeWidth="14"
                />
                <circle
                  cx="190"
                  cy="150"
                  r="128"
                  stroke="#8B5CF6"
                  strokeOpacity="0.1"
                  strokeWidth="10"
                />
              </svg>

              <div className="showcase-card__content showcase-card__content--wide">
                <span className="showcase-card__badge">Sales Orders</span>
                <h3 className="showcase-card__title">Draft to dispatch.</h3>
                <p className="showcase-card__desc">
                  Track every order line cleanly—no spreadsheet chase.
                </p>
              </div>

              <div className="showcase-card__footer">
                <div className="order-flow" aria-label="Order workflow stages">
                  <span className="order-step">Draft</span>
                  <span className="order-arrow" aria-hidden="true">→</span>
                  <span className="order-step order-step--active">Confirmed</span>
                  <span className="order-arrow" aria-hidden="true">→</span>
                  <span className="order-step">Picked</span>
                  <span className="order-arrow" aria-hidden="true">→</span>
                  <span className="order-step">Dispatched</span>
                </div>
              </div>
            </article>

            <article className="showcase-card showcase-card--inventory features-bento__narrow">
              <svg
                className="showcase-art showcase-art--inventory"
                viewBox="0 0 220 220"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M110 38L172 72V140L110 174L48 140V72L110 38Z"
                  stroke="#34D399"
                  strokeOpacity="0.28"
                  strokeWidth="2"
                />
                <path
                  d="M48 72L110 106L172 72"
                  stroke="#34D399"
                  strokeOpacity="0.24"
                  strokeWidth="2"
                />
                <path
                  d="M110 106V174"
                  stroke="#10B981"
                  strokeOpacity="0.24"
                  strokeWidth="2"
                />
              </svg>

              <div className="showcase-card__content">
                <span className="showcase-card__badge">Inventory</span>
                <h3 className="showcase-card__title">Live Inventory</h3>
                <p className="showcase-card__desc">
                  On hand, reserved, and low stock at a glance.
                </p>
              </div>

              <div className="showcase-card__footer">
                <div className="stock-meter" aria-hidden="true">
                  <div className="stock-meter__bar">
                    <span className="stock-meter__seg--hand" />
                    <span className="stock-meter__seg--reserved" />
                    <span className="stock-meter__seg--low" />
                  </div>
                  <div className="stock-meter__legend">
                    <span className="legend-item">
                      <span className="legend-dot legend-dot--hand" />
                      On hand
                    </span>
                    <span className="legend-item">
                      <span className="legend-dot legend-dot--reserved" />
                      Reserved
                    </span>
                    <span className="legend-item">
                      <span className="legend-dot legend-dot--low" />
                      Low
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
