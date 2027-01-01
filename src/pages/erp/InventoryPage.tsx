// src/pages/erp/InventoryPage.tsx
import { useState, type FormEvent } from 'react';
import { ErpShell } from '../../components/ErpShell';
import { IconClose, IconSearch } from '../../components/ErpIcons';
import { useErp } from '../../data/erpStore';
import { STOCK_STATUS_PILL, computeFree, type ProductRecord, type StockTone } from '../../data/erpData';

export interface InventoryPageProps {
  onNavigate?: (route: string) => void;
}

const FILTERS: Array<{ value: 'all' | StockTone; label: string }> = [
  { value: 'all', label: 'All lines' },
  { value: 'in', label: 'Healthy' },
  { value: 'low', label: 'Reorder soon' },
  { value: 'out', label: 'Out of stock' },
];

export function InventoryPage({ onNavigate }: InventoryPageProps) {
  const { products, stockMovements, preferences, adjustStock } = useErp();

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | StockTone>('all');
  const [editing, setEditing] = useState<ProductRecord | null>(null);
  const [deltaStr, setDeltaStr] = useState('12');
  const [reason, setReason] = useState('Warehouse restock');
  const [reorderStr, setReorderStr] = useState('15');
  const [feedback, setFeedback] = useState('');

  const totalOnHand = products.reduce((sum, p) => sum + p.onHand, 0);
  const totalReserved = products.reduce((sum, p) => sum + p.reserved, 0);
  const totalFree = products.reduce((sum, p) => sum + computeFree(p.onHand, p.reserved), 0);
  const lowCount = products.filter((p) => p.stockTone !== 'in').length;

  const mixDenom = Math.max(1, totalOnHand);
  const handPct = Math.round((totalFree / mixDenom) * 100);
  const reservedPct = Math.round((totalReserved / mixDenom) * 100);
  const lowPct = Math.max(0, 100 - handPct - reservedPct);

  const q = query.trim().toLowerCase();
  const filtered = products.filter((item) => {
    const matchesTone = filter === 'all' || item.stockTone === filter;
    const matchesQuery =
      !q ||
      item.sku.toLowerCase().includes(q) ||
      item.name.toLowerCase().includes(q);
    return matchesTone && matchesQuery;
  });

  function openAdjust(item: ProductRecord) {
    setEditing(item);
    setDeltaStr('12');
    setReason('Warehouse restock');
    setReorderStr(String(item.reorderLevel));
  }

  function handleApply(event: FormEvent) {
    event.preventDefault();
    if (!editing) return;
    const delta = parseInt(deltaStr, 10);
    const reorder = parseInt(reorderStr, 10);
    const safeDelta = Number.isFinite(delta) ? delta : 0;
    const safeReorder = Number.isFinite(reorder) ? reorder : editing.reorderLevel;
    adjustStock(editing.sku, safeDelta, reason, safeReorder);
    setFeedback(
      'Adjusted ' +
        editing.sku +
        (safeDelta >= 0 ? ' (+' + String(safeDelta) + ')' : ' (' + String(safeDelta) + ')') +
        '.'
    );
    setEditing(null);
  }

  return (
    <ErpShell
      active="inventory"
      title="Live Inventory"
      subtitle="On hand, reserved, and free stock across SKUs"
      onNavigate={onNavigate}
    >
      {feedback ? (
        <div className="erp-banner erp-banner--sage" role="status">
          {feedback}
        </div>
      ) : null}

      <section className="erp-kpi-grid--3 erp-kpi-grid" aria-label="Inventory summary">
        <article className="erp-kpi">
          <div className="erp-kpi__top">
            <span className="erp-kpi__label">Total On Hand</span>
            <span className="erp-pill erp-pill--sage">Warehouse</span>
          </div>
          <span className="erp-kpi__val erp-num">{totalOnHand}</span>
          <span className="erp-kpi__meta erp-num">{String(totalFree) + ' cases free to promise'}</span>
        </article>

        <article className="erp-kpi">
          <div className="erp-kpi__top">
            <span className="erp-kpi__label">Reserved on Orders</span>
            <span className="erp-pill erp-pill--lavender">Allocated</span>
          </div>
          <span className="erp-kpi__val erp-num">{totalReserved}</span>
          <span className="erp-kpi__meta">Locked to Confirmed / Picked</span>
        </article>

        <article className="erp-kpi">
          <div className="erp-kpi__top">
            <span className="erp-kpi__label">Attention Lines</span>
            <span className="erp-pill erp-pill--butter">Reorder</span>
          </div>
          <span className="erp-kpi__val erp-num">{lowCount}</span>
          <div className="erp-meter" aria-hidden="true">
            <span className="erp-meter__hand" style={{ width: handPct + '%' }} />
            <span className="erp-meter__reserved" style={{ width: reservedPct + '%' }} />
            <span className="erp-meter__low" style={{ width: lowPct + '%' }} />
          </div>
          <div className="erp-meter-legend">
            <span><i style={{ backgroundColor: '#5B9A82' }} />{'Free ' + String(handPct) + '%'}</span>
            <span><i style={{ backgroundColor: '#6C5B8E' }} />{'Reserved ' + String(reservedPct) + '%'}</span>
          </div>
        </article>
      </section>

      <div className="erp-toolbar">
        <div className="erp-toolbar__left">
          <div className="erp-search">
            <span className="erp-search__icon">
              <IconSearch size={16} />
            </span>
            <input
              type="search"
              className="erp-input"
              placeholder="Search SKU or product"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search inventory SKUs"
            />
          </div>

          <div className="erp-chips" role="tablist" aria-label="Filter stock levels">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={filter === f.value}
                className={'erp-chip' + (filter === f.value ? ' erp-chip--active' : '')}
                onClick={() => setFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="erp-card erp-card--flush">
        {filtered.length === 0 ? (
          <div className="erp-empty">No inventory lines match this filter.</div>
        ) : (
          <div className="erp-table-wrap">
            <table className={'erp-table' + (preferences.compactRows ? ' erp-table--compact' : '')}>
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Product</th>
                  <th className="erp-align-right">On Hand</th>
                  <th className="erp-align-right">Reserved</th>
                  <th className="erp-align-right">Free</th>
                  <th className="erp-align-right">Reorder</th>
                  <th>Status</th>
                  <th className="erp-align-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => {
                  const free = computeFree(item.onHand, item.reserved);
                  return (
                    <tr key={item.sku}>
                      <td className="erp-strong erp-num" data-label="SKU">{item.sku}</td>
                      <td data-label="Product">{item.name}</td>
                      <td className="erp-align-right erp-num" data-label="On Hand">{item.onHand}</td>
                      <td className="erp-align-right erp-num" data-label="Reserved">{item.reserved}</td>
                      <td className="erp-align-right erp-strong erp-num" data-label="Free">{free}</td>
                      <td className="erp-align-right erp-num" data-label="Reorder">{item.reorderLevel}</td>
                      <td data-label="Status">
                        <span className={'erp-pill ' + STOCK_STATUS_PILL[item.stockTone]}>
                          {item.stockLabel}
                        </span>
                      </td>
                      <td className="erp-align-right" data-label="Action">
                        <button
                          type="button"
                          className="erp-btn erp-btn--secondary erp-btn--sm"
                          onClick={() => openAdjust(item)}
                        >
                          Adjust
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="erp-card" aria-labelledby="inv-moves-title">
        <div className="erp-card__head">
          <h2 id="inv-moves-title" className="erp-card__title">Recent Stock Movements</h2>
          <span className="erp-card__sub">Session log</span>
        </div>
        <div className="erp-list">
          {stockMovements.slice(0, 6).map((mv) => (
            <div key={mv.id} className="erp-list-row">
              <div className="erp-list-row__copy">
                <span className="erp-list-row__title erp-num">
                  {mv.sku + ' · ' + mv.reason}
                </span>
                <span className="erp-list-row__sub">
                  {mv.actor + ' · ' + mv.at}
                </span>
              </div>
              <span
                className={
                  'erp-pill erp-num ' +
                  (mv.delta.startsWith('-') ? 'erp-pill--butter' : 'erp-pill--sage')
                }
              >
                {mv.delta}
              </span>
            </div>
          ))}
        </div>
      </section>

      {editing ? (
        <div
          className="erp-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={'Adjust stock for ' + editing.sku}
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditing(null);
          }}
        >
          <form className="erp-drawer" onSubmit={handleApply}>
            <div className="erp-drawer__head">
              <h2 className="erp-drawer__title erp-num">{'Adjust ' + editing.sku}</h2>
              <button
                type="button"
                className="erp-icon-btn"
                onClick={() => setEditing(null)}
                aria-label="Close adjust drawer"
              >
                <IconClose size={18} />
              </button>
            </div>

            <div className="erp-drawer__body">
              <p className="erp-card__sub">{editing.name}</p>

              <dl className="erp-meta-box">
                <div className="erp-meta-row">
                  <dt>Current On Hand</dt>
                  <dd className="erp-num">{editing.onHand}</dd>
                </div>
                <div className="erp-meta-row">
                  <dt>Reserved Floor</dt>
                  <dd className="erp-num">{editing.reserved}</dd>
                </div>
                <div className="erp-meta-row">
                  <dt>Currently Free</dt>
                  <dd className="erp-num">{computeFree(editing.onHand, editing.reserved)}</dd>
                </div>
              </dl>

              <div className="erp-field">
                <label htmlFor="inv-delta" className="erp-label">Quantity Change (+ restock / − reduce)</label>
                <input
                  id="inv-delta"
                  type="number"
                  className="erp-input erp-num"
                  value={deltaStr}
                  onChange={(e) => setDeltaStr(e.target.value)}
                />
                <span className="erp-helper">
                  On hand cannot drop below reserved units.
                </span>
              </div>

              <div className="erp-field">
                <label htmlFor="inv-reorder" className="erp-label">Reorder Threshold</label>
                <input
                  id="inv-reorder"
                  type="number"
                  min="0"
                  className="erp-input erp-num"
                  value={reorderStr}
                  onChange={(e) => setReorderStr(e.target.value)}
                />
              </div>

              <div className="erp-field">
                <label htmlFor="inv-reason" className="erp-label">Reason</label>
                <input
                  id="inv-reason"
                  type="text"
                  className="erp-input"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>
            </div>

            <div className="erp-drawer__foot">
              <button type="submit" className="erp-btn erp-btn--primary">
                Apply Adjustment
              </button>
              <button
                type="button"
                className="erp-btn erp-btn--secondary"
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </ErpShell>
  );
}
