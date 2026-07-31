import { useMemo, useState } from 'react';
import { Section } from './shared';
import { PosterTile, PosterTileStyles } from './PosterTile';
import { collections, titles as allTitles, collectionLabel } from '../data/catalog';
import { useWatchlist } from '../lib/watchlist';

/**
 * The library, filtered.
 *
 * Filtering happens in the client because the whole catalogue is already in the
 * bundle — it is text, it is small, and a round trip per chip press would make
 * the page feel worse for no benefit. The moment the catalogue comes from the
 * database instead, this becomes a query and the markup does not change.
 *
 * Chips are real <button>s in a group rather than links, so a keyboard user
 * tabs into the set once and arrows are left to the browser.
 */
export function CatalogBrowser({ id = 'library' }: { id?: string }) {
  const [active, setActive] = useState('all');
  const list = useWatchlist();

  const saved = useMemo(
    () => allTitles.filter((t) => list.includes(t.slug)),
    [list],
  );

  const shown = useMemo(
    () => (active === 'all' ? allTitles : allTitles.filter((t) => t.collection === active)),
    [active],
  );

  return (
    <Section id={id} labelledBy={`${id}-filters-label`}>
      {saved.length > 0 && (
        <div className="browse-block">
          <h2 className="browse-heading">My list</h2>
          <ul className="poster-grid">
            {saved.map((t) => <li key={t.slug}><PosterTile title={t} /></li>)}
          </ul>
        </div>
      )}

      <div className="browse-block">
        <h2 id={`${id}-filters-label`} className="browse-heading">Collections</h2>
        <div className="chips" role="group" aria-label="Filter the library by collection">
          <button
            type="button" className="chip" aria-pressed={active === 'all'}
            onClick={() => setActive('all')}
          >
            Everything
          </button>
          {collections.map((c) => (
            <button
              key={c.id} type="button" className="chip" aria-pressed={active === c.id}
              onClick={() => setActive(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <p className="browse-count" role="status">
          {shown.length} {shown.length === 1 ? 'title' : 'titles'}
          {active === 'all' ? ' in the library' : ` in ${collectionLabel(active)}`}
        </p>

        <ul className="poster-grid">
          {shown.map((t) => <li key={t.slug}><PosterTile title={t} /></li>)}
        </ul>
      </div>

      <PosterTileStyles />
      <style>{`
        .browse-block + .browse-block { margin-block-start: clamp(2.5rem, 6vw, 4rem); }
        .browse-heading { font-size: var(--fs-md); margin-block-end: 1rem; }
        .chips { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .chip {
          background: var(--bg-raised); color: var(--ink-muted);
          border: var(--border-weight) solid var(--rule);
          border-radius: 999px; padding: 0.5rem 1rem; cursor: pointer;
          font-family: var(--font-utility); font-size: var(--fs-xs);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
          transition: color var(--dur-fast) var(--ease-out),
                      border-color var(--dur-fast) var(--ease-out);
        }
        .chip:hover { color: var(--ink); }
        .chip[aria-pressed='true'] {
          color: var(--accent-ink); background: var(--accent); border-color: var(--accent);
        }
        .browse-count {
          font-size: var(--fs-sm); color: var(--ink-muted);
          margin-block: 1.25rem;
        }
      `}</style>
    </Section>
  );
}
