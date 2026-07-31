import { useState } from 'react';
import { Link } from 'react-router';
import { Section, SectionHead } from './shared';
import { protectedImageUrl } from '../lib/protect';
import { PosterTile, PosterTileStyles } from './PosterTile';
import type { Title } from '../data/catalog';

/**
 * Gallery, in two modes.
 *
 * `titles` renders the catalogue as poster tiles — the mode a streaming site
 * actually needs, where each tile is a link to that title's own page rather
 * than a lightbox. `images` is the original photographic mode: every src goes
 * through protectedImageUrl(), which caps the served size and routes through
 * the media endpoint instead of linking the original, and the lightbox is a
 * native <dialog> so focus trapping, Escape and page inertness come from the
 * platform rather than from three hand-written handlers.
 *
 * The two never mix on one instance; a section is either a catalogue row or a
 * photo grid.
 */
export function Gallery({
  id = 'gallery', eyebrow, title, lede, images = [], titles = [], columns = 3, more,
}: {
  id?: string; eyebrow?: string; title: string; lede?: string;
  columns?: 2 | 3 | 4;
  images?: Array<{ key: string; alt: string; caption?: string }>;
  titles?: Title[];
  more?: { label: string; href: string };
}) {
  const [open, setOpen] = useState<number | null>(null);
  if (!images.length && !titles.length) return null;

  const active = open === null ? null : images[open];

  return (
    <Section id={id} labelledBy={`${id}-heading`}>
      <SectionHead id={`${id}-heading`} eyebrow={eyebrow} title={title} lede={lede} />

      {titles.length > 0 && (
        <>
          <ul className="poster-grid">
            {titles.map((t) => (
              <li key={t.slug}><PosterTile title={t} /></li>
            ))}
          </ul>
          {more && (
            <p className="gallery-more">
              <Link to={more.href}>{more.label}</Link>
            </p>
          )}
          <PosterTileStyles />
        </>
      )}

      {images.length > 0 && (
        <ul className="gallery-grid" style={{ '--cols': columns } as React.CSSProperties}>
          {images.map((img, i) => (
            <li key={img.key}>
              <button
                type="button" className="gallery-item" onClick={() => setOpen(i)}
                aria-label={`View larger: ${img.alt}`}
              >
                <img
                  src={protectedImageUrl(img.key, { width: 800 })}
                  alt={img.alt} loading="lazy" decoding="async"
                  width={800} height={600}
                  data-protect="image"
                />
              </button>
              {img.caption && <p className="gallery-caption">{img.caption}</p>}
            </li>
          ))}
        </ul>
      )}

      {active && (
        <dialog className="gallery-dialog" open onClose={() => setOpen(null)}>
          <button
            type="button" className="gallery-close" onClick={() => setOpen(null)}
            aria-label="Close image viewer"
          >×</button>
          <img
            src={protectedImageUrl(active.key, { width: 1600 })}
            alt={active.alt} data-protect="image"
          />
          {active.caption && <p className="gallery-caption">{active.caption}</p>}
        </dialog>
      )}

      <style>{`
        .gallery-more {
          margin-block-start: 1.5rem;
          font-family: var(--font-utility); font-size: var(--fs-sm);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
        }
        .gallery-more a { color: var(--accent); text-underline-offset: 0.35em; }
        .gallery-grid {
          list-style: none; margin: 0; padding: 0;
          display: grid; gap: clamp(0.5rem, 1.5vw, 1rem);
          grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr));
        }
        @media (min-width: 60rem) {
          .gallery-grid { grid-template-columns: repeat(var(--cols), 1fr); }
        }
        .gallery-item {
          display: block; inline-size: 100%; padding: 0; border: 0; cursor: zoom-in;
          background: none; border-radius: var(--radius); overflow: hidden;
        }
        .gallery-item img { display: block; inline-size: 100%; block-size: auto; aspect-ratio: 4 / 3; object-fit: cover; }
        .gallery-item:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
        .gallery-caption { font-size: var(--fs-sm); color: var(--ink-muted); margin-block-start: 0.5rem; }
        .gallery-dialog {
          position: fixed; inset: 0; z-index: 100;
          inline-size: min(92vw, 70rem); max-block-size: 92vh;
          background: var(--bg); border: var(--border-weight) solid var(--rule);
          border-radius: var(--radius); padding: clamp(1rem, 3vw, 2rem); color: var(--ink);
        }
        .gallery-dialog img { inline-size: 100%; block-size: auto; max-block-size: 78vh; object-fit: contain; }
        .gallery-close {
          position: absolute; inset-block-start: 0.5rem; inset-inline-end: 0.75rem;
          background: none; border: 0; color: var(--ink); font-size: var(--fs-lg); cursor: pointer;
        }
      `}</style>
    </Section>
  );
}
