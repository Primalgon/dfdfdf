import { useEffect } from 'react';
import { ThreeStage } from '../three/ThreeStage';
import { getAsset } from '../lib/manifest';
import { CatalogBrowser } from '../sections/CatalogBrowser';
import { titles } from '../data/catalog';
import { site } from '../site.config';

/**
 * The library.
 *
 * Open to everyone on purpose: a visitor who cannot see what is in the
 * catalogue has no reason to pay for it. The gate is on playback, not on
 * browsing, and it lives on the title page.
 */
export default function Browse() {
  useEffect(() => { document.title = `Browse the library — ${site.name}`; }, []);
  const asset = getAsset('content_tile');

  return (
    <>
      <section className="section browse-hero" aria-labelledby="browse-heading">
        <div className="shell browse-hero-grid">
          <div className="stack">
            <p className="eyebrow browse-eyebrow">Included at every plan level</p>
            <h1 id="browse-heading" className="browse-title">The Reelroom library</h1>
            <p className="browse-lede">
              Every title below is included at every plan level. Nothing here costs extra, and
              nothing here carries advertising.
            </p>
            <p className="browse-total">
              {titles.length} titles · {new Set(titles.flatMap((t) => t.genres)).size} genres
            </p>
          </div>

          <div className="browse-stage">
            {asset && (
              <ThreeStage
                assets={[asset]}
                posterSrc={asset.poster}
                alt={asset.alt}
                aspect="4 / 3"
                // Looking down on the stack. The cards are flat, so a camera
                // level with them turns the whole subject into a sliver every
                // time the float rotation carries it edge-on.
                cameraPosition={[0.15, 1.3, 2.5]}
                fov={38}
              />
            )}
          </div>
        </div>
      </section>

      <CatalogBrowser />

      <style>{`
        .browse-hero { padding-block-start: clamp(2rem, 6vw, 4rem); }
        .browse-hero-grid {
          display: grid; gap: clamp(1.5rem, 4vw, 3rem); align-items: center;
          grid-template-columns: 1fr;
        }
        @media (min-width: 60rem) {
          .browse-hero-grid { grid-template-columns: 1.3fr 1fr; }
        }
        .browse-eyebrow { color: var(--accent); }
        .browse-title { font-size: var(--fs-xl); }
        .browse-lede { font-size: var(--fs-md); color: var(--ink-muted); max-width: 44ch; }
        .browse-total {
          font-family: var(--font-utility); font-size: var(--fs-xs);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
          color: var(--ink-muted);
        }
        .browse-stage { position: relative; }
        .browse-stage::before {
          content: ""; position: absolute; inset: 10%;
          background: radial-gradient(55% 55% at 50% 50%,
            color-mix(in oklab, var(--signal) 18%, transparent), transparent 70%);
          filter: blur(30px); pointer-events: none;
        }
      `}</style>
    </>
  );
}
