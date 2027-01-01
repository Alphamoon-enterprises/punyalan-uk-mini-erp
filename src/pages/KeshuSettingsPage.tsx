import React, { useState } from 'react';
import { ArrowLeft, Bot, Check, Lock, Plus, RotateCcw, Save, ShieldAlert, Trash2 } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import './Pages.css';
import './KeshuSettingsPage.css';

export type ErpRole = 'super_admin' | 'admin' | 'ops' | 'finance' | 'viewer';
export type KeshuTone = 'calm-buddy' | 'concise-ops' | 'strict-audit';
export interface KeshuRule { id: string; text: string; enabled: boolean; }
export interface KeshuConfig {
  displayName: string; tagline: string; avatarUrl: string; tone: KeshuTone;
  verbosity: 'short' | 'balanced' | 'detailed'; allowStorefrontReads: boolean;
  allowDraftOrders: boolean; requireApprovalForRefunds: boolean;
  redactCustomerPiiInLogs: boolean; rules: KeshuRule[];
}
export interface KeshuSettingsPageProps {
  currentRole: ErpRole;
  onNavigate: (route: '/' | '/login' | '/welcome' | '/app' | '/keshu-settings') => void;
  initialConfig?: KeshuConfig;
  onSaveConfig?: (config: KeshuConfig) => Promise<void> | void;
}
const DEFAULT_CONFIG: KeshuConfig = {
  displayName: 'Keshu AI', tagline: 'Quiet dispatch, VAT & storefront co-pilot',
  avatarUrl: '/assets/mithran-chat-head.png', tone: 'calm-buddy', verbosity: 'short',
  allowStorefrontReads: true, allowDraftOrders: true, requireApprovalForRefunds: true,
  redactCustomerPiiInLogs: true,
  rules: [
    { id: 'r-1', text: 'Always show GBP net, VAT band (20% / 5% / 0%), and gross total before drafting an order.', enabled: true },
    { id: 'r-2', text: 'Never send customer emails or trigger carrier dispatches without explicit human confirmation.', enabled: true },
    { id: 'r-3', text: 'Flag any stock item below 15 units during morning dispatch briefs.', enabled: true },
  ],
};
const AVATAR_PRESETS = [
  { label: 'Mithran Crop', url: '/assets/mithran-chat-head.png' },
  { label: 'Comic Buddy', url: '/assets/keshu-comic.png' },
];
const canManageKeshu = (role: ErpRole) => role === 'super_admin' || role === 'admin';

export const KeshuSettingsPage: React.FC<KeshuSettingsPageProps> = ({ currentRole, onNavigate, initialConfig = DEFAULT_CONFIG, onSaveConfig }) => {
  const authorized = canManageKeshu(currentRole);
  const [config, setConfig] = useState<KeshuConfig>(initialConfig);
  const [savedSnapshot, setSavedSnapshot] = useState<KeshuConfig>(initialConfig);
  const [newRuleText, setNewRuleText] = useState('');
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  if (!authorized) return <div className="pnl-page"><header className="pnl-topbar"><BrandLogo variant="header" /><div className="pnl-topbar-actions"><button className="pnl-btn-secondary" onClick={() => onNavigate('/app')}><ArrowLeft size={15}/> Back to ERP</button></div></header><main className="pnl-container pnl-keshu-locked-wrap"><section className="pnl-keshu-locked-card"><div className="pnl-keshu-lock-badge"><Lock size={20}/></div><span className="pnl-pill-badge">Restricted · Admin Only</span><h1>Keshu AI controls are locked.</h1><p className="pnl-lead">Profile edits, tool permissions, and guardrails are restricted to Super Admin and Admin accounts. Current role: <code>{currentRole}</code>.</p><button className="pnl-btn-primary" onClick={() => onNavigate('/app')}>Return to Dashboard</button></section></main></div>;

  const update = <K extends keyof KeshuConfig>(key: K, value: KeshuConfig[K]) => { setStatusMessage(null); setConfig(p => ({ ...p, [key]: value })); };
  const addRule = (e: React.FormEvent) => {
    e.preventDefault(); const text = newRuleText.trim(); if (!text) return;
    update('rules', [...config.rules, { id: `r-${Date.now()}`, text, enabled: true }]); setNewRuleText('');
  };
  const handleSave = async () => {
    setSaving(true); setStatusMessage(null); setSaveError(null);
    try { await onSaveConfig?.(config); setSavedSnapshot({ ...config, rules: config.rules.map(r => ({ ...r })) }); setStatusMessage('Keshu AI profile, preferences, and rules saved.'); }
    catch (err) { setSaveError(err instanceof Error ? err.message : 'Could not save Keshu AI settings.'); }
    finally { setSaving(false); }
  };
  const uploadAvatar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    if (!['image/png','image/jpeg','image/webp'].includes(file.type)) { setSaveError('Choose a PNG, JPEG, or WebP image.'); e.target.value = ''; return; }
    const reader = new FileReader();
    reader.onload = () => { if (typeof reader.result === 'string') update('avatarUrl', reader.result); };
    reader.onerror = () => setSaveError('The selected image could not be read.');
    reader.readAsDataURL(file); e.target.value = '';
  };

  return <div className="pnl-page">
    <header className="pnl-topbar"><BrandLogo variant="header"/><div className="pnl-topbar-actions"><span className="pnl-keshu-role-pill"><ShieldAlert size={14}/>{currentRole === 'super_admin' ? 'Super Admin' : 'Admin'}</span><button className="pnl-btn-secondary" onClick={() => onNavigate('/app')}><ArrowLeft size={15}/> Dashboard</button></div></header>
    <main className="pnl-container pnl-keshu-main">
      <section className="pnl-keshu-hero"><div><span className="pnl-pill-badge"><Bot size={14}/> Assistant Governance</span><h1 className="pnl-display-title pnl-display-sm">Keshu AI Profile &amp; Rules</h1><p className="pnl-lead">Configure how Keshu speaks, what ERP data it can read, and hard guardrails across your workspace.</p></div><div className="pnl-keshu-save-bar"><button className="pnl-btn-secondary" disabled={saving} onClick={() => { setConfig({ ...savedSnapshot, rules: savedSnapshot.rules.map(r => ({ ...r })) }); setStatusMessage('Reverted unsaved changes.'); setSaveError(null); }}><RotateCcw size={15}/> Reset</button><button className="pnl-btn-primary" disabled={saving} onClick={handleSave}>{saving ? <Check size={16}/> : <Save size={16}/>} {saving ? 'Saving…' : 'Save Changes'}</button></div></section>
      {statusMessage && <div className="pnl-keshu-notice" role="status"><Check size={16}/>{statusMessage}</div>}
      {saveError && <div className="pnl-keshu-error" role="alert">{saveError}</div>}
      <div className="pnl-keshu-grid">
        <section className="pnl-panel"><div className="pnl-panel-head"><h2>Assistant Profile</h2></div>
          <div className="pnl-field"><label htmlFor="keshu-name">Display name</label><input id="keshu-name" className="pnl-input" value={config.displayName} onChange={e => update('displayName',e.target.value)}/></div>
          <div className="pnl-field"><label htmlFor="keshu-tagline">Role tagline</label><input id="keshu-tagline" className="pnl-input" value={config.tagline} onChange={e => update('tagline',e.target.value)}/></div>
          <div className="pnl-field"><label>Avatar</label><div className="pnl-keshu-avatar-picker"><img className="pnl-keshu-avatar-preview" src={config.avatarUrl} alt={config.displayName || 'Keshu AI avatar'}/>{AVATAR_PRESETS.map(p => <button key={p.url} type="button" className="pnl-btn-secondary" aria-pressed={config.avatarUrl === p.url} onClick={() => update('avatarUrl',p.url)}>{p.label}</button>)}<label className="pnl-btn-secondary pnl-keshu-upload"><span>Upload</span><input type="file" accept="image/png,image/jpeg,image/webp" onChange={uploadAvatar}/></label></div><p className="pnl-keshu-help">Uploaded images remain in page state until a save handler persists them.</p></div>
          <div className="pnl-keshu-two-col"><div className="pnl-field"><label htmlFor="keshu-tone">Tone</label><select id="keshu-tone" className="pnl-select" value={config.tone} onChange={e => update('tone',e.target.value as KeshuTone)}><option value="calm-buddy">Calm buddy</option><option value="concise-ops">Concise ops</option><option value="strict-audit">Strict audit</option></select></div><div className="pnl-field"><label htmlFor="keshu-verbosity">Response length</label><select id="keshu-verbosity" className="pnl-select" value={config.verbosity} onChange={e => update('verbosity',e.target.value as KeshuConfig['verbosity'])}><option value="short">Short</option><option value="balanced">Balanced</option><option value="detailed">Detailed</option></select></div></div>
        </section>
        <section className="pnl-panel"><div className="pnl-panel-head"><h2>Preferences &amp; Guardrails</h2></div><div className="pnl-keshu-toggles">
          <label className="pnl-keshu-toggle"><div><strong>Shared storefront DB reads</strong><span>Allow Keshu to inspect live SKU stock &amp; orders.</span></div><input type="checkbox" checked={config.allowStorefrontReads} onChange={e => update('allowStorefrontReads',e.target.checked)}/></label>
          <label className="pnl-keshu-toggle"><div><strong>Draft sales orders</strong><span>Let Keshu prepare order drafts (never auto-post).</span></div><input type="checkbox" checked={config.allowDraftOrders} onChange={e => update('allowDraftOrders',e.target.checked)}/></label>
          <label className="pnl-keshu-toggle"><div><strong>Approval gate for refunds &amp; credits</strong><span>Require Super Admin or Admin sign-off on adjustments.</span></div><input type="checkbox" checked={config.requireApprovalForRefunds} onChange={e => update('requireApprovalForRefunds',e.target.checked)}/></label>
          <label className="pnl-keshu-toggle"><div><strong>Redact PII in chat logs</strong><span>Mask personal phone numbers and addresses in exports.</span></div><input type="checkbox" checked={config.redactCustomerPiiInLogs} onChange={e => update('redactCustomerPiiInLogs',e.target.checked)}/></label>
        </div></section>
      </div>
      <section className="pnl-panel"><div className="pnl-panel-head"><h2>Workspace Rules ({config.rules.filter(r => r.enabled).length} active)</h2></div><form className="pnl-keshu-add-rule" onSubmit={addRule}><input className="pnl-input" value={newRuleText} onChange={e => setNewRuleText(e.target.value)} placeholder="Add a rule, e.g. Require PO number for orders over £500..."/><button type="submit" className="pnl-btn-primary" disabled={!newRuleText.trim()}><Plus size={16}/> Add Rule</button></form><ul className="pnl-keshu-rule-list">{config.rules.map(rule => <li key={rule.id} className={`pnl-keshu-rule ${rule.enabled ? '' : 'is-disabled'}`}><label className="pnl-keshu-rule-check"><input type="checkbox" checked={rule.enabled} onChange={() => update('rules',config.rules.map(r => r.id === rule.id ? { ...r, enabled: !r.enabled } : r))}/><span>{rule.text}</span></label><button type="button" className="pnl-keshu-icon-btn" aria-label="Delete rule" onClick={() => update('rules',config.rules.filter(r => r.id !== rule.id))}><Trash2 size={15}/></button></li>)}</ul></section>
    </main>
  </div>;
};
