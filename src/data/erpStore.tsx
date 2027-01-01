// src/data/erpStore.tsx
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import {
  INITIAL_KESHU_QUEUE,
  INITIAL_ORDERS,
  INITIAL_PROFILE,
  INITIAL_PRODUCTS,
  INITIAL_STOCK_MOVEMENTS,
  INITIAL_USERS,
  NEXT_ORDER_STAGE,
  computeFree,
  deriveStockMeta,
  formatGbp,
  getInitials,
  type KeshuActionItem,
  type OrderRecord,
  type OrderStatus,
  type ProductRecord,
  type StockMovement,
  type Tint,
  type UserRecord,
  type UserStatus,
} from './erpData';

export interface NewProductInput {
  sku: string;
  name: string;
  variant: string;
  category: string;
  unitPrice: number;
  onHand: number;
  reorderLevel: number;
  tint: Tint;
}

export interface NewOrderInput {
  sku: string;
  cases: number;
  note?: string;
}

export interface NewUserInput {
  name: string;
  role: string;
  scope: string;
  aiAccess: string;
  tint: Tint;
}

export interface ErpPreferences {
  lowStockAlerts: boolean;
  compactRows: boolean;
}

export interface ErpContextValue {
  products: ProductRecord[];
  orders: OrderRecord[];
  users: UserRecord[];
  activeUser: UserRecord;
  profileOrgLabel: string;
  profileModules: typeof INITIAL_PROFILE.modules;
  keshuQueue: KeshuActionItem[];
  stockMovements: StockMovement[];
  preferences: ErpPreferences;
  pendingCount: number;
  addProduct: (input: NewProductInput) => ProductRecord;
  updateProduct: (sku: string, patch: Partial<NewProductInput>) => void;
  adjustStock: (sku: string, delta: number, reason: string, reorderLevel?: number) => void;
  createDraftOrder: (input: NewOrderInput) => OrderRecord | null;
  advanceOrderStage: (orderId: string) => OrderStatus | null;
  updateOrderCases: (orderId: string, cases: number) => void;
  deleteDraftOrder: (orderId: string) => boolean;
  inviteUser: (input: NewUserInput) => UserRecord;
  setUserStatus: (userId: string, status: UserStatus) => void;
  updateUserAccess: (userId: string, scope: string, aiAccess: string) => void;
  updateProfileName: (name: string) => void;
  togglePreference: (key: keyof ErpPreferences) => void;
  queueKeshuAction: (action: Omit<KeshuActionItem, 'id' | 'createdAt' | 'status' | 'requestedBy'>) => KeshuActionItem;
  decideKeshuAction: (actionId: string, decision: 'approved' | 'rejected') => string;
  runKeshuRead: (prompt: string) => string;
}

const ErpContext = createContext<ErpContextValue | null>(null);

function makeProduct(input: NewProductInput, reserved = 0): ProductRecord {
  const meta = deriveStockMeta(input.onHand, reserved, input.reorderLevel);
  return {
    sku: input.sku.trim().toUpperCase(),
    name: input.name.trim(),
    variant: input.variant.trim(),
    category: input.category.trim() || 'General',
    unitPrice: Math.max(0, input.unitPrice),
    price: formatGbp(input.unitPrice),
    onHand: Math.max(0, input.onHand),
    reserved,
    reorderLevel: Math.max(0, input.reorderLevel),
    available: meta.available,
    stockTone: meta.stockTone,
    stockLabel: meta.stockLabel,
    tint: input.tint,
  };
}

function nowLabel(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return 'Today, ' + hh + ':' + mm;
}

export function ErpProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<ProductRecord[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [users, setUsers] = useState<UserRecord[]>(INITIAL_USERS);
  const [keshuQueue, setKeshuQueue] = useState<KeshuActionItem[]>(INITIAL_KESHU_QUEUE);
  const [stockMovements, setStockMovements] = useState<StockMovement[]>(INITIAL_STOCK_MOVEMENTS);
  const [preferences, setPreferences] = useState<ErpPreferences>({
    lowStockAlerts: true,
    compactRows: false,
  });

  const activeUser = useMemo(() => {
    return users.find((u) => u.id === INITIAL_PROFILE.userId) || users[0];
  }, [users]);

  const addProduct = useCallback((input: NewProductInput): ProductRecord => {
    const created = makeProduct(input, 0);
    setProducts((prev) => [created, ...prev.filter((p) => p.sku !== created.sku)]);
    setStockMovements((prev) => [
      {
        id: 'MV-' + String(Date.now()).slice(-4),
        sku: created.sku,
        delta: '+' + String(created.onHand),
        reason: 'New SKU added',
        actor: activeUser.name,
        at: nowLabel(),
      },
      ...prev,
    ]);
    return created;
  }, [activeUser.name]);

  const updateProduct = useCallback((sku: string, patch: Partial<NewProductInput>) => {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.sku !== sku) return item;
        return makeProduct(
          {
            sku: item.sku,
            name: patch.name !== undefined ? patch.name : item.name,
            variant: patch.variant !== undefined ? patch.variant : item.variant,
            category: patch.category !== undefined ? patch.category : item.category,
            unitPrice: patch.unitPrice !== undefined ? patch.unitPrice : item.unitPrice,
            onHand: patch.onHand !== undefined ? patch.onHand : item.onHand,
            reorderLevel:
              patch.reorderLevel !== undefined ? patch.reorderLevel : item.reorderLevel,
            tint: patch.tint !== undefined ? patch.tint : item.tint,
          },
          item.reserved
        );
      })
    );
  }, []);

  const adjustStock = useCallback(
    (sku: string, delta: number, reason: string, reorderLevel?: number) => {
      setProducts((prev) =>
        prev.map((item) => {
          if (item.sku !== sku) return item;
          const nextOnHand = Math.max(item.reserved, item.onHand + delta);
          const nextReorder =
            reorderLevel !== undefined ? Math.max(0, reorderLevel) : item.reorderLevel;
          const meta = deriveStockMeta(nextOnHand, item.reserved, nextReorder);
          return {
            ...item,
            onHand: nextOnHand,
            reorderLevel: nextReorder,
            available: meta.available,
            stockTone: meta.stockTone,
            stockLabel: meta.stockLabel,
          };
        })
      );
      if (delta !== 0) {
        setStockMovements((prev) => [
          {
            id: 'MV-' + String(Date.now()).slice(-4),
            sku,
            delta: delta > 0 ? '+' + String(delta) : String(delta),
            reason: reason.trim() || 'Manual adjustment',
            actor: activeUser.name,
            at: nowLabel(),
          },
          ...prev,
        ]);
      }
    },
    [activeUser.name]
  );

  const createDraftOrder = useCallback(
    (input: NewOrderInput): OrderRecord | null => {
      const product = products.find((p) => p.sku === input.sku);
      if (!product || input.cases < 1) return null;
      const numericIds = orders.map((o) => parseInt(o.id.replace(/[^0-9]/g, ''), 10) || 1040);
      const nextNum = (numericIds.length ? Math.max(...numericIds) : 1040) + 1;
      const created: OrderRecord = {
        id: 'SO-' + String(nextNum),
        sku: product.sku,
        product: product.name,
        cases: input.cases,
        value: formatGbp(product.unitPrice * input.cases),
        status: 'Draft',
        updatedAt: nowLabel(),
        owner: activeUser.name,
        note: (input.note || '').trim() || 'Created as draft.',
      };
      setOrders((prev) => [created, ...prev]);
      return created;
    },
    [activeUser.name, orders, products]
  );

  const advanceOrderStage = useCallback(
    (orderId: string): OrderStatus | null => {
      const existing = orders.find((o) => o.id === orderId);
      if (!existing) return null;
      const nextStage = NEXT_ORDER_STAGE[existing.status];
      if (!nextStage) return null;

      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId
            ? { ...order, status: nextStage, updatedAt: nowLabel() }
            : order
        )
      );

      if (existing.status === 'Draft' && nextStage === 'Confirmed') {
        setProducts((prev) =>
          prev.map((item) => {
            if (item.sku !== existing.sku) return item;
            const nextReserved = Math.min(item.onHand, item.reserved + existing.cases);
            const meta = deriveStockMeta(item.onHand, nextReserved, item.reorderLevel);
            return {
              ...item,
              reserved: nextReserved,
              available: meta.available,
              stockTone: meta.stockTone,
              stockLabel: meta.stockLabel,
            };
          })
        );
      } else if (existing.status === 'Picked' && nextStage === 'Dispatched') {
        setProducts((prev) =>
          prev.map((item) => {
            if (item.sku !== existing.sku) return item;
            const nextReserved = Math.max(0, item.reserved - existing.cases);
            const nextOnHand = Math.max(nextReserved, item.onHand - existing.cases);
            const meta = deriveStockMeta(nextOnHand, nextReserved, item.reorderLevel);
            return {
              ...item,
              onHand: nextOnHand,
              reserved: nextReserved,
              available: meta.available,
              stockTone: meta.stockTone,
              stockLabel: meta.stockLabel,
            };
          })
        );
      }
      return nextStage;
    },
    [orders]
  );

  const updateOrderCases = useCallback(
    (orderId: string, cases: number) => {
      const safeCases = Math.max(1, Math.round(cases));
      const existing = orders.find((o) => o.id === orderId);
      if (!existing) return;
      const product = products.find((p) => p.sku === existing.sku);
      const unitPrice = product ? product.unitPrice : 0;
      const delta = safeCases - existing.cases;

      setOrders((prev) =>
        prev.map((o) => {
          if (o.id !== orderId) return o;
          return {
            ...o,
            cases: safeCases,
            value: unitPrice > 0 ? formatGbp(unitPrice * safeCases) : o.value,
            updatedAt: nowLabel(),
          };
        })
      );

      if ((existing.status === 'Confirmed' || existing.status === 'Picked') && delta !== 0) {
        setProducts((prev) =>
          prev.map((item) => {
            if (item.sku !== existing.sku) return item;
            const nextReserved = Math.max(0, Math.min(item.onHand, item.reserved + delta));
            const meta = deriveStockMeta(item.onHand, nextReserved, item.reorderLevel);
            return {
              ...item,
              reserved: nextReserved,
              available: meta.available,
              stockTone: meta.stockTone,
              stockLabel: meta.stockLabel,
            };
          })
        );
      }
    },
    [orders, products]
  );

  const deleteDraftOrder = useCallback(
    (orderId: string): boolean => {
      const existing = orders.find((o) => o.id === orderId);
      if (!existing || existing.status !== 'Draft') return false;
      setOrders((prev) => prev.filter((o) => o.id !== orderId));
      return true;
    },
    [orders]
  );

  const inviteUser = useCallback((input: NewUserInput): UserRecord => {
    const nextNum = users.length + 1;
    const id = 'USR-' + String(nextNum).padStart(2, '0');
    const created: UserRecord = {
      id,
      initials: getInitials(input.name, 'PL'),
      name: input.name.trim(),
      role: input.role.trim() || 'Operations',
      scope: input.scope,
      aiAccess: input.aiAccess,
      meta: 'Awaiting sign-in',
      status: 'invited',
      tint: input.tint,
    };
    setUsers((prev) => [...prev, created]);
    return created;
  }, [users.length]);

  const setUserStatus = useCallback((userId: string, status: UserStatus) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== userId) return u;
        return {
          ...u,
          status,
          meta:
            status === 'active'
              ? 'Access enabled'
              : status === 'paused'
                ? 'Access paused'
                : 'Awaiting sign-in',
        };
      })
    );
  }, []);

  const updateUserAccess = useCallback((userId: string, scope: string, aiAccess: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, scope, aiAccess } : u))
    );
  }, []);

  const updateProfileName = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === activeUser.id
          ? { ...u, name: trimmed, initials: getInitials(trimmed, u.initials) }
          : u
      )
    );
  }, [activeUser.id]);

  const togglePreference = useCallback((key: keyof ErpPreferences) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const queueKeshuAction = useCallback(
    (action: Omit<KeshuActionItem, 'id' | 'createdAt' | 'status' | 'requestedBy'>): KeshuActionItem => {
      const created: KeshuActionItem = {
        ...action,
        id: 'KA-' + String(Math.floor(210 + Math.random() * 780)),
        requestedBy: activeUser.name,
        createdAt: 'Just now',
        status: 'pending',
      };
      setKeshuQueue((prev) => [created, ...prev]);
      return created;
    },
    [activeUser.name]
  );

  const decideKeshuAction = useCallback(
    (actionId: string, decision: 'approved' | 'rejected'): string => {
      const item = keshuQueue.find((a) => a.id === actionId);
      if (!item || item.status !== 'pending') return 'No pending action found.';

      setKeshuQueue((prev) =>
        prev.map((a) => (a.id === actionId ? { ...a, status: decision } : a))
      );

      if (decision === 'rejected') {
        return 'Rejected ' + item.target + ' — record left unchanged.';
      }

      if (item.entity === 'order') {
        if (item.kind === 'update' && item.payload.orderId && typeof item.payload.cases === 'number') {
          updateOrderCases(item.payload.orderId, item.payload.cases);
          return 'Approved — updated ' + item.payload.orderId + ' to ' + String(item.payload.cases) + ' cases.';
        }
        if (item.kind === 'delete' && item.payload.orderId) {
          const ok = deleteDraftOrder(item.payload.orderId);
          return ok
            ? 'Approved — removed draft order ' + item.payload.orderId + '.'
            : 'Skipped — only Draft orders can be deleted.';
        }
        if (item.kind === 'create' && item.payload.sku && typeof item.payload.cases === 'number') {
          const created = createDraftOrder({
            sku: item.payload.sku,
            cases: item.payload.cases,
            note: item.payload.note || 'Created via Keshu AI approval.',
          });
          return created
            ? 'Approved — created draft ' + created.id + ' (' + created.sku + ').'
            : 'Could not create draft order.';
        }
      }

      if (item.entity === 'product' && item.kind === 'create' && item.payload.sku && item.payload.name) {
        const created = addProduct({
          sku: item.payload.sku,
          name: item.payload.name,
          variant: item.payload.variant || 'Standard pack',
          category: item.payload.category || 'Trade Cases',
          unitPrice: item.payload.unitPrice || 45,
          onHand: item.payload.onHand || 0,
          reorderLevel: item.payload.reorderLevel || 15,
          tint: 'butter',
        });
        return 'Approved — added catalogue SKU ' + created.sku + '.';
      }

      if (item.entity === 'inventory' && item.payload.sku && typeof item.payload.cases === 'number') {
        adjustStock(item.payload.sku, item.payload.cases, 'Keshu AI approved restock');
        return 'Approved — adjusted ' + item.payload.sku + ' stock.';
      }

      return 'Approved — ' + item.title + '.';
    },
    [addProduct, adjustStock, createDraftOrder, deleteDraftOrder, keshuQueue, updateOrderCases]
  );

  const runKeshuRead = useCallback(
    (prompt: string): string => {
      const q = prompt.trim().toLowerCase();
      if (!q) return 'Ask about a SKU, open orders, or low stock lines.';

      const skuMatch = products.find((p) => q.includes(p.sku.toLowerCase()));
      if (skuMatch) {
        const free = computeFree(skuMatch.onHand, skuMatch.reserved);
        return (
          skuMatch.sku +
          ' (' +
          skuMatch.name +
          '): ' +
          String(free) +
          ' cases free (' +
          String(skuMatch.onHand) +
          ' on hand, ' +
          String(skuMatch.reserved) +
          ' reserved). Trade price ' +
          skuMatch.price +
          '.'
        );
      }

      const orderMatch = orders.find((o) => q.includes(o.id.toLowerCase()));
      if (orderMatch) {
        return (
          orderMatch.id +
          ' is ' +
          orderMatch.status +
          ' — ' +
          String(orderMatch.cases) +
          ' cases of ' +
          orderMatch.sku +
          ' (' +
          orderMatch.value +
          ').'
        );
      }

      if (q.includes('low') || q.includes('reorder') || q.includes('out')) {
        const alerts = products.filter((p) => p.stockTone !== 'in');
        if (!alerts.length) return 'All SKUs are above reorder level.';
        return (
          String(alerts.length) +
          ' attention lines: ' +
          alerts
            .map((a) => a.sku + ' (' + a.available + ')')
            .join(', ') +
          '.'
        );
      }

      if (q.includes('order') || q.includes('draft') || q.includes('dispatch')) {
        const drafts = orders.filter((o) => o.status === 'Draft').length;
        const confirmed = orders.filter((o) => o.status === 'Confirmed').length;
        const picked = orders.filter((o) => o.status === 'Picked').length;
        return (
          String(orders.length) +
          ' orders in view: ' +
          String(drafts) +
          ' Draft, ' +
          String(confirmed) +
          ' Confirmed, ' +
          String(picked) +
          ' Picked.'
        );
      }

      return (
        'Scope summary: ' +
        String(products.length) +
        ' SKUs active, ' +
        String(orders.filter((o) => o.status !== 'Dispatched').length) +
        ' open orders, ' +
        String(products.filter((p) => p.stockTone !== 'in').length) +
        ' low/out stock lines. Try asking about SKU-402 or SO-1042.'
      );
    },
    [orders, products]
  );

  const pendingCount = useMemo(
    () => keshuQueue.filter((a) => a.status === 'pending').length,
    [keshuQueue]
  );

  const value: ErpContextValue = {
    products,
    orders,
    users,
    activeUser,
    profileOrgLabel: INITIAL_PROFILE.orgLabel,
    profileModules: INITIAL_PROFILE.modules,
    keshuQueue,
    stockMovements,
    preferences,
    pendingCount,
    addProduct,
    updateProduct,
    adjustStock,
    createDraftOrder,
    advanceOrderStage,
    updateOrderCases,
    deleteDraftOrder,
    inviteUser,
    setUserStatus,
    updateUserAccess,
    updateProfileName,
    togglePreference,
    queueKeshuAction,
    decideKeshuAction,
    runKeshuRead,
  };

  return <ErpContext.Provider value={value}>{children}</ErpContext.Provider>;
}

export function useErp(): ErpContextValue {
  const ctx = useContext(ErpContext);
  if (!ctx) {
    throw new Error('Wrap your ERP routes in <ErpProvider> (see INTEGRATION.md).');
  }
  return ctx;
}
