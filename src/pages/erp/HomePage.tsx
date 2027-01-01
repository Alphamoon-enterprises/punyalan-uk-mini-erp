// src/pages/erp/HomePage.tsx
import { useState, type MouseEvent } from 'react';
import { ErpShell } from '../../components/ErpShell';
import { IconPlus, IconSparkle } from '../../components/ErpIcons';
import { useErp } from '../../data/erpStore';
import {
  ORDER_STATUS_PILL,
  STOCK_STATUS_PILL,
  computeFree,
  navigateTo,
} from '../../data/erpData';

export interface ErpPageProps {
  onNavigate?: (route: string) => void;
}

export function HomePage({ onNavigate }: ErpPageProps) {
  const {
    activeUser,
    products,
    orders,
    keshuQueue,
    preferences,
    pendingCount,
    decideKeshuAction,
  } = useErp();

  const [banner, setBanner] = useState('');

  const openOrders = orders.filter((o) => o.status !== 'Dispatched');
  const attentionProducts = products.filter((p) => p.stockTone !== 'in');
  const pendingItems = keshuQueue.filter((item) => item.status === 'pending');

  const totalOnHand = products.reduce((sum, p) => sum + p.onHand, 0);
  const totalReserved = products.reduce((sum, p) => sum + p.reserved, 0);
  const totalLowUnits = attentionProducts.reduce(
    (sum, p) => sum + computeFree(p.onHand, p.reserved),
    0
  );
  const denom = Math.max(1, totalOnHand + totalLowUnits);
  const handPct = Math.round((Math.max(0, totalOnHand - totalReserved) / denom) * 100);
  const reservedPct = Math.round((totalReserved / denom) * 100);
  const lowPct = Math.max(4, 100 - handPct - reservedPct);

  function go(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (onNavigate) {
      event.preventDefault();
      navigateTo(href, onNavigate);
    }
  }

  return (
    <ErpShell
      active="home"
      title={'Welcome back, ' + activeUser.name.split(' ')[0]}
      subtitle="Punyalan Ltd · UK · GBP operations overview"
      onNavigate={onNavigate}
      headerAction={
        <a
          href="#/orders"
          onClick={(e) => go(e, '#/orders')}
          className="erp-btn erp-btn--primary erp-btn--sm"
        >
          <IconPlus size={14} />
          <span>New Order</span>
        </a>
      }
    >
      {banner ? (
        <div className="erp-banner erp-banner--sage" role="status">
          {banner}
        </div>
      ) : null}

      <section className="erp-kpi-grid" aria-label="Key metrics">
        <article className="erp-kpi">
          <div className="erp-kpi__top">
            <span className="erp-kpi__label">Active SKUs</span>
            <span className="erp-pill erp-pill--butter">Catalogue</span>
          </div>
          <span className="erp-kpi__val erp-num">{products.length}</span>
          <span className="erp-kpi__meta">
            {products.filter((p) => p.stockTone === 'in').length + ' healthy stock lines'}
          </span>
        </article>

        <article className="erp-kpi">
          <div className="erp-kpi__top">
            <span className="erp-kpi__label">Open Orders</span>
            <span className="erp-pill erp-pill--lavender">Sales</span>
          </div>
          <span className="erp-kpi__val erp-num">{openOrders.length}</span>
          <span className="erp-kpi__meta">
            {orders.filter((o) => o.status === 'Draft').length + ' drafts awaiting confirm'}
          </span>
        </article>

        <article className="erp-kpi">
          <div className="erp-kpi__top">
            <span className="erp-kpi__label">Low / Out Lines</span>
            <span className="erp-pill erp-pill--slate">Inventory</span>
          </div>
          <span className="erp-kpi__val erp-num">{attentionProducts.length}</span>
          <div className="erp-meter" aria-hidden="true">
            <span className="erp-meter__hand" style={{ width: handPct + '%' }} />
            <span className="erp-meter__reserved" style={{ width: reservedPct + '%' }} />
            <span className="erp-meter__low" style={{ width: lowPct + '%' }} />
          </div>
        </article>

        <article className="erp-kpi">
          <div className="erp-kpi__top">
            <span className="erp-kpi__label">Pending Approvals</span>
            <span className={'erp-pill ' + (pendingCount > 0 ? 'erp-pill--butter' : 'erp-pill--sage')}>
              Keshu AI
            </span>
          </div>
          <span className="erp-kpi__val erp-num">{pendingCount}</span>
          <span className="erp-kpi__meta">
            {pendingCount > 0 ? 'Waiting for review' : 'All clear'}
          </span>
        </article>
      </section>

      <div className="erp-split-2">
        <section className="erp-card erp-card--flush" aria-labelledby="home-orders-title">
          <div className="erp-card__head" style={{ padding: '18px 20px 12px' }}>
            <div>
              <h2 id="home-orders-title" className="erp-card__title">
                Recent Sales Orders
              </h2>
              <p className="erp-card__sub">Draft through Dispatched</p>
            </div>
            <a
              href="#/orders"
              onClick={(e) => go(e, '#/orders')}
              className="erp-section-link"
            >
              View all →
            </a>
          </div>

          <div className="erp-table-wrap">
            <table className={'erp-table' + (preferences.compactRows ? ' erp-table--compact' : '')}>
              <thead>
                <tr>
                  <th>Order</th>
                  <th>SKU</th>
                  <th className="erp-align-right">Cases</th>
                  <th className="erp-align-right">Value</th>
                  <th>Stage</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((order) => (
                  <tr
                    key={order.id}
                    className="erp-table__row-click"
                    onClick={() => navigateTo('#/orders', onNavigate)}
                  >
                    <td className="erp-strong erp-num" data-label="Order">
                      {order.id}
                    </td>
                    <td className="erp-num" data-label="SKU">
                      {order.sku}
                    </td>
                    <td className="erp-align-right erp-num" data-label="Cases">
                      {order.cases}
                    </td>
                    <td className="erp-align-right erp-num" data-label="Value">
                      {order.value}
                    </td>
                    <td data-label="Stage">
                      <span className={'erp-pill ' + ORDER_STATUS_PILL[order.status]}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <section className="erp-card" aria-labelledby="home-stock-title">
            <div className="erp-card__head">
              <div>
                <h2 id="home-stock-title" className="erp-card__title">
                  Stock Watchlist
                </h2>
                <p className="erp-card__sub">
                  {preferences.lowStockAlerts
                    ? 'Low-stock alerts enabled'
                    : 'Alerts muted in Profile'}
                </p>
              </div>
              <a
                href="#/inventory"
                onClick={(e) => go(e, '#/inventory')}
                className="erp-section-link"
              >
                Adjust →
              </a>
            </div>

            {attentionProducts.length === 0 ? (
              <div className="erp-empty">Every SKU is comfortably stocked.</div>
            ) : (
              <div className="erp-list">
                {attentionProducts.map((item) => (
                  <div key={item.sku} className="erp-list-row">
                    <div className="erp-list-row__copy">
                      <span className="erp-list-row__title">
                        {item.sku + ' · ' + item.name}
                      </span>
                      <span className="erp-list-row__sub erp-num">
                        {item.available + ' · Reorder at ' + String(item.reorderLevel)}
                      </span>
                    </div>
                    <span className={'erp-pill ' + STOCK_STATUS_PILL[item.stockTone]}>
                      {item.stockLabel}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="erp-card" aria-labelledby="home-keshu-title">
            <div className="erp-card__head">
              <h2
                id="home-keshu-title"
                className="erp-card__title"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}
              >
                <IconSparkle size={15} />
                Keshu AI Queue
              </h2>
              <a
                href="#/keshu"
                onClick={(e) => go(e, '#/keshu')}
                className="erp-section-link"
              >
                Open →
              </a>
            </div>

            {pendingItems.length === 0 ? (
              <div className="erp-empty">No actions waiting for approval.</div>
            ) : (
              pendingItems.slice(0, 2).map((item) => (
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
                        ? 'Delete'
                        : item.kind === 'create'
                          ? 'Create'
                          : 'Update'}
                    </span>
                    <span className="erp-action-card__meta erp-num">{item.target}</span>
                  </div>
                  <h3 className="erp-action-card__title">{item.title}</h3>
                  <div className="erp-action-card__foot">
                    <button
                      type="button"
                      className={
                        'erp-btn erp-btn--sm ' +
                        (item.kind === 'delete' ? 'erp-btn--danger' : 'erp-btn--primary')
                      }
                      onClick={() => setBanner(decideKeshuAction(item.id, 'approved'))}
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      className="erp-btn erp-btn--secondary erp-btn--sm"
                      onClick={() => setBanner(decideKeshuAction(item.id, 'rejected'))}
                    >
                      Reject
                    </button>
                  </div>
                </article>
              ))
            )}
          </section>
        </div>
      </div>
    </ErpShell>
  );
}
