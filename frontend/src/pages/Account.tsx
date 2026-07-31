import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { api, ApiRequestError } from '../lib/api';
import { useSession, signOut, refreshSession } from '../lib/session';
import { useProducts, formatPrice, billingSuffix, startCheckout, openBillingPortal } from '../lib/commerce';
import { useWatchlist } from '../lib/watchlist';
import { titles } from '../data/catalog';
import { PosterTile, PosterTileStyles } from '../sections/PosterTile';
import { site } from '../site.config';

interface SessionRow {
  id: string;
  current: boolean;
  created_at: number;
  last_seen_at: number;
  expires_at: number;
}

const when = (unixSeconds: number) =>
  new Date(unixSeconds * 1000).toLocaleString(undefined, {
    dateStyle: 'medium', timeStyle: 'short',
  });

/**
 * The member's own page.
 *
 * Everything irreversible happens somewhere else on purpose. Plan changes and
 * cancellation go to Stripe's hosted portal, which already handles proration,
 * dunning and the jurisdictional wording; signing out everywhere goes to
 * /api/auth/sessions/revoke-all, which revokes the rows server-side rather than
 * clearing anything in this tab. Neither is reimplemented here.
 */
export default function Account() {
  const navigate = useNavigate();
  const { status, user } = useSession();
  const { products, loading: plansLoading } = useProducts();
  const list = useWatchlist();

  const [sessions, setSessions] = useState<SessionRow[] | null>(null);
  const [billingError, setBillingError] = useState('');
  const [busy, setBusy] = useState<string | null>(null);

  const saved = titles.filter((t) => list.includes(t.slug));

  useEffect(() => { document.title = `Your account — ${site.name}`; }, []);

  useEffect(() => {
    if (status === 'ready' && !user) navigate('/login?next=%2Faccount', { replace: true });
  }, [status, user, navigate]);

  const loadSessions = useCallback(() => {
    api.get<{ sessions: SessionRow[] }>('/api/auth/sessions')
      .then((res) => setSessions(res.sessions))
      .catch(() => setSessions([]));
  }, []);

  useEffect(() => { if (user) loadSessions(); }, [user, loadSessions]);

  const goToBilling = async () => {
    setBusy('billing');
    setBillingError('');
    try {
      await openBillingPortal();
    } catch (err) {
      // 404 here means Stripe has no customer for this account yet, which is
      // the normal state before the first subscription rather than a fault.
      setBillingError(
        err instanceof ApiRequestError && err.status === 404
          ? 'There is no billing account yet. Choose a plan below and one is created at checkout.'
          : 'The billing portal could not be opened. Try again in a moment.',
      );
      setBusy(null);
    }
  };

  const subscribe = async (sku: string) => {
    setBusy(sku);
    setBillingError('');
    try {
      await startCheckout([{ sku, quantity: 1 }], { successPath: '/account', cancelPath: '/account' });
    } catch {
      setBillingError('Checkout could not be opened. Try again in a moment.');
      setBusy(null);
    }
  };

  const endEverywhere = async () => {
    setBusy('revoke');
    try {
      await api.post('/api/auth/sessions/revoke-all');
    } finally {
      await refreshSession();
      navigate('/');
    }
  };

  if (status === 'unknown' || !user) {
    return (
      <section className="section shell">
        <p className="account-pending" role="status">Checking your session…</p>
      </section>
    );
  }

  return (
    <section className="section shell stack" aria-labelledby="account-heading">
      <div className="stack-tight">
        <p className="eyebrow account-eyebrow">Signed in</p>
        <h1 id="account-heading" className="account-heading">Your account</h1>
        <p className="account-lede">{user.email}</p>
      </div>

      <div className="account-grid">
        <section className="card account-card" aria-labelledby="identity-heading">
          <h2 id="identity-heading" className="account-card-heading">Who you are</h2>
          <dl className="account-facts">
            <div><dt>Name</dt><dd>{user.name ?? 'Not set'}</dd></div>
            <div><dt>Email</dt><dd>{user.email}</dd></div>
            <div>
              <dt>Email confirmed</dt>
              <dd>{user.email_verified ? 'Yes' : 'Not yet — check the link we sent you'}</dd>
            </div>
          </dl>
          <div className="account-actions">
            <button
              type="button" className="button button-quiet"
              onClick={async () => { await signOut(); navigate('/'); }}
            >
              Sign out
            </button>
            <button
              type="button" className="button button-quiet"
              onClick={endEverywhere} disabled={busy === 'revoke'}
            >
              {busy === 'revoke' ? 'Ending sessions…' : 'Sign out everywhere'}
            </button>
          </div>
        </section>

        <section className="card account-card" aria-labelledby="plan-heading">
          <h2 id="plan-heading" className="account-card-heading">Your plan</h2>
          <p className="account-muted">
            Plan changes, payment method and cancellation are all handled in the billing portal.
            Access continues to the end of the period you have already paid for.
          </p>
          {billingError && <p className="account-error" role="alert">{billingError}</p>}
          <div className="account-actions">
            <button
              type="button" className="button button-primary"
              onClick={goToBilling} disabled={busy === 'billing'}
            >
              {busy === 'billing' ? 'Opening…' : 'Open the billing portal'}
            </button>
          </div>

          {!plansLoading && products.length > 0 && (
            <>
              <h3 className="account-subheading">Start or change a subscription</h3>
              <ul className="account-plans">
                {products.map((p) => (
                  <li key={p.id}>
                    <span className="account-plan-copy">
                      <span className="account-plan-name">{p.name}</span>
                      <span className="account-plan-price">
                        {formatPrice(p.amount_cents, p.currency)}{billingSuffix(p.recurring)}
                      </span>
                    </span>
                    <button
                      type="button" className="button button-quiet"
                      onClick={() => void subscribe(p.sku)} disabled={busy === p.sku}
                    >
                      {busy === p.sku ? 'Opening…' : 'Choose'}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        <section className="card account-card" aria-labelledby="devices-heading">
          <h2 id="devices-heading" className="account-card-heading">Where you are signed in</h2>
          {sessions === null && <p className="account-muted" role="status">Loading your sessions…</p>}
          {sessions?.length === 0 && <p className="account-muted">No other sessions are open.</p>}
          {sessions && sessions.length > 0 && (
            <ul className="account-sessions">
              {sessions.map((s) => (
                <li key={s.id}>
                  <span className="account-session-label">
                    {s.current ? 'This device' : 'Another device'}
                  </span>
                  <span className="account-muted">Last seen {when(s.last_seen_at)}</span>
                  <span className="account-muted">Signed in {when(s.created_at)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="stack" aria-labelledby="list-heading">
        <h2 id="list-heading" className="account-card-heading">My list</h2>
        {saved.length === 0 ? (
          <p className="account-muted">
            Nothing saved yet. Add titles from the <Link to="/browse">library</Link> and they
            collect here.
          </p>
        ) : (
          <ul className="poster-grid">
            {saved.map((t) => <li key={t.slug}><PosterTile title={t} /></li>)}
          </ul>
        )}
      </section>

      <PosterTileStyles />
      <style>{`
        .account-pending { color: var(--ink-muted); }
        .account-eyebrow { color: var(--accent); }
        .account-heading { font-size: var(--fs-xl); }
        .account-lede { color: var(--ink-muted); }

        .account-grid {
          display: grid; gap: clamp(1rem, 2.5vw, 1.75rem);
          grid-template-columns: repeat(auto-fit, minmax(min(20rem, 100%), 1fr));
        }
        .account-card { display: flex; flex-direction: column; gap: 0.9rem; }
        .account-card-heading { font-size: var(--fs-md); }
        .account-subheading {
          font-family: var(--font-utility); font-size: var(--fs-xs);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
          color: var(--ink-muted); margin-block-start: 0.5rem;
        }
        .account-muted { color: var(--ink-muted); font-size: var(--fs-sm); }
        .account-muted a { color: var(--accent); }
        .account-error { color: var(--signal); font-size: var(--fs-sm); }

        .account-facts { margin: 0; display: grid; gap: 0.7rem; }
        .account-facts div { display: grid; gap: 0.1rem; }
        .account-facts dt {
          font-family: var(--font-utility); font-size: var(--fs-xs);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
          color: var(--ink-muted);
        }
        .account-facts dd { margin: 0; overflow-wrap: anywhere; }

        .account-plans, .account-sessions { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.75rem; }
        .account-plans li {
          display: flex; gap: 0.9rem; align-items: center; justify-content: space-between;
          padding-block: 0.7rem;
          border-block-start: var(--border-weight) solid var(--rule);
        }
        .account-plan-copy { display: grid; gap: 0.1rem; }
        .account-plan-name { font-family: var(--font-display); font-weight: var(--display-weight); }
        .account-plan-price { font-family: var(--font-utility); font-size: var(--fs-sm); color: var(--ink-muted); }
        .account-sessions li {
          display: grid; gap: 0.15rem; padding-block: 0.7rem;
          border-block-start: var(--border-weight) solid var(--rule);
        }
        .account-session-label { font-family: var(--font-utility); font-size: var(--fs-sm); }

        .account-actions { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-block-start: auto; padding-block-start: 0.5rem; }
        .button {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.7rem 1.2rem; border-radius: var(--radius);
          font-family: var(--font-utility); font-size: var(--fs-sm);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
          text-decoration: none; cursor: pointer;
          border: var(--border-weight) solid transparent;
        }
        .button-primary { background: var(--accent); color: var(--accent-ink); }
        .button-quiet { border-color: var(--rule); color: var(--ink); background: transparent; }
        .button:disabled { opacity: 0.6; cursor: progress; }
      `}</style>
    </section>
  );
}
