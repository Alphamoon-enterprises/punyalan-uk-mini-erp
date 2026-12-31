import { useEffect, useState, type ReactNode } from "react";
import {
  Bell, Bot, ChevronDown, ChevronRight, CircleHelp, Command, LayoutDashboard,
  Menu, Moon, Plus, Search, Send, Settings2, Sparkles, Sun, X,
  ShoppingCart, Users, Package, Truck, Warehouse, ReceiptText, Wallet,
  ChartNoAxesCombined, Files, ShieldCheck, ArrowUpRight, AlertTriangle,
  CheckCircle2, Clock3, MoreHorizontal
} from "lucide-react";
import {
  mockDataProvider, type BusinessAlert, type DashboardData, type SalesOrderSummary
} from "./services/data-provider";

const iconMap = {
  LayoutDashboard, ShoppingCart, Users, Package, Truck, Warehouse,
  ReceiptText, Wallet, ChartNoAxesCombined, Files, ShieldCheck, Settings2
};

type NavigationItem = {
  label: string; icon: string; path: string; group: string; count?: number;
};

const currency = (pence: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(pence / 100);

function App() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [orders, setOrders] = useState<SalesOrderSummary[]>([]);
  const [alerts, setAlerts] = useState<BusinessAlert[]>([]);
  const [navigation, setNavigation] = useState<NavigationItem[]>([]);
  const [businessName, setBusinessName] = useState("Punyalan UK");
  const [activePage, setActivePage] = useState("dashboard");
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantMessage, setAssistantMessage] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    void Promise.all([
      mockDataProvider.getDashboard(),
      mockDataProvider.getRecentOrders(),
      mockDataProvider.getAlerts(),
      mockDataProvider.getNavigation(),
      mockDataProvider.getBusiness(),
    ]).then(([nextDashboard, nextOrders, nextAlerts, nextNavigation, business]) => {
      setDashboard(nextDashboard);
      setOrders(nextOrders);
      setAlerts(nextAlerts);
      setNavigation(nextNavigation);
      setBusinessName(business.name);
    });
  }, []);

  const pageTitle = navigation.find((item) => item.path === activePage)?.label ?? "Dashboard";
  const groupedNavigation = navigation.reduce<Record<string, NavigationItem[]>>((groups, item) => {
    (groups[item.group] ??= []).push(item);
    return groups;
  }, {});

  return (
    <div className={darkMode ? "app-shell dark" : "app-shell"}>
      <aside className={`sidebar ${mobileNavOpen ? "sidebar-open" : ""}`}>
        <div className="brand-lockup">
          <div className="brand-mark">P</div>
          <div><strong>{businessName}</strong><span>MINI ERP</span></div>
          <button className="icon-button sidebar-close" onClick={() => setMobileNavOpen(false)} aria-label="Close navigation"><X size={18}/></button>
        </div>
        <button className="workspace-switcher">
          <div className="workspace-avatar">PU</div>
          <div><strong>Punyalan UK</strong><span>Business workspace</span></div>
          <ChevronDown size={16}/>
        </button>
        <nav className="main-nav" aria-label="Main navigation">
          {Object.entries(groupedNavigation).map(([group, items]) => (
            <div className="nav-group" key={group}>
              <p className="nav-heading">{group}</p>
              {items.map((item) => {
                const Icon = iconMap[item.icon as keyof typeof iconMap] ?? LayoutDashboard;
                return (
                  <button key={item.path} className={`nav-item ${activePage === item.path ? "active" : ""}`} onClick={() => { setActivePage(item.path); setMobileNavOpen(false); }}>
                    <Icon size={17}/><span>{item.label}</span>
                    {item.count ? <em>{item.count}</em> : null}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><CircleHelp size={18}/><div><strong>Need a hand?</strong><span>Ask Keshu AI anytime.</span></div></div>
          <div className="profile-row"><div className="profile-avatar">S</div><div><strong>Sumin</strong><span>Business Admin · Preview</span></div><MoreHorizontal size={18}/></div>
        </div>
      </aside>

      {mobileNavOpen && <button className="mobile-scrim" onClick={() => setMobileNavOpen(false)} aria-label="Close menu"/>}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" onClick={() => setMobileNavOpen(true)} aria-label="Open navigation"><Menu size={20}/></button>
            <div className="breadcrumb"><span>Workspace</span><ChevronRight size={14}/><strong>{pageTitle}</strong></div>
          </div>
          <div className="topbar-actions">
            <button className="search-trigger" onClick={() => setActivePage("search")}><Search size={16}/><span>Search anything...</span><kbd><Command size={11}/> K</kbd></button>
            <button className="icon-button theme-toggle" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle theme">{darkMode ? <Sun size={18}/> : <Moon size={18}/>}</button>
            <button className="icon-button notification-button" aria-label="Notifications"><Bell size={18}/><i/></button>
            <div className="topbar-avatar">S</div>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div><p className="eyebrow">THURSDAY, 8 JANUARY 2027</p><h1>Good morning, Sumin <span>✳</span></h1><p className="subheading">Here's what's happening with your business today.</p></div>
            <button className="primary-button" onClick={() => setActivePage("sales")}><Plus size={17}/> Create sales order</button>
          </section>

          {activePage === "dashboard" ? (
            <>
              <section className="metric-grid">
                <article className="metric-card sales-card"><div className="metric-top"><span>Total sales <small>THIS MONTH</small></span><span className="metric-icon"><ChartNoAxesCombined size={18}/></span></div><strong className="metric-value">{dashboard ? currency(dashboard.monthlySalesPence) : "—"}</strong><div className="metric-foot"><span className="trend"><ArrowUpRight size={14}/> {dashboard?.salesChangePercent ?? 0}%</span><span>compared to last month</span></div><div className="sales-sparkline"><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/></div></article>
                <MetricCard title="Open sales orders" value={dashboard?.openOrders ?? "—"} note="Across all customers" icon={<ShoppingCart size={18}/>} accent="lavender"/>
                <MetricCard title="Outstanding balance" value={dashboard ? currency(dashboard.outstandingPence) : "—"} note="Customer receivables" icon={<Wallet size={18}/>} accent="peach"/>
                <MetricCard title="Products in catalogue" value={dashboard?.productCount ?? "—"} note="Across all categories" icon={<Package size={18}/>} accent="mint"/>
              </section>

              <section className="dashboard-grid">
                <article className="panel orders-panel">
                  <div className="panel-heading"><div><h2>Recent sales orders</h2><p>Your latest order activity</p></div><button className="text-button" onClick={() => setActivePage("sales")}>View all <ArrowUpRight size={15}/></button></div>
                  <div className="table-wrap"><table><thead><tr><th>ORDER</th><th>CUSTOMER</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th><th/></tr></thead><tbody>{orders.map((order) => <tr key={order.id}><td className="order-id">{order.id}</td><td>{order.customer}</td><td>{new Date(order.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}</td><td className="amount">{currency(order.totalPence)}</td><td><StatusPill status={order.status}/></td><td><button className="row-more" aria-label={`More options for ${order.id}`}><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table></div>
                  <div className="panel-footer"><span>Showing {orders.length} recent orders</span><button className="text-button" onClick={() => setActivePage("sales")}>Open sales <ChevronRight size={14}/></button></div>
                </article>

                <article className="panel attention-panel">
                  <div className="panel-heading"><div><h2>Needs your attention</h2><p>Things to take care of</p></div><span className="attention-count">{alerts.length}</span></div>
                  <div className="alert-list">{alerts.map((alert) => <button className="alert-item" key={alert.id} onClick={() => setActivePage(alert.target)}><span className={`alert-icon ${alert.type}`}>{alert.type === "approval" ? <Clock3 size={17}/> : alert.type === "stock" ? <AlertTriangle size={17}/> : <Wallet size={17}/>}</span><span className="alert-copy"><strong>{alert.title}</strong><small>{alert.description}</small></span><ChevronRight size={16}/></button>)}</div>
                  <button className="panel-link" onClick={() => setActivePage("notifications")}>View all notifications <ArrowUpRight size={14}/></button>
                </article>
              </section>

              <section className="bottom-grid">
                <article className="insight-card"><div className="insight-icon"><Sparkles size={18}/></div><div><span className="eyebrow">A LITTLE INSIGHT</span><h3>Keep your orders moving</h3><p>You have {dashboard?.pendingApprovals ?? 0} orders waiting for approval. Reviewing them helps keep fulfilment on track.</p><button className="text-button" onClick={() => setActivePage("sales")}>Review pending orders <ArrowUpRight size={14}/></button></div></article>
                <article className="quick-actions panel"><div className="panel-heading"><div><h2>Quick actions</h2><p>Get things done faster</p></div></div><div className="quick-action-grid"><QuickAction icon={<Plus size={17}/>} label="New order" onClick={() => setActivePage("sales")}/><QuickAction icon={<Users size={17}/>} label="Add customer" onClick={() => setActivePage("customers")}/><QuickAction icon={<Package size={17}/>} label="Add product" onClick={() => setActivePage("products")}/><QuickAction icon={<Truck size={17}/>} label="Add vendor" onClick={() => setActivePage("vendors")}/></div></article>
              </section>
            </>
          ) : (
            <section className="panel placeholder-panel"><div className="placeholder-icon"><LayoutDashboard size={22}/></div><span className="eyebrow">WORKSPACE MODULE</span><h2>{pageTitle}</h2><p>This section is part of the UI-first build. Its page layout and workflows will be added in the next UI milestone.</p><button className="primary-button" onClick={() => setActivePage("dashboard")}>Back to dashboard</button></section>
          )}
        </div>
      </main>

      <button className={`assistant-fab ${assistantOpen ? "assistant-fab-open" : ""}`} onClick={() => setAssistantOpen(!assistantOpen)} aria-label="Open Keshu AI">{assistantOpen ? <X size={22}/> : <Bot size={23}/>}<span className="assistant-pulse"/></button>
      {assistantOpen && <section className="assistant-panel"><header><div className="assistant-brand"><div><Bot size={19}/></div><span><strong>Keshu AI</strong><small>Your business companion</small></span></div><button className="icon-button" onClick={() => setAssistantOpen(false)} aria-label="Close assistant"><X size={17}/></button></header><div className="assistant-body"><div className="assistant-message"><span className="assistant-mini-avatar"><Bot size={16}/></span><div><strong>Hello Sumin! 👋</strong><p>I'm here to help you manage Punyalan UK. What would you like to work on today?</p></div></div><div className="suggestion-chips"><button onClick={() => setActivePage("sales")}>Create an order</button><button onClick={() => setActivePage("products")}>Manage catalogue</button><button onClick={() => setActivePage("customers")}>Find a customer</button></div></div><form className="assistant-input" onSubmit={(event) => { event.preventDefault(); setAssistantMessage(""); }}><input value={assistantMessage} onChange={(event) => setAssistantMessage(event.target.value)} placeholder="Ask Keshu anything..."/><button type="submit" aria-label="Send message"><Send size={17}/></button></form></section>}
    </div>
  );
}

function MetricCard({ title, value, note, icon, accent }: { title: string; value: string | number; note: string; icon: ReactNode; accent: string }) {
  return <article className="metric-card"><div className="metric-top"><span>{title}</span><span className={`metric-icon ${accent}`}>{icon}</span></div><strong className="metric-value">{value}</strong><div className="metric-foot"><span>{note}</span></div></article>;
}

function StatusPill({ status }: { status: string }) {
  const tone = status === "Delivered" ? "success" : status === "Dispatched" ? "info" : status === "Processing" ? "neutral" : "warning";
  return <span className={`status-pill ${tone}`}>{status === "Delivered" && <CheckCircle2 size={12}/>} {status}</span>;
}

function QuickAction({ icon, label, onClick }: { icon: ReactNode; label: string; onClick: () => void }) {
  return <button className="quick-action" onClick={onClick}><span>{icon}</span>{label}<ChevronRight size={14}/></button>;
}

export default App;