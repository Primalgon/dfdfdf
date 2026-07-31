/**
 * The Reelroom mark.
 *
 * A film reel inside a rounded frame: the reel is the "reel", the frame is the
 * "room". Drawn from geometry rather than shipped as a file so it inherits
 * `currentColor`, stays sharp at favicon size, and costs no request.
 *
 * Everything is on a 32-unit grid with 2-unit strokes, which is what keeps the
 * frame and the reel optically the same weight when the whole thing is 20px on
 * a phone header.
 */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1.25" y="1.25" width="29.5" height="29.5" rx="8.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="16" cy="16" r="8.4" stroke="currentColor" strokeWidth="2" />
      <circle cx="16" cy="16" r="2.15" fill="currentColor" />
      <circle cx="16" cy="9.6" r="1.75" fill="currentColor" />
      <circle cx="21.55" cy="19.2" r="1.75" fill="currentColor" />
      <circle cx="10.45" cy="19.2" r="1.75" fill="currentColor" />
    </svg>
  );
}

/**
 * Mark plus wordmark. `title` renders the site name as an accessible label on
 * the composite, so the header link does not need separate hidden text.
 */
export function Logo({ name, size = 26 }: { name: string; size?: number }) {
  return (
    <span className="logo">
      <span className="logo-mark" aria-hidden="true"><LogoMark size={size} /></span>
      <span className="logo-word">{name}</span>
      <style>{`
        .logo { display: inline-flex; align-items: center; gap: 0.55rem; }
        .logo-mark { display: inline-flex; color: var(--accent); }
        .logo-word {
          font-family: var(--font-display);
          font-weight: var(--display-weight);
          letter-spacing: -0.02em;
          font-size: var(--fs-md);
          line-height: 1;
        }
      `}</style>
    </span>
  );
}
