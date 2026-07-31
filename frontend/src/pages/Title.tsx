import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { PosterTile, PosterTileStyles } from '../sections/PosterTile';
import { getTitle, titles, titleLength, collectionLabel } from '../data/catalog';
import { useSession } from '../lib/session';
import { useWatchlist, toggleInList } from '../lib/watchlist';
import { site } from '../site.config';
import NotFound from './NotFound';

/**
 * The show template — one page per catalogue entry.
 *
 * The gate is here rather than on /browse: anyone can read about a title, and
 * the account is only required to press play. That is the shape of the
 * business, and it is also the honest one, because a visitor who cannot see the
 * catalogue has no reason to buy a subscription to it.
 *
 * Key art is composed from the title's hue exactly as the poster tiles are, so
 * the banner and the tile a visitor clicked are recognisably the same artwork.
 */
export default function TitlePage() {
  const { slug = '' } = useParams();
  const title = getTitle(slug);
  const { status, user } = useSession();
  const list = useWatchlist();
  const [season, setSeason] = useState(0);
  const [playerOpen, setPlayerOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const playRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (title) document.title = `${title.name} — ${site.name}`;
  }, [title]);

  useEffect(() => { setSeason(0); setPlayerOpen(false); }, [slug]);

  // showModal() rather than the `open` attribute: it is what gives the dialog
  // focus trapping, Escape-to-close and an inert page behind it for free.
  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (playerOpen && !el.open) el.showModal();
    if (!playerOpen && el.open) el.close();
  }, [playerOpen]);

  if (!title) return <NotFound />;

  const saved = list.includes(title.slug);
  const seasons = title.seasons ?? [];
  const current = seasons[season];
  const related = titles.filter((t) => t.collection === title.collection && t.slug !== title.slug).slice(0, 4);

  return (
    <>
      <section
        className="title-hero"
        aria-labelledby="title-heading"
        style={{ ['--h' as string]: String(title.hue) }}
      >
        <div className="title-art" aria-hidden="true">
          <span className="title-art-grain" />
        </div>

        <div className="shell title-hero-inner">
          <p className="eyebrow title-collection">{collectionLabel(title.collection)}</p>
          <h1 id="title-heading" className="title-name">{title.name}</h1>

          <p className="title-meta">
            <span>{title.year}</span>
            <span aria-hidden="true">·</span>
            <span>{title.kind === 'series' ? 'Series' : 'Film'}</span>
            <span aria-hidden="true">·</span>
            <span>{titleLength(title)}</span>
            <span aria-hidden="true">·</span>
            <span className="title-rating">{title.maturity}</span>
          </p>

          <p className="title-logline">{title.logline}</p>

          <div className="title-actions">
            {status === 'unknown' ? (
              <span className="title-action-pending" aria-hidden="true" />
            ) : user ? (
              <button
                ref={playRef}
                type="button"
                className="button button-primary"
                onClick={() => setPlayerOpen(true)}
              >
                <PlayGlyph /> Play
              </button>
            ) : (
              <Link
                className="button button-primary"
                to={`/signup?next=${encodeURIComponent(`/titles/${title.slug}`)}`}
              >
                <PlayGlyph /> {site.cta.label}
              </Link>
            )}

            <button
              type="button"
              className="button button-quiet"
              onClick={() => toggleInList(title.slug)}
              aria-pressed={saved}
            >
              {saved ? 'In my list' : 'Add to my list'}
            </button>
          </div>

          {!user && status === 'ready' && (
            <p className="title-gate">
              Already a member? <Link to={`/login?next=${encodeURIComponent(`/titles/${title.slug}`)}`}>Sign in</Link>.
            </p>
          )}
        </div>
      </section>

      <section className="section" aria-labelledby="synopsis-heading">
        <div className="shell title-body">
          <div className="stack">
            <h2 id="synopsis-heading" className="title-section-heading">About</h2>
            <p className="title-synopsis">{title.synopsis}</p>
          </div>
          <dl className="title-facts">
            <div><dt>Genres</dt><dd>{title.genres.join(', ')}</dd></div>
            <div><dt>Released</dt><dd>{title.year}</dd></div>
            <div><dt>Rating</dt><dd>{title.maturity}</dd></div>
            <div><dt>Length</dt><dd>{titleLength(title)}</dd></div>
          </dl>
        </div>
      </section>

      {seasons.length > 0 && current && (
        <section className="section" aria-labelledby="episodes-heading">
          <div className="shell stack">
            <div className="episodes-head">
              <h2 id="episodes-heading" className="title-section-heading">Episodes</h2>
              {seasons.length > 1 && (
                <div className="chips" role="group" aria-label="Choose a season">
                  {seasons.map((s, i) => (
                    <button
                      key={s.number} type="button" className="chip"
                      aria-pressed={i === season} onClick={() => setSeason(i)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <ol className="episode-list">
              {current.episodes.map((ep) => (
                <li key={ep.number} className="episode">
                  <span className="episode-number" aria-hidden="true">
                    {String(ep.number).padStart(2, '0')}
                  </span>
                  <span className="episode-copy">
                    <span className="episode-title">
                      <span className="visually-hidden">Episode {ep.number}: </span>{ep.title}
                    </span>
                    <span className="episode-summary">{ep.summary}</span>
                  </span>
                  <span className="episode-runtime">{ep.runtimeMinutes}m</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section" aria-labelledby="related-heading">
          <div className="shell stack">
            <h2 id="related-heading" className="title-section-heading">
              More in {collectionLabel(title.collection)}
            </h2>
            <ul className="poster-grid">
              {related.map((t) => <li key={t.slug}><PosterTile title={t} /></li>)}
            </ul>
          </div>
        </section>
      )}

      <dialog ref={dialogRef} className="player" onClose={() => setPlayerOpen(false)} aria-labelledby="player-heading">
        <h2 id="player-heading" className="player-heading">Not available to stream</h2>
        <p className="player-body">
          Reelroom plays streams from the media library attached to this site. No master is attached
          to {title.name}, so there is nothing for the player to open.
        </p>
        <div className="player-actions">
          <Link className="button button-quiet" to="/contact">Tell us about this</Link>
          <button type="button" className="button button-primary" onClick={() => setPlayerOpen(false)}>
            Close
          </button>
        </div>
      </dialog>

      <PosterTileStyles />
      <style>{`
        .title-hero {
          position: relative; isolation: isolate; overflow: hidden;
          padding-block: clamp(4rem, 12vw, 9rem) clamp(2.5rem, 6vw, 4rem);
        }
        .title-art {
          position: absolute; inset: 0; z-index: -2;
          background:
            radial-gradient(80% 90% at 12% 0%, hsl(var(--h) 72% 40% / 0.85), transparent 60%),
            radial-gradient(70% 80% at 92% 18%, hsl(calc(var(--h) + 40) 76% 44% / 0.6), transparent 64%),
            linear-gradient(180deg, hsl(calc(var(--h) - 12) 40% 10%), var(--bg) 88%);
        }
        .title-art-grain {
          position: absolute; inset: 0;
          background: repeating-linear-gradient(118deg, transparent 0 3px, rgba(255,255,255,0.03) 3px 4px);
          mix-blend-mode: overlay;
        }
        .title-hero-inner > * + * { margin-block-start: 0.85rem; }
        .title-collection { color: var(--accent); }
        .title-name { font-size: var(--fs-display); max-width: 18ch; }
        .title-meta {
          display: flex; flex-wrap: wrap; gap: 0.55rem; align-items: center;
          font-family: var(--font-utility); font-size: var(--fs-sm); color: var(--ink-muted);
        }
        .title-rating {
          border: var(--border-weight) solid var(--rule); border-radius: 3px;
          padding: 0.05rem 0.4rem; font-size: var(--fs-xs);
        }
        .title-logline { font-size: var(--fs-md); max-width: 46ch; }
        .title-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; padding-block-start: 0.75rem; }
        .title-action-pending { display: inline-block; block-size: 3rem; inline-size: 9rem; }
        .title-gate { font-size: var(--fs-sm); color: var(--ink-muted); }
        .title-gate a { color: var(--accent); }

        .title-body {
          display: grid; gap: clamp(1.5rem, 4vw, 3rem);
          grid-template-columns: 1fr;
        }
        @media (min-width: 52rem) { .title-body { grid-template-columns: 1.6fr 1fr; } }
        .title-section-heading { font-size: var(--fs-md); }
        .title-synopsis { color: var(--ink-muted); font-size: var(--fs-base); }
        .title-facts { margin: 0; display: grid; gap: 0.85rem; align-content: start; }
        .title-facts div { display: grid; gap: 0.15rem; }
        .title-facts dt {
          font-family: var(--font-utility); font-size: var(--fs-xs);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
          color: var(--ink-muted);
        }
        .title-facts dd { margin: 0; }

        .episodes-head {
          display: flex; flex-wrap: wrap; gap: 1rem;
          align-items: center; justify-content: space-between;
        }
        .chips { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .chip {
          background: var(--bg-raised); color: var(--ink-muted);
          border: var(--border-weight) solid var(--rule);
          border-radius: 999px; padding: 0.45rem 0.95rem; cursor: pointer;
          font-family: var(--font-utility); font-size: var(--fs-xs);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
        }
        .chip[aria-pressed='true'] { color: var(--accent-ink); background: var(--accent); border-color: var(--accent); }

        .episode-list { list-style: none; margin: 0; padding: 0; display: grid; }
        .episode {
          display: grid; gap: 0.35rem 1.25rem; align-items: baseline;
          grid-template-columns: auto 1fr auto;
          padding-block: clamp(0.9rem, 2.2vw, 1.35rem);
          border-block-start: var(--border-weight) solid var(--rule);
        }
        .episode:last-child { border-block-end: var(--border-weight) solid var(--rule); }
        .episode-number {
          font-family: var(--font-utility); font-size: var(--fs-md);
          color: color-mix(in oklab, var(--ink-muted) 70%, transparent);
        }
        .episode-copy { display: grid; gap: 0.25rem; }
        .episode-title { font-family: var(--font-display); font-weight: var(--display-weight); font-size: var(--fs-base); }
        .episode-summary { color: var(--ink-muted); font-size: var(--fs-sm); }
        .episode-runtime { font-family: var(--font-utility); font-size: var(--fs-sm); color: var(--ink-muted); }

        .player {
          /* Tailwind's preflight zeroes margin on every element, including the
             auto margin a modal dialog relies on to centre itself. Without this
             line the player opens in the top-left corner. */
          margin: auto;
          inline-size: min(92vw, 34rem);
          background: var(--bg-raised); color: var(--ink);
          border: var(--border-weight) solid var(--rule); border-radius: var(--radius);
          padding: clamp(1.5rem, 4vw, 2.25rem);
        }
        .player::backdrop { background: rgba(4, 4, 7, 0.78); backdrop-filter: blur(4px); }
        .player-heading { font-size: var(--fs-md); }
        .player-body { color: var(--ink-muted); margin-block: 0.85rem 1.5rem; }
        .player-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }

        .button {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.85rem 1.5rem; border-radius: var(--radius);
          font-family: var(--font-utility); font-size: var(--fs-sm);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
          text-decoration: none; cursor: pointer;
          border: var(--border-weight) solid transparent;
          transition: transform var(--dur-fast) var(--ease-out);
        }
        .button-primary { background: var(--accent); color: var(--accent-ink); }
        .button-quiet { border-color: var(--rule); color: var(--ink); background: transparent; }
        .button:hover { transform: translateY(-1px); }
        @media (prefers-reduced-motion: reduce) { .button:hover { transform: none; } }
      `}</style>
    </>
  );
}

function PlayGlyph() {
  return (
    <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true" focusable="false">
      <path d="M1 1.2 11 7 1 12.8Z" fill="currentColor" />
    </svg>
  );
}
