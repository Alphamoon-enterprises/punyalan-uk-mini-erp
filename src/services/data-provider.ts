import mockData from "../data/mock-data.json";

export type OrderStatus = "Processing" | "Pending approval" | "Dispatched" | "Delivered";

export interface SalesOrderSummary {
  id: string;
  customer: string;
  date: string;
  totalPence: number;
  status: OrderStatus;
}

export interface DashboardData {
  monthlySalesPence: number;
  salesChangePercent: number;
  openOrders: number;
  pendingApprovals: number;
  outstandingPence: number;
  productCount: number;
  customerCount: number;
  lowStockCount: number;
}

export interface BusinessAlert {
  id: string;
  type: "approval" | "stock" | "payment";
  title: string;
  description: string;
  target: string;
}

export interface MockData {
  business: { name: string; subtitle: string; currency: string };
  dashboard: DashboardData;
  orders: SalesOrderSummary[];
  alerts: BusinessAlert[];
  navigation: { label: string; icon: string; path: string; group: string; count?: number }[];
}

const data = mockData as MockData;

export interface DataProvider {
  getDashboard(): Promise<DashboardData>;
  getRecentOrders(): Promise<SalesOrderSummary[]>;
  getAlerts(): Promise<BusinessAlert[]>;
  getBusiness(): Promise<MockData["business"]>;
  getNavigation(): Promise<MockData["navigation"]>;
}

export const mockDataProvider: DataProvider = {
  async getDashboard() { return data.dashboard; },
  async getRecentOrders() { return data.orders; },
  async getAlerts() { return data.alerts; },
  async getBusiness() { return data.business; },
  async getNavigation() { return data.navigation; },
};