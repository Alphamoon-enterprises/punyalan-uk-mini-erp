export type VatBand = 0.2 | 0.05 | 0;

export interface CatalogItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  unitPriceGbp: number;
  vatRate: VatBand;
  storefrontStock: number;
}

export interface CustomerRecord {
  id: string;
  name: string;
  company: string;
  postcode: string;
  channel: 'Storefront' | 'Trade UK';
  balanceGbp: number;
  ordersCount: number;
  lastOrderDate: string;
}

export interface SalesOrderRecord {
  id: string;
  customerName: string;
  channel: 'Storefront' | 'Manual ERP';
  itemsSummary: string;
  netGbp: number;
  vatGbp: number;
  totalGbp: number;
  status: 'Paid' | 'Pending' | 'Dispatched';
  createdAt: string;
}

export interface LedgerEntry {
  id: string;
  ref: string;
  label: string;
  vatBand: '20% Std' | '5% Red' | '0% Zero';
  amountGbp: number;
  type: 'IN' | 'OUT';
  date: string;
}

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'cat-1',
    sku: 'PNY-SP-500',
    name: 'Malabar Spice Hamper (500g)',
    category: 'Shared Storefront',
    unitPriceGbp: 24.0,
    vatRate: 0,
    storefrontStock: 42,
  },
  {
    id: 'cat-2',
    sku: 'PNY-LD-012',
    name: 'Festive Laddu Box (12 pcs)',
    category: 'Confectionery',
    unitPriceGbp: 18.5,
    vatRate: 0.2,
    storefrontStock: 19,
  },
  {
    id: 'cat-3',
    sku: 'PNY-HM-004',
    name: 'Eco Kitchen Wrap Bundle',
    category: 'Home & Energy',
    unitPriceGbp: 15.0,
    vatRate: 0.05,
    storefrontStock: 8,
  },
  {
    id: 'cat-4',
    sku: 'PNY-CF-250',
    name: 'Idukki Roast Beans (250g)',
    category: 'Shared Storefront',
    unitPriceGbp: 12.0,
    vatRate: 0,
    storefrontStock: 64,
  },
];

export const INITIAL_CUSTOMERS: CustomerRecord[] = [
  {
    id: 'cus-1',
    name: 'Amal Nair',
    company: 'Kochi Kitchen London',
    postcode: 'E1 6AN',
    channel: 'Trade UK',
    balanceGbp: 420.0,
    ordersCount: 14,
    lastOrderDate: '30 Dec 2026',
  },
  {
    id: 'cus-2',
    name: 'Hannah Collins',
    company: 'Storefront Order #4821',
    postcode: 'M1 4BT',
    channel: 'Storefront',
    balanceGbp: 0.0,
    ordersCount: 3,
    lastOrderDate: '31 Dec 2026',
  },
  {
    id: 'cus-3',
    name: 'Rohan Menon',
    company: 'Bristol Pantry Ltd',
    postcode: 'BS1 5TR',
    channel: 'Trade UK',
    balanceGbp: 186.5,
    ordersCount: 9,
    lastOrderDate: '28 Dec 2026',
  },
];

export const INITIAL_ORDERS: SalesOrderRecord[] = [
  {
    id: 'SO-1048',
    customerName: 'Hannah Collins',
    channel: 'Storefront',
    itemsSummary: 'Malabar Spice Hamper × 2',
    netGbp: 48.0,
    vatGbp: 0.0,
    totalGbp: 48.0,
    status: 'Paid',
    createdAt: 'Today, 09:14',
  },
  {
    id: 'SO-1047',
    customerName: 'Amal Nair',
    channel: 'Manual ERP',
    itemsSummary: 'Festive Laddu Box × 10',
    netGbp: 185.0,
    vatGbp: 37.0,
    totalGbp: 222.0,
    status: 'Dispatched',
    createdAt: 'Yesterday',
  },
  {
    id: 'SO-1046',
    customerName: 'Rohan Menon',
    channel: 'Manual ERP',
    itemsSummary: 'Eco Kitchen Wrap Bundle × 6',
    netGbp: 90.0,
    vatGbp: 4.5,
    totalGbp: 94.5,
    status: 'Pending',
    createdAt: '30 Dec',
  },
];

export const INITIAL_LEDGER: LedgerEntry[] = [
  {
    id: 'ldg-1',
    ref: 'HMRC-VAT-Q4',
    label: 'Estimated UK VAT Reserve',
    vatBand: '20% Std',
    amountGbp: 1420.0,
    type: 'OUT',
    date: 'Due 07 Feb',
  },
  {
    id: 'ldg-2',
    ref: 'SF-SETTLE-89',
    label: 'Storefront Card Payout',
    vatBand: '0% Zero',
    amountGbp: 2890.0,
    type: 'IN',
    date: '31 Dec',
  },
  {
    id: 'ldg-3',
    ref: 'TRD-INV-312',
    label: 'Bristol Pantry Settlement',
    vatBand: '5% Red',
    amountGbp: 615.0,
    type: 'IN',
    date: '29 Dec',
  },
];

export function formatGbp(amount: number): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(amount);
}
