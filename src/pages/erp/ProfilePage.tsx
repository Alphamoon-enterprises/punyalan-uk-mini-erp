// src/pages/erp/ProfilePage.tsx
import { useState } from 'react';
import { ErpShell } from '../../components/ErpShell';
import { useErp } from '../../data/erpStore';
import { getInitials, navigateTo } from '../../data/erpData';

export interface ProfilePageProps {
  onNavigate?: (route: string) => void;
  onSignOut?: () => void;
}

export function ProfilePage({ onNavigate, onSignOut }: ProfilePageProps) {
  const {
    activeUser,
    profileOrgLabel,
    profileModules,
    preferences,
    updateProfileName,
    togglePreference,
  } = useErp();

  const [draftName, setDraftName] = useState(activeUser.name);
  const [savedMsg, setSavedMsg] = useState(false);
  const [signOutStep, setSignOutStep] = useState<'idle' | 'confirm'>('idle');

  const previewInitials = getInitials(draftName, activeUser.initials);

  function handleSave() {
    if (!draftName.trim()) return;
    updateProfileName(draftName);
    setSavedMsg(true);
  }

  function handleConfirmSignOut() {
    if (onSignOut) {
      onSignOut();
      return;
    }
    navigateTo('#/auth', onNavigate);
  }

  return (
    <ErpShell
      active="profile"
      title="Profile"
      subtitle="Google SSO account & workspace preferences"
      onNavigate={onNavigate}
    >
      <article className="erp-card" aria-label="User profile">
        <div className="erp-profile-head">
          <div className="erp-profile-identity">
            <span
              className={'erp-avatar erp-avatar--xl erp-avatar--' + activeUser.tint}
              aria-hidden="true"
            >
              {previewInitials}
            </span>
            <div>
              <div className="erp-profile-name-row">
                <h2 className="erp-profile-name">{draftName.trim() || activeUser.name}</h2>
                <span className="erp-pill erp-pill--sage">Active</span>
              </div>
              <p className="erp-card__sub">
                {activeUser.role + ' · ' + profileOrgLabel}
              </p>
              <span className="erp-helper erp-num">
                {activeUser.id + ' · Google SSO'}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {signOutStep === 'idle' ? (
              <button
                type="button"
                className="erp-btn erp-btn--secondary"
                onClick={() => setSignOutStep('confirm')}
              >
                Sign out
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="erp-btn erp-btn--danger erp-btn--sm"
                  onClick={handleConfirmSignOut}
                >
                  Confirm sign out
                </button>
                <button
                  type="button"
                  className="erp-btn erp-btn--ghost erp-btn--sm"
                  onClick={() => setSignOutStep('idle')}
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>

        <div className="erp-split-equal">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3 className="erp-nav__group" style={{ padding: 0 }}>Account &amp; Access</h3>

            <div className="erp-field">
              <label htmlFor="prof-display-name" className="erp-label">Display Name</label>
              <div className="erp-profile-input-row">
                <input
                  id="prof-display-name"
                  type="text"
                  className="erp-input"
                  value={draftName}
                  onChange={(e) => {
                    setDraftName(e.target.value);
                    setSavedMsg(false);
                  }}
                />
                <button
                  type="button"
                  className="erp-btn erp-btn--primary"
                  onClick={handleSave}
                >
                  Save
                </button>
              </div>
              {savedMsg ? (
                <span className="erp-helper" style={{ color: '#162b20', fontWeight: 600 }}>
                  Display name updated across workspace.
                </span>
              ) : (
                <span className="erp-helper">
                  Identity managed via Google Workspace SSO.
                </span>
              )}
            </div>

            <dl className="erp-meta-box">
              <div className="erp-meta-row" style={{ flexWrap: 'wrap' }}>
                <dt>Modules</dt>
                <dd style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'flex-end' }}>
                  {profileModules.map((mod) => (
                    <span key={mod.label} className={'erp-pill erp-pill--' + mod.tone}>
                      {mod.label}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="erp-meta-row">
                <dt>Keshu AI Role</dt>
                <dd>{activeUser.aiAccess}</dd>
              </div>
            </dl>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3 className="erp-nav__group" style={{ padding: 0 }}>Preferences &amp; Session</h3>

            <div className="erp-meta-box">
              <div className="erp-pref-row">
                <div>
                  <div id="pref-low" className="erp-strong" style={{ fontSize: '0.84rem' }}>
                    Low-stock alerts
                  </div>
                  <div className="erp-helper">Highlight SKUs below reorder level</div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={preferences.lowStockAlerts}
                  aria-labelledby="pref-low"
                  className={'erp-switch' + (preferences.lowStockAlerts ? ' erp-switch--on' : '')}
                  onClick={() => togglePreference('lowStockAlerts')}
                >
                  <span className="erp-switch__thumb" aria-hidden="true" />
                </button>
              </div>

              <div className="erp-pref-row">
                <div>
                  <div id="pref-compact" className="erp-strong" style={{ fontSize: '0.84rem' }}>
                    Compact table rows
                  </div>
                  <div className="erp-helper">Tighter spacing on desktop tables</div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={preferences.compactRows}
                  aria-labelledby="pref-compact"
                  className={'erp-switch' + (preferences.compactRows ? ' erp-switch--on' : '')}
                  onClick={() => togglePreference('compactRows')}
                >
                  <span className="erp-switch__thumb" aria-hidden="true" />
                </button>
              </div>

              <div className="erp-pref-row">
                <div>
                  <div className="erp-strong" style={{ fontSize: '0.84rem' }}>
                    Keshu AI write approval
                  </div>
                  <div className="erp-helper">Pause creates, updates, and deletes</div>
                </div>
                <span className="erp-pill erp-pill--sage">Enforced</span>
              </div>

              <div className="erp-pref-row">
                <div>
                  <div className="erp-strong" style={{ fontSize: '0.84rem' }}>
                    Current session
                  </div>
                  <div className="erp-helper erp-num">This device · Active now</div>
                </div>
                <span className="erp-pill erp-pill--draft">Light UI</span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </ErpShell>
  );
}
