import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Section, SectionHead, Button } from './shared';
import { useProducts, formatPrice, billingSuffix, startCheckout } from '../lib/commerce';
import { useSession } from '../lib/session';

/**
 * Pricing.
 *
 * Prices come from useProducts(), which reads the server's products table.
 * There is no prop for passing a price in, and that omission is the point — if
 * this component accepted `price` it would be used, and a figure in the bundle
 * is a figure the visitor edits in devtools before checkout.
 *
 * `highlight` names a SKU rather than an index so that reordering the table in
 * the admin dashboard does not silently move the emphasis to a different plan.
 *
 * A subscription cannot be attached to nobody, so an anonymous visitor is sent
 * to signup with the plan they picked remembered in the query string instead of
 * into a Stripe session that has no account behind it.
 */
export function Pricing({
  id = 'pricing', eyebrow, title, lede, highlight, ctaLabel = 'Choose plan', note,
}: {
  id?: string; eyebrow?: string; title: string; lede?: string;
  highlight?: string; ctaLabel?: string; note?: string;
}) {
  const { products, loading, error } = useProducts();
  const { user } = useSession();
  const navigate = useNavigate();
  const [busy, setBusy] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);

  const choose = async (sku: string) => {
    if (!user) {
      navigate(`/signup?plan=${encodeURIComponent(sku)}`);
      return;
    }
    setBusy(sku);
    setFailed(null);
    try {
      await startCheckout([{ sku, quantity: 1 }]);
    } catch {
      setFailed('Checkout could not be opened. Try again in a moment.');
      setBusy(null);
    }
  };

  return (
    <Section id={id} labelledBy={`${id}-heading`}>
      <SectionHead id={`${id}-heading`} eyebrow={eyebrow} title={title} lede={lede} />

      {loading && <p className="pricing-state" role="status">Loading plans…</p>}
      {error && <p className="pricing-state" role="status">{error}</p>}
      {failed && <p className="pricing-state pricing-error" role="alert">{failed}</p>}

      {!loading && !error && (
        <ul className="grid-auto pricing-list">
          {products.map((p) => (
            <li
              key={p.id}
              className={`card pricing-card ${p.sku === highlight ? 'pricing-featured' : ''}`}
            >
              {p.sku === highlight && <p className="label pricing-flag">Most chosen</p>}
              <h3 className="pricing-name">{p.name}</h3>
              <p className="pricing-amount">
                {formatPrice(p.amount_cents, p.currency)}
                <span className="pricing-interval">{billingSuffix(p.recurring)}</span>
              </p>
              {p.description && <p className="pricing-desc">{p.description}</p>}
              <div className="pricing-action">
                <Button
                  variant={p.sku === highlight ? 'primary' : 'quiet'}
                  onClick={() => void choose(p.sku)}
                  ariaLabel={`${ctaLabel}: ${p.name}`}
                >
                  {busy === p.sku ? 'Opening…' : ctaLabel}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {note && <p className="pricing-note">{note}</p>}

      <style>{`
        .pricing-list { list-style: none; margin: 0; padding: 0; }
        .pricing-card {
          display: flex; flex-direction: column; gap: 0.7rem;
          background: linear-gradient(180deg, var(--bg-raised), color-mix(in oklab, var(--bg-raised) 60%, var(--bg)));
        }
        .pricing-featured {
          border-color: color-mix(in oklab, var(--accent) 60%, var(--rule));
          box-shadow: 0 0 0 1px color-mix(in oklab, var(--accent) 22%, transparent);
        }
        .pricing-flag { color: var(--accent); }
        .pricing-name { font-size: var(--fs-md); }
        .pricing-amount {
          font-family: var(--font-utility); font-size: var(--fs-lg);
          display: flex; align-items: baseline; gap: 0.25rem;
        }
        .pricing-interval { font-size: var(--fs-sm); color: var(--ink-muted); }
        .pricing-desc { color: var(--ink-muted); }
        .pricing-action { margin-block-start: auto; padding-block-start: 1rem; }
        .pricing-state { color: var(--ink-muted); }
        .pricing-error { color: var(--signal); }
        .pricing-note { color: var(--ink-muted); font-size: var(--fs-sm); }
      `}</style>
    </Section>
  );
}
