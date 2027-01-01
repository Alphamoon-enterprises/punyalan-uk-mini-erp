// src/pages/erp/TeamPage.tsx
import { useState, type FormEvent } from 'react';
import { ErpShell } from '../../components/ErpShell';
import { IconClose, IconPlus, IconSearch } from '../../components/ErpIcons';
import { useErp } from '../../data/erpStore';
import { USER_STATUS_PILL, type Tint, type UserRecord, type UserStatus } from '../../data/erpData';

export interface TeamPageProps {
  onNavigate?: (route: string) => void;
}

const STATUS_FILTERS: Array<{ value: 'all' | UserStatus; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'invited', label: 'Invited' },
  { value: 'paused', label: 'Paused' },
];

export function TeamPage({ onNavigate }: TeamPageProps) {
  const { users, inviteUser, setUserStatus, updateUserAccess } = useErp();

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | UserStatus>('all');
  const [feedback, setFeedback] = useState('');

  const [inviteOpen, setInviteOpen] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('Sales Coordinator');
  const [scope, setScope] = useState('Catalogues & Orders');
  const [aiAccess, setAiAccess] = useState('Draft CRUD');
  const [tint, setTint] = useState<Tint>('slate');

  const [editing, setEditing] = useState<UserRecord | null>(null);
  const [editScope, setEditScope] = useState('');
  const [editAi, setEditAi] = useState('');

  const q = query.trim().toLowerCase();
  const filtered = users.filter((member) => {
    const matchesStatus = filter === 'all' || member.status === filter;
    const matchesQuery =
      !q ||
      member.name.toLowerCase().includes(q) ||
      member.role.toLowerCase().includes(q) ||
      member.id.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  function handleInvite(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) return;
    const created = inviteUser({ name, role, scope, aiAccess, tint });
    setFeedback('Added ' + created.name + ' (' + created.id + ') as Invited via Google SSO.');
    setName('');
    setInviteOpen(false);
  }

  function handleSaveAccess(event: FormEvent) {
    event.preventDefault();
    if (!editing) return;
    updateUserAccess(editing.id, editScope, editAi);
    setFeedback('Updated access scope for ' + editing.name + '.');
    setEditing(null);
  }

  return (
    <ErpShell
      active="team"
      title="Team & Access"
      subtitle="Google SSO roster & Keshu AI permission scopes"
      onNavigate={onNavigate}
      headerAction={
        <button
          type="button"
          className="erp-btn erp-btn--primary erp-btn--sm"
          onClick={() => setInviteOpen(true)}
        >
          <IconPlus size={14} />
          <span>Invite Member</span>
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
              placeholder="Search name, role, or ID"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search team members"
            />
          </div>

          <div className="erp-chips" role="tablist" aria-label="Filter team by status">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={filter === f.value}
                className={'erp-chip' + (filter === f.value ? ' erp-chip--active' : '')}
                onClick={() => setFilter(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="erp-card">
          <div className="erp-empty">No team members match this filter.</div>
        </div>
      ) : (
        <div className="erp-user-grid">
          {filtered.map((member) => {
            const pill = USER_STATUS_PILL[member.status];
            const isActive = member.status === 'active';
            return (
              <article key={member.id} className="erp-user-card">
                <div className="erp-user-card__head">
                  <div className="erp-user-card__id">
                    <span
                      className={'erp-avatar erp-avatar--lg erp-avatar--' + member.tint}
                      aria-hidden="true"
                    >
                      {member.initials}
                    </span>
                    <div>
                      <h2 className="erp-user-card__name">{member.name}</h2>
                      <p className="erp-user-card__role">{member.role}</p>
                    </div>
                  </div>
                  <span className={'erp-pill ' + pill.className}>{pill.label}</span>
                </div>

                <dl className="erp-meta-box">
                  <div className="erp-meta-row">
                    <dt>Modules</dt>
                    <dd>{member.scope}</dd>
                  </div>
                  <div className="erp-meta-row">
                    <dt>Keshu AI</dt>
                    <dd>{member.aiAccess}</dd>
                  </div>
                  <div className="erp-meta-row">
                    <dt>Sign-in</dt>
                    <dd className="erp-num">{member.id + ' · Google SSO'}</dd>
                  </div>
                </dl>

                <div className="erp-user-card__foot">
                  <span className="erp-user-card__note">{member.meta}</span>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      className="erp-btn erp-btn--ghost erp-btn--sm"
                      onClick={() => {
                        setEditing(member);
                        setEditScope(member.scope);
                        setEditAi(member.aiAccess);
                      }}
                    >
                      Scope
                    </button>
                    <button
                      type="button"
                      className={
                        'erp-btn erp-btn--sm ' +
                        (isActive ? 'erp-btn--secondary' : 'erp-btn--primary')
                      }
                      onClick={() => {
                        const next: UserStatus = isActive ? 'paused' : 'active';
                        setUserStatus(member.id, next);
                        setFeedback(
                          member.name +
                            (next === 'active' ? ' access enabled.' : ' access paused.')
                        );
                      }}
                    >
                      {isActive
                        ? 'Pause'
                        : member.status === 'invited'
                          ? 'Activate'
                          : 'Restore'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Invite Member Drawer */}
      {inviteOpen ? (
        <div
          className="erp-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Invite team member"
          onClick={(e) => {
            if (e.target === e.currentTarget) setInviteOpen(false);
          }}
        >
          <form className="erp-drawer" onSubmit={handleInvite}>
            <div className="erp-drawer__head">
              <h2 className="erp-drawer__title">Invite Team Member</h2>
              <button
                type="button"
                className="erp-icon-btn"
                onClick={() => setInviteOpen(false)}
                aria-label="Close invite drawer"
              >
                <IconClose size={18} />
              </button>
            </div>

            <div className="erp-drawer__body">
              <p className="erp-helper">
                Access uses Google SSO allow-listing—no passwords are created here.
              </p>

              <div className="erp-field">
                <label htmlFor="tm-name" className="erp-label">Full Name</label>
                <input
                  id="tm-name"
                  className="erp-input"
                  placeholder="e.g. Liam Carter"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="erp-field">
                <label htmlFor="tm-role" className="erp-label">Role</label>
                <input
                  id="tm-role"
                  className="erp-input"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                />
              </div>

              <div className="erp-field">
                <label htmlFor="tm-scope" className="erp-label">Modules</label>
                <select
                  id="tm-scope"
                  className="erp-select"
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                >
                  <option value="All modules">All modules</option>
                  <option value="Catalogues & Orders">Catalogues &amp; Orders</option>
                  <option value="Live Inventory">Live Inventory</option>
                </select>
              </div>

              <div className="erp-field-row">
                <div className="erp-field">
                  <label htmlFor="tm-ai" className="erp-label">Keshu AI Scope</label>
                  <select
                    id="tm-ai"
                    className="erp-select"
                    value={aiAccess}
                    onChange={(e) => setAiAccess(e.target.value)}
                  >
                    <option value="Approve CRUD">Approve CRUD</option>
                    <option value="Draft CRUD">Draft CRUD</option>
                    <option value="Read only">Read only</option>
                  </select>
                </div>

                <div className="erp-field">
                  <label htmlFor="tm-tint" className="erp-label">Avatar Accent</label>
                  <select
                    id="tm-tint"
                    className="erp-select"
                    value={tint}
                    onChange={(e) => setTint(e.target.value as Tint)}
                  >
                    <option value="lavender">Dusty Lavender</option>
                    <option value="slate">Powder Blue-Slate</option>
                    <option value="butter">Butter Yellow</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="erp-drawer__foot">
              <button type="submit" className="erp-btn erp-btn--primary">
                Add to Roster
              </button>
              <button
                type="button"
                className="erp-btn erp-btn--secondary"
                onClick={() => setInviteOpen(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {/* Edit Scope Drawer */}
      {editing ? (
        <div
          className="erp-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={'Edit scope for ' + editing.name}
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditing(null);
          }}
        >
          <form className="erp-drawer" onSubmit={handleSaveAccess}>
            <div className="erp-drawer__head">
              <h2 className="erp-drawer__title">{'Access · ' + editing.name}</h2>
              <button
                type="button"
                className="erp-icon-btn"
                onClick={() => setEditing(null)}
                aria-label="Close scope drawer"
              >
                <IconClose size={18} />
              </button>
            </div>

            <div className="erp-drawer__body">
              <div className="erp-field">
                <label htmlFor="ed-scope" className="erp-label">Assigned Modules</label>
                <select
                  id="ed-scope"
                  className="erp-select"
                  value={editScope}
                  onChange={(e) => setEditScope(e.target.value)}
                >
                  <option value="All modules">All modules</option>
                  <option value="Catalogues & Orders">Catalogues &amp; Orders</option>
                  <option value="Live Inventory">Live Inventory</option>
                </select>
              </div>

              <div className="erp-field">
                <label htmlFor="ed-ai" className="erp-label">Keshu AI Scope</label>
                <select
                  id="ed-ai"
                  className="erp-select"
                  value={editAi}
                  onChange={(e) => setEditAi(e.target.value)}
                >
                  <option value="Approve CRUD">Approve CRUD</option>
                  <option value="Draft CRUD">Draft CRUD</option>
                  <option value="Read only">Read only</option>
                </select>
              </div>
            </div>

            <div className="erp-drawer__foot">
              <button type="submit" className="erp-btn erp-btn--primary">
                Save Scope
              </button>
              <button
                type="button"
                className="erp-btn erp-btn--secondary"
                onClick={() => setEditing(null)}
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
