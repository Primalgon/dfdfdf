import { Link } from 'react-router';
import type { Title } from '../data/catalog';
import { titleLength } from '../data/catalog';

/**
 * A poster tile.
 *
 * brief.content.media is empty and brief.design.avoid rules out invented poster
 * art with real likenesses, so the artwork is composed rather than photographed:
 * each title carries one hue, and the tile builds a colour field from it using
 * the direction pack's own geometry. That gives a catalogue that looks
 * art-directed, ships no images, and cannot accidentally depict a person who
 * never agreed to be there.
 *
 * When the client supplies real key art, this is the one component that changes.
 */
export function PosterTile({ title, eager = false }: { title: Title; eager?: boolean }) {
  return (
    <Link
      className="poster"
      to={`/titles/${title.slug}`}
      style={{ ['--h' as string]: String(title.hue) }}
      data-eager={eager || undefined}
    >
      <span className="poster-art" aria-hidden="true">
        <span className="poster-grain" />
        <span className="poster-sheen" />
      </span>
      <span className="poster-scrim" aria-hidden="true" />
      <span className="poster-body">
        <span className="poster-kind">{title.kind === 'series' ? 'Series' : 'Film'}</span>
        <span className="poster-name">{title.name}</span>
        <span className="poster-meta">{title.year} · {titleLength(title)} · {title.maturity}</span>
      </span>
    </Link>
  );
}

/**
 * Tile styles, injected once by whichever section mounts first.
 *
 * Kept out of the tile itself so a grid of twelve does not put twelve identical
 * <style> elements in the document.
 */
export function PosterTileStyles() {
  return (
    <style>{`
      .poster {
        position: relative; display: block; overflow: hidden;
        aspect-ratio: 2 / 3;
        border-radius: var(--radius);
        border: var(--border-weight) solid var(--rule);
        text-decoration: none; color: var(--ink);
        isolation: isolate;
        transition: transform var(--dur-fast) var(--ease-out),
                    border-color var(--dur-fast) var(--ease-out);
      }
      .poster:hover, .poster:focus-visible {
        transform: translateY(-4px);
        border-color: color-mix(in oklab, var(--accent) 55%, var(--rule));
      }
      .poster:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }

      /* The artwork. Three layers of the same hue at different angles is what
         stops a generated field reading as a flat CSS gradient. */
      .poster-art {
        position: absolute; inset: 0; z-index: -2;
        background:
          radial-gradient(115% 75% at 18% 8%, hsl(var(--h) 68% 38% / 0.95), transparent 62%),
          radial-gradient(95% 65% at 88% 22%, hsl(calc(var(--h) + 38) 72% 41% / 0.7), transparent 66%),
          radial-gradient(85% 60% at 55% 105%, hsl(calc(var(--h) - 28) 58% 24% / 0.9), transparent 70%),
          linear-gradient(165deg, hsl(calc(var(--h) + 8) 40% 11%), hsl(calc(var(--h) - 18) 50% 5%));
      }
      .poster-grain {
        position: absolute; inset: 0;
        background: repeating-linear-gradient(
          118deg, transparent 0 3px, rgba(255,255,255,0.035) 3px 4px);
        mix-blend-mode: overlay;
      }
      .poster-sheen {
        position: absolute; inset-block-start: -40%; inset-inline: -20%; block-size: 90%;
        background: linear-gradient(198deg, rgba(255,255,255,0.22), transparent 58%);
        transform: rotate(-8deg);
      }
      .poster-scrim {
        position: absolute; inset: 0; z-index: -1;
        background: linear-gradient(to top, rgba(4,4,7,0.94) 6%, rgba(4,4,7,0.55) 34%, transparent 62%);
      }

      .poster-body {
        position: absolute; inset-inline: 0; inset-block-end: 0;
        display: flex; flex-direction: column; gap: 0.25rem;
        padding: clamp(0.75rem, 2vw, 1.1rem);
      }
      .poster-kind {
        font-family: var(--font-utility); font-size: var(--fs-xs);
        letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
        color: var(--accent);
      }
      .poster-name {
        font-family: var(--font-display); font-weight: var(--display-weight);
        letter-spacing: -0.02em; font-size: var(--fs-md); line-height: 1.1;
        text-wrap: balance;
      }
      .poster-meta { font-size: var(--fs-xs); color: var(--ink-muted); }

      .poster-grid {
        list-style: none; margin: 0; padding: 0;
        display: grid; gap: clamp(0.75rem, 1.8vw, 1.25rem);
        grid-template-columns: repeat(auto-fill, minmax(min(11rem, 46%), 1fr));
      }

      @media (prefers-reduced-motion: reduce) {
        .poster:hover, .poster:focus-visible { transform: none; }
      }
    `}</style>
  );
}
