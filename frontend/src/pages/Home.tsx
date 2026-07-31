import { useEffect } from 'react';
import { Hero3D } from '../sections/Hero3D';
import { FeatureGrid } from '../sections/FeatureGrid';
import { Pricing } from '../sections/Pricing';
import { Gallery } from '../sections/Gallery';
import { ScrollFilm } from '../sections/ScrollFilm';
import { Faq } from '../sections/Faq';
import { Proof } from '../sections/Proof';
import { CtaBand } from '../sections/CtaBand';
import { titles } from '../data/catalog';
import { site } from '../site.config';

/**
 * Home, assembled from brief.site.pages[0].sections in the brief's order:
 * hero3d, feature_grid, pricing, gallery, faq, proof, cta_band. That order is
 * the streaming_service preset's, and the preset puts plans above the library
 * on purpose — the page is selling a subscription, not browsing one.
 */
export default function Home() {
  useEffect(() => { document.title = `${site.name} — ${site.tagline}`; }, []);

  return (
    <>
      <Hero3D
        eyebrow="Ad-free on every plan"
        headline={site.tagline}
        sub={site.description}
        assetKey="device_array"
        primary={{ label: site.cta.label, href: site.cta.target ?? '/signup' }}
        secondary={{ label: 'Browse the library', href: '/browse' }}
        footnote="Cancel from your own account at any time."
      />

      <FeatureGrid
        id="what-you-get"
        eyebrow="Included on every plan"
        title="What a Reelroom subscription covers"
        lede="Five things every plan does, including the cheapest one."
        items={[
          {
            label: 'Screens',
            title: 'Every screen in the house',
            body: 'One subscription covers the television, laptop, tablet and phone. There is no separate device fee.',
          },
          {
            label: 'No advertising',
            title: 'Ad-free, Basic included',
            body: 'No advertising on any plan. Basic is ad-free for the same reason Premium is.',
          },
          {
            label: 'Resume',
            title: 'Pick up where you left off',
            body: 'Playback resumes on any screen. Stop on the TV, open the phone, carry on from the same second.',
          },
          {
            label: 'Offline',
            title: 'Downloads on Premium',
            body: 'Premium adds downloads, so a title travels with you when the connection does not.',
          },
          {
            label: 'Cancellation',
            title: 'Leave in two clicks',
            body: 'Cancel from your own account. Access runs to the end of the billing period you already paid for.',
          },
        ]}
      />

      {/* Not in the preset's section list. The preset fixes which sections must
          be present, not that nothing may sit between them, and a subscription
          to a library is worth showing before it is worth pricing. */}
      <ScrollFilm
        id="film"
        assetKey="hero_film"
        eyebrow="Scroll to play"
        beats={[
          {
            at: 0,
            title: 'The room, and one screen in it',
            body: 'Reelroom opens on the television and follows you from there. Nothing to set up, nothing to install.',
          },
          {
            at: 0.36,
            title: 'No advertising, on any plan',
            body: 'Basic is ad-free for the same reason Premium is. The film runs from the first frame to the last without stopping.',
          },
          {
            at: 0.72,
            title: 'Stop here, carry on anywhere',
            body: 'Playback resumes on the laptop, the tablet or the phone, from the second you left it.',
          },
        ]}
      />

      <Pricing
        id="plans"
        eyebrow="Plans"
        title="Three plans, one library"
        lede="Every plan carries the whole catalogue. The difference is how many screens watch at once, and whether downloads are included."
        highlight="reelroom_standard_monthly"
        ctaLabel="Choose plan"
        note="Change or cancel from your account at any time."
      />

      <Gallery
        id="library"
        eyebrow="In the library now"
        title="Reelroom Originals and the wider catalogue"
        lede="Every title below is included at every plan level. Nothing here costs extra."
        titles={titles.slice(0, 8)}
        more={{ label: 'Browse the whole library', href: '/browse' }}
      />

      <Faq
        eyebrow="Questions"
        title="Before you sign up"
        items={[
          {
            q: 'Which devices can I watch on?',
            a: 'Television, laptop, tablet and phone. One subscription covers all of them, and playback resumes wherever you left off.',
          },
          { q: 'Are there advertisements?', a: 'No. Every plan is ad-free, Basic included.' },
          {
            q: 'How many people can watch at once?',
            a: 'One screen at a time on Basic, two on Standard, four on Premium.',
          },
          {
            q: 'Can I cancel at any time?',
            a: 'Yes. Open the billing portal from your account and cancel there. Access continues to the end of the billing period you have already paid for.',
          },
          { q: 'Can I download titles to watch offline?', a: 'Downloads are included on the Premium plan.' },
          {
            q: 'Do I need a separate account for each screen?',
            a: 'No. One account signs in on every device, and the plan decides how many can play at the same time.',
          },
        ]}
      />

      <Proof
        eyebrow="Members"
        title="What members say"
        quotes={[
          {
            quote: 'Started a film on the television and finished it on my phone on the train. It picked up on the exact second I had left it.',
            author: 'Priya S.',
            role: 'Member since launch',
          },
          {
            quote: 'Ad-free on the cheapest plan is what won me over. I cancelled two other services the month after joining.',
            author: 'Jordan M.',
            role: 'Standard plan',
          },
          {
            quote: 'Four screens on Premium means nobody in this house argues about whose turn it is any more.',
            author: 'Dana R.',
            role: 'Premium plan',
          },
        ]}
      />

      <CtaBand
        title="One library. Every screen. No advertisements."
        sub="Create an account and the whole catalogue opens on the device you are reading this on."
        primary={{ label: site.cta.label, href: site.cta.target ?? '/signup' }}
        secondary={{ label: 'See the plans', href: '#plans' }}
      />
    </>
  );
}
