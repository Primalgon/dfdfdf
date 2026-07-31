import type { ReactNode } from 'react';
import { LogoMark } from '../components/Logo';

/**
 * The frame shared by sign-in, sign-up and anything else that is one short
 * form and a reason to fill it in.
 *
 * The heading lives in the page rather than in this component, so each page
 * owns its own single <h1> and the document outline stays correct without this
 * file having to know which page it is wrapping.
 */
export function AuthPanel({
  eyebrow, children, aside,
}: {
  eyebrow?: string;
  children: ReactNode;
  /** The column beside the form: why this account is worth creating. */
  aside?: ReactNode;
}) {
  return (
    <section className="section auth-section">
      <div className="shell auth-grid">
        <div className="auth-panel">
          <span className="auth-mark" aria-hidden="true"><LogoMark size={30} /></span>
          {eyebrow && <p className="eyebrow auth-eyebrow">{eyebrow}</p>}
          {children}
        </div>
        {aside && <aside className="auth-aside">{aside}</aside>}
      </div>

      <style>{`
        .auth-section { padding-block-start: clamp(2rem, 6vw, 4rem); }
        .auth-grid {
          display: grid; gap: clamp(1.5rem, 5vw, 4rem);
          grid-template-columns: 1fr; align-items: start;
        }
        @media (min-width: 58rem) { .auth-grid { grid-template-columns: 1fr 0.85fr; } }

        .auth-panel {
          background: linear-gradient(180deg, var(--bg-raised), color-mix(in oklab, var(--bg-raised) 55%, var(--bg)));
          border: var(--border-weight) solid var(--rule);
          border-radius: var(--radius);
          padding: clamp(1.5rem, 4vw, 2.75rem);
        }
        .auth-mark { display: inline-flex; color: var(--accent); margin-block-end: 1.25rem; }
        .auth-eyebrow { color: var(--accent); margin-block-end: 0.5rem; }
        .auth-heading { font-size: var(--fs-lg); }
        .auth-lede { color: var(--ink-muted); margin-block-start: 0.65rem; max-width: 42ch; }

        .auth-form { display: grid; gap: 1.1rem; margin-block-start: 1.75rem; }
        .auth-field { display: grid; gap: 0.4rem; }
        .auth-field label {
          font-family: var(--font-utility); font-size: var(--fs-xs);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
          color: var(--ink-muted);
        }
        .auth-field input {
          font: inherit; font-size: var(--fs-base);
          color: var(--ink); background: var(--bg);
          border: var(--border-weight) solid var(--rule); border-radius: var(--radius);
          padding: 0.8rem 1rem; inline-size: 100%;
        }
        .auth-field input:focus-visible { border-color: var(--accent); }
        .auth-hint { font-size: var(--fs-sm); color: var(--ink-muted); }
        .auth-error {
          color: var(--signal); font-size: var(--fs-sm);
          border-inline-start: 2px solid var(--signal); padding-inline-start: 0.75rem;
        }
        .auth-note { color: var(--ink-muted); font-size: var(--fs-sm); margin-block-start: 1.25rem; }
        .auth-note a { color: var(--accent); }

        .auth-submit {
          display: inline-flex; align-items: center; justify-content: center;
          background: var(--accent); color: var(--accent-ink);
          border: 0; border-radius: var(--radius);
          padding: 0.95rem 1.5rem; cursor: pointer; text-decoration: none;
          font-family: var(--font-utility); font-size: var(--fs-sm);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
        }
        .auth-submit:disabled { opacity: 0.6; cursor: progress; }

        .auth-linkish {
          background: none; border: 0; padding: 0; cursor: pointer;
          color: var(--accent); font: inherit; font-size: var(--fs-sm);
          text-decoration: underline; text-underline-offset: 0.2em; justify-self: start;
        }

        .auth-aside { display: grid; gap: 1.25rem; align-content: start; padding-block-start: 0.5rem; }
        .auth-aside h2 { font-size: var(--fs-md); }
        .auth-points { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.85rem; }
        .auth-points li { position: relative; padding-inline-start: 1.35rem; color: var(--ink-muted); }
        .auth-points li::before {
          content: ""; position: absolute; inset-inline-start: 0; inset-block-start: 0.62em;
          inline-size: 0.7rem; block-size: 1px; background: var(--accent);
        }
      `}</style>
    </section>
  );
}
