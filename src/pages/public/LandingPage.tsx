// src/pages/public/LandingPage.tsx
import { SiteChrome } from '../../components/SiteChrome';
import './PublicPages.css';

export function LandingPage() {
  return (
    <SiteChrome>
      {/* Section 1: Signature Cargo Cutout Hero + Vibrant Side Tiles */}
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
                  Punyalan Ltd · Internal UK Workspace
                </span>

                <h1 className="hero-cutout__title">
                  Right stock.
                  <br />
                  <span className="hero-cutout__title-accent">Ready orders.</span>
                </h1>

                <p className="hero-cutout__lead">
                  Product catalogues, sales orders, live inventory, and Keshu AI—one fast
                  internal workspace built for Punyalan Ltd&apos;s UK operations team.
                </p>

                <div className="hero-cutout__tags" aria-label="Workspace highlights">
                  <span className="hero-tag">Internal Only</span>
                  <span className="hero-tag">UK · GBP</span>
                  <span className="hero-tag">CRUD on Approval</span>
                  <span className="hero-tag">Installable PWA</span>
                </div>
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
                <div className="hero-side__value">Browse → Book → Dispatch</div>
                <p className="bento-meta" style={{ marginTop: '6px' }}>
                  One clean trail from catalogue to pallet.
                </p>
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
                <div className="hero-side__value">Read. Draft. Confirm.</div>
                <span className="hero-side__pill">
                  <span className="hero-live-dot" aria-hidden="true" />
                  Full CRUD on approval
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section 2: Asymmetric Capabilities Showcase */}
      <section className="landing-features" aria-labelledby="capabilities-heading">
        <div className="container">
          <div className="landing-section-head">
            <span className="landing-section-eyebrow">What&apos;s inside</span>
            <h2 id="capabilities-heading" className="landing-section-title">
              Four essentials. Nothing cluttering the way.
            </h2>
            <p className="landing-section-sub">
              Built exclusively for our internal team around catalogues, sales orders,
              live stock, and an assistant that stays inside your role.
            </p>
          </div>

          <div className="bento-grid bento-features">
            {/* Row 1 Left: Product Catalogues */}
            <article className="showcase-card showcase-card--catalogues bento-span-4 bento-mobile-full">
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
                  fillOpacity="0.65"
                  stroke="#7C3AED"
                  strokeOpacity="0.34"
                  strokeWidth="2"
                />
                <line
                  x1="68"
                  y1="100"
                  x2="132"
                  y2="96"
                  stroke="#6D28D9"
                  strokeOpacity="0.3"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <line
                  x1="70"
                  y1="120"
                  x2="116"
                  y2="117"
                  stroke="#6366F1"
                  strokeOpacity="0.24"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>

              <div className="showcase-card__content">
                <span className="showcase-card__badge">01 · Catalogues</span>
                <h3 className="showcase-card__title">Every SKU, ready to quote.</h3>
                <p className="showcase-card__desc">
                  Specs, pack sizes, variants, and trade pricing in one searchable
                  library—quick to pull up on mobile or reference on calls.
                </p>
              </div>

              <div className="showcase-card__footer">
                <div className="mini-chips">
                  <span className="mini-chip">Pack sizes &amp; variants</span>
                  <span className="mini-chip">Fast SKU search</span>
                </div>
              </div>
            </article>

            {/* Row 1 Right: Keshu AI Flagship Card */}
            <article className="showcase-card showcase-card--ai bento-span-8 bento-mobile-full">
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
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
                  </svg>
                  02 · AI Copilot
                </span>
                <h3 className="showcase-card__title">Keshu AI Assistant</h3>
                <p className="showcase-card__desc">
                  Ask in plain English to read live stock, create catalogue entries,
                  update sales orders, or remove outdated records. Strictly scoped to
                  your role—every create, update, and delete waits for your approval.
                </p>
              </div>

              <div className="showcase-card__footer">
                <div className="ai-cap-pills">
                  <span className="ai-cap-pill">Create records</span>
                  <span className="ai-cap-pill">Read live data</span>
                  <span className="ai-cap-pill">Update orders</span>
                  <span className="ai-cap-pill">Approved deletes</span>
                </div>

                <div className="ai-prompt-preview" aria-label="Example Keshu AI prompt">
                  <span className="ai-prompt-preview__text">
                    “Update SO-1042 to 24 cases &amp; check SKU-402 stock”
                  </span>
                  <span className="ai-prompt-preview__gate">Needs Approval</span>
                </div>
              </div>
            </article>

            {/* Row 2 Left: Sales Orders */}
            <article className="showcase-card showcase-card--orders bento-span-8 bento-mobile-full">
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
                  strokeOpacity="0.11"
                  strokeWidth="10"
                />
              </svg>

              <div className="showcase-card__content showcase-card__content--wide">
                <span className="showcase-card__badge">03 · Sales Orders</span>
                <h3 className="showcase-card__title">
                  Enquiry to dispatch, without the chase.
                </h3>
                <p className="showcase-card__desc">
                  Turn calls and messages into clean sales orders in seconds. Follow
                  every line from draft and sign-off right through pick, pack, and
                  dispatch.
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

            {/* Row 2 Right: Inventory */}
            <article className="showcase-card showcase-card--inventory bento-span-4 bento-mobile-full">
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
                <path
                  d="M79 55L141 89"
                  stroke="#A78BFA"
                  strokeOpacity="0.22"
                  strokeWidth="1.5"
                />
              </svg>

              <div className="showcase-card__content">
                <span className="showcase-card__badge">04 · Inventory</span>
                <h3 className="showcase-card__title">
                  Know what&apos;s free before you promise it.
                </h3>
                <p className="showcase-card__desc">
                  Track stock on hand, units reserved on open orders, and lines nearing
                  reorder—so promises match what&apos;s actually in the warehouse.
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
                      Reorder soon
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section 3: Keshu AI Safety Guardrails */}
      <section className="landing-guardrails" aria-labelledby="guardrails-heading">
        <div className="container">
          <div className="landing-section-head">
            <span className="landing-section-eyebrow">How Keshu AI stays safe</span>
            <h2 id="guardrails-heading" className="landing-section-title">
              Helpful by default. Controlled by design.
            </h2>
          </div>

          <div className="guardrails-grid">
            <article className="guardrail-card guardrail-card--tint">
              <div className="guardrail-icon guardrail-icon--violet" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3 className="guardrail-title">Role-Scoped Context</h3>
              <p className="guardrail-copy">
                Keshu AI reads and acts only on the catalogues, sales orders, and stock
                records your internal account role permits—nothing outside your lane.
              </p>
            </article>

            <article className="guardrail-card">
              <div className="guardrail-icon guardrail-icon--indigo" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                </svg>
              </div>
              <h3 className="guardrail-title">Full CRUD, Draft-First</h3>
              <p className="guardrail-copy">
                Prepares creates, updates, and deletions across daily records so the team
                reviews clean drafts instead of retyping from scratch.
              </p>
            </article>

            <article className="guardrail-card">
              <div className="guardrail-icon guardrail-icon--emerald" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h3 className="guardrail-title">Approval Before Action</h3>
              <p className="guardrail-copy">
                Reads run straight away; every create, update, or delete pauses on a
                confirmation card until an authorised team member approves.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Section 4: Invite-Only Internal Access Banner */}
      <section className="landing-cta-section" aria-label="Workspace access">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner__copy">
              <span className="cta-banner__eyebrow">Internal Access Only</span>
              <h2 className="cta-banner__title">Open your Punyalan workspace.</h2>
              <p className="cta-banner__desc">
                Authorised Punyalan Ltd team members can sign in to manage catalogues,
                handle sales orders, check live stock, and run approval-gated actions
                with Keshu AI from phone or desktop.
              </p>
            </div>

            <div className="cta-banner__actions">
              <a className="hero-cutout__cta" href="#/auth">
                Sign In <span aria-hidden="true">→</span>
              </a>
              <a className="cta-btn-secondary" href="#/design-system">
                UI Guidelines
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
