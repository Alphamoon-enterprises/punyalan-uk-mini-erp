// src/pages/erp/CataloguesPage.tsx
import { useState, type FormEvent } from 'react';
import { ErpShell } from '../../components/ErpShell';
import { IconBox, IconClose, IconPlus, IconSearch } from '../../components/ErpIcons';
import { useErp } from '../../data/erpStore';
import {
  STOCK_STATUS_PILL,
  type ProductRecord,
  type StockTone,
  type Tint,
} from '../../data/erpData';

export interface CataloguesPageProps {
  onNavigate?: (route: string) => void;
}

const STOCK_FILTERS: Array<{ value: 'all' | StockTone; label: string }> = [
  { value: 'all', label: 'All SKUs' },
  { value: 'in', label: 'In stock' },
  { value: 'low', label: 'Low stock' },
  { value: 'out', label: 'Out of stock' },
];

export function CataloguesPage({ onNavigate }: CataloguesPageProps) {
  const { products, preferences, addProduct, updateProduct, createDraftOrder } = useErp();

  const [query, setQuery] = useState('');
  const [stockFilter, setStockFilter] = useState<'all' | StockTone>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [feedback, setFeedback] = useState('');

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingSku, setEditingSku] = useState<string | null>(null);
  const [formSku, setFormSku] = useState('');
  const [formName, setFormName] = useState('');
  const [formVariant, setFormVariant] = useState('');
  const [formCategory, setFormCategory] = useState('Trade Cases');
  const [formPrice, setFormPrice] = useState('48');
  const [formOnHand, setFormOnHand] = useState('30');
  const [formReorder, setFormReorder] = useState('15');
  const [formTint, setFormTint] = useState<Tint>('butter');
  const [formError, setFormError] = useState('');

  const q = query.trim().toLowerCase();
  const filtered = products.filter((item) => {
    const matchesStock = stockFilter === 'all' || item.stockTone === stockFilter;
    const matchesQuery =
      !q ||
      item.sku.toLowerCase().includes(q) ||
      item.name.toLowerCase().includes(q) ||
      item.variant.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesStock && matchesQuery;
  });

  function openCreate() {
    setEditingSku(null);
    setFormSku('SKU-' + String(Math.floor(800 + Math.random() * 190)));
    setFormName('');
    setFormVariant('');
    setFormCategory('Trade Cases');
    setFormPrice('48.00');
    setFormOnHand('30');
    setFormReorder('15');
    setFormTint('butter');
    setFormError('');
    setDrawerOpen(true);
  }

  function openEdit(item: ProductRecord) {
    setEditingSku(item.sku);
    setFormSku(item.sku);
    setFormName(item.name);
    setFormVariant(item.variant);
    setFormCategory(item.category);
    setFormPrice(String(item.unitPrice));
    setFormOnHand(String(item.onHand));
    setFormReorder(String(item.reorderLevel));
    setFormTint(item.tint);
    setFormError('');
    setDrawerOpen(true);
  }

  function handleSave(event: FormEvent) {
    event.preventDefault();
    const priceNum = parseFloat(formPrice);
    const onHandNum = parseInt(formOnHand, 10);
    const reorderNum = parseInt(formReorder, 10);

    if (!formSku.trim() || !formName.trim()) {
      setFormError('SKU code and product name are required.');
      return;
    }
    if (!Number.isFinite(priceNum) || priceNum <= 0) {
      setFormError('Enter a valid GBP trade price above 0.');
      return;
    }

    if (editingSku) {
      updateProduct(editingSku, {
        name: formName,
        variant: formVariant || 'Standard pack',
        category: formCategory,
        unitPrice: priceNum,
        onHand: Number.isFinite(onHandNum) ? Math.max(0, onHandNum) : 0,
        reorderLevel: Number.isFinite(reorderNum) ? Math.max(0, reorderNum) : 15,
        tint: formTint,
      });
      setFeedback('Updated ' + editingSku + '.');
    } else {
      const created = addProduct({
        sku: formSku,
        name: formName,
        variant: formVariant || 'Standard pack',
        category: formCategory,
        unitPrice: priceNum,
        onHand: Number.isFinite(onHandNum) ? Math.max(0, onHandNum) : 0,
        reorderLevel: Number.isFinite(reorderNum) ? Math.max(0, reorderNum) : 15,
        tint: formTint,
      });
      setFeedback('Added ' + created.sku + ' to catalogues.');
    }

    setDrawerOpen(false);
  }

  function handleQuickDraft(item: ProductRecord) {
    const order = createDraftOrder({ sku: item.sku, cases: 1, note: 'Added from Catalogue.' });
    if (order) {
      setFeedback('Created draft ' + order.id + ' with 1 case of ' + item.sku + '.');
    }
  }

  return (
    <ErpShell
      active="catalogues"
      title="Product Catalogues"
      subtitle={String(products.length) + ' active SKUs · UK trade pricing (GBP)'}
      onNavigate={onNavigate}
      headerAction={
        <button
          type="button"
          className="erp-btn erp-btn--primary erp-btn--sm"
          onClick={openCreate}
        >
          <IconPlus size={14} />
          <span>Add SKU</span>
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
              placeholder="Search SKU, name, or category"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search product catalogues"
            />
          </div>

          <div className="erp-chips" role="tablist" aria-label="Filter by stock status">
            {STOCK_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={stockFilter === f.value}
                className={'erp-chip' + (stockFilter === f.value ? ' erp-chip--active' : '')}
                onClick={() => setStockFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="erp-chips">
          <button
            type="button"
            className={'erp-chip' + (viewMode === 'grid' ? ' erp-chip--active' : '')}
            onClick={() => setViewMode('grid')}
          >
            Cards
          </button>
          <button
            type="button"
            className={'erp-chip' + (viewMode === 'list' ? ' erp-chip--active' : '')}
            onClick={() => setViewMode('list')}
          >
            Table
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="erp-card">
          <div className="erp-empty">No SKUs match your current filter.</div>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="erp-product-grid">
          {filtered.map((item) => (
            <article key={item.sku} className="erp-product-card">
              <div className={'erp-product-card__media erp-product-card__media--' + item.tint}>
                <IconBox size={28} />
                <span className="erp-product-card__cat">{item.category}</span>
              </div>

              <div className="erp-product-card__body">
                <div className="erp-product-card__top">
                  <span className="erp-product-card__sku erp-num">{item.sku}</span>
                  <span className={'erp-pill ' + STOCK_STATUS_PILL[item.stockTone]}>
                    {item.stockLabel}
                  </span>
                </div>

                <h2 className="erp-product-card__title">{item.name}</h2>
                <p className="erp-product-card__variant">{item.variant}</p>

                <div className="erp-product-card__foot">
                  <div>
                    <div className="erp-product-card__price erp-num">{item.price}</div>
                    <div className="erp-product-card__stock erp-num">{item.available}</div>
                  </div>

                  <div className="erp-product-card__actions">
                    <button
                      type="button"
                      className="erp-btn erp-btn--secondary erp-btn--sm"
                      onClick={() => openEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="erp-btn erp-btn--primary erp-btn--sm"
                      disabled={item.stockTone === 'out'}
                      onClick={() => handleQuickDraft(item)}
                    >
                      {item.stockTone === 'out' ? 'Out' : 'Draft'}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <section className="erp-card erp-card--flush">
          <div className="erp-table-wrap">
            <table className={'erp-table' + (preferences.compactRows ? ' erp-table--compact' : '')}>
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Product</th>
                  <th>Category</th>
                  <th className="erp-align-right">Price</th>
                  <th className="erp-align-right">Free</th>
                  <th>Status</th>
                  <th className="erp-align-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.sku}>
                    <td className="erp-strong erp-num" data-label="SKU">{item.sku}</td>
                    <td data-label="Product">{item.name}</td>
                    <td data-label="Category">{item.category}</td>
                    <td className="erp-align-right erp-num" data-label="Price">{item.price}</td>
                    <td className="erp-align-right erp-num" data-label="Free">{item.available}</td>
                    <td data-label="Status">
                      <span className={'erp-pill ' + STOCK_STATUS_PILL[item.stockTone]}>
                        {item.stockLabel}
                      </span>
                    </td>
                    <td className="erp-align-right" data-label="Action">
                      <button
                        type="button"
                        className="erp-btn erp-btn--secondary erp-btn--sm"
                        onClick={() => openEdit(item)}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {drawerOpen ? (
        <div
          className="erp-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={editingSku ? 'Edit SKU' : 'Add SKU'}
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <form className="erp-drawer" onSubmit={handleSave}>
            <div className="erp-drawer__head">
              <h2 className="erp-drawer__title">
                {editingSku ? 'Edit ' + editingSku : 'Add Catalogue SKU'}
              </h2>
              <button
                type="button"
                className="erp-icon-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close drawer"
              >
                <IconClose size={18} />
              </button>
            </div>

            <div className="erp-drawer__body">
              {formError ? <div className="erp-banner erp-banner--rose">{formError}</div> : null}

              <div className="erp-field-row">
                <div className="erp-field">
                  <label htmlFor="cat-sku" className="erp-label">SKU Code</label>
                  <input
                    id="cat-sku"
                    className="erp-input erp-num"
                    value={formSku}
                    disabled={Boolean(editingSku)}
                    onChange={(e) => setFormSku(e.target.value)}
                  />
                </div>
                <div className="erp-field">
                  <label htmlFor="cat-category" className="erp-label">Category</label>
                  <select
                    id="cat-category"
                    className="erp-select"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                  >
                    <option value="Trade Cases">Trade Cases</option>
                    <option value="Bulk Cartons">Bulk Cartons</option>
                    <option value="Retail Sleeves">Retail Sleeves</option>
                  </select>
                </div>
              </div>

              <div className="erp-field">
                <label htmlFor="cat-name" className="erp-label">Product Name</label>
                <input
                  id="cat-name"
                  className="erp-input"
                  placeholder="e.g. Trade Case · Premium Pack"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                />
              </div>

              <div className="erp-field">
                <label htmlFor="cat-variant" className="erp-label">Variant / Pack Size</label>
                <input
                  id="cat-variant"
                  className="erp-input"
                  placeholder="e.g. Outer case · 12 units"
                  value={formVariant}
                  onChange={(e) => setFormVariant(e.target.value)}
                />
              </div>

              <div className="erp-field-row">
                <div className="erp-field">
                  <label htmlFor="cat-price" className="erp-label">Trade Price (£)</label>
                  <input
                    id="cat-price"
                    type="number"
                    step="0.01"
                    min="0"
                    className="erp-input erp-num"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                  />
                </div>
                <div className="erp-field">
                  <label htmlFor="cat-tint" className="erp-label">Card Accent</label>
                  <select
                    id="cat-tint"
                    className="erp-select"
                    value={formTint}
                    onChange={(e) => setFormTint(e.target.value as Tint)}
                  >
                    <option value="butter">Butter Yellow</option>
                    <option value="lavender">Dusty Lavender</option>
                    <option value="slate">Powder Blue-Slate</option>
                  </select>
                </div>
              </div>

              <div className="erp-field-row">
                <div className="erp-field">
                  <label htmlFor="cat-onhand" className="erp-label">On Hand</label>
                  <input
                    id="cat-onhand"
                    type="number"
                    min="0"
                    className="erp-input erp-num"
                    value={formOnHand}
                    onChange={(e) => setFormOnHand(e.target.value)}
                  />
                </div>
                <div className="erp-field">
                  <label htmlFor="cat-reorder" className="erp-label">Reorder Level</label>
                  <input
                    id="cat-reorder"
                    type="number"
                    min="0"
                    className="erp-input erp-num"
                    value={formReorder}
                    onChange={(e) => setFormReorder(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="erp-drawer__foot">
              <button type="submit" className="erp-btn erp-btn--primary">
                {editingSku ? 'Save Changes' : 'Add SKU'}
              </button>
              <button
                type="button"
                className="erp-btn erp-btn--secondary"
                onClick={() => setDrawerOpen(false)}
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
