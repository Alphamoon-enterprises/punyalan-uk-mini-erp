// src/pages/erp/KeshuPage.tsx
import { useState, type FormEvent } from 'react';
import { ErpShell } from '../../components/ErpShell';
import { IconSparkle } from '../../components/ErpIcons';
import { useErp } from '../../data/erpStore';

export interface KeshuPageProps {
  onNavigate?: (route: string) => void;
}

const READ_PROMPTS = [
  'Check SKU-402 free stock',
  'List low stock lines',
  'Order status summary',
  'Check SO-1042',
];

export function KeshuPage({ onNavigate }: KeshuPageProps) {
  const {
    activeUser,
    orders,
    products,
    keshuQueue,
    runKeshuRead,
    queueKeshuAction,
    decideKeshuAction,
  } = useErp();

  const [prompt, setPrompt] = useState('');
  const [readHistory, setReadHistory] = useState<Array<{ q: string; a: string }>>([
    {
      q: 'Check SKU-402 free stock',
      a: runKeshuRead('SKU-402'),
    },
  ]);
  const [banner, setBanner] = useState('');

  const pendingItems = keshuQueue.filter((item) => item.status === 'pending');
  const decidedItems = keshuQueue.filter((item) => item.status !== 'pending');

  function submitRead(text: string) {
    const clean = text.trim();
    if (!clean) return;
    const answer = runKeshuRead(clean);
    setReadHistory((prev) => [{ q: clean, a: answer }, ...prev].slice(0, 6));
    setPrompt('');
  }

  function handleForm(event: FormEvent) {
    event.preventDefault();
    submitRead(prompt);
  }

  function queueDraftOrder() {
    const sku = products[1] ? products[1].sku : 'SKU-118';
    const created = queueKeshuAction({
      kind: 'create',
      entity: 'order',
      title: 'Create draft order for 10 cases of ' + sku,
      target: 'New Draft · ' + sku,
      detailLabel: 'Action',
      detail: 'Create Draft · 10 cases',
      impact: 'No stock reserved until Confirmed',
      payload: { sku, cases: 10, note: 'Queued from Keshu AI.' },
    });
    setBanner('Queued ' + created.id + ' for approval.');
  }

  function queueRestock() {
    const sku = products[2] ? products[2].sku : 'SKU-209';
    const created = queueKeshuAction({
      kind: 'update',
      entity: 'inventory',
      title: 'Restock +24 cases on ' + sku,
      target: sku + ' · Live Inventory',
      detailLabel: 'Change',
      detail: '+24 cases on hand',
      impact: '+24 free stock after approval',
      payload: { sku, cases: 24 },
    });
    setBanner('Queued ' + created.id + ' for approval.');
  }

  function queueOrderUpdate() {
    const target = orders.find((o) => o.id === 'SO-1042') || orders[0];
    if (!target) return;
    const nextCases = target.cases + 4;
    const created = queueKeshuAction({
      kind: 'update',
      entity: 'order',
      title: 'Bump ' + target.id + ' to ' + String(nextCases) + ' cases',
      target: target.id + ' · ' + target.sku,
      detailLabel: 'Before → After',
      detail: String(target.cases) + ' cases → ' + String(nextCases) + ' cases',
      impact: '+4 reserved if Confirmed/Picked',
      payload: { orderId: target.id, cases: nextCases },
    });
    setBanner('Queued ' + created.id + ' for approval.');
  }

  return (
    <ErpShell
      active="keshu"
      title="Keshu AI"
      subtitle={'Role-scoped: ' + activeUser.aiAccess + ' · Every write waits for approval'}
      onNavigate={onNavigate}
    >
      {banner ? (
        <div className="erp-banner erp-banner--butter" role="status">
          {banner}
        </div>
      ) : null}

      <div className="erp-split-equal">
        {/* Left: Instant Reads & Draft Triggers */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <section className="erp-card" aria-labelledby="keshu-read-title">
            <div className="erp-card__head">
              <h2
                id="keshu-read-title"
                className="erp-card__title"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}
              >
                <IconSparkle size={15} />
                Ask Keshu (Instant Read)
              </h2>
              <span className="erp-pill erp-pill--slate">Read-only</span>
            </div>

            <form className="erp-field" onSubmit={handleForm}>
              <div className="erp-profile-input-row">
                <input
                  type="text"
                  className="erp-input"
                  placeholder="Ask about SKUs, orders, or low stock…"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  aria-label="Ask Keshu AI"
                />
                <button type="submit" className="erp-btn erp-btn--primary">
                  Ask
                </button>
              </div>
            </form>

            <div className="erp-chips">
              {READ_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  className="erp-chip"
                  onClick={() => submitRead(q)}
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="erp-list">
              {readHistory.map((entry, idx) => (
                <div key={entry.q + String(idx)} style={{ padding: '8px 0', borderBottom: '1px solid rgba(30,31,33,0.08)' }}>
                  <p className="erp-label" style={{ marginBottom: '4px' }}>{entry.q}</p>
                  <div className="erp-keshu-reply">{entry.a}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="erp-card" aria-labelledby="keshu-draft-title">
            <div className="erp-card__head">
              <h2 id="keshu-draft-title" className="erp-card__title">
                Propose Write Action (Draft-First)
              </h2>
              <span className="erp-pill erp-pill--lavender">CRUD Gate</span>
            </div>
            <p className="erp-card__sub">
              Every create, update, or delete lands in the Approval Queue first—nothing mutates silently.
            </p>
            <div className="erp-chips">
              <button type="button" className="erp-chip" onClick={queueDraftOrder}>
                + Propose Draft Order
              </button>
              <button type="button" className="erp-chip" onClick={queueOrderUpdate}>
                + Propose Order Update
              </button>
              <button type="button" className="erp-chip" onClick={queueRestock}>
                + Propose Restock
              </button>
            </div>
          </section>
        </div>

        {/* Right: Approval Queue & Audit Trail */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <section className="erp-card" aria-labelledby="keshu-queue-title">
            <div className="erp-card__head">
              <h2 id="keshu-queue-title" className="erp-card__title">
                {'Approval Queue (' + String(pendingItems.length) + ')'}
              </h2>
              <span className="erp-pill erp-pill--sage">Gate Enforced</span>
            </div>

            {pendingItems.length === 0 ? (
              <div className="erp-empty">All pending proposals have been reviewed.</div>
            ) : (
              pendingItems.map((item) => (
                <article key={item.id} className="erp-action-card">
                  <div className="erp-action-card__top">
                    <span
                      className={
                        'erp-pill ' +
                        (item.kind === 'delete'
                          ? 'erp-pill--rose'
                          : item.kind === 'create'
                            ? 'erp-pill--lavender'
                            : 'erp-pill--butter')
                      }
                    >
                      {item.kind === 'delete'
                        ? 'Delete · Approval Required'
                        : item.kind === 'create'
                          ? 'Create · Approval Required'
                          : 'Update · Approval Required'}
                    </span>
                    <span className="erp-action-card__meta">
                      {item.requestedBy + ' · ' + item.createdAt}
                    </span>
                  </div>

                  <h3 className="erp-action-card__title">{item.title}</h3>

                  <dl className="erp-meta-box">
                    <div className="erp-meta-row">
                      <dt>Target</dt>
                      <dd className="erp-num">{item.target}</dd>
                    </div>
                    <div className="erp-meta-row">
                      <dt>{item.detailLabel}</dt>
                      <dd className="erp-num">{item.detail}</dd>
                    </div>
                    <div className="erp-meta-row">
                      <dt>Impact</dt>
                      <dd className="erp-num">{item.impact}</dd>
                    </div>
                  </dl>

                  <div className="erp-action-card__foot">
                    <button
                      type="button"
                      className={
                        'erp-btn ' +
                        (item.kind === 'delete' ? 'erp-btn--danger' : 'erp-btn--primary')
                      }
                      onClick={() => setBanner(decideKeshuAction(item.id, 'approved'))}
                    >
                      {item.kind === 'delete' ? 'Approve Delete' : 'Approve'}
                    </button>
                    <button
                      type="button"
                      className="erp-btn erp-btn--secondary"
                      onClick={() => setBanner(decideKeshuAction(item.id, 'rejected'))}
                    >
                      Reject
                    </button>
                  </div>
                </article>
              ))
            )}
          </section>

          {decidedItems.length > 0 ? (
            <section className="erp-card" aria-labelledby="keshu-log-title">
              <h2 id="keshu-log-title" className="erp-card__title">Decision Log</h2>
              <div className="erp-list">
                {decidedItems.map((item) => (
                  <div key={item.id} className="erp-list-row">
                    <div className="erp-list-row__copy">
                      <span className="erp-list-row__title">{item.title}</span>
                      <span className="erp-list-row__sub erp-num">{item.target}</span>
                    </div>
                    <span
                      className={
                        'erp-pill ' +
                        (item.status === 'approved' ? 'erp-pill--sage' : 'erp-pill--rose')
                      }
                    >
                      {item.status === 'approved' ? 'Approved' : 'Rejected'}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </ErpShell>
  );
}
