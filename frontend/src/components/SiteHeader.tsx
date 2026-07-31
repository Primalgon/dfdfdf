import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { site } from '../site.config';
import { Logo } from './Logo';
import { useSession, signOut } from '../lib/session';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { status, user } = useSession();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close on Escape and lock the page behind the mobile menu while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleSignOut = async () => {
    setSigningOut(true);
    await signOut();
    setSigningOut(false);
    navigate('/');
  };

  /**
   * The header is the only place a visitor can tell whether they are signed in,
   * so it renders nothing rather than guessing while /me is still in flight.
   * Flashing "Sign in" at a signed-in member and then swapping it is worse than
   * a beat of empty space.
   */
  const authArea = status === 'unknown' ? (
    <span className="auth-pending" aria-hidden="true" />
  ) : user ? (
    <>
      <Link className="header-link" to="/account">Account</Link>
      <button type="button" className="header-button" onClick={handleSignOut} disabled={signingOut}>
        {signingOut ? 'Signing out…' : 'Sign out'}
      </button>
    </>
  ) : (
    <>
      <Link className="header-link" to="/login">Sign in</Link>
      <Link className="header-cta" to={site.cta.target ?? '/signup'}>{site.cta.label}</Link>
    </>
  );

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="shell header-inner">
        <Link to="/" className="brand" aria-label={`${site.name} home`}>
          <Logo name={site.name} />
        </Link>

        <nav className="nav-desktop" aria-label="Main">
          {site.nav.map((item) => (
            <Link key={item.href} to={item.href} aria-current={pathname === item.href ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">{authArea}</div>

        <button
          className="nav-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="nav-mobile" aria-label="Main">
          {site.nav.map((item) => (
            <Link key={item.href} to={item.href}>{item.label}</Link>
          ))}
          {user ? (
            <>
              <Link to="/account">Account</Link>
              <button type="button" className="mobile-signout" onClick={handleSignOut}>Sign out</button>
            </>
          ) : (
            <>
              <Link to="/login">Sign in</Link>
              <Link to={site.cta.target ?? '/signup'}>{site.cta.label}</Link>
            </>
          )}
        </nav>
      )}

      <style>{`
        .site-header {
          position: sticky; top: 0; z-index: 50;
          background: color-mix(in oklab, var(--bg) 84%, transparent);
          backdrop-filter: blur(14px);
          border-bottom: var(--border-weight) solid transparent;
          transition: border-color var(--dur-fast) var(--ease-out),
                      background-color var(--dur-fast) var(--ease-out);
        }
        .site-header[data-scrolled='true'] {
          border-bottom-color: var(--rule);
          background: color-mix(in oklab, var(--bg) 94%, transparent);
        }

        .header-inner {
          display: flex; align-items: center; gap: 1rem;
          min-height: 4.5rem;
        }

        .brand { text-decoration: none; margin-inline-end: auto; }

        .nav-desktop { display: none; gap: 1.75rem; }
        .nav-desktop a {
          font-family: var(--font-utility);
          font-size: var(--fs-sm);
          letter-spacing: var(--utility-tracking);
          text-transform: var(--utility-case);
          text-decoration: none;
          color: var(--ink-muted);
          transition: color var(--dur-fast) var(--ease-out);
        }
        .nav-desktop a:hover, .nav-desktop a[aria-current='page'] { color: var(--ink); }

        .header-actions { display: none; align-items: center; gap: 1rem; }
        .auth-pending { display: inline-block; inline-size: 8rem; }
        .header-link, .header-button {
          font-family: var(--font-utility); font-size: var(--fs-sm);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
          color: var(--ink-muted); text-decoration: none;
          background: none; border: 0; padding: 0; cursor: pointer;
        }
        .header-link:hover, .header-button:hover:not(:disabled) { color: var(--ink); }
        .header-button:disabled { cursor: progress; }
        .header-cta {
          background: var(--accent); color: var(--accent-ink);
          padding: 0.6rem 1.1rem; border-radius: var(--radius);
          font-family: var(--font-utility); font-size: var(--fs-sm);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
          text-decoration: none; white-space: nowrap;
          transition: transform var(--dur-fast) var(--ease-out);
        }
        .header-cta:hover { transform: translateY(-1px); }

        .nav-toggle {
          background: none; border: var(--border-weight) solid var(--rule);
          color: var(--ink); border-radius: var(--radius);
          padding: 0.5rem 0.9rem; cursor: pointer;
          font-family: var(--font-utility); font-size: var(--fs-xs);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
        }

        .nav-mobile {
          display: flex; flex-direction: column;
          padding: 0.5rem clamp(1.25rem, 5vw, 4rem) 2rem;
          border-top: var(--border-weight) solid var(--rule);
        }
        .nav-mobile a, .mobile-signout {
          padding-block: 0.9rem; text-decoration: none; text-align: left;
          font-family: var(--font-display); font-size: var(--fs-md);
          font-weight: var(--display-weight);
          border-bottom: 1px solid var(--rule);
          background: none; border-inline: 0; border-block-start: 0;
          color: var(--ink); cursor: pointer;
        }

        @media (min-width: 62rem) {
          .nav-desktop, .header-actions { display: flex; }
          .nav-desktop { margin-inline-end: 1.5rem; }
          .nav-toggle, .nav-mobile { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .header-cta:hover { transform: none; }
        }
      `}</style>
    </header>
  );
}
