import { useEffect, useRef, useState } from 'react';
import { getAsset } from '../lib/manifest';
import { detectQuality } from '../three/quality';

/**
 * A film the visitor scrubs by scrolling.
 *
 * The section is several viewports tall with a sticky frame inside it, so
 * scroll distance through the section maps to time in the film. Nothing
 * autoplays: the visitor is the transport control, which is the only version of
 * a full-bleed background video that does not fight the person reading.
 *
 * ## Why the seek is eased rather than assigned
 *
 * Writing `video.currentTime = target` on every scroll event asks the decoder
 * for a random-access seek dozens of times a second, and it visibly stutters.
 * Instead the scroll handler only records a target; a separate frame loop walks
 * `currentTime` toward it and stops once it arrives. The decoder gets a smooth
 * monotonic run of seeks, and an idle page runs no loop at all.
 *
 * ## Why the file has to be encoded for this
 *
 * A normal web MP4 places a keyframe every few seconds; seeking between them
 * forces the decoder to walk forward from the last one. The film is re-encoded
 * with a keyframe on every frame, which is what makes scrubbing land exactly
 * where the scroll is rather than snapping to the nearest keyframe.
 *
 * Anyone the quality gate turns away — reduced motion, save-data, no WebGL
 * class of device — gets the poster and the same words in normal page flow.
 * They are not shown a frozen frame of something they cannot drive.
 */
export function ScrollFilm({
  id = 'film', assetKey, eyebrow, beats,
}: {
  id?: string;
  /** Manifest key. The URL lives in the manifest so the film can be replaced without a code edit. */
  assetKey: string;
  eyebrow?: string;
  /** Each beat appears at its scroll position, 0–1. */
  beats: Array<{ at: number; title: string; body: string }>;
}) {
  const asset = getAsset(assetKey);
  const hostRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetRef = useRef(0);
  const seekRaf = useRef(0);
  const scrollRaf = useRef(0);

  const [progress, setProgress] = useState(0);
  const [near, setNear] = useState(false);
  const [scrubbable, setScrubbable] = useState(false);
  const [failed, setFailed] = useState(false);

  // Same signals the 3D gate uses: reduced motion, save-data, a device that
  // should not be asked to decode video frames on every scroll tick.
  const [still] = useState(() => detectQuality().tier === 'off');
  const interactive = !still && !failed;

  /* The film is several megabytes, so it is not fetched until the section is
     roughly a viewport away — the same bargain ThreeStage makes for the 3D
     chunk. A visitor who never scrolls this far never pays for it. */
  useEffect(() => {
    if (!interactive) return;
    const host = hostRef.current;
    if (!host) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry?.isIntersecting) { observer.disconnect(); setNear(true); } },
      { rootMargin: '100% 0px' },
    );
    observer.observe(host);
    return () => observer.disconnect();
  }, [interactive]);

  /* Scroll position → progress. rAF-throttled: a raw scroll handler calling
     setState fires hundreds of times a second and turns the page janky. */
  useEffect(() => {
    if (!interactive) return;
    const host = hostRef.current;
    if (!host) return;

    const measure = () => {
      scrollRaf.current = 0;
      const rect = host.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      if (travel <= 0) return;
      setProgress(Math.min(1, Math.max(0, -rect.top / travel)));
    };
    const onScroll = () => {
      if (!scrollRaf.current) scrollRaf.current = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (scrollRaf.current) cancelAnimationFrame(scrollRaf.current);
    };
  }, [interactive]);

  /* Progress → currentTime, eased. */
  useEffect(() => {
    const video = videoRef.current;
    if (!interactive || !scrubbable || !video) return;

    const duration = video.duration;
    if (!Number.isFinite(duration) || duration <= 0) return;

    // Keep a sliver off the end: seeking to exactly duration fires `ended` on
    // some browsers and blanks the frame.
    targetRef.current = Math.min(progress * duration, duration - 0.05);

    if (seekRaf.current) return;
    const step = () => {
      const delta = targetRef.current - video.currentTime;
      if (Math.abs(delta) < 0.01) { seekRaf.current = 0; return; }
      video.currentTime += delta * 0.22;
      seekRaf.current = requestAnimationFrame(step);
    };
    seekRaf.current = requestAnimationFrame(step);

    return () => {
      if (seekRaf.current) { cancelAnimationFrame(seekRaf.current); seekRaf.current = 0; }
    };
  }, [progress, scrubbable, interactive]);

  /* Prime the decoder. Mobile Safari will not paint a seeked frame until the
     element has played at least once, so it is played muted for a tick and
     immediately paused. */
  useEffect(() => {
    const video = videoRef.current;
    if (!interactive || !near || !video) return;

    const prime = () => {
      video.play().then(() => { video.pause(); video.currentTime = 0; setScrubbable(true); })
        .catch(() => setScrubbable(true));
    };
    if (video.readyState >= 2) prime();
    else video.addEventListener('loadeddata', prime, { once: true });
    return () => video.removeEventListener('loadeddata', prime);
  }, [interactive, near]);

  if (!asset?.url || asset.kind !== 'video') return null;

  const active = beats.reduce((best, b, i) => (progress >= b.at ? i : best), 0);

  return (
    <section
      id={id}
      ref={hostRef}
      className="film"
      data-mode={interactive ? 'scrub' : 'still'}
      aria-labelledby={`${id}-heading`}
    >
      <div className="film-frame">
        <div className="film-media">
          {interactive ? (
            <video
              ref={videoRef}
              className="film-video"
              src={near ? asset.url : undefined}
              poster={asset.poster ?? undefined}
              preload={near ? 'auto' : 'none'}
              muted
              playsInline
              disableRemotePlayback
              aria-hidden="true"
              tabIndex={-1}
              onError={() => setFailed(true)}
            />
          ) : (
            asset.poster && (
              <img className="film-video" src={asset.poster} alt={asset.alt} loading="lazy" decoding="async" />
            )
          )}
          <span className="film-vignette" aria-hidden="true" />
        </div>

        <div className="shell film-copy">
          {eyebrow && <p className="eyebrow film-eyebrow">{eyebrow}</p>}
          <h2 id={`${id}-heading`} className="visually-hidden">{beats[0]?.title}</h2>
          <ol className="film-beats">
            {beats.map((beat, i) => (
              <li
                key={beat.title}
                className="film-beat"
                data-active={interactive ? i === active : true}
              >
                <p className="film-beat-title">{beat.title}</p>
                <p className="film-beat-body">{beat.body}</p>
              </li>
            ))}
          </ol>

          {interactive && (
            <div
              className="film-progress"
              role="progressbar"
              aria-label="Progress through the film"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
            >
              <span className="film-progress-fill" style={{ scale: `${progress} 1` }} />
            </div>
          )}
        </div>
      </div>

      <style>{`
        /* Three viewports of scroll for one viewport of film. Less than this and
           the whole clip flashes past in a flick of the wheel. */
        .film { position: relative; }
        .film[data-mode='scrub'] { block-size: 320vh; }
        .film[data-mode='still'] { block-size: auto; padding-block: var(--section-y); }

        .film-frame {
          display: grid;
          align-items: end;
          overflow: hidden;
          background: #000;
        }
        .film[data-mode='scrub'] .film-frame {
          position: sticky; inset-block-start: 0;
          block-size: 100vh;
        }
        .film[data-mode='still'] .film-frame {
          border-radius: var(--radius);
          margin-inline: clamp(1.25rem, 5vw, 4rem);
          aspect-ratio: 16 / 9;
        }

        .film-media, .film-copy { grid-area: 1 / 1; }

        .film-media { position: relative; block-size: 100%; }
        .film-video {
          inline-size: 100%; block-size: 100%;
          object-fit: cover; display: block;
        }
        /* Type sits over the darkest part of the frame rather than over the
           middle of the image, which is where a caption becomes unreadable. */
        .film-vignette {
          position: absolute; inset: 0;
          background:
            linear-gradient(to top, rgba(4,4,7,0.92) 0%, rgba(4,4,7,0.35) 38%, rgba(4,4,7,0.15) 62%, rgba(4,4,7,0.55) 100%);
        }

        .film-copy {
          position: relative; z-index: 1;
          align-self: end;
          padding-block-end: clamp(2.5rem, 8vh, 6rem);
        }
        .film-eyebrow { color: var(--accent); margin-block-end: 0.75rem; }

        .film-beats { list-style: none; margin: 0; padding: 0; display: grid; }
        .film-beat {
          grid-area: 1 / 1;
          max-inline-size: 34ch;
          transition: opacity var(--dur-mid) var(--ease-out),
                      transform var(--dur-mid) var(--ease-out);
        }
        .film[data-mode='scrub'] .film-beat {
          opacity: 0; transform: translateY(0.75rem); pointer-events: none;
        }
        .film[data-mode='scrub'] .film-beat[data-active='true'] {
          opacity: 1; transform: none; pointer-events: auto;
        }
        /* Without the scrub there is no crossfade to hang the beats on, so they
           become an ordinary stacked list. */
        .film[data-mode='still'] .film-beats { grid-auto-flow: row; gap: 1.5rem; }
        .film[data-mode='still'] .film-beat { grid-area: auto; }

        .film-beat-title {
          font-family: var(--font-display); font-weight: var(--display-weight);
          letter-spacing: var(--display-tracking);
          font-size: var(--fs-lg); line-height: 1.05; text-wrap: balance;
        }
        .film-beat-body { color: var(--ink-muted); margin-block-start: 0.6rem; }

        .film-progress {
          position: relative; margin-block-start: 2rem;
          inline-size: min(18rem, 60%); block-size: 2px;
          background: color-mix(in oklab, var(--ink) 22%, transparent);
        }
        .film-progress-fill {
          position: absolute; inset: 0;
          background: var(--accent);
          transform-origin: left center;
        }

        @media (prefers-reduced-motion: reduce) {
          .film-beat { transition: none; }
        }
      `}</style>
    </section>
  );
}
