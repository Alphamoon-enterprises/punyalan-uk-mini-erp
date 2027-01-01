// src/pages/DesignSystemPage.tsx
import { useState } from 'react';
import { BrandLogo } from '../components/BrandLogo';
import { MinimalFooter } from '../components/MinimalFooter';
import './DesignSystemPage.css';

export interface DesignSystemPageProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const SWATCHES = [
  { name: 'Purple 900 (Contrast)', token: '--color-purple-900', hex: '#241436' },
  { name: 'Purple 800 (Primary CTA)', token: '--color-purple-800', hex: '#331D4D' },
  { name: 'Purple 600 (Dark Accent)', token: '--color-purple-600', hex: '#5B3685' },
  { name: 'Purple 100 (Soft Tint)', token: '--color-purple-100', hex: '#EFEBF5' },
  { name: 'Charcoal 950', token: '--color-charcoal-950', hex: '#0E1113' },
  { name: 'Charcoal 900 (Ink)', token: '--color-charcoal-900', hex: '#16171A' },
  { name: 'Charcoal 800 (Card)', token: '--color-charcoal-800', hex: '#1E1F21' },
  { name: 'Charcoal 500 (Muted)', token: '--color-charcoal-500', hex: '#62656D' },
  { name: 'Pure White', token: '--color-white', hex: '#FFFFFF' },
  { name: 'Snow 50 (Canvas)', token: '--color-snow-50', hex: '#F9F9FC' },
  { name: 'Snow 100 (Subtle)', token: '--color-snow-100', hex: '#F2F2F7' },
  { name: 'Snow 200 (Hairline)', token: '--color-snow-200', hex: '#E7E7EE' },
];

const SAMPLE_INVOICES = [
  { id: 'INV-2027-014', customer: 'Northgate Grocers Ltd', date: '01 Jan 2027', vat: '£240.00', total: '£1,440.00', status: 'Paid', badge: 'badge-success' },
  { id: 'INV-2027-015', customer: 'Avon Kitchen Supply', date: '01 Jan 2027', vat: '£95.20', total: '£571.20', status: 'Pending', badge: 'badge-warning' },
  { id: 'INV-2026-489', customer: 'Bayside Foods UK', date: '18 Dec 2026', vat: '£164.00', total: '£984.00', status: 'Overdue', badge: 'badge-danger' },
  { id: 'DRF-2027-003', customer: 'Oakfield Cafe', date: 'Draft', vat: '£38.00', total: '£228.00', status: 'Draft', badge: 'badge-neutral' },
];

const SECTIONS = [
  { id: 'colors', label: 'Colors' },
  { id: 'type', label: 'Typography' },
  { id: 'logo', label: 'Logo' },
  { id: 'controls', label: 'Controls' },
  { id: 'feedback', label: 'Badges & Alerts' },
  { id: 'table', label: 'Data Table' },
  { id: 'bento', label: 'Bento & Cards' },
];

export function DesignSystemPage({ theme, onToggleTheme }: DesignSystemPageProps) {
  const [vatEnabled, setVatEnabled] = useState(true);
  const [includeDrafts, setIncludeDrafts] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      {/* Internal Guideline Header (separate from the logo-only public header) */}
      <header className="ds-topbar">
        <div className="container ds-topbar__inner">
          <div className="ds-topbar__left">
            <BrandLogo href="#/" height={24} />
            <span className="badge badge-purple">UI Guidelines</span>
          </div>

          <div className="ds-topbar__right">
            <a className="btn btn-ghost btn-sm" href="#/">
              ← Landing
            </a>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onToggleTheme}
            >
              {theme === 'light' ? 'Switch to Charcoal' : 'Switch to Snow'}
            </button>
          </div>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        <div className="container">
          <section className="ds-intro">
            <span className="bento-eyebrow">Reference · v1.0</span>
            <h1 className="ds-title" style={{ marginTop: 'var(--space-2)' }}>
              UI Elements &amp; Component Guideline
            </h1>
            <p className="bento-meta" style={{ maxWidth: '62ch', marginTop: 'var(--space-2)' }}>
              Shared reference for every future ERP screen. Always consume semantic CSS
              tokens from <code className="mono">theme.css</code> rather than raw hex
              values so Snow and Charcoal themes stay consistent.
            </p>

            <nav className="ds-jump-nav" aria-label="Guideline sections">
              {SECTIONS.map((s) => (
                <a key={s.id} className="ds-jump-link" href={`#${s.id}`}>
                  {s.label}
                </a>
              ))}
            </nav>
          </section>

          {/* 1. Colors */}
          <section className="ds-section" id="colors">
            <div className="ds-section__head">
              <h2 className="ds-section__title">Color Tokens</h2>
              <p className="bento-meta">Dark purple, charcoal, white, and snow primitives.</p>
            </div>

            <div className="ds-swatch-grid">
              {SWATCHES.map((swatch) => (
                <div key={swatch.token} className="ds-swatch">
                  <div
                    className="ds-swatch__color"
                    style={{ backgroundColor: `var(${swatch.token})` }}
                  />
                  <div className="ds-swatch__meta">
                    <strong>{swatch.name}</strong>
                    <span className="mono text-muted">{swatch.token}</span>
                    <span className="mono text-secondary">{swatch.hex}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Typography */}
          <section className="ds-section" id="type">
            <div className="ds-section__head">
              <h2 className="ds-section__title">Typography &amp; Numbers</h2>
              <p className="bento-meta">
                Inter for UI copy, JetBrains Mono for codes, and tabular numerals for every currency column.
              </p>
            </div>

            <div className="card">
              <div className="ds-type-row">
                <span className="mono text-muted">--text-3xl</span>
                <span style={{ fontSize: 'var(--text-3xl)', fontWeight: 600, letterSpacing: 'var(--tracking-tight)', lineHeight: 1.12 }}>
                  Every operation. One calm workspace.
                </span>
              </div>
              <div className="ds-type-row">
                <span className="mono text-muted">--text-xl</span>
                <span style={{ fontSize: 'var(--text-xl)', fontWeight: 600, letterSpacing: 'var(--tracking-snug)' }}>
                  Sales Invoices · January 2027
                </span>
              </div>
              <div className="ds-type-row">
                <span className="mono text-muted">--text-base</span>
                <span>Regular body copy stays clear and readable across tables, cards, and mobile sheets.</span>
              </div>
              <div className="ds-type-row">
                <span className="mono text-muted">.bento-eyebrow</span>
                <span className="bento-eyebrow">Section Eyebrow Label</span>
              </div>
              <div className="ds-type-row">
                <span className="mono text-muted">.tabular-nums</span>
                <span className="tabular-nums" style={{ fontWeight: 600 }}>
                  £1,440.00 · £12,850.75 · £99.00
                </span>
              </div>
            </div>
          </section>

          {/* 3. Logo Polarity Matrix */}
          <section className="ds-section" id="logo">
            <div className="ds-section__head">
              <h2 className="ds-section__title">Brand Logo Polarity (CSS Filter)</h2>
              <p className="bento-meta">
                Single transparent white WebP at <code className="mono">/assets/brand/logo-white.webp</code> auto-switches across surfaces via <code className="mono">--logo-filter</code>.
              </p>
            </div>

            <div className="ds-logo-grid">
              <div className="ds-logo-box surface-white">
                <BrandLogo height={26} />
                <span className="mono" style={{ fontSize: 'var(--text-xs)' }}>White · auto dark</span>
              </div>
              <div className="ds-logo-box surface-snow">
                <BrandLogo height={26} />
                <span className="mono" style={{ fontSize: 'var(--text-xs)' }}>Snow · auto dark</span>
              </div>
              <div className="ds-logo-box surface-contrast">
                <BrandLogo height={26} />
                <span className="mono" style={{ fontSize: 'var(--text-xs)' }}>Dark Purple · native white</span>
              </div>
              <div className="ds-logo-box surface-charcoal">
                <BrandLogo height={26} />
                <span className="mono" style={{ fontSize: 'var(--text-xs)' }}>Charcoal · native white</span>
              </div>
            </div>
          </section>

          {/* 4. Controls */}
          <section className="ds-section" id="controls">
            <div className="ds-section__head">
              <h2 className="ds-section__title">Buttons &amp; Form Controls</h2>
              <p className="bento-meta">Use one primary dark-purple action per view or card.</p>
            </div>

            <div className="ds-stack">
              <div className="card ds-stack">
                <span className="bento-eyebrow">Buttons</span>
                <div className="ds-row">
                  <button type="button" className="btn btn-primary">Primary</button>
                  <button type="button" className="btn btn-secondary">Secondary</button>
                  <button type="button" className="btn btn-subtle">Subtle</button>
                  <button type="button" className="btn btn-ghost">Ghost</button>
                  <button type="button" className="btn btn-danger">Delete</button>
                  <button type="button" className="btn btn-primary" disabled>Disabled</button>
                </div>
                <div className="ds-row">
                  <button type="button" className="btn btn-primary btn-sm">Small</button>
                  <button type="button" className="btn btn-primary">Default</button>
                  <button type="button" className="btn btn-primary btn-lg">Large</button>
                </div>
              </div>

              <div className="card ds-stack">
                <span className="bento-eyebrow">Inputs, Select &amp; Toggles</span>
                <div className="ds-form-grid">
                  <div className="field">
                    <label className="label" htmlFor="ds-customer">Customer name</label>
                    <input id="ds-customer" className="input" placeholder="e.g. Northgate Grocers Ltd" />
                  </div>

                  <div className="field">
                    <label className="label" htmlFor="ds-vat-rate">UK VAT rate</label>
                    <select id="ds-vat-rate" className="select" defaultValue="20">
                      <option value="20">Standard (20%)</option>
                      <option value="5">Reduced (5%)</option>
                      <option value="0">Zero-rated (0%)</option>
                    </select>
                  </div>

                  <div className="field">
                    <label className="label" htmlFor="ds-error">Invoice reference (error state)</label>
                    <input id="ds-error" className="input input--error" defaultValue="INV-???" />
                    <span className="error-text">Use letters, numbers, and hyphens only.</span>
                  </div>

                  <div className="field">
                    <label className="label" htmlFor="ds-notes">Notes</label>
                    <textarea id="ds-notes" className="textarea" placeholder="Payment terms or delivery notes" />
                  </div>
                </div>

                <hr className="divider" />

                <div className="ds-row" style={{ gap: 'var(--space-6)' }}>
                  <label className="check-row">
                    <input
                      type="checkbox"
                      className="checkbox"
                      checked={includeDrafts}
                      onChange={(e) => setIncludeDrafts(e.target.checked)}
                    />
                    Include draft invoices
                  </label>

                  <label className="check-row">
                    <input
                      type="checkbox"
                      className="switch"
                      checked={vatEnabled}
                      onChange={(e) => setVatEnabled(e.target.checked)}
                    />
                    Apply UK VAT automatically
                  </label>
                </div>
              </div>
            </div>
          </section>

          {/* 5. Badges, Chips & Alerts */}
          <section className="ds-section" id="feedback">
            <div className="ds-section__head">
              <h2 className="ds-section__title">Badges, Chips &amp; Callouts</h2>
              <p className="bento-meta">Always pair status color with text labels for accessibility.</p>
            </div>

            <div className="ds-stack">
              <div className="card ds-row">
                <span className="badge badge-neutral">Draft</span>
                <span className="badge badge-purple">Keshu AI</span>
                <span className="badge badge-success"><span className="badge-dot" aria-hidden="true" />Paid</span>
                <span className="badge badge-warning"><span className="badge-dot" aria-hidden="true" />Pending</span>
                <span className="badge badge-danger"><span className="badge-dot" aria-hidden="true" />Overdue</span>
              </div>

              <div className="ds-stack">
                <div className="callout callout--purple">
                  <strong>Scoped draft ready</strong>
                  <span>Keshu prepared a draft within your role permissions. Nothing posts until confirmed.</span>
                </div>
                <div className="callout callout--warning">
                  <strong>VAT check needed</strong>
                  <span>Confirm whether this customer qualifies for zero-rated items before finalizing.</span>
                </div>
                <div className="callout callout--danger">
                  <strong>Action restricted</strong>
                  <span>Your current role cannot delete posted financial records.</span>
                </div>
              </div>
            </div>
          </section>

          {/* 6. Data Table */}
          <section className="ds-section" id="table">
            <div className="ds-section__head">
              <h2 className="ds-section__title">ERP Data Table</h2>
              <p className="bento-meta">Hairline rows, right-aligned tabular figures, and horizontal scroll on narrow screens.</p>
            </div>

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Reference</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th className="num">VAT</th>
                    <th className="num">Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_INVOICES.map((row) => (
                    <tr key={row.id}>
                      <td className="mono">{row.id}</td>
                      <td>{row.customer}</td>
                      <td className="text-secondary">{row.date}</td>
                      <td className="num">{row.vat}</td>
                      <td className="num" style={{ fontWeight: 600 }}>{row.total}</td>
                      <td>
                        <span className={`badge ${row.badge}`}>
                          <span className="badge-dot" aria-hidden="true" />
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 7. Bento KPI Cards, Radii & Keshu Approval Stub */}
          <section className="ds-section" id="bento">
            <div className="ds-section__head">
              <h2 className="ds-section__title">Bento Cards, Radii &amp; Keshu Action Card</h2>
              <p className="bento-meta">Consistent surface hierarchy for dashboards and approval prompts.</p>
            </div>

            <div className="ds-stack">
              <div className="bento-grid bento-kpi">
                <article className="bento-tile bento-tile--compact">
                  <span className="bento-eyebrow">White Surface</span>
                  <div className="bento-metric">£18,420</div>
                  <p className="bento-meta">Default KPI tile</p>
                </article>
                <article className="bento-tile bento-tile--compact bento-tile--snow">
                  <span className="bento-eyebrow">Snow Surface</span>
                  <div className="bento-metric">14</div>
                  <p className="bento-meta">Secondary recessed tile</p>
                </article>
                <article className="bento-tile bento-tile--compact bento-tile--contrast">
                  <span className="bento-eyebrow">Dark Purple</span>
                  <div className="bento-metric">£3,684</div>
                  <p className="bento-meta">Primary highlight tile</p>
                </article>
                <article className="bento-tile bento-tile--compact bento-tile--charcoal">
                  <span className="bento-eyebrow">Charcoal</span>
                  <div className="bento-metric">£0.00</div>
                  <p className="bento-meta">Neutral contrast tile</p>
                </article>
              </div>

              <div className="ds-radius-grid">
                <div className="ds-radius-sample" style={{ borderRadius: 'var(--radius-sm)' }}>
                  <span className="mono">--radius-sm</span>
                  <span className="text-muted">4px · Badges</span>
                </div>
                <div className="ds-radius-sample" style={{ borderRadius: 'var(--radius-md)' }}>
                  <span className="mono">--radius-md</span>
                  <span className="text-muted">8px · Inputs / Buttons</span>
                </div>
                <div className="ds-radius-sample" style={{ borderRadius: 'var(--radius-lg)' }}>
                  <span className="mono">--radius-lg</span>
                  <span className="text-muted">12px · Bento / Cards</span>
                </div>
                <div className="ds-radius-sample" style={{ borderRadius: 'var(--radius-pill)' }}>
                  <span className="mono">--radius-pill</span>
                  <span className="text-muted">9999px · Switches</span>
                </div>
              </div>

              <div className="ds-keshu-card">
                <div className="ds-row" style={{ justifyContent: 'space-between' }}>
                  <span className="badge badge-purple">Keshu AI · Approval Preview</span>
                  <span className="mono text-muted" style={{ fontSize: 'var(--text-xs)' }}>Draft only</span>
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--fg-secondary)' }}>
                  Create draft invoice for <strong style={{ color: 'var(--fg-primary)' }}>Avon Kitchen Supply</strong> totaling{' '}
                  <strong className="tabular-nums" style={{ color: 'var(--fg-primary)' }}>£571.20</strong> (includes 20% VAT).
                </p>
                <div className="ds-row">
                  <button type="button" className="btn btn-primary btn-sm">Confirm Draft</button>
                  <button type="button" className="btn btn-secondary btn-sm">Edit</button>
                  <button type="button" className="btn btn-ghost btn-sm">Cancel</button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <MinimalFooter />
    </div>
  );
}
