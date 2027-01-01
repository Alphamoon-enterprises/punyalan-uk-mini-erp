// src/data/erpData.ts
import placeholders from './placeholders.json';

export type OrderStatus = 'Draft' | 'Confirmed' | 'Picked' | 'Dispatched';
export type StockTone = 'in' | 'low' | 'out';
export type UserStatus = 'active' | 'invited' | 'paused';
export type Tint = 'butter' | 'lavender' | 'slate';
export type KeshuActionKind = 'create' | 'update' | 'delete';
export type KeshuActionStatus = 'pending' | 'approved' | 'rejected';

export interface ProductRecord {
  sku: string;
  name: string;
  variant: string;
  price: string;
  unitPrice: number;
  category: string;
  onHand: number;
  reserved: number;
  reorderLevel: number;
  available: string;
  stockTone: StockTone;
  stockLabel: string;
  tint: Tint;
}

export interface OrderRecord {
  id: string;
  sku: string;
  product: string;
  cases: number;
  value: string;
  status: OrderStatus;
  updatedAt: string;
  owner: string;
  note: string;
}

export interface UserRecord {
  id: string;
  initials: string;
  name: string;
  role: string;
  scope: string;
  aiAccess: string;
  meta: string;
  status: UserStatus;
  tint: Tint;
}

export interface ProfileModule {
  label: string;
  tone: Tint;
}

export interface ProfileInfo {
  userId: string;
  orgLabel: string;
  modules: ProfileModule[];
}

export interface KeshuPayload {
  orderId?: string;
  sku?: string;
  cases?: number;
  name?: string;
  variant?: string;
  unitPrice?: number;
  category?: string;
  onHand?: number;
  reorderLevel?: number;
  status?: OrderStatus;
  note?: string;
}

export interface KeshuActionItem {
  id: string;
  kind: KeshuActionKind;
  entity: 'order' | 'product' | 'inventory';
  title: string;
  target: string;
  detailLabel: string;
  detail: string;
  impact: string;
  requestedBy: string;
  createdAt: string;
  status: KeshuActionStatus;
  payload: KeshuPayload;
}

export interface StockMovement {
  id: string;
  sku: string;
  delta: string;
  reason: string;
  actor: string;
  at: string;
}

export function formatGbp(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return (
    '£' +
    safe.toLocaleString('en-GB', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export function computeFree(onHand: number, reserved: number): number {
  return Math.max(0, onHand - reserved);
}

export function deriveStockMeta(
  onHand: number,
  reserved: number,
  reorderLevel: number
): { free: number; available: string; stockTone: StockTone; stockLabel: string } {
  const free = computeFree(onHand, reserved);
  if (free === 0) {
    return {
      free: 0,
      available: '0 free',
      stockTone: 'out',
      stockLabel: 'Out of stock',
    };
  }
  if (free <= reorderLevel) {
    return {
      free,
      available: String(free) + ' free',
      stockTone: 'low',
      stockLabel: 'Low stock',
    };
  }
  return {
    free,
    available: String(free) + ' free',
    stockTone: 'in',
    stockLabel: 'In stock',
  };
}

export function getInitials(fullName: string, fallback = 'PL'): string {
  const chars = fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => (part[0] ? part[0].toUpperCase() : ''))
    .join('');
  return chars || fallback;
}

export function navigateTo(route: string, onNavigate?: (next: string) => void): void {
  if (onNavigate) {
    onNavigate(route);
    return;
  }
  window.location.hash = route.startsWith('#') ? route : '#' + route;
}

export const INITIAL_PRODUCTS: ProductRecord[] = (
  placeholders.products as Array<Partial<ProductRecord> & Pick<ProductRecord, 'sku' | 'name' | 'variant' | 'price' | 'available' | 'stockTone' | 'stockLabel' | 'tint'>>
).map((p) => ({
  sku: p.sku,
  name: p.name,
  variant: p.variant,
  price: p.price,
  unitPrice: typeof p.unitPrice === 'number' ? p.unitPrice : parseFloat(p.price.replace(/[^0-9.]/g, '')) || 0,
  category: p.category || 'General',
  onHand: typeof p.onHand === 'number' ? p.onHand : 0,
  reserved: typeof p.reserved === 'number' ? p.reserved : 0,
  reorderLevel: typeof p.reorderLevel === 'number' ? p.reorderLevel : 15,
  available: p.available,
  stockTone: p.stockTone,
  stockLabel: p.stockLabel,
  tint: p.tint,
}));

export const INITIAL_ORDERS: OrderRecord[] = (
  placeholders.orders as Array<Partial<OrderRecord> & Pick<OrderRecord, 'id' | 'sku' | 'product' | 'cases' | 'value' | 'status'>>
).map((o) => ({
  id: o.id,
  sku: o.sku,
  product: o.product,
  cases: o.cases,
  value: o.value,
  status: o.status,
  updatedAt: o.updatedAt || 'Today',
  owner: o.owner || 'Hannah Reid',
  note: o.note || '',
}));

export const INITIAL_USERS: UserRecord[] = placeholders.users as UserRecord[];
export const INITIAL_PROFILE: ProfileInfo = placeholders.profile as ProfileInfo;
export const INITIAL_KESHU_QUEUE: KeshuActionItem[] =
  (placeholders.keshuQueue as KeshuActionItem[]) || [];
export const INITIAL_STOCK_MOVEMENTS: StockMovement[] =
  (placeholders.stockMovements as StockMovement[]) || [];

export const NEXT_ORDER_STAGE: Record<OrderStatus, OrderStatus | null> = {
  Draft: 'Confirmed',
  Confirmed: 'Picked',
  Picked: 'Dispatched',
  Dispatched: null,
};

export const ORDER_STATUS_PILL: Record<OrderStatus, string> = {
  Draft: 'erp-pill--draft',
  Confirmed: 'erp-pill--confirmed',
  Picked: 'erp-pill--picked',
  Dispatched: 'erp-pill--dispatched',
};

export const STOCK_STATUS_PILL: Record<StockTone, string> = {
  in: 'erp-pill--sage',
  low: 'erp-pill--butter',
  out: 'erp-pill--rose',
};

export const USER_STATUS_PILL: Record<UserStatus, { label: string; className: string }> = {
  active: { label: 'Active', className: 'erp-pill--sage' },
  invited: { label: 'Invited', className: 'erp-pill--butter' },
  paused: { label: 'Paused', className: 'erp-pill--draft' },
};
