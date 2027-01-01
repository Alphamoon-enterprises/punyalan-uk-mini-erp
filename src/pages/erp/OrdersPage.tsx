// src/pages/erp/OrdersPage.tsx
import { useState, type FormEvent } from 'react';
import { ErpShell } from '../../components/ErpShell';
import { IconClose, IconPlus, IconSearch } from '../../components/ErpIcons';
import { useErp } from '../../data/erpStore';
import {
  NEXT_ORDER_STAGE,
  ORDER_STATUS_PILL,
  computeFree,
  formatGbp,
  type OrderStatus,
} from '../../data/erpData';

export interface OrdersPageProps {
  onNavigate?: (route: string) => void;
}

const STAGES: OrderStatus[] = ['Draft', 'Confirmed', 'Picked', 'Dispatched'];
const FILTERS: Array<'All' | OrderStatus> = ['All', 'Draft', 'Confirmed', 'Picked', 'Dispatched'];

export function OrdersPage({ onNavigate }: OrdersPageProps) {
  const {
    orders,
    products,
    preferences,
    createDraftOrder,
    advanceOrderStage,
    deleteDraftOrder,
  } = useErp();

  const [query, setQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<'All' | OrderStatus>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [feedback, setFeedback] = useState('');

  const [newSku, setNewSku] = useState(products[0] ? products[0].sku : 'SKU-402');
  const [newCases, setNewCases] = useState(10);
  const [newNote, setNewNote] = useState('');

  const q = query.trim().toLowerCase();
  const filtered = orders.filter((order) => {
    const matchesStage = stageFilter === 'All' || order.status === stageFilter;
    const matchesQuery =
      !q ||
      order.id.toLowerCase().includes(q) ||
      order.sku.toLowerCase().includes(q) ||
      order.product.toLowerCase().includes(q);
    return matchesStage && matchesQuery;
  });

  const selectedOrder = selectedId ? orders.find((o) => o.id === selectedId) || null : null;
  const selectedProduct = products.find((p) => p.sku === newSku);
  const selectedFree = selectedProduct
    ? computeFree(selectedProduct.onHand, selectedProduct.reserved)
    : 0;
  const exceedsStock = selectedProduct ? newCases > selectedFree : false;

  function handleCreate(event: FormEvent) {
    event.preventDefault();
    const created = createDraftOrder({ sku: newSku, cases: newCases, note: newNote });
    if (created) {
      setFeedback('Created draft order ' + created.id + ' (' + created.value + ').');
      setCreateOpen(false);
      setNewCases(10);
      setNewNote('');
      setSelectedId(created.id);
    }
  }

  function handleAdvance(orderId: string) {
    const next = advanceOrderStage(orderId);
    if (next) {
      setFeedback(orderId + ' moved to ' + next + '.');
    }
  }

  function handleDelete(orderId: string) {
    const ok = deleteDraftOrder(orderId);
    if (ok) {
      setFeedback('Deleted draft order ' + orderId + '.');
      setSelectedId(null);
    }
  }

  return (
    <ErpShell
      active="orders"
      title="Sales Orders"
      subtitle="Draft → Confirmed → Picked → Dispatched"
      onNavigate={onNavigate}
      headerAction={
        <button
          type="button"
          className="erp-btn erp-btn--primary erp-btn--sm"
          onClick={() => {
            setNewSku(products[0] ? products[0].sku : 'SKU-402');
            setCreateOpen(true);
          }}
        >
          <IconPlus size={14} />
          <span>New Draft</span>
        </button>
      }
    >
      {feedback ? (
        <div className="erp-banner erp-banner--sage" role="status">
          {feedback}
        </div>
      ) : null}

      <div className="erp-toolbar">
        <div className="erp-toolbar__left">
          <div className="erp-search">
            <span className="erp-search__icon">
              <IconSearch size={16} />
            </span>
            <input
              type="search"
              className="erp-input"
              placeholder="Search order ID, SKU, or item"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search sales orders"
            />
          </div>

          <div className="erp-chips" role="tablist" aria-label="Filter orders by stage">
            {FILTERS.map((stage) => {
              const count =
                stage === 'All'
                  ? orders.length
                  : orders.filter((o) => o.status === stage).length;
              return (
                <button
                  key={stage}
                  type="button"
                  role="tab"
                  aria-selected={stageFilter === stage}
                  className={'erp-chip' + (stageFilter === stage ? ' erp-chip--active' : '')}
                  onClick={() => setStageFilter(stage)}
                >
                  {stage + ' (' + String(count) + ')'}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <section className="erp-card erp-card--flush">
        {filtered.length === 0 ? (
          <div className="erp-empty">No sales orders match this filter.</div>
        ) : (
          <div className="erp-table-wrap">
            <table className={'erp-table' + (preferences.compactRows ? ' erp-table--compact' : '')}>
              <thead>
                <tr>
                  <th>Order</th>
                  <th>SKU</th>
                  <th>Item</th>
                  <th className="erp-align-right">Cases</th>
                  <th className="erp-align-right">Value</th>
                  <th>Stage</th>
                  <th>Updated</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => (
                  <tr
                    key={order.id}
                    className="erp-table__row-click"
                    onClick={() => setSelectedId(order.id)}
                  >
                    <td className="erp-strong erp-num" data-label="Order">{order.id}</td>
                    <td className="erp-num" data-label="SKU">{order.sku}</td>
                    <td data-label="Item">{order.product}</td>
                    <td className="erp-align-right erp-num" data-label="Cases">{order.cases}</td>
                    <td className="erp-align-right erp-num" data-label="Value">{order.value}</td>
                    <td data-label="Stage">
                      <span className={'erp-pill ' + ORDER_STATUS_PILL[order.status]}>
                        {order.status}
                      </span>
                    </td>
                    <td className="erp-helper" data-label="Updated">{order.updatedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Detail Drawer */}
      {selectedOrder ? (
        <div
          className="erp-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={'Order details ' + selectedOrder.id}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedId(null);
          }}
        >
          <div className="erp-drawer">
            <div className="erp-drawer__head">
              <h2 className="erp-drawer__title erp-num">{selectedOrder.id}</h2>
              <button
                type="button"
                className="erp-icon-btn"
                onClick={() => setSelectedId(null)}
                aria-label="Close order drawer"
              >
                <IconClose size={18} />
              </button>
            </div>

            <div className="erp-drawer__body">
              <div className="erp-stage-rail" aria-label="Order progress">
                {STAGES.map((stage) => {
                  const currentIdx = STAGES.indexOf(selectedOrder.status);
                  const idx = STAGES.indexOf(stage);
                  const cls =
                    idx === currentIdx
                      ? 'erp-stage-step erp-stage-step--active'
                      : idx < currentIdx
                        ? 'erp-stage-step erp-stage-step--done'
                        : 'erp-stage-step';
                  return (
                    <span key={stage} className={cls}>
                      {stage}
                    </span>
                  );
                })}
              </div>

              <dl className="erp-meta-box">
                <div className="erp-meta-row">
                  <dt>SKU</dt>
                  <dd className="erp-num">{selectedOrder.sku}</dd>
                </div>
                <div className="erp-meta-row">
                  <dt>Item</dt>
                  <dd>{selectedOrder.product}</dd>
                </div>
                <div className="erp-meta-row">
                  <dt>Cases</dt>
                  <dd className="erp-num">{selectedOrder.cases}</dd>
                </div>
                <div className="erp-meta-row">
                  <dt>Trade Value</dt>
                  <dd className="erp-num">{selectedOrder.value}</dd>
                </div>
                <div className="erp-meta-row">
                  <dt>Owner</dt>
                  <dd>{selectedOrder.owner}</dd>
                </div>
                <div className="erp-meta-row">
                  <dt>Updated</dt>
                  <dd>{selectedOrder.updatedAt}</dd>
                </div>
              </dl>

              {selectedOrder.note ? (
                <div className="erp-field">
                  <span className="erp-label">Internal Note</span>
                  <div className="erp-keshu-reply">{selectedOrder.note}</div>
                </div>
              ) : null}

              {selectedOrder.status !== 'Draft' ? (
                <p className="erp-helper">
                  Only Draft orders can be permanently deleted. Use Keshu AI to propose quantity updates.
                </p>
              ) : null}
            </div>

            <div className="erp-drawer__foot">
              {NEXT_ORDER_STAGE[selectedOrder.status] ? (
                <button
                  type="button"
                  className="erp-btn erp-btn--primary"
                  onClick={() => handleAdvance(selectedOrder.id)}
                >
                  {'Mark ' + String(NEXT_ORDER_STAGE[selectedOrder.status])}
                </button>
              ) : null}
              {selectedOrder.status === 'Draft' ? (
                <button
                  type="button"
                  className="erp-btn erp-btn--danger"
                  onClick={() => handleDelete(selectedOrder.id)}
                >
                  Delete Draft
                </button>
              ) : (
                <button
                  type="button"
                  className="erp-btn erp-btn--secondary"
                  onClick={() => setSelectedId(null)}
                >
                  Close
                </button>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {/* New Draft Drawer */}
      {createOpen ? (
        <div
          className="erp-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Create draft sales order"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCreateOpen(false);
          }}
        >
          <form className="erp-drawer" onSubmit={handleCreate}>
            <div className="erp-drawer__head">
              <h2 className="erp-drawer__title">New Draft Order</h2>
              <button
                type="button"
                className="erp-icon-btn"
                onClick={() => setCreateOpen(false)}
                aria-label="Close drawer"
              >
                <IconClose size={18} />
              </button>
            </div>

            <div className="erp-drawer__body">
              <div className="erp-field">
                <label htmlFor="ord-sku" className="erp-label">Product SKU</label>
                <select
                  id="ord-sku"
                  className="erp-select"
                  value={newSku}
                  onChange={(e) => setNewSku(e.target.value)}
                >
                  {products.map((p) => (
                    <option key={p.sku} value={p.sku}>
                      {p.sku + ' — ' + p.name + ' (' + p.available + ')'}
                    </option>
                  ))}
                </select>
              </div>

              <div className="erp-field">
                <span className="erp-label">Case Quantity</span>
                <div className="erp-stepper" role="group" aria-label="Case quantity">
                  <button
                    type="button"
                    className="erp-stepper__btn"
                    onClick={() => setNewCases((n) => Math.max(1, n - 1))}
                    aria-label="Decrease cases"
                  >
                    −
                  </button>
                  <span className="erp-stepper__val erp-num">{newCases}</span>
                  <button
                    type="button"
                    className="erp-stepper__btn"
                    onClick={() => setNewCases((n) => n + 1)}
                    aria-label="Increase cases"
                  >
                    +
                  </button>
                </div>
                <span className="erp-helper erp-num">
                  {'Unreserved stock: ' + String(selectedFree) + ' cases'}
                </span>
              </div>

              {exceedsStock ? (
                <div className="erp-banner erp-banner--butter" role="alert">
                  Quantity exceeds available unreserved stock. You can still save it as a Draft to review.
                </div>
              ) : null}

              <div className="erp-meta-box">
                <div className="erp-meta-row">
                  <dt>Estimated Value</dt>
                  <dd className="erp-num">
                    {formatGbp((selectedProduct ? selectedProduct.unitPrice : 0) * newCases)}
                  </dd>
                </div>
                <div className="erp-meta-row">
                  <dt>Initial Stage</dt>
                  <dd>Draft</dd>
                </div>
              </div>

              <div className="erp-field">
                <label htmlFor="ord-note" className="erp-label">Internal Note</label>
                <textarea
                  id="ord-note"
                  className="erp-textarea"
                  placeholder="Optional dispatch or packing note"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                />
              </div>
            </div>

            <div className="erp-drawer__foot">
              <button type="submit" className="erp-btn erp-btn--primary">
                Save Draft
              </button>
              <button
                type="button"
                className="erp-btn erp-btn--secondary"
                onClick={() => setCreateOpen(false)}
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
