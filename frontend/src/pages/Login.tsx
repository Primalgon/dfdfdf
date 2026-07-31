import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { AuthPanel } from '../sections/AuthPanel';
import { api, ApiRequestError } from '../lib/api';
import { setSessionUser, useSession, type SessionUser } from '../lib/session';
import { site } from '../site.config';

/**
 * Sign in.
 *
 * Posts to /api/auth/login and does nothing else with the credentials. The
 * session cookie is set by the server, is `__Host-` prefixed and httpOnly, and
 * never passes through this component — there is deliberately no token in
 * local storage to steal.
 *
 * `next` carries the page the visitor was trying to reach, so pressing play on
 * a title and signing in returns them to that title rather than to a homepage
 * they had already read.
 */
export default function Login() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useSession();
  const next = params.get('next') ?? '/browse';

  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [resetNotice, setResetNotice] = useState('');

  useEffect(() => { document.title = `Sign in — ${site.name}`; }, []);

  // Someone who is already signed in has no business on this page.
  useEffect(() => { if (user) navigate(next, { replace: true }); }, [user, next, navigate]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    setFormError('');
    setFieldErrors({});
    setResetNotice('');

    try {
      const res = await api.auth.login(
        String(data.get('email') ?? ''),
        String(data.get('password') ?? ''),
      );
      setSessionUser(res.user as SessionUser);
      navigate(next, { replace: true });
    } catch (err) {
      if (err instanceof ApiRequestError) {
        setFieldErrors(err.fieldErrors);
        if (!Object.keys(err.fieldErrors).length) setFormError(err.message);
      } else {
        setFormError('Could not sign you in. Try again in a moment.');
      }
      setBusy(false);
    }
  }

  async function onForgotPassword(e: FormEvent) {
    e.preventDefault();
    const email = (document.getElementById('login-email') as HTMLInputElement | null)?.value ?? '';
    if (!email) {
      setFormError('Enter your email address first, then choose "Forgot your password?".');
      return;
    }
    try {
      const res = await api.auth.forgotPassword(email);
      setResetNotice(res.message);
    } catch {
      // The endpoint answers identically for known and unknown addresses; so
      // does this, rather than leaking which one it was through an error state.
      setResetNotice('If that email has an account, a reset link is on its way.');
    }
  }

  return (
    <AuthPanel
      eyebrow="Members"
      aside={
        <>
          <h2>New to {site.name}?</h2>
          <p className="auth-lede">
            One subscription covers the television, laptop, tablet and phone, and every plan is
            ad-free.
          </p>
          <p><Link className="auth-submit" to="/signup">Create an account</Link></p>
        </>
      }
    >
      <h1 className="auth-heading">Sign in</h1>
      <p className="auth-lede">Your plan, your list and your place in every title, on any screen.</p>

      <form className="auth-form" onSubmit={onSubmit} noValidate>
        {formError && <p className="auth-error" role="alert">{formError}</p>}
        {resetNotice && <p className="auth-hint" role="status">{resetNotice}</p>}

        <div className="auth-field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email" name="email" type="email" required autoComplete="email"
            aria-invalid={!!fieldErrors.email}
            aria-describedby={fieldErrors.email ? 'login-email-error' : undefined}
          />
          {fieldErrors.email && <span id="login-email-error" className="auth-error" role="alert">{fieldErrors.email}</span>}
        </div>

        <div className="auth-field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password" name="password" type="password" required autoComplete="current-password"
            aria-invalid={!!fieldErrors.password}
            aria-describedby={fieldErrors.password ? 'login-password-error' : undefined}
          />
          {fieldErrors.password && <span id="login-password-error" className="auth-error" role="alert">{fieldErrors.password}</span>}
        </div>

        <button type="submit" className="auth-submit" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>

        <button type="button" className="auth-linkish" onClick={onForgotPassword}>
          Forgot your password?
        </button>
      </form>

      <p className="auth-note">
        No account yet? <Link to="/signup">Create one</Link> and the whole library opens.
      </p>
    </AuthPanel>
  );
}
