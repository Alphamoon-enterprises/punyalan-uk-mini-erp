import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ClipboardList,
  Database,
  LayoutDashboard,
  Plus,
  Receipt,
  Users,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import {
  CATALOG_ITEMS,
  INITIAL_CUSTOMERS,
  INITIAL_LEDGER,
  INITIAL_ORDERS,
  SalesOrderRecord,
  formatGbp,
} from '../data/erpData';
import './DashboardPage.css';

type TabKey = 'overview' | 'orders' | 'crm' | 'accounts';

export interface DashboardPageProps {
  locale: 'EN' | 'ML';
  onToggleLocale: () => void;
  onNavigate: (route: '/' | '/login' | '/welcome' | '/app') => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  locale,
  onToggleLocale,
  onNavigate,
}) => {
  const [tab, setTab] = useState<TabKey>('overview');
  const [orders, setOrders] = useState<SalesOrderRecord[]>(INITIAL_ORDERS);
  const [customers] = useState(INITIAL_CUSTOMERS);
  const [ledger] = useState(INITIAL_LEDGER);

  const [selectedCustomerId, setSelectedCustomerId] = useState(customers[0].id);
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'cat-1': 1,
    'cat-2': 0,
    'cat-3': 0,
    'cat-4': 0,
  });
  const [orderNotice, setOrderNotice] = useState<string | null>(null);
  const [crmSearch, setCrmSearch] = useState('');

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] ?? 0) + delta),
    }));
  };

  const draftTotals = useMemo(() => {
    let net = 0;
    let vat = 0;
    const summaryParts: string[] = [];

    for (const item of CATALOG_ITEMS) {
      const qty = quantities[item.id] ?? 0;
      if (qty > 0) {
        const lineNet = qty * item.unitPriceGbp;
        net += lineNet;
        vat += lineNet * item.vatRate;
        summaryParts.push(`${item.name} × ${qty}`);
      }
    }

    return {
      net,
      vat,
      total: net + vat,
      summary: summaryParts.join(', ') || 'No items selected',
    };
  }, [quantities]);

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (draftTotals.total <= 0) return;
    const customer =
      customers.find((c) => c.id === selectedCustomerId) ?? customers[0];
    const nextId = `SO-${1049 + orders.length}`;
    const created: SalesOrderRecord = {
      id: nextId,
      customerName: customer.name,
      channel: 'Manual ERP',
      itemsSummary: draftTotals.summary,
      netGbp: draftTotals.net,
      vatGbp: draftTotals.vat,
      totalGbp: draftTotals.total,
      status: 'Pending',
      createdAt: 'Just now',
    };
    setOrders((prev) => [created, ...prev]);
    setOrderNotice(`Created ${nextId} (${formatGbp(draftTotals.total)}) — queued for shared DB sync.`);
  };

  const filteredCustomers = customers.filter((c) =>
    `${c.name} ${c.company} ${c.postcode}`
      .toLowerCase()
      .includes(crmSearch.toLowerCase())
  );

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalGbp, 0);
  const totalVat = orders.reduce((sum, o) => sum + o.vatGbp, 0);
  const openReceivables = customers.reduce((sum, c) => sum + c.balanceGbp, 0);

  return (
    <div className="pnl-shell">
      <aside className="pnl-sidebar" aria-label="ERP navigation">
        <div>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
          >
            <BrandLogo variant="header" />
          </button>

          <nav className="pnl-nav-list">
            <button
              type="button"
              className={`pnl-nav-btn ${tab === 'overview' ? 'is-active' : ''}`}
              onClick={() => setTab('overview')}
            >
              <LayoutDashboard size={16} />
              <span>Overview</span>
            </button>
            <button
              type="button"
              className={`pnl-nav-btn ${tab === 'orders' ? 'is-active' : ''}`}
              onClick={() => setTab('orders')}
            >
              <ClipboardList size={16} />
              <span>Sales Order</span>
            </button>
            <button
              type="button"
              className={`pnl-nav-btn ${tab === 'crm' ? 'is-active' : ''}`}
              onClick={() => setTab('crm')}
            >
              <Users size={16} />
              <span>CRM</span>
            </button>
            <button
              type="button"
              className={`pnl-nav-btn ${tab === 'accounts' ? 'is-active' : ''}`}
              onClick={() => setTab('accounts')}
            >
              <Receipt size={16} />
              <span>Accounts</span>
            </button>
          </nav>
        </div>

        <div className="pnl-sync-box">
          <strong>
            <Database size={12} style={{ verticalAlign: '-1px', marginRight: 5 }} />
            Shared Storefront DB
          </strong>
          Staging: erp-mini.pages.dev · GBP / UK VAT
        </div>
      </aside>

      <div className="pnl-shell-main">
        <header className="pnl-shell-header">
          <div className="pnl-shell-title">
            <h1>
              {tab === 'overview' && 'Overview'}
              {tab === 'orders' && 'Sales Order Creator'}
              {tab === 'crm' && 'UK CRM'}
              {tab === 'accounts' && 'Accounts & VAT'}
            </h1>
            <p>Punyalan UK Mini-ERP · Shared Storefront Sync</p>
          </div>

          <div className="pnl-shell-actions">
            <button
              type="button"
              className="pnl-locale-pill"
              onClick={onToggleLocale}
            >
              <span>{locale}</span>
              <ChevronDown size={13} strokeWidth={2} />
            </button>
            <button
              type="button"
              className="pnl-btn-secondary"
              style={{ height: 36, padding: '0 12px', fontSize: 12 }}
              onClick={() => onNavigate('/login')}
            >
              Sign out
            </button>
          </div>
        </header>

        <main className="pnl-shell-content">
          <section className="pnl-kpi-grid" aria-label="Key metrics">
            <div className="pnl-kpi-card is-gold">
              <span className="pnl-kpi-label">Orders Volume</span>
              <span className="pnl-kpi-value">{formatGbp(totalRevenue)}</span>
            </div>
            <div className="pnl-kpi-card is-blue">
              <span className="pnl-kpi-label">CRM Receivables</span>
              <span className="pnl-kpi-value">{formatGbp(openReceivables)}</span>
            </div>
            <div className="pnl-kpi-card is-purple">
              <span className="pnl-kpi-label">UK VAT Accrued</span>
              <span className="pnl-kpi-value">{formatGbp(totalVat)}</span>
            </div>
            <div className="pnl-kpi-card is-mint">
              <span className="pnl-kpi-label">Active Orders</span>
              <span className="pnl-kpi-value">{orders.length}</span>
            </div>
          </section>

          {tab === 'overview' && (
            <section className="pnl-panel">
              <div className="pnl-panel-head">
                <h2>Recent Orders (Storefront + Manual)</h2>
                <button
                  type="button"
                  className="pnl-btn-primary"
                  style={{ height: 38, padding: '0 14px', fontSize: 12.5, boxShadow: 'none' }}
                  onClick={() => setTab('orders')}
                >
                  <Plus size={15} />
                  <span>New Order</span>
                </button>
              </div>
              <div className="pnl-table-wrap">
                <table className="pnl-table">
                  <thead>
                    <tr>
                      <th>Ref</th>
                      <th>Customer</th>
                      <th>Channel</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id}>
                        <td><strong>{o.id}</strong></td>
                        <td>{o.customerName}</td>
                        <td>{o.channel}</td>
                        <td>{formatGbp(o.totalGbp)}</td>
                        <td>
                          <span className={`pnl-badge is-${o.status.toLowerCase()}`}>
                            {o.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {tab === 'orders' && (
            <form className="pnl-order-grid" onSubmit={handleCreateOrder}>
              <section className="pnl-panel">
                <div className="pnl-panel-head">
                  <h2>Pick UK Customer &amp; Shared Catalogue</h2>
                </div>
                <div className="pnl-field">
                  <label htmlFor="pnl-customer">Customer</label>
                  <select
                    id="pnl-customer"
                    className="pnl-select"
                    value={selectedCustomerId}
                    onChange={(e) => setSelectedCustomerId(e.target.value)}
                  >
                    {customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} — {c.company} ({c.postcode})
                      </option>
                    ))}
                  </select>
                </div>

                {CATALOG_ITEMS.map((item) => {
                  const qty = quantities[item.id] ?? 0;
                  const vatLabel =
                    item.vatRate === 0.2
                      ? '20% VAT'
                      : item.vatRate === 0.05
                        ? '5% VAT'
                        : '0% Zero';
                  return (
                    <div className="pnl-line-item" key={item.id}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 13.5 }}>
                          {item.name}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--pnl-muted)' }}>
                          {formatGbp(item.unitPriceGbp)} · {vatLabel} · Stock: {item.storefrontStock}
                        </div>
                      </div>
                      <div className="pnl-qty-controls">
                        <button
                          type="button"
                          className="pnl-qty-btn"
                          onClick={() => updateQty(item.id, -1)}
                        >
                          −
                        </button>
                        <span style={{ minWidth: 20, textAlign: 'center', fontWeight: 700 }}>
                          {qty}
                        </span>
                        <button
                          type="button"
                          className="pnl-qty-btn"
                          onClick={() => updateQty(item.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </section>

              <aside className="pnl-panel" style={{ alignSelf: 'start' }}>
                <div className="pnl-panel-head">
                  <h2>Order Summary (GBP)</h2>
                </div>
                {orderNotice && <div className="pnl-toast">{orderNotice}</div>}
                <div className="pnl-summary-line">
                  <span>Net Subtotal</span>
                  <span>{formatGbp(draftTotals.net)}</span>
                </div>
                <div className="pnl-summary-line">
                  <span>UK VAT</span>
                  <span>{formatGbp(draftTotals.vat)}</span>
                </div>
                <div className="pnl-summary-total">
                  <span>Total</span>
                  <span>{formatGbp(draftTotals.total)}</span>
                </div>
                <button
                  type="submit"
                  className="pnl-btn-primary"
                  style={{ width: '100%' }}
                  disabled={draftTotals.total <= 0}
                >
                  Create Sales Order
                </button>
              </aside>
            </form>
          )}

          {tab === 'crm' && (
            <section className="pnl-panel">
              <div className="pnl-panel-head">
                <h2>Customers &amp; Postcodes</h2>
                <input
                  type="search"
                  className="pnl-input"
                  style={{ width: 220, margin: 0, height: 38 }}
                  placeholder="Search name or postcode..."
                  value={crmSearch}
                  onChange={(e) => setCrmSearch(e.target.value)}
                />
              </div>
              <div className="pnl-table-wrap">
                <table className="pnl-table">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Channel</th>
                      <th>Postcode</th>
                      <th>Orders</th>
                      <th>Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCustomers.map((c) => (
                      <tr key={c.id}>
                        <td>
                          <strong>{c.name}</strong>
                          <div style={{ fontSize: 11.5, color: 'var(--pnl-muted)' }}>
                            {c.company}
                          </div>
                        </td>
                        <td>{c.channel}</td>
                        <td>{c.postcode}</td>
                        <td>{c.ordersCount}</td>
                        <td>{formatGbp(c.balanceGbp)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {tab === 'accounts' && (
            <section className="pnl-panel">
              <div className="pnl-panel-head">
                <h2>UK VAT &amp; Settlement Ledger</h2>
              </div>
              <div className="pnl-table-wrap">
                <table className="pnl-table">
                  <thead>
                    <tr>
                      <th>Ref</th>
                      <th>Description</th>
                      <th>VAT Band</th>
                      <th>Date</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ledger.map((row) => (
                      <tr key={row.id}>
                        <td><strong>{row.ref}</strong></td>
                        <td>{row.label}</td>
                        <td>{row.vatBand}</td>
                        <td>{row.date}</td>
                        <td>
                          <span className={`pnl-badge is-${row.type.toLowerCase()}`}>
                            {row.type === 'IN' ? '+' : '-'}
                            {formatGbp(row.amountGbp)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </main>
      </div>

      <nav className="pnl-bottom-nav" aria-label="Mobile ERP navigation">
        <button
          type="button"
          className={tab === 'overview' ? 'is-active' : ''}
          onClick={() => setTab('overview')}
        >
          <LayoutDashboard size={17} />
          <span>Home</span>
        </button>
        <button
          type="button"
          className={tab === 'orders' ? 'is-active' : ''}
          onClick={() => setTab('orders')}
        >
          <ClipboardList size={17} />
          <span>Orders</span>
        </button>
        <button
          type="button"
          className={tab === 'crm' ? 'is-active' : ''}
          onClick={() => setTab('crm')}
        >
          <Users size={17} />
          <span>CRM</span>
        </button>
        <button
          type="button"
          className={tab === 'accounts' ? 'is-active' : ''}
          onClick={() => setTab('accounts')}
        >
          <Receipt size={17} />
          <span>Accounts</span>
        </button>
      </nav>
    </div>
  );
};
