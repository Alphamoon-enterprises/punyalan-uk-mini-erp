import { useEffect, useState, type ReactNode, type FormEvent } from "react";
import {
  Bell, Bot, ChevronDown, ChevronRight, CircleHelp, Command, LayoutDashboard,
  Menu, Moon, Plus, Search, Send, Settings2, Sun, X,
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
  const [activePage, setActivePage] = useState("login");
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

  const pageTitle = navigation.find((item) => item.path === activePage)?.label ?? (activePage === "notifications" ? "Notifications" : "Dashboard");

  if (["login", "signup", "forgot-password"].includes(activePage)) {
    return <AuthPage page={activePage} onNavigate={setActivePage}/>;
  }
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
        <button className="workspace-switcher" onClick={() => { setActivePage("settings"); setMobileNavOpen(false); }}>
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
          <button className="help-card" onClick={() => setAssistantOpen(true)}><CircleHelp size={18}/><div><strong>Need a hand?</strong><span>Ask Keshu AI anytime.</span></div></button>
          <button className="profile-row" onClick={() => setActivePage("team")}><div className="profile-avatar">S</div><div><strong>Sumin</strong><span>Business Admin · Preview</span></div><MoreHorizontal size={18}/></button>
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
            <button className="icon-button notification-button" onClick={() => setActivePage("notifications")} aria-label="Notifications"><Bell size={18}/><i/></button>
            <button className="topbar-avatar" onClick={() => setActivePage("team")} aria-label="Open profile">S</button>
          </div>
        </header>

        <div className="page-content">
          {activePage === "dashboard" && (
            <section className="welcome-row">
              <div><p className="eyebrow">FRIDAY, 8 JANUARY 2027</p><h1>Good morning, Sumin <span>✳</span></h1><p className="subheading">Here's what's happening with your business today.</p></div>
              <button className="primary-button" onClick={() => setActivePage("sales")}><Plus size={17}/> Create sales order</button>
            </section>
          )}

          {activePage === "dashboard" ? (
            <>
              <section className="metric-grid">
                <article className="metric-card sales-card clickable-card" role="button" tabIndex={0} onClick={() => setActivePage("reports")} onKeyDown={(e) => e.key === "Enter" && setActivePage("reports")}><div className="metric-top"><span>Total sales <small>THIS MONTH</small></span><span className="metric-icon"><ChartNoAxesCombined size={18}/></span></div><strong className="metric-value">{dashboard ? currency(dashboard.monthlySalesPence) : "—"}</strong><div className="metric-foot"><span className="trend"><ArrowUpRight size={14}/> {dashboard?.salesChangePercent ?? 0}%</span><span>compared to last month</span></div><div className="sales-sparkline"><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/></div></article>
                <MetricCard title="Open sales orders" value={dashboard?.openOrders ?? "—"} note="Across all customers" icon={<ShoppingCart size={18}/>} accent="lavender" onClick={() => setActivePage("sales")}/>
                <MetricCard title="Outstanding balance" value={dashboard ? currency(dashboard.outstandingPence) : "—"} note="Customer receivables" icon={<Wallet size={18}/>} accent="peach" onClick={() => setActivePage("finance")}/>
                <MetricCard title="Products in catalogue" value={dashboard?.productCount ?? "—"} note="Across all categories" icon={<Package size={18}/>} accent="mint" onClick={() => setActivePage("products")}/>
              </section>

              <section className="dashboard-grid">
                <article className="panel orders-panel">
                  <div className="panel-heading"><div><h2>Recent sales orders</h2><p>Your latest order activity</p></div><button className="text-button" onClick={() => setActivePage("sales")}>View all <ArrowUpRight size={15}/></button></div>
                  <div className="home-order-cards">{orders.map((order) => <button className="home-order-card" key={order.id} onClick={() => setActivePage("sales")}><span className="home-order-main"><strong>{order.customer}</strong><small>{order.id} · {new Date(order.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}</small></span><span className="home-order-end"><strong>{currency(order.totalPence)}</strong><StatusPill status={order.status}/></span><ChevronRight size={16}/></button>)}</div>
                  <div className="panel-footer"><span>Showing {orders.length} recent orders</span><button className="text-button" onClick={() => setActivePage("sales")}>Open sales <ChevronRight size={14}/></button></div>
                </article>

                <article className="panel attention-panel">
                  <div className="panel-heading"><div><h2>Needs your attention</h2><p>Things to take care of</p></div><span className="attention-count">{alerts.length}</span></div>
                  <div className="alert-list">{alerts.map((alert) => <button className="alert-item" key={alert.id} onClick={() => setActivePage(alert.target)}><span className={`alert-icon ${alert.type}`}>{alert.type === "approval" ? <Clock3 size={17}/> : alert.type === "stock" ? <AlertTriangle size={17}/> : <Wallet size={17}/>}</span><span className="alert-copy"><strong>{alert.title}</strong><small>{alert.description}</small></span><ChevronRight size={16}/></button>)}</div>
                  <button className="panel-link" onClick={() => setActivePage("notifications")}>View all notifications <ArrowUpRight size={14}/></button>
                </article>
              </section>

              <section className="quick-actions panel dashboard-actions"><div className="panel-heading"><div><h2>Shortcuts</h2><p>Common tasks</p></div></div><div className="quick-action-grid"><QuickAction icon={<Plus size={17}/>} label="New order" onClick={() => setActivePage("sales")}/><QuickAction icon={<Users size={17}/>} label="Add customer" onClick={() => setActivePage("customers")}/><QuickAction icon={<Package size={17}/>} label="Add product" onClick={() => setActivePage("products")}/></div></section>
            </>
          ) : (
            <ModulePage page={activePage} title={pageTitle}/>
          )}
        </div>
      </main>

      {!mobileNavOpen && <nav className="mobile-bottom-nav" aria-label="Main navigation">
        <button className={activePage==="dashboard"?"selected":""} onClick={()=>setActivePage("dashboard")}><LayoutDashboard size={19}/><span>Home</span></button>
        <button className={activePage==="sales"?"selected":""} onClick={()=>setActivePage("sales")}><ShoppingCart size={19}/><span>Sales</span></button>
        <button className={activePage==="products"?"selected":""} onClick={()=>setActivePage("products")}><Package size={19}/><span>Products</span></button>
        <button className={activePage==="customers"?"selected":""} onClick={()=>setActivePage("customers")}><Users size={19}/><span>Customers</span></button>
        <button onClick={()=>setMobileNavOpen(true)}><Menu size={19}/><span>More</span></button>
      </nav>}
      <button className={`assistant-fab ${assistantOpen ? "assistant-fab-open" : ""}`} onClick={() => setAssistantOpen(!assistantOpen)} aria-label="Open Keshu AI">{assistantOpen ? <X size={22}/> : <Bot size={23}/>}<span className="assistant-pulse"/></button>
      {assistantOpen && <section className="assistant-panel"><header><div className="assistant-brand"><div><Bot size={19}/></div><span><strong>Keshu AI</strong><small>Your business companion</small></span></div><button className="icon-button" onClick={() => setAssistantOpen(false)} aria-label="Close assistant"><X size={17}/></button></header><div className="assistant-body"><div className="assistant-message"><span className="assistant-mini-avatar"><Bot size={16}/></span><div><strong>Hello Sumin! 👋</strong><p>I'm here to help you manage Punyalan UK. What would you like to work on today?</p></div></div><div className="suggestion-chips"><button onClick={() => setActivePage("sales")}>Create an order</button><button onClick={() => setActivePage("products")}>Manage catalogue</button><button onClick={() => setActivePage("customers")}>Find a customer</button></div></div><form className="assistant-input" onSubmit={(event) => { event.preventDefault(); setAssistantMessage(""); }}><input value={assistantMessage} onChange={(event) => setAssistantMessage(event.target.value)} placeholder="Ask Keshu anything..."/><button type="submit" aria-label="Send message"><Send size={17}/></button></form></section>}
    </div>
  );
}



type ModuleRow = { cells: string[]; status?: string };
const moduleContent: Record<string, { kicker: string; description: string; stats: [string,string][]; columns: string[]; rows: ModuleRow[]; primary: string }> = {
  sales: { kicker:"ORDER MANAGEMENT", description:"Create, review and fulfil customer orders from one place.", primary:"Create sales order", stats:[["Open orders","24"],["Awaiting approval","8"],["Ready to dispatch","6"],["This month","£12,450"]], columns:["ORDER","CUSTOMER","ORDER DATE","DUE DATE","TOTAL","STATUS"], rows:[
    {cells:["SO-2027-0018","ABC Stores","08 Jan 2027","10 Jan 2027","£1,845.00","Processing"],status:"Processing"},{cells:["SO-2027-0017","Green Mart","08 Jan 2027","11 Jan 2027","£925.00","Pending approval"],status:"Pending approval"},{cells:["SO-2027-0016","City Foods","07 Jan 2027","09 Jan 2027","£2,470.00","Dispatched"],status:"Dispatched"},{cells:["SO-2027-0015","Northside Grocers","06 Jan 2027","08 Jan 2027","£763.00","Delivered"],status:"Delivered"},{cells:["SO-2027-0014","Fresh Basket","05 Jan 2027","09 Jan 2027","£1,389.00","Pending approval"],status:"Pending approval"}]},
  customers: { kicker:"CUSTOMER DIRECTORY", description:"Customer accounts, contacts, credit terms and balances.", primary:"Add customer", stats:[["Active customers","38"],["New this month","4"],["Outstanding","£3,280"],["Overdue accounts","2"]], columns:["CUSTOMER","CONTACT","EMAIL","PAYMENT TERMS","BALANCE","STATUS"], rows:[
    {cells:["ABC Stores","Amelia Brown","amelia@abcstores.co.uk","Net 30","£845.00","Active"],status:"Active"},{cells:["Green Mart","Oliver James","accounts@greenmart.co.uk","Net 14","£1,125.00","Active"],status:"Active"},{cells:["City Foods","Noah Wilson","finance@cityfoods.co.uk","Net 30","£0.00","Active"],status:"Active"},{cells:["Northside Grocers","Isla Taylor","office@northside.co.uk","Net 14","£760.00","On hold"],status:"On hold"},{cells:["Fresh Basket","Jack Thomas","hello@freshbasket.co.uk","Prepaid","£550.00","Active"],status:"Active"}]},
  products: { kicker:"PRODUCT CATALOGUE", description:"Maintain product details, pricing, categories and reorder levels.", primary:"Add product", stats:[["Total products","156"],["Active","148"],["Low stock","3"],["Categories","12"]], columns:["SKU","PRODUCT","CATEGORY","SELLING PRICE","IN STOCK","STATUS"], rows:[
    {cells:["PUN-001","Premium Basmati Rice 5kg","Grains","£12.99","42","Active"],status:"Active"},{cells:["PUN-002","Red Lentils 1kg","Pulses","£3.49","8","Low stock"],status:"Low stock"},{cells:["PUN-003","Coconut Oil 1L","Oils","£8.75","26","Active"],status:"Active"},{cells:["PUN-004","Kerala Banana Chips 250g","Snacks","£2.95","5","Low stock"],status:"Low stock"},{cells:["PUN-005","Turmeric Powder 500g","Spices","£4.25","0","Out of stock"],status:"Out of stock"}]},
  vendors: { kicker:"SUPPLIER DIRECTORY", description:"Supplier contacts, terms and purchasing relationships.", primary:"Add vendor", stats:[["Active vendors","14"],["Preferred vendors","5"],["Open purchase orders","6"],["Due for review","2"]], columns:["VENDOR","CONTACT","EMAIL","TERMS","LAST PURCHASE","STATUS"], rows:[
    {cells:["South Indian Foods Ltd","Raj Kumar","sales@sifoods.co.uk","Net 30","06 Jan 2027","Active"],status:"Active"},{cells:["Spice Route Wholesale","Priya Nair","orders@spiceroute.co.uk","Net 14","04 Jan 2027","Preferred"],status:"Preferred"},{cells:["Green Valley Imports","Daniel Mathew","trade@greenvalley.co.uk","Net 30","29 Dec 2026","Active"],status:"Active"},{cells:["Kerala Fresh Supplies","Anil Thomas","hello@keralafresh.co.uk","Prepaid","18 Dec 2026","Review"],status:"Review"}]},
  inventory: { kicker:"STOCK CONTROL", description:"Stock on hand, warehouse locations, movements and reorder alerts.", primary:"Record stock movement", stats:[["Stock value","£18,420"],["Units on hand","2,846"],["Low stock items","3"],["Pending adjustments","2"]], columns:["SKU","PRODUCT","LOCATION","ON HAND","REORDER AT","STOCK STATUS"], rows:[
    {cells:["PUN-001","Premium Basmati Rice 5kg","Main warehouse","42","20","Healthy"],status:"Healthy"},{cells:["PUN-002","Red Lentils 1kg","Main warehouse","8","15","Low stock"],status:"Low stock"},{cells:["PUN-003","Coconut Oil 1L","Warehouse B","26","10","Healthy"],status:"Healthy"},{cells:["PUN-004","Kerala Banana Chips 250g","Main warehouse","5","12","Low stock"],status:"Low stock"},{cells:["PUN-005","Turmeric Powder 500g","Warehouse B","0","10","Out of stock"],status:"Out of stock"}]},
  purchases: { kicker:"PURCHASE MANAGEMENT", description:"Purchase orders, goods received and supplier invoices.", primary:"Create purchase order", stats:[["Open POs","6"],["Awaiting delivery","3"],["Goods received this month","18"],["Pending bills","£2,460"]], columns:["PO NUMBER","SUPPLIER","CREATED","EXPECTED","TOTAL","STATUS"], rows:[
    {cells:["PO-2027-004","South Indian Foods Ltd","08 Jan 2027","12 Jan 2027","£1,240.00","Sent"],status:"Sent"},{cells:["PO-2027-003","Spice Route Wholesale","06 Jan 2027","10 Jan 2027","£680.00","Part received"],status:"Part received"},{cells:["PO-2027-002","Green Valley Imports","04 Jan 2027","09 Jan 2027","£540.00","Awaiting delivery"],status:"Awaiting delivery"}]},
  finance: { kicker:"FINANCE OVERVIEW", description:"Track receivables, payables, cash movement and financial health.", primary:"Record transaction", stats:[["Receivables","£3,280"],["Payables","£2,460"],["Cash received","£8,420"],["Overdue invoices","2"]], columns:["REFERENCE","PARTY","TYPE","ISSUE DATE","DUE DATE","AMOUNT","STATUS"], rows:[
    {cells:["INV-1048","ABC Stores","Sales invoice","02 Jan 2027","01 Feb 2027","£845.00","Unpaid"],status:"Unpaid"},{cells:["INV-1047","Green Mart","Sales invoice","28 Dec 2026","11 Jan 2027","£1,125.00","Overdue"],status:"Overdue"},{cells:["BILL-208","South Indian Foods Ltd","Supplier bill","06 Jan 2027","05 Feb 2027","£1,240.00","Unpaid"],status:"Unpaid"}]},
  reports: { kicker:"BUSINESS INTELLIGENCE", description:"A snapshot of sales, margins, stock and customer performance.", primary:"Export report", stats:[["Sales this month","£12,450"],["Orders","24"],["Average order","£518.75"],["Gross margin","28.4%"]], columns:["REPORT","PERIOD","LAST UPDATED","OWNER","FORMAT",""], rows:[
    {cells:["Sales summary","January 2027","08 Jan 2027","Sumin","PDF","Ready"]},{cells:["Stock valuation","January 2027","08 Jan 2027","Sumin","XLSX","Ready"]},{cells:["Customer balances","January 2027","07 Jan 2027","Sumin","PDF","Ready"]},{cells:["Product performance","Q4 2026","02 Jan 2027","Sumin","XLSX","Ready"]}]},
  documents: { kicker:"DOCUMENT CENTRE", description:"A shared place for invoices, supplier files and business records.", primary:"Upload document", stats:[["Total documents","86"],["Awaiting review","4"],["Invoices","32"],["Storage used","18 MB"]], columns:["DOCUMENT","CATEGORY","RELATED TO","UPLOADED","UPLOADED BY","STATUS"], rows:[
    {cells:["Invoice_INV-1048.pdf","Sales invoice","ABC Stores","08 Jan 2027","Sumin","Approved"],status:"Approved"},{cells:["SouthIndianFoods_PriceList.pdf","Supplier price list","South Indian Foods Ltd","07 Jan 2027","Sumin","Needs review"],status:"Needs review"},{cells:["PO-2027-003.pdf","Purchase order","Spice Route Wholesale","06 Jan 2027","Sumin","Approved"],status:"Approved"},{cells:["Product-catalogue.xlsx","Product catalogue","Punyalan UK","03 Jan 2027","Sumin","Draft"],status:"Draft"}]},
  team: { kicker:"PEOPLE & PERMISSIONS", description:"Manage workspace members, roles and access to business information.", primary:"Invite team member", stats:[["Team members","4"],["Admins","2"],["Pending invites","1"],["Roles","3"]], columns:["MEMBER","EMAIL","ROLE","LAST ACTIVE","JOINED","STATUS"], rows:[
    {cells:["Sumin","sumin@punyalan.co.uk","Business Admin","Just now","02 Jan 2027","Active"],status:"Active"},{cells:["Alphamon Super Admin","admin@alphamoon.in","Super Admin","Today","01 Jan 2027","Active"],status:"Active"},{cells:["Meera Nair","meera@punyalan.co.uk","Sales Manager","Yesterday","03 Jan 2027","Active"],status:"Active"},{cells:["Arun Thomas","arun@punyalan.co.uk","Inventory","—","Invite sent","Invited"],status:"Invited"}]},
  settings: { kicker:"WORKSPACE SETTINGS", description:"Business profile, preferences, numbering and operational defaults.", primary:"Save changes", stats:[["Workspace","Punyalan UK"],["Currency","GBP (£)"],["Timezone","Europe/London"],["Financial year","April – March"]], columns:["SETTING","CURRENT VALUE","DESCRIPTION"], rows:[
    {cells:["Business name","Punyalan UK","Shown across documents and workspace"]},{cells:["Base currency","GBP (£)","Default currency for transactions"]},{cells:["Timezone","Europe/London","Used for dates and activity timestamps"]},{cells:["Order numbering","SO-YYYY-####","Automatic sales order reference format"]},{cells:["Low stock alerts","Enabled","Notify when stock reaches reorder level"]}]},
  notifications: { kicker:"ACTIVITY CENTRE", description:"Review workspace alerts, approvals, stock warnings and payment reminders.", primary:"View sales orders", stats:[["Unread","3"],["Orders to review","8"],["Stock alerts","3"],["Payment reminders","2"]], columns:["NOTIFICATION","DETAIL","DATE","STATUS"], rows:[{cells:["Orders awaiting approval","8 orders need review","08 Jan 2027","Unread"],status:"Unread"},{cells:["Low stock alert","3 products below reorder level","08 Jan 2027","Unread"],status:"Unread"},{cells:["Overdue customer balances","2 accounts need follow-up","07 Jan 2027","Unread"],status:"Unread"}]},
  search: { kicker:"WORKSPACE SEARCH", description:"Search across orders, customers, products and documents.", primary:"Search", stats:[["Search scope","All modules"],["Recent searches","3"],["Indexed records","1,284"],["Demo mode","On"]], columns:["RESULT","TYPE","REFERENCE","UPDATED","STATUS"], rows:[{cells:["ABC Stores","Customer","CUS-001","08 Jan 2027","Active"]},{cells:["SO-2027-0018","Sales order","SO-2027-0018","08 Jan 2027","Processing"]},{cells:["Premium Basmati Rice 5kg","Product","PUN-001","07 Jan 2027","Active"]}]}
};

function ModulePage({page,title}:{page:string;title:string}) {
  const data = moduleContent[page] ?? moduleContent.search;
  const [query,setQuery] = useState("");
  const [selected,setSelected] = useState<ModuleRow|null>(null);
  const [creating,setCreating] = useState(false);
  const [notice,setNotice] = useState("");
  const filtered = data.rows.filter(row => row.cells.join(" ").toLowerCase().includes(query.toLowerCase()));
  const primary = data.primary;
  const fields = page==="sales" ? ["Customer","Order date","Delivery date","Notes"] : page==="customers" ? ["Customer name","Contact person","Email","Phone","Payment terms"] : page==="products" ? ["Product name","SKU","Category","Selling price","Opening stock"] : page==="vendors" ? ["Vendor name","Contact person","Email","Payment terms"] : page==="inventory" ? ["Product","Movement type","Quantity","Location","Reference"] : page==="purchases" ? ["Supplier","Order date","Expected delivery","Notes"] : page==="finance" ? ["Party","Transaction type","Amount","Date","Reference"] : page==="documents" ? ["Document name","Category","Related record"] : page==="team" ? ["Name","Email","Role"] : ["Name","Value","Description"];
  if (creating) return <section className="module-page">
    <div className="module-intro"><div><p className="eyebrow">DEMO WORKSPACE</p><h1>{primary}</h1><p className="subheading">Preview the {title.toLowerCase()} form.</p></div><button className="filter-button" onClick={()=>setCreating(false)}>Cancel</button></div>
    <article className="panel module-form-panel"><p className="form-note">Sample form · Nothing will be saved</p>{fields.map((field,i)=><label className="demo-field" key={field}><span>{field}{i===0?" *":""}</span>{field.toLowerCase().includes("notes")||field.toLowerCase().includes("description")?<textarea placeholder={"Enter "+field.toLowerCase()}/>:<input placeholder={"Enter "+field.toLowerCase()}/>}</label>)}<button className="primary-button" onClick={()=>{setCreating(false);setNotice("Demo only: no record was saved.")}}>Preview save</button></article>
    {notice&&<div className="demo-notice">{notice}<button onClick={()=>setNotice("")}>×</button></div>}
  </section>;
  if (selected) return <section className="module-page">
    <div className="module-intro"><div><p className="eyebrow">{title.toUpperCase()} · DEMO RECORD</p><h1>{selected.cells[0]}</h1><p className="subheading">{selected.cells.slice(1,3).join(" · ")}</p></div><button className="filter-button" onClick={()=>setSelected(null)}><ChevronRight size={15}/> Back to list</button></div>
    <article className="panel module-detail-panel"><h2>Record details</h2>{data.columns.map((column,i)=><div className="detail-row" key={column+i}><span>{column||"Status"}</span><strong>{selected.cells[i]??"—"}</strong></div>)}<div className="detail-actions"><button className="primary-button" onClick={()=>{setSelected(null);setCreating(true);}}>Edit record</button><button className="filter-button" onClick={()=>setSelected(null)}>Back to records</button></div></article>
    {notice&&<div className="demo-notice">{notice}<button onClick={()=>setNotice("")}>×</button></div>}
  </section>;
  return <section className="module-page">
    <div className="module-intro"><div><h1>{title}</h1><p className="subheading">{data.description}</p></div><button className="primary-button" onClick={()=>setCreating(true)}><Plus size={16}/>{primary}</button></div>
    <div className="module-stat-grid">{data.stats.map(([label,value])=><article className="module-stat" key={label}><span>{label}</span><strong>{value}</strong></article>)}</div>
    <article className="panel module-table-panel">
      <div className="module-toolbar"><div><h2>{page==="sales"?"Sales orders":page==="customers"?"Customers":page==="products"?"Products":page==="vendors"?"Vendors":page==="inventory"?"Stock":page==="purchases"?"Purchase orders":page==="finance"?"Transactions":page==="reports"?"Reports":page==="documents"?"Documents":page==="team"?"Team members":page==="settings"?"Preferences":"Search results"}</h2><p>{filtered.length} demo records</p></div><div className="module-tools"><input aria-label={"Search "+title} value={query} onChange={e=>setQuery(e.target.value)} placeholder={"Search "+title.toLowerCase()+"..."}/></div></div>
      <div className="mobile-record-list">{filtered.map((row,i)=><button className="mobile-record" key={i} onClick={()=>setSelected(row)}><span className="mobile-record-main"><strong>{row.cells[0]}</strong><small>{row.cells.slice(1,3).join(" · ")}</small><small>{row.cells.slice(3,row.status?row.cells.length-1:row.cells.length).join(" · ")}</small></span><span className="mobile-record-end">{row.status&&<span className={"status-pill "+(row.status==="Delivered"||row.status==="Active"||row.status==="Healthy"||row.status==="Approved"||row.status==="Ready"?"success":row.status==="Processing"||row.status==="Sent"||row.status==="Draft"?"neutral":"warning")}>{row.status}</span>}<ChevronRight size={16}/></span></button>)}</div>
      {filtered.length===0&&<p className="empty-state">No matching records.</p>}
      <div className="module-table-footer"><span>{filtered.length} records</span><span>Demo data · Not saved</span></div>
    </article>
    {notice&&<div className="demo-notice">{notice}<button onClick={()=>setNotice("")}>×</button></div>}
  </section>;
}


function AuthPage({page,onNavigate}:{page:string;onNavigate:(page:string)=>void}) {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [name,setName]=useState("");
  const heading=page==="signup"?"Create your workspace account":page==="forgot-password"?"Reset your password":"Welcome back";
  const submit=(event:FormEvent)=>{event.preventDefault();onNavigate("dashboard");};
  return <main className="auth-screen"><section className="auth-card"><div className="auth-brand"><span className="brand-mark">P</span><div><strong>Punyalan UK</strong><small>MINI ERP</small></div></div><p className="eyebrow">BUSINESS WORKSPACE</p><h1>{heading}</h1><p className="subheading">{page==="login"?"Sign in to continue to your business workspace.":page==="signup"?"Set up your account to get started.":"Enter your email and we'll prepare a reset link."}</p><form onSubmit={submit} className="auth-form">{page==="signup"&&<label className="demo-field"><span>Your name</span><input required value={name} onChange={e=>setName(e.target.value)} placeholder="Full name"/></label>}<label className="demo-field"><span>Email address</span><input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com"/></label>{page!=="forgot-password"&&<label className="demo-field"><span>Password</span><input required type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter password"/></label>}<button className="primary-button auth-submit" type="submit">{page==="signup"?"Create account":page==="forgot-password"?"Send reset link":"Sign in"}</button></form>{page==="login"?<><button className="auth-link" onClick={()=>onNavigate("forgot-password")}>Forgot password?</button><p className="auth-switch">New to Punyalan UK? <button onClick={()=>onNavigate("signup")}>Create an account</button></p></>:<p className="auth-switch"><button onClick={()=>onNavigate("login")}>Back to sign in</button></p>}<p className="auth-demo-note">Preview mode · Authentication is not connected yet. Submitting opens the demo workspace.</p></section></main>;
}

function MetricCard({ title, value, note, icon, accent, onClick }: { title: string; value: string | number; note: string; icon: ReactNode; accent: string; onClick: () => void }) {
  return <button type="button" className="metric-card clickable-card" onClick={onClick}><div className="metric-top"><span>{title}</span><span className={`metric-icon ${accent}`}>{icon}</span></div><strong className="metric-value">{value}</strong><div className="metric-foot"><span>{note}</span></div></button>;
}

function StatusPill({ status }: { status: string }) {
  const tone = status === "Delivered" ? "success" : status === "Dispatched" ? "info" : status === "Processing" ? "neutral" : "warning";
  return <span className={`status-pill ${tone}`}>{status === "Delivered" && <CheckCircle2 size={12}/>} {status}</span>;
}

function QuickAction({ icon, label, onClick }: { icon: ReactNode; label: string; onClick: () => void }) {
  return <button className="quick-action" onClick={onClick}><span>{icon}</span>{label}<ChevronRight size={14}/></button>;
}

export default App;