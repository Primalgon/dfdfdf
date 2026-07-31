import { ThreeStage } from '../three/ThreeStage';
import { getAsset } from '../lib/manifest';
import { site } from '../site.config';

/**
 * The hero.
 *
 * Composition rule for this template: the 3D subject and the headline share a
 * grid, they do not stack. A model dropped above a centred headline is the
 * layout every 3D site template ships with, and it reads as decoration rather
 * than as the subject of the page.
 *
 * The eyebrow carries a claim from the brief rather than a category label,
 * because "Ad-free on every plan" tells a visitor whether to keep reading and
 * "Welcome" does not.
 */
export function Hero3D({
  headline, sub, eyebrow, assetKey = 'hero_subject', primary, secondary, footnote,
}: {
  headline: string;
  sub: string;
  eyebrow?: string;
  /** Manifest key. Never a URL — the Higgsfield swap is a data change. */
  assetKey?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  footnote?: string;
}) {
  const asset = getAsset(assetKey);
  const main = primary ?? { label: site.cta.label, href: site.cta.target ?? '/contact' };

  return (
    <section className="section hero" aria-labelledby="hero-heading">
      <div className="shell hero-grid">
        <div className="hero-copy stack">
          {eyebrow && <p className="eyebrow hero-eyebrow">{eyebrow}</p>}
          <h1 id="hero-heading" className="hero-headline">{headline}</h1>
          <p className="hero-sub">{sub}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={main.href}>{main.label}</a>
            {secondary && <a className="button button-quiet" href={secondary.href}>{secondary.label}</a>}
          </div>
          {footnote && <p className="hero-footnote">{footnote}</p>}
        </div>

        <div className="hero-stage">
          {asset && (
            <ThreeStage
              assets={[asset]}
              posterSrc={asset.poster}
              alt={asset.alt}
              aspect="1 / 1"
              // Off-axis so the panel is seen at an angle even before the
              // pointer moves. pointer_parallax eases the model back to facing
              // the camera at rest, so a head-on camera would show a flat slab.
              cameraPosition={[1.05, 0.42, 2.75]}
              fov={40}
            />
          )}
        </div>
      </div>

      <style>{`
        .hero { padding-block-start: clamp(2.5rem, 7vw, 5rem); }

        .hero-grid {
          display: grid;
          gap: clamp(2rem, 5vw, 4rem);
          align-items: center;
          grid-template-columns: 1fr;
        }
        @media (min-width: 60rem) {
          /* Copy takes the larger share. The model is the subject, not the page. */
          .hero-grid { grid-template-columns: 1.15fr 1fr; }
        }

        .hero-eyebrow { color: var(--accent); }
        .hero-headline { font-size: var(--fs-display); }
        .hero-sub { font-size: var(--fs-md); color: var(--ink-muted); max-width: 38ch; }
        .hero-footnote { font-size: var(--fs-sm); color: var(--ink-muted); }

        .hero-actions {
          display: flex; flex-wrap: wrap; gap: 0.75rem;
          margin-block-start: calc(var(--step) * 4);
        }

        /* Bias lighting behind the subject. The canvas is transparent, so this
           is what the model is lit against — without it a dark panel on a
           near-black page reads as a hole rather than as an object. */
        .hero-stage { position: relative; }
        .hero-stage::before {
          content: ""; position: absolute; inset: -8% -10% -12%;
          background:
            radial-gradient(50% 44% at 55% 44%,
              color-mix(in oklab, var(--accent) 38%, transparent), transparent 72%),
            radial-gradient(44% 38% at 26% 78%,
              color-mix(in oklab, var(--signal) 28%, transparent), transparent 76%);
          filter: blur(50px);
          pointer-events: none;
        }

        .button {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.9rem 1.6rem;
          border-radius: var(--radius);
          font-family: var(--font-utility);
          font-size: var(--fs-sm);
          letter-spacing: var(--utility-tracking);
          text-transform: var(--utility-case);
          text-decoration: none;
          border: var(--border-weight) solid transparent;
          transition: transform var(--dur-fast) var(--ease-out),
                      background-color var(--dur-fast) var(--ease-out);
        }
        .button-primary { background: var(--accent); color: var(--accent-ink); }
        .button-quiet { border-color: var(--rule); color: var(--ink); }
        .button:hover { transform: translateY(-1px); }
        .button:active { transform: translateY(0); }

        @media (prefers-reduced-motion: reduce) {
          .button:hover { transform: none; }
        }
      `}</style>
    </section>
  );
}
