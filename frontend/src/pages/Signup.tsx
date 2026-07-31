import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router';
import { AuthPanel } from '../sections/AuthPanel';
import { api, ApiRequestError } from '../lib/api';
import { site } from '../site.config';

/**
 * Create an account.
 *
 * The password rule shown here is the server's rule, stated once: twelve
 * characters, no composition gauntlet. That matches NIST 800-63B and it matches
 * backend/src/routes/auth.ts, which is the only place it is actually enforced.
 * Repeating a *different* rule in the client is how a signup form starts
 * rejecting passwords the server would have accepted.
 *
 * On success the server answers the same way whether or not the address was
 * already registered, so this page shows the same confirmation either way. That
 * is deliberate: a signup form that says "email already in use" is an account
 * enumeration oracle.
 */
export default function Signup() {
  const [params] = useSearchParams();
  const plan = params.get('plan');
  const next = params.get('next');

  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState('');
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => { document.title = `Create your account — ${site.name}`; }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    setFormError('');
    setFieldErrors({});

    try {
      const res = await api.auth.register({
        email: String(data.get('email') ?? ''),
        password: String(data.get('password') ?? ''),
        name: String(data.get('name') ?? '') || undefined,
      });
      setDone(res.message);
    } catch (err) {
      if (err instanceof ApiRequestError) {
        setFieldErrors(err.fieldErrors);
        if (!Object.keys(err.fieldErrors).length) setFormError(err.message);
      } else {
        setFormError('Could not create the account. Try again in a moment.');
      }
    } finally {
      setBusy(false);
    }
  }

  const signInHref = next ? `/login?next=${encodeURIComponent(next)}` : '/login';

  return (
    <AuthPanel
      eyebrow="Create your account"
      aside={
        <>
          <h2>What the account carries</h2>
          <ul className="auth-points">
            <li>The whole library at every plan level, with no advertising on any of them.</li>
            <li>One sign-in for the television, laptop, tablet and phone.</li>
            <li>Playback that resumes on any screen, from the second you left.</li>
            <li>Billing you control yourself, cancellable at any time.</li>
          </ul>
        </>
      }
    >
      <h1 className="auth-heading">Create your account</h1>

      {done ? (
        <>
          <p className="auth-lede" role="status">{done}</p>
          <p className="auth-note">
            Once your email is confirmed, <Link to={signInHref}>sign in</Link> and choose a plan
            from your account.
          </p>
        </>
      ) : (
        <>
          <p className="auth-lede">
            {plan
              ? 'Create the account first, then confirm the plan from your account page — a subscription needs somebody to belong to.'
              : 'One account covers every screen in the house. Choose a plan once you are in.'}
          </p>

          <form className="auth-form" onSubmit={onSubmit} noValidate>
            {formError && <p className="auth-error" role="alert">{formError}</p>}

            <div className="auth-field">
              <label htmlFor="signup-name">Name</label>
              <input
                id="signup-name" name="name" type="text" autoComplete="name"
                aria-invalid={!!fieldErrors.name}
              />
              {fieldErrors.name && <span className="auth-error" role="alert">{fieldErrors.name}</span>}
            </div>

            <div className="auth-field">
              <label htmlFor="signup-email">Email</label>
              <input
                id="signup-email" name="email" type="email" required autoComplete="email"
                aria-invalid={!!fieldErrors.email}
                aria-describedby={fieldErrors.email ? 'signup-email-error' : undefined}
              />
              {fieldErrors.email && <span id="signup-email-error" className="auth-error" role="alert">{fieldErrors.email}</span>}
            </div>

            <div className="auth-field">
              <label htmlFor="signup-password">Password</label>
              <input
                id="signup-password" name="password" type="password" required
                minLength={12} autoComplete="new-password"
                aria-invalid={!!fieldErrors.password}
                aria-describedby="signup-password-hint"
              />
              <span id="signup-password-hint" className="auth-hint">
                At least twelve characters. Length matters more than symbols, so a short phrase you
                will remember beats something you have to write down.
              </span>
              {fieldErrors.password && <span className="auth-error" role="alert">{fieldErrors.password}</span>}
            </div>

            <button type="submit" className="auth-submit" disabled={busy}>
              {busy ? 'Creating your account…' : site.cta.label}
            </button>
          </form>

          <p className="auth-note">
            Already a member? <Link to={signInHref}>Sign in</Link>. By creating an account you
            accept the <Link to="/terms">terms</Link> and the <Link to="/privacy">privacy notice</Link>.
          </p>
        </>
      )}
    </AuthPanel>
  );
}
