/**
 * Step-wise website flow diagrams for pitch pages.
 * variant: "custom" = brand / marketing site journey | "shopify" = store purchase journey
 */

import FlowGlanceVisual, { visitorGlanceCustom, visitorGlanceShopify } from './FlowGlanceVisual.jsx'

const flows = {
  custom: {
    title: 'Visitor journey — scene by scene',
    subtitle:
      'A storyboard of how someone meets Lakhani on the custom site: each beat has a look, a gesture, and a payoff. Nothing here steps outside the brand website itself.',
    steps: [
      {
        step: 1,
        screen: 'Curtain rise · Homepage',
        userSees:
          'A hero that stops thumbs mid-scroll—bold photography, a single headline with teeth, navigation that feels engraved, not pasted.',
        userDoes:
          'Glides the page, taps a collection, or opens the menu like opening a well-bound book.',
        systemOutcome:
          'In seconds the visitor knows: this is not generic footwear noise—this is Lakhani with intent.',
        nextArrow: 'Into the world',
      },
      {
        step: 2,
        screen: 'The wardrobe · Categories',
        userSees:
          'Lines laid out like chapters—sport, casual, formal—each with its own colour temperature and attitude.',
        userDoes:
          'Chooses the chapter that matches today’s need; compares silhouettes without drowning in SKUs.',
        systemOutcome:
          'Self-selection feels effortless; the visitor is already imagining the right pair on their feet.',
        nextArrow: 'Deeper truth',
      },
      {
        step: 3,
        screen: 'The maker’s voice · Story & craft',
        userSees:
          'Materials, comfort philosophy, the human proof behind the stitch—editorial pacing, pull quotes, optional motion that respects attention.',
        userDoes:
          'Reads, zooms imagery, maybe lingers on a short loop—building belief before numbers appear.',
        systemOutcome:
          '“Why Lakhani” lands emotionally and rationally; price later feels justified, not defensive.',
        nextArrow: 'Spotlight',
      },
      {
        step: 4,
        screen: 'Hero product moment',
        userSees:
          'A crafted product story: fit notes, texture, lifestyle context, and one unmistakable primary action you define—enquiry, locator, or outbound link.',
        userDoes:
          'Commits mentally and taps the main CTA with clarity—no competing neon buttons.',
        systemOutcome:
          'Intent crystallises; the visitor leaves this scene knowing exactly what to do next.',
        nextArrow: 'Encore',
      },
      {
        step: 5,
        screen: 'Encore visits · Launches & lore',
        userSees:
          'Fresh homepage energy for each season, campaign landings that feel collectible, social and email traffic welcomed home.',
        userDoes:
          'Returns for drops, shares a link, deep-dives the next story.',
        systemOutcome:
          'The custom site becomes Lakhani’s permanent stage—not a one-hit poster.',
        nextArrow: 'Complete',
      },
    ],
  },
  shopify: {
    title: 'Store journey — from doorstep to delight',
    subtitle:
      'The full shopping ballet on Lakhani’s Shopify storefront: browse, fall in love, pay, exhale, and come back for an encore.',
    steps: [
      {
        step: 1,
        screen: 'Storefront overture',
        userSees:
          'Hero with attitude, hero collections, search that listens, and trust badges that answer “will this arrive?” before they ask.',
        userDoes:
          'Dives into a collection or searches with intent—no treasure hunt.',
        systemOutcome:
          'Momentum starts immediately; the store feels curated, not crowded.',
        nextArrow: 'Browse',
      },
      {
        step: 2,
        screen: 'The fitting room wall · Collections',
        userSees:
          'Product grid with rhythm, filters that behave, sorting that makes sense—each card a tiny poster.',
        userDoes:
          'Narrows by size, colour, price, mood—opens the pair that feels written for them.',
        systemOutcome:
          'Noise drops away; the shortlist is emotional and rational at once.',
        nextArrow: 'Try on',
      },
      {
        step: 3,
        screen: 'The mirror · Product page',
        userSees:
          'Gallery with detail shots, variants that behave, size guidance, delivery honesty, reviews if you enable them.',
        userDoes:
          'Locks size and colour, reads care and fit, adds to cart with confidence.',
        systemOutcome:
          'The last doubts are answered here—cart adds feel inevitable, not impulsive.',
        nextArrow: 'Bag check',
      },
      {
        step: 4,
        screen: 'Cart interlude',
        userSees:
          'Line items with soul, totals that don’t hide fees, optional gentle upsell (care kit, socks) that feels like a stylist’s note.',
        userDoes:
          'Edits quantities, checks shipping note, glides toward checkout.',
        systemOutcome:
          'No sticker shock at the finish line—trust stays intact.',
        nextArrow: 'Payoff',
      },
      {
        step: 5,
        screen: 'Checkout crescendo',
        userSees:
          'Clean fields, delivery choices that read human, payment options people already trust—including COD when you offer it.',
        userDoes:
          'Completes details, chooses payment, taps confirm with a held breath and a smile.',
        systemOutcome:
          'Money moves securely through Shopify’s native checkout—fast, familiar, and built for scale.',
        nextArrow: 'Bow',
      },
      {
        step: 6,
        screen: 'Standing ovation · Confirmation',
        userSees:
          'Thank-you screen with order ID, recap, and “here’s what happens next” in plain language.',
        userDoes:
          'Screenshots or saves email; optionally creates an account if they checked out as a guest.',
        systemOutcome:
          'Support has a reference number; the customer feels seen, not dropped.',
        nextArrow: 'Afterglow',
      },
      {
        step: 7,
        screen: 'Afterglow · Loyalty loop',
        userSees:
          'Tracking pings, delivery drama kept to zero, review asks timed kindly, future drops teased without spam.',
        userDoes:
          'Tracks the box, brags to a friend, returns when the next colourway whispers their name.',
        systemOutcome:
          'First purchase becomes the opening night of a long-run relationship.',
        nextArrow: 'Complete',
      },
    ],
  },
}

function ArrowDown({ label }) {
  return (
    <div className="flex flex-col items-center py-2">
      <span className="mb-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-ink/35">{label}</span>
      <div className="flex h-10 w-px bg-gradient-to-b from-ink/25 to-ink/10" aria-hidden />
      <svg className="-mt-px h-3 w-3 text-ink/35" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
        <path d="M6 8L2 4h8L6 8z" />
      </svg>
    </div>
  )
}

export default function WebsiteFlowDiagram({ variant = 'custom' }) {
  const data = flows[variant]
  if (!data) return null

  const glanceNodes = variant === 'custom' ? visitorGlanceCustom : visitorGlanceShopify
  const glanceAccent = variant === 'shopify' ? 'highlight' : 'accent'

  return (
    <div className="w-full">
      <div className="mb-8 max-w-3xl">
        <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{data.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink/65">{data.subtitle}</p>
      </div>

      <div className="mb-10">
        <FlowGlanceVisual
          nodes={glanceNodes}
          accent={glanceAccent}
          caption={variant === 'custom' ? 'One glance · public visitor journey' : 'One glance · shopper journey'}
        />
        <p className="mt-4 text-center text-[11px] leading-relaxed text-ink/45">
          Read the curved path left to right—then open each scene below for the full picture (on screen, in motion, outcome).
        </p>
      </div>

      {/* Detailed vertical flow */}
      <ol className="mx-auto max-w-[880px] list-none space-y-0 p-0">
        {data.steps.map((s, idx) => (
          <li key={s.step}>
            <article
              className={`rounded-2xl border border-black/10 bg-white p-6 shadow-sm sm:p-8 ${
                variant === 'shopify' ? 'border-highlight/20 bg-[#fafcf8]' : ''
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/8 pb-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold text-white ${
                      variant === 'shopify' ? 'bg-[#2d5016]' : 'bg-accent'
                    }`}
                  >
                    {s.step}
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-ink/45">Scene</p>
                    <h4 className="font-display text-lg font-semibold tracking-tight sm:text-xl">{s.screen}</h4>
                  </div>
                </div>
                {idx < data.steps.length - 1 && (
                  <span className="rounded-full border border-black/10 bg-page px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-ink/55">
                    {s.nextArrow}
                  </span>
                )}
              </div>
              <dl className="mt-5 grid gap-5 sm:grid-cols-1 sm:gap-6">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/45">On screen</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-ink/80">{s.userSees}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/45">In motion</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-ink/80">{s.userDoes}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/45">Why this beat matters</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-ink/80">{s.systemOutcome}</dd>
                </div>
              </dl>
            </article>
            {idx < data.steps.length - 1 && <ArrowDown label={data.steps[idx].nextArrow} />}
          </li>
        ))}
      </ol>
    </div>
  )
}
