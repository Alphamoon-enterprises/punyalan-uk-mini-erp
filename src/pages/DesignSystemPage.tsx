import React, { useState } from 'react';
import { ArrowLeft, Bot, Check, ClipboardList, Copy, Fingerprint, LayoutDashboard, Receipt, Search, ShieldCheck, Sparkles, Truck, Users } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import './Pages.css';
import './DesignSystemPage.css';

export interface DesignSystemPageProps {
  onNavigate: (route: '/' | '/login' | '/welcome' | '/app' | '/design-system') => void;
}
const SWATCHES = [
  { name:'Accent',token:'--pnl-accent',hex:'#4a3580',darkText:false },
  { name:'Hover',token:'--pnl-accent-hover',hex:'#382664',darkText:false },
  { name:'Bright',token:'--pnl-accent-strong',hex:'#6347ad',darkText:false },
  { name:'Dark BG',token:'--pnl-bg-dark',hex:'#1b1822',darkText:false },
  { name:'Charcoal',token:'--pnl-charcoal',hex:'#23202a',darkText:false },
  { name:'Muted',token:'--pnl-muted',hex:'#5c5768',darkText:false },
  { name:'Surface Tint',token:'--pnl-surface-tint',hex:'#f3f1f7',darkText:true },
  { name:'White',token:'--pnl-bg-light',hex:'#ffffff',darkText:true },
];
const ICONS = [
  {label:'Overview',Icon:LayoutDashboard},{label:'Orders',Icon:ClipboardList},{label:'CRM',Icon:Users},
  {label:'Accounts',Icon:Receipt},{label:'Dispatch',Icon:Truck},{label:'Biometrics',Icon:Fingerprint},
  {label:'Security',Icon:ShieldCheck},{label:'Keshu AI',Icon:Bot},{label:'Sparkles',Icon:Sparkles},{label:'Search',Icon:Search},
];
export const DesignSystemPage:React.FC<DesignSystemPageProps>=({onNavigate})=>{
 const [copiedHex,setCopiedHex]=useState<string|null>(null);
 const [sampleName,setSampleName]=useState('Kochi Spice Co.');
 const [vatBand,setVatBand]=useState('20');
 const [autoSync,setAutoSync]=useState(true);
 const copyHex=async(hex:string)=>{try{await navigator.clipboard.writeText(hex);setCopiedHex(hex);window.setTimeout(()=>setCopiedHex(curr=>curr===hex?null:curr),1400);}catch{setCopiedHex(hex);}};
 return <div className="pnl-page"><header className="pnl-topbar"><BrandLogo variant="header"/><div className="pnl-topbar-actions"><button type="button" className="pnl-btn-secondary" onClick={()=>onNavigate('/app')}><ArrowLeft size={15}/><span>Dashboard</span></button></div></header>
 <main className="pnl-container" style={{display:'grid',gap:28,paddingBlock:32}}>
 <section className="pnl-hero" style={{paddingBlock:0}}><span className="pnl-pill-badge">Styleguide · /design-system</span><h1 className="pnl-display-title pnl-display-sm">Punyalan Design System</h1><p className="pnl-lead">Live specimen for dark purple, charcoal, and white tokens, typography, controls, icons, and cards.</p></section>
 <section className="pnl-panel"><div className="pnl-panel-head"><h2>Colours</h2></div><div className="pnl-ds-swatches">{SWATCHES.map(s=><button key={s.token} type="button" onClick={()=>copyHex(s.hex)} className="pnl-ds-swatch" style={{background:s.hex,color:s.darkText?'#23202a':'#fff'}}><div className="pnl-ds-swatch-top"><strong>{s.name}</strong>{copiedHex===s.hex?<Check size={15}/>:<Copy size={15}/>}</div><div><div className="pnl-ds-mono">{s.hex}</div><div className="pnl-ds-token">{s.token}</div></div></button>)}</div></section>
 <section className="pnl-panel"><div className="pnl-panel-head"><h2>Fonts</h2></div><div className="pnl-ds-stack"><div><div className="pnl-ds-caption">Display — Impact</div><div className="pnl-heading pnl-ds-display">Smart. Simple. Seamless.</div></div><div><div className="pnl-ds-caption">UI — Montserrat</div><div className="pnl-ds-ui">Dispatch Queue · £14,820.00 (tabular)</div></div><div><div className="pnl-ds-caption">Body — Lato</div><p className="pnl-lead pnl-ds-body">Shared storefront stock, UK VAT bands, and Keshu AI summaries.</p></div></div></section>
 <section className="pnl-panel"><div className="pnl-panel-head"><h2>Form Elements &amp; Actions</h2></div><div className="pnl-ds-form"><div className="pnl-field"><label htmlFor="ds-customer">Customer Name</label><input id="ds-customer" className="pnl-input" value={sampleName} onChange={e=>setSampleName(e.target.value)}/></div><div className="pnl-field"><label htmlFor="ds-vat">UK VAT Rate</label><select id="ds-vat" className="pnl-select" value={vatBand} onChange={e=>setVatBand(e.target.value)}><option value="20">Standard (20%)</option><option value="5">Reduced (5%)</option><option value="0">Zero-rated (0%)</option></select></div><label className="pnl-ds-checkbox"><input type="checkbox" checked={autoSync} onChange={e=>setAutoSync(e.target.checked)}/><span>Auto-sync with shared storefront DB</span></label><div className="pnl-ds-actions"><button type="button" className="pnl-btn-primary">Primary Purple</button><button type="button" className="pnl-btn-secondary">Secondary</button><button type="button" className="pnl-btn-primary" disabled>Disabled</button></div></div></section>
 <section className="pnl-panel"><div className="pnl-panel-head"><h2>Icons</h2></div><div className="pnl-ds-icons">{ICONS.map(({label,Icon})=><div className="pnl-ds-icon" key={label}><Icon size={20} color="#4a3580"/><span>{label}</span></div>)}</div></section>
 <section className="pnl-panel"><div className="pnl-panel-head"><h2>Cards</h2></div><div className="pnl-kpi-grid pnl-ds-kpis"><div className="pnl-kpi-card is-gold"><span className="pnl-kpi-label">Tint 1</span><span className="pnl-kpi-value">£4,290</span></div><div className="pnl-kpi-card is-blue"><span className="pnl-kpi-label">Tint 2</span><span className="pnl-kpi-value">18 Orders</span></div><div className="pnl-kpi-card is-purple"><span className="pnl-kpi-label">Tint 3</span><span className="pnl-kpi-value">20% VAT</span></div><div className="pnl-kpi-card pnl-ds-dark-card"><span className="pnl-kpi-label">Dark Surface</span><span className="pnl-kpi-value">Keshu AI</span></div></div></section>
 </main></div>;
};
