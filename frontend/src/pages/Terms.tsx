import { useEffect } from 'react';
import { Link } from 'react-router';
import { Prose } from '../sections/Prose';
import { site } from '../site.config';

/**
 * Subscription terms.
 *
 * Restricted to what the brief actually commits to: the plans, the number of
 * simultaneous screens, ad-free on all tiers, downloads on Premium, and
 * cancellation running to the end of the paid period. No figure appears here —
 * prices live in the products table and are rendered by the pricing section, so
 * this page cannot fall out of step with what a member is charged.
 */
export default function Terms() {
  useEffect(() => { document.title = `Terms — ${site.name}`; }, []);

  return (
    <Prose>
      <p className="eyebrow prose-updated">Terms</p>
      <h1>Subscription terms</h1>
      <p>
        These describe what a {site.name} subscription includes and how it ends. The current
        figures for each plan are shown on the <Link to="/#plans">plans</Link> section and at
        checkout.
      </p>

      <h2>What a plan includes</h2>
      <ul>
        <li>The whole library. Every plan carries the same catalogue; no title costs extra.</li>
        <li>No advertising, on any plan, including the cheapest.</li>
        <li>Basic plays on one screen at a time, Standard on two, Premium on four.</li>
        <li>Downloads for offline viewing are included on Premium.</li>
        <li>Playback resumes on any signed-in screen from where it was stopped.</li>
      </ul>

      <h2>Billing</h2>
      <p>
        A subscription is charged in advance for each period and renews automatically until it is
        cancelled. Payment is taken by Stripe; the amount and currency shown at checkout are the
        amount and currency charged.
      </p>

      <h2>Cancelling</h2>
      <p>
        Cancel from the billing portal in <Link to="/account">your account</Link>, at any time,
        without contacting us. Access continues to the end of the period already paid for and then
        stops. A cancelled account keeps its list, so restarting later picks up where it left off.
      </p>

      <h2>Your account</h2>
      <p>
        One account covers the household. The plan decides how many screens play at the same time,
        not how many devices may be signed in. Keep the password to yourself: anyone holding it can
        change or cancel the plan.
      </p>

      <h2>Changes to the library</h2>
      <p>
        Titles are added and, where a licence ends, removed. The plan is a subscription to the
        library as it stands rather than to any single title.
      </p>

      <h2>Questions</h2>
      <p>
        Write to <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> or use the{' '}
        <Link to="/contact">contact form</Link>.
      </p>
    </Prose>
  );
}
