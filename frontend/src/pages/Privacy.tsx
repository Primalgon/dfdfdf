import { useEffect } from 'react';
import { Link } from 'react-router';
import { Prose } from '../sections/Prose';
import { site } from '../site.config';

/**
 * The privacy notice.
 *
 * Every claim below describes something the backend demonstrably does — the
 * tables it writes, the cookies it sets, the endpoints that export and erase.
 * Nothing here is aspirational, because a privacy notice that describes a
 * system other than the one running is the one document where being wrong is
 * expensive.
 */
export default function Privacy() {
  useEffect(() => { document.title = `Privacy — ${site.name}`; }, []);

  return (
    <Prose>
      <p className="eyebrow prose-updated">Privacy</p>
      <h1>What {site.name} stores, and why</h1>
      <p>
        This describes the data the service holds about you and what happens to it. It covers the
        website and the account behind it.
      </p>

      <h2>Your account</h2>
      <p>
        Creating an account stores your email address, the name you gave if you gave one, and a
        one-way hash of your password. The password itself is never stored and cannot be recovered
        from the hash — a reset link replaces it rather than revealing it.
      </p>

      <h2>Signing in</h2>
      <p>
        A session record is written when you sign in. It holds the time you signed in, the time you
        were last seen, and a hash of the address you connected from, so that unfamiliar activity
        can be spotted without keeping a log of where you have been. Signing out deletes the
        session; you can end every session at once from your account page.
      </p>

      <h2>Cookies</h2>
      <p>
        Two cookies, both strictly necessary. One carries the session and cannot be read by
        JavaScript. The other carries a token that proves a form submission came from this site
        rather than another one. There are no advertising or profiling cookies, on any plan.
      </p>

      <h2>Payment</h2>
      <p>
        Card details are entered on Stripe's own hosted checkout and never reach this service.
        What comes back is an order record: the amount, the currency, the plan, and the
        subscription state. Changing or cancelling a plan happens in Stripe's billing portal,
        reachable from your account.
      </p>

      <h2>Messages you send us</h2>
      <p>
        A message sent through the contact form is stored so it can be answered. The message body
        is encrypted at rest, and it is kept with the address you asked us to reply to.
      </p>

      <h2>Taking your data with you, or removing it</h2>
      <p>
        Your account page can export everything held about you, and can erase it. Erasure removes
        your personal details and disconnects your history from you; financial records are retained
        where the law requires them to be, which is the one exception.
      </p>

      <h2>Getting in touch</h2>
      <p>
        Write to <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> or use the{' '}
        <Link to="/contact">contact form</Link>.
      </p>
    </Prose>
  );
}
