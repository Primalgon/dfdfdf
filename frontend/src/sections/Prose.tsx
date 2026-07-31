import type { ReactNode } from 'react';

/**
 * A single column of running text, for pages that are prose rather than
 * composition — the privacy notice and the terms.
 *
 * Width is capped in characters rather than pixels, because the readable
 * measure is a function of the type size the direction pack chose, not of the
 * viewport.
 */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <section className="section shell prose">
      {children}
      <style>{`
        .prose { max-inline-size: 46rem; }
        .prose > * + * { margin-block-start: 1.1rem; }
        .prose h1 { font-size: var(--fs-xl); }
        .prose h2 { font-size: var(--fs-md); margin-block-start: 2.5rem; }
        .prose p, .prose li { color: var(--ink-muted); }
        .prose ul { margin: 0; padding-inline-start: 1.1rem; display: grid; gap: 0.5rem; }
        .prose a { color: var(--accent); }
        .prose .prose-updated {
          font-family: var(--font-utility); font-size: var(--fs-xs);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
        }
      `}</style>
    </section>
  );
}
