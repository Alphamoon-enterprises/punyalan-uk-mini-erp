// src/pages/DesignSystemPage.tsx
import { useEffect, useRef, useState } from 'react';
import { SiteChrome } from '../components/SiteChrome';
import { BrandLogo } from '../components/BrandLogo';
import './DesignSystemPage.css';

export interface DesignSystemPageProps {
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
}

interface Swatch {
  name: string;
  token: string;
  hex: string;
  usage: string;
  lightSurface?: boolean;
}

type OrderStatus = 'Draft' | 'Confirmed' | 'Picked' | 'Dispatched';

interface SampleOrder {
  id: string;
  sku: string;
  product: string;
  cases: number;
  value: string;
  status: OrderStatus;
}

const BRAND_SWATCHES: Swatch[] = [
  {
    name: 'Deep Purple',
    token: '--ds-purple',
    hex: '#241436',
    usage: 'Primary CTA, active step, dark anchor',
  },
  {
    name: 'Purple Hover',
    token: '--ds-purple-hover',
    hex: '#341D4F',
    usage: 'Primary hover & pressed state',
  },
  {
    name: 'Charcoal',
    token: '--ds-charcoal',
    hex: '#1E1F21',
    usage: 'Primary ink & secondary dark tile',
  },
  {
    name: 'Pure White',
    token: '--ds-white',
    hex: '#FFFFFF',
    usage: 'ERP cards, inputs & pill badges',
    lightSurface: true,
  },
  {
    name: 'Snow Canvas',
    token: '--ds-snow',
    hex: '#F7F6F9',
    usage: 'Page background canvas',
    lightSurface: true,
  },
  {
    name: 'Muted Ink',
    token: '--ds-muted',
    hex: '#555861',
    usage: 'Secondary labels & metadata',
  },
];

const PASTEL_SWATCHES: Swatch[] = [
  {
    name: 'Butter Yellow',
    token: '--ds-butter',
    hex: '#F6DD8B',
    usage: 'Catalogues card · low-stock accent',
    lightSurface: true,
  },
  {
    name: 'Dusty Lavender',
    token: '--ds-lavender',
    hex: '#E4D9F0',
    usage: 'Sales orders card · picked state',
    lightSurface: true,
  },
  {
    name: 'Powder Blue-Slate',
    token: '--ds-slate',
    hex: '#CFE0EC',
    usage: 'Inventory card · read-only AI pill',
    lightSurface: true,
  },
  {
    name: 'Sage',
    token: '--ds-sage',
    hex: '#CBE4D5',
    usage: 'Approved gate · dispatched status',
    lightSurface: true,
  },
  {
    name: 'Muted Rose',
    token: '--ds-rose',
    hex: '#F4D6D6',
    usage: 'Delete approval · inline errors',
    lightSurface: true,
  },
];

const METER_SWATCHES: Swatch[] = [
  {
    name: 'On Hand',
    token: '--ds-meter-hand',
    hex: '#5B9A82',
    usage: 'Available warehouse stock',
  },
  {
    name: 'Reserved',
    token: '--ds-meter-reserved',
    hex: '#6C5B8E',
    usage: 'Allocated to open sales orders',
  },
  {
    name: 'Reorder Soon',
    token: '--ds-meter-low',
    hex: '#D8A83A',
    usage: 'Below target reorder level',
  },
];

const RADII = [
  { label: 'Controls', value: '12px', className: 'ds-radius-box--12' },
  { label: 'Action Cards', value: '16px', className: 'ds-radius-box--16' },
  { label: 'ERP Cards', value: '20px', className: 'ds-radius-box--20' },
  { label: 'Bento Tiles', value: '24px', className: 'ds-radius-box--24' },
  { label: 'Hero Cutout', value: '26px', className: 'ds-radius-box--26' },
  { label: 'Status Pills', value: '999px', className: 'ds-radius-box--pill' },
];

const SAMPLE_ORDERS: SampleOrder[] = [
  {
    id: 'SO-1042',
    sku: 'SKU-402',
    product: 'Trade Case · Standard Pack',
    cases: 24,
    value: '£1,248.00',
    status: 'Confirmed',
  },
  {
    id: 'SO-1043',
    sku: 'SKU-118',
    product: 'Bulk Carton · 12-Unit',
    cases: 8,
    value: '£672.00',
    status: 'Draft',
  },
  {
    id: 'SO-1044',
    sku: 'SKU-209',
    product: 'Retail Sleeve · Mixed Variant',
    cases: 16,
    value: '£912.00',
    status: 'Picked',
  },
  {
    id: 'SO-1045',
    sku: 'SKU-402',
    product: 'Trade Case · Standard Pack',
    cases: 30,
    value: '£1,560.00',
    status: 'Dispatched',
  },
];

const STATUS_FILTERS: Array<'All' | OrderStatus> = [
  'All',
  'Draft',
  'Confirmed',
  'Picked',
  'Dispatched',
];

const STATUS_CLASS: Record<OrderStatus, string> = {
  Draft: 'ds-pill--draft',
  Confirmed: 'ds-pill--confirmed',
  Picked: 'ds-pill--picked',
  Dispatched: 'ds-pill--dispatched',
};

const NAV_ITEMS = [
  { href: '#colours', label: 'Colours' },
  { href: '#typography', label: 'Typography' },
  { href: '#shape', label: 'Shape' },
  { href: '#controls', label: 'Controls' },
  { href: '#erp', label: 'ERP' },
  { href: '#keshu', label: 'Keshu AI' },
];

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function DesignSystemPage(_props: DesignSystemPageProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [ssoLoading, setSsoLoading] = useState(false);
  const [qty, setQty] = useState(24);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [aiMode, setAiMode] = useState<'update' | 'delete'>('update');
  const [aiState, setAiState] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy(hex: string) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(hex);
      }
    } catch {
      // Clipboard may be unavailable on non-HTTPS previews; still show feedback.
    }
    setCopiedHex(hex);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopiedHex(null), 1400);
  }

  const normalizedQuery = search.trim().toLowerCase();
  const filteredOrders = SAMPLE_ORDERS.filter((order) => {
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    const matchesSearch =
      !normalizedQuery ||
      order.id.toLowerCase().includes(normalizedQuery) ||
      order.sku.toLowerCase().includes(normalizedQuery) ||
      order.product.toLowerCase().includes(normalizedQuery);
    return matchesStatus && matchesSearch;
  });

  function renderSwatchGroup(title: string, swatches: Swatch[]) {
    return (
      <div className="ds-group">
        <h3 className="ds-group__title">{title}</h3>
        <div className="ds-swatch-grid">
          {swatches.map((swatch) => {
            const isCopied = copiedHex === swatch.hex;
            return (
              <button
                key={swatch.hex}
                type="button"
                className="ds-swatch"
                onClick={() => handleCopy(swatch.hex)}
                aria-label={\`Copy \${swatch.name} hex \${swatch.hex}\`}
              >
                <span
                  className={\`ds-swatch__chip\${swatch.lightSurface ? ' ds-swatch__chip--bordered' : ''}\`}
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="ds-swatch__meta">
                  <span className="ds-swatch__name">{swatch.name}</span>
                  <span className="ds-swatch__hex ds-num">
                    {isCopied ? 'Copied' : swatch.hex}
                  </span>
                  <span className="ds-swatch__token">{swatch.token}</span>
                  <span className="ds-swatch__usage">{swatch.usage}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <SiteChrome>
      <div className="ds-page">
        {/* Intro */}
        <section className="ds-hero" aria-labelledby="ds-title">
          <div className="container">
            <div className="ds-hero__head">
              <span className="ds-eyebrow">Design System · UI Guidelines</span>
              <h1 id="ds-title" className="ds-title">
                Punyalan UI Foundations
              </h1>
              <p className="ds-lead">
                Matte dark purple, charcoal, and snow paired with soft pastels—built for
                Catalogues, Sales Orders, Live Inventory, and approval-gated Keshu AI.
              </p>
            </div>

            <div className="ds-split-grid">
              <article className="ds-split-card ds-split-card--public">
                <span className="ds-split-card__badge">Public Pages</span>
                <h2 className="ds-split-card__title">Aesthetic &amp; Editorial</h2>
                <p className="ds-split-card__copy">
                  Deep purple and charcoal brand anchors paired with full matte pastel
                  bento cards. Flat surfaces, hairline edges, zero glow shadows.
                </p>
                <div className="ds-dot-row" aria-hidden="true">
                  <span style={{ backgroundColor: '#F6DD8B' }} />
                  <span style={{ backgroundColor: '#E4D9F0' }} />
                  <span style={{ backgroundColor: '#CFE0EC' }} />
                  <span style={{ backgroundColor: '#CBE4D5' }} />
                </div>
              </article>

              <article className="ds-split-card ds-split-card--erp">
                <span className="ds-split-card__badge ds-split-card__badge--light">
                  ERP Dashboard
                </span>
                <h2 className="ds-split-card__title">Minimal &amp; Scannable</h2>
                <p className="ds-split-card__copy">
                  Light snow canvas, pure white cards, and crisp charcoal ink. Pastels
                  appear strictly as calm accents on KPI tags, pills, and stock meters.
                </p>
                <div className="ds-mini-tags" aria-hidden="true">
                  <span className="ds-pill ds-pill--butter">Catalogues</span>
                  <span className="ds-pill ds-pill--lavender">Orders</span>
                  <span className="ds-pill ds-pill--slate">Inventory</span>
                  <span className="ds-pill ds-pill--sage">Approved</span>
                </div>
              </article>
            </div>

            <div className="ds-logo-row" aria-label="Brand mark pairing">
              <div className="ds-logo-stage ds-logo-stage--light">
                <BrandLogo height="30px" alt="Punyalan Ltd" />
                <span className="ds-logo-stage__label">Snow / White · Charcoal Mark</span>
              </div>
              <div className="ds-logo-stage ds-logo-stage--dark">
                <BrandLogo height="30px" alt="Punyalan Ltd" />
                <span className="ds-logo-stage__label">Dark Purple · White Mark</span>
              </div>
            </div>
          </div>
        </section>

        {/* Sticky Section Jump Bar */}
        <nav className="ds-nav" aria-label="Design system sections">
          <div className="container ds-nav__inner">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="ds-nav__link">
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="container ds-body">
          {/* 1. Colours */}
          <section id="colours" className="ds-section" aria-labelledby="ds-colours-title">
            <div className="ds-section__head">
              <span className="ds-eyebrow">01 · Palette</span>
              <h2 id="ds-colours-title" className="ds-section__title">
                Colours &amp; Tokens
              </h2>
              <p className="ds-section__sub">
                Tap any swatch to copy its hex value. Single light canvas across the app
                with intentional matte dark surfaces.
              </p>
            </div>

            {renderSwatchGroup('Brand Anchors & Neutrals', BRAND_SWATCHES)}
            {renderSwatchGroup('Matte Pastel Accents', PASTEL_SWATCHES)}
            {renderSwatchGroup('Stock Meter Series', METER_SWATCHES)}
          </section>

          {/* 2. Typography */}
          <section
            id="typography"
            className="ds-section"
            aria-labelledby="ds-type-title"
          >
            <div className="ds-section__head">
              <span className="ds-eyebrow">02 · Type</span>
              <h2 id="ds-type-title" className="ds-section__title">
                Typography Scale
              </h2>
              <p className="ds-section__sub">
                Geometric sans-serif (Inter / system fallback). Enable{' '}
                <code>tabular-nums</code> on SKUs, quantities, and GBP amounts.
              </p>
            </div>

            <div className="ds-panel">
              <div className="ds-type-row">
                <span className="ds-type-meta">Display · 600 · -0.03em</span>
                <span className="ds-type-display">Right stock. Ready orders.</span>
              </div>
              <div className="ds-type-row">
                <span className="ds-type-meta">Heading · 600 · -0.02em</span>
                <span className="ds-type-h2">Four tools. One flow.</span>
              </div>
              <div className="ds-type-row">
                <span className="ds-type-meta">Card Title · 600 · 18px</span>
                <span className="ds-type-h3">Sales Orders &amp; Live Inventory</span>
              </div>
              <div className="ds-type-row">
                <span className="ds-type-meta">Body · 400 · 15px / 1.5</span>
                <span className="ds-type-body">
                  Every create, update, and delete requested via Keshu AI pauses on a
                  confirmation card before saving.
                </span>
              </div>
              <div className="ds-type-row">
                <span className="ds-type-meta">Eyebrow · 600 · 11px</span>
                <span className="ds-eyebrow">Punyalan Ltd · UK · GBP</span>
              </div>
              <div className="ds-type-row ds-type-row--last">
                <span className="ds-type-meta">Tabular · SKUs &amp; GBP</span>
                <span className="ds-type-tabular ds-num">
                  SKU-402 &nbsp;·&nbsp; 24 cases &nbsp;·&nbsp; £1,248.00
                </span>
              </div>
            </div>
          </section>

          {/* 3. Shape & Elevation */}
          <section id="shape" className="ds-section" aria-labelledby="ds-shape-title">
            <div className="ds-section__head">
              <span className="ds-eyebrow">03 · Geometry</span>
              <h2 id="ds-shape-title" className="ds-section__title">
                Shape, Spacing &amp; Elevation
              </h2>
              <p className="ds-section__sub">
                4px base spacing grid. Surfaces separate with tone shifts and 1px
                hairlines (<code>rgba(30, 31, 33, 0.08)</code>)—never heavy drop
                shadows or neon glows.
              </p>
            </div>

            <div className="ds-radius-grid">
              {RADII.map((item) => (
                <div key={item.label} className="ds-radius-card">
                  <div className={\`ds-radius-box \${item.className}\`} aria-hidden="true" />
                  <span className="ds-radius-card__label">{item.label}</span>
                  <span className="ds-radius-card__val ds-num">{item.value}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Controls & Actions */}
          <section
            id="controls"
            className="ds-section"
            aria-labelledby="ds-controls-title"
          >
            <div className="ds-section__head">
              <span className="ds-eyebrow">04 · Controls</span>
              <h2 id="ds-controls-title" className="ds-section__title">
                Buttons, SSO &amp; Inputs
              </h2>
              <p className="ds-section__sub">
                Minimum 44px touch target across controls; 48px for primary actions and
                Google Sign-In.
              </p>
            </div>

            <div className="ds-two-col">
              <div className="ds-panel ds-stack">
                <h3 className="ds-group__title">Action Hierarchy</h3>
                <div className="ds-btn-row">
                  <button type="button" className="ds-btn ds-btn--primary">
                    Save Order
                  </button>
                  <button type="button" className="ds-btn ds-btn--secondary">
                    Cancel
                  </button>
                  <button type="button" className="ds-btn ds-btn--ghost">
                    Reset Filters
                  </button>
                  <button type="button" className="ds-btn ds-btn--danger">
                    Confirm Delete
                  </button>
                </div>

                <div className="ds-divider" />

                <h3 className="ds-group__title">Google Auth Button Spec</h3>
                <div className="ds-sso-row">
                  <button
                    type="button"
                    className="ds-btn-google"
                    disabled={ssoLoading}
                    onClick={() => setSsoLoading((v) => !v)}
                  >
                    <GoogleMark />
                    <span>{ssoLoading ? 'Signing in…' : 'Continue with Google'}</span>
                  </button>
                  <button
                    type="button"
                    className="ds-btn ds-btn--ghost ds-btn--sm"
                    onClick={() => setSsoLoading((v) => !v)}
                  >
                    {ssoLoading ? 'Reset state' : 'Preview loading'}
                  </button>
                </div>
                <p className="ds-helper">
                  Invite-only internal access. Full-color G mark on crisp white with
                  hairline border.
                </p>
              </div>

              <div className="ds-panel ds-stack">
                <h3 className="ds-group__title">Form Inputs</h3>
                <div className="ds-field">
                  <label htmlFor="ds-sku-input" className="ds-label">
                    SKU or Product Search
                  </label>
                  <input
                    id="ds-sku-input"
                    type="search"
                    className="ds-input"
                    placeholder="e.g. SKU-402 or SO-1042"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="ds-field-pair">
                  <div className="ds-field">
                    <label htmlFor="ds-pack-select" className="ds-label">
                      Order Stage
                    </label>
                    <select
                      id="ds-pack-select"
                      className="ds-input"
                      value={statusFilter}
                      onChange={(e) =>
                        setStatusFilter(e.target.value as 'All' | OrderStatus)
                      }
                    >
                      {STATUS_FILTERS.map((stage) => (
                        <option key={stage} value={stage}>
                          {stage === 'All' ? 'All stages' : stage}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="ds-field">
                    <span className="ds-label">Case Quantity</span>
                    <div className="ds-stepper" role="group" aria-label="Case quantity">
                      <button
                        type="button"
                        className="ds-stepper__btn"
                        aria-label="Decrease quantity"
                        onClick={() => setQty((n) => Math.max(1, n - 1))}
                      >
                        −
                      </button>
                      <span className="ds-stepper__val ds-num">{qty}</span>
                      <button
                        type="button"
                        className="ds-stepper__btn"
                        aria-label="Increase quantity"
                        onClick={() => setQty((n) => n + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="ds-banner ds-banner--error" role="alert">
                  Inline error example: Quantity exceeds available unreserved stock.
                </div>
              </div>
            </div>
          </section>

          {/* 5. Minimal ERP Components */}
          <section id="erp" className="ds-section" aria-labelledby="ds-erp-title">
            <div className="ds-section__head">
              <span className="ds-eyebrow">05 · ERP Patterns</span>
              <h2 id="ds-erp-title" className="ds-section__title">
                KPI Tiles, Pills &amp; Order List
              </h2>
              <p className="ds-section__sub">
                White cards and charcoal text for daily work—pastels stay subtle on
                accents, status pills, and bars. Search and filter above sync live with
                the list below.
              </p>
            </div>

            <div className="ds-kpi-grid">
              <article className="ds-kpi">
                <div className="ds-kpi__top">
                  <span className="ds-kpi__label">Active SKUs</span>
                  <span className="ds-pill ds-pill--butter">Catalogue</span>
                </div>
                <span className="ds-kpi__value ds-num">148</span>
                <span className="ds-kpi__meta">12 updated this week</span>
              </article>

              <article className="ds-kpi">
                <div className="ds-kpi__top">
                  <span className="ds-kpi__label">Open Orders</span>
                  <span className="ds-pill ds-pill--lavender">Sales</span>
                </div>
                <span className="ds-kpi__value ds-num">19</span>
                <span className="ds-kpi__meta">6 awaiting dispatch</span>
              </article>

              <article className="ds-kpi">
                <div className="ds-kpi__top">
                  <span className="ds-kpi__label">Low Stock Lines</span>
                  <span className="ds-pill ds-pill--slate">Inventory</span>
                </div>
                <span className="ds-kpi__value ds-num">5</span>
                <div className="ds-meter" aria-hidden="true">
                  <span className="ds-meter__seg--hand" />
                  <span className="ds-meter__seg--reserved" />
                  <span className="ds-meter__seg--low" />
                </div>
                <div className="ds-meter-legend">
                  <span>
                    <i style={{ backgroundColor: '#5B9A82' }} />
                    On hand 58%
                  </span>
                  <span>
                    <i style={{ backgroundColor: '#6C5B8E' }} />
                    Reserved 28%
                  </span>
                  <span>
                    <i style={{ backgroundColor: '#D8A83A' }} />
                    Low 14%
                  </span>
                </div>
              </article>
            </div>

            <div className="ds-panel ds-table-card">
              <div className="ds-filter-bar" role="tablist" aria-label="Filter by stage">
                {STATUS_FILTERS.map((stage) => {
                  const active = statusFilter === stage;
                  return (
                    <button
                      key={stage}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={\`ds-chip\${active ? ' ds-chip--active' : ''}\`}
                      onClick={() => setStatusFilter(stage)}
                    >
                      {stage}
                    </button>
                  );
                })}
              </div>

              {filteredOrders.length === 0 ? (
                <div className="ds-empty">No matching orders for “{search}”.</div>
              ) : (
                <div className="ds-table-wrap">
                  <table className="ds-table">
                    <thead>
                      <tr>
                        <th>Order</th>
                        <th>SKU</th>
                        <th>Item</th>
                        <th className="ds-align-right">Cases</th>
                        <th className="ds-align-right">Value</th>
                        <th>Stage</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.map((row) => (
                        <tr key={row.id}>
                          <td className="ds-cell-strong ds-num" data-label="Order">
                            {row.id}
                          </td>
                          <td className="ds-num" data-label="SKU">
                            {row.sku}
                          </td>
                          <td data-label="Item">{row.product}</td>
                          <td className="ds-align-right ds-num" data-label="Cases">
                            {row.cases}
                          </td>
                          <td className="ds-align-right ds-num" data-label="Value">
                            {row.value}
                          </td>
                          <td data-label="Stage">
                            <span className={\`ds-pill \${STATUS_CLASS[row.status]}\`}>
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>

          {/* 6. Keshu AI Approval Pattern */}
          <section id="keshu" className="ds-section" aria-labelledby="ds-keshu-title">
            <div className="ds-section__head">
              <span className="ds-eyebrow">06 · Keshu AI</span>
              <h2 id="ds-keshu-title" className="ds-section__title">
                Role-Scoped CRUD &amp; Approval Card
              </h2>
              <p className="ds-section__sub">
                Reads return immediately within the user’s role. Every create, update,
                and delete pauses on a diff card until approved.
              </p>
            </div>

            <div className="ds-keshu-wrap">
              <div className="ds-panel ds-stack">
                <span className="ds-pill ds-pill--slate">Read · Instant</span>
                <p className="ds-type-body">
                  “How many unreserved cases of SKU-402 are left?”
                </p>
                <div className="ds-read-reply ds-num">
                  <strong>64 cases free</strong> (96 on hand · 32 reserved on open
                  orders)
                </div>

                <div className="ds-divider" />

                <h3 className="ds-group__title">Preview Write Gate</h3>
                <div className="ds-chip-row">
                  <button
                    type="button"
                    className={\`ds-chip\${aiMode === 'update' ? ' ds-chip--active' : ''}\`}
                    onClick={() => {
                      setAiMode('update');
                      setAiState('pending');
                    }}
                  >
                    Update Order
                  </button>
                  <button
                    type="button"
                    className={\`ds-chip\${aiMode === 'delete' ? ' ds-chip--active' : ''}\`}
                    onClick={() => {
                      setAiMode('delete');
                      setAiState('pending');
                    }}
                  >
                    Delete Draft
                  </button>
                </div>
              </div>

              <article
                className="ds-action-card"
                aria-label="Keshu AI approval card preview"
              >
                <div className="ds-action-card__top">
                  <span
                    className={\`ds-pill \${
                      aiState === 'approved'
                        ? 'ds-pill--sage'
                        : aiState === 'rejected'
                          ? 'ds-pill--rose'
                          : aiMode === 'delete'
                            ? 'ds-pill--rose'
                            : 'ds-pill--butter'
                    }\`}
                  >
                    {aiState === 'approved'
                      ? 'Approved'
                      : aiState === 'rejected'
                        ? 'Rejected'
                        : aiMode === 'delete'
                          ? 'Delete · Approval Required'
                          : 'Update · Approval Required'}
                  </span>
                  <span className="ds-action-card__scope">Role-scoped</span>
                </div>

                <h3 className="ds-action-card__title">
                  {aiMode === 'delete'
                    ? 'Remove draft order SO-1043'
                    : 'Update case count on SO-1042'}
                </h3>

                <dl className="ds-diff-list">
                  <div className="ds-diff-row">
                    <dt>Target</dt>
                    <dd className="ds-num">
                      {aiMode === 'delete' ? 'SO-1043 · SKU-118' : 'SO-1042 · SKU-402'}
                    </dd>
                  </div>
                  <div className="ds-diff-row">
                    <dt>{aiMode === 'delete' ? 'Action' : 'Before → After'}</dt>
                    <dd className="ds-num">
                      {aiMode === 'delete'
                        ? 'Permanent delete (Draft only)'
                        : '20 cases → 24 cases'}
                    </dd>
                  </div>
                  <div className="ds-diff-row">
                    <dt>Stock Impact</dt>
                    <dd className="ds-num">
                      {aiMode === 'delete' ? 'No reservation change' : '+4 reserved'}
                    </dd>
                  </div>
                </dl>

                <div className="ds-action-card__footer" role="status">
                  {aiState === 'pending' ? (
                    <>
                      <button
                        type="button"
                        className={\`ds-btn \${
                          aiMode === 'delete' ? 'ds-btn--danger' : 'ds-btn--primary'
                        }\`}
                        onClick={() => setAiState('approved')}
                      >
                        {aiMode === 'delete' ? 'Approve Delete' : 'Approve Update'}
                      </button>
                      <button
                        type="button"
                        className="ds-btn ds-btn--secondary"
                        onClick={() => setAiState('rejected')}
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="ds-action-status">
                        {aiState === 'approved'
                          ? 'Preview confirmed — ready to commit.'
                          : 'Cancelled — record left unchanged.'}
                      </span>
                      <button
                        type="button"
                        className="ds-btn ds-btn--ghost ds-btn--sm"
                        onClick={() => setAiState('pending')}
                      >
                        Reset
                      </button>
                    </>
                  )}
                </div>
              </article>
            </div>
          </section>
        </div>
      </div>
    </SiteChrome>
  );
}
