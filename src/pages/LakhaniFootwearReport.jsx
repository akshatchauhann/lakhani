import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PitchShell from '../components/PitchShell.jsx'
import {
  SiteReferenceHero,
  SiteReferenceAnnotated,
  ImprovementCreativesBento,
  JourneyMapVisual,
  CreativeDetailWall,
} from '../components/lakhaniReport/LakhaniReportVisuals.jsx'
import { LakhaniRealImageGallery } from '../components/lakhaniReport/LakhaniReportGallery.jsx'

const ease = [0.42, 0, 0.58, 1]

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5, ease },
}

const publicSite = 'https://www.lakhanifootwear.com/'

const observedStrengths = [
  'Multi-brand portfolio clearly surfaced (Touch, Classic, Coolak, Lakhani, Pogo Kids, Madam Liza, Lakhani Sports, Good Time, Sailors) — good foundation for house-of-brands storytelling.',
  'Category coverage across sports, outdoor, canvas, sandals, Hawai, PU — maps to how Indian shoppers actually browse.',
  'Commerce basics present: cart, wishlist, featured products, pricing in INR, shipping threshold messaging (e.g. free shipping above order value).',
  'Social proof via customer testimonials and a blog cadence for SEO-oriented content.',
  'Operational contact and corporate address visible (Faridabad); multi-channel footer (social links).',
]

const observedRisks = [
  {
    title: 'Trust & freshness signals',
    detail:
      'Footer copyright and “designed by” attribution read dated; periodic refresh of copyright year and partner credits signals active stewardship.',
  },
  {
    title: 'Newsletter / form integrity',
    detail:
      'Public HTML around the newsletter area has shown unrelated third-party text in the past — forms should be audited for injected content, spam, and XSS; double opt-in and clean CMS permissions reduce risk.',
  },
  {
    title: 'Mobile-first polish',
    detail:
      'Category tiles and brand grids are a strength; ensuring LCP, image sizing, and tap targets match 2025 expectations keeps bounce rates honest on mid-range Android devices.',
  },
  {
    title: 'Brand vs house story',
    detail:
      'The portfolio is wide — the flagship site can go further in explaining why Lakhani Armaan Group exists as the parent, and how each sub-brand serves a distinct shopper.',
  },
]

const websiteLevelOfferings = [
  {
    title: 'Information architecture & navigation',
    items: [
      'Rationalise mega-nav for nine+ brands without cognitive overload — “shop by occasion”, “shop by brand”, “shop by price band”, and fast paths to new arrivals.',
      'URL, breadcrumb, and sitemap strategy so Google sees clean faceted routes, not duplicate thin pages.',
      'Internal search with synonyms (running / jogging / training), Hindi-English mixed queries where analytics show demand.',
    ],
  },
  {
    title: 'Product discovery & PDP',
    items: [
      'PDP templates with variant clarity (size, width, colour), trust blocks (returns, authenticity, care), and structured data for rich results.',
      'Collection rules that blend automated tags with merchandiser curation for drops and seasonality.',
      'Size/fit guidance modules — critical for footwear — using photography, short video, or illustrated measurement cues.',
    ],
  },
  {
    title: 'Performance, accessibility, SEO',
    items: [
      'Core Web Vitals budget per template; responsive images (srcset), font subsetting, and lazy loading with stable layout.',
      'WCAG-oriented contrast and focus states; keyboard paths for cart and account.',
      'Meta templates, canonicals, and blog schema so editorial content earns traffic, not cannibalises product URLs.',
    ],
  },
  {
    title: 'Account, loyalty, and lifecycle',
    items: [
      'Wishlist and account areas that feel continuous with marketing — saved sizes, back-in-stock, and consent for WhatsApp/SMS.',
      'Integration-ready hooks for Klaviyo-class email/SMS and WhatsApp Business API (transactional + opted-in marketing).',
      'Post-purchase flows: review asks, care content, cross-sell that respects margin.',
    ],
  },
  {
    title: 'Content & CMS workflow',
    items: [
      'Block-based CMS for heroes, promos, and seasonal skins so marketing can launch festivals without redeploying the whole theme.',
      'Digital asset management discipline: one source of truth for pack shots, on-foot shots, and campaign art.',
      'Preview links and publish/schedule with roles — who can draft, who can go live.',
    ],
  },
]

const creativeReport = [
  {
    theme: 'House of brands, one front door',
    ideas: [
      'A cinematic “Arrival” sequence on first visit: pick your lane — performance, everyday comfort, kids, fashion — before dumping shoppers into a dense grid.',
      'Brand capsules: each sub-brand gets a repeatable editorial pattern (hero, signature product, testimonial, “who it’s for”) so differentiation is felt, not only read in a tagline.',
      'Seasonal skins (monsoon grip, festive metallics, summer breathable) applied as design systems, not one-off JPEGs.',
    ],
  },
  {
    theme: 'Product as hero, proof adjacent',
    ideas: [
      'Macro texture photography and short loops that answer “how does it flex?” without a wall of specs.',
      'Comparison mode for shortlisted SKUs — reduces tab fatigue on mobile.',
      '“Customer speaks” evolved into structured stories: use case, city, surface — closer to how people brag about shoes in real life.',
    ],
  },
  {
    theme: 'Motion and micro-interactions',
    ideas: [
      'Scroll-linked reveals on collection pages that feel premium but stay under performance budget.',
      'Cart and wishlist feedback that confirms size/colour choices explicitly — fewer wrong-variant orders.',
      'Subtle page transitions on brand switches so the store feels intentional, not like a folder of separate sites.',
    ],
  },
  {
    theme: 'Content marketing that sells the craft',
    ideas: [
      'Editorial series: choosing runners vs trail shoes, monsoon care, school-shoe checklists — tied to product modules, not orphan blog posts.',
      'Short-form vertical clips for socials with landing pages that match the promise (no creative bait-and-switch).',
      'Localized nuance where data supports it — e.g. humidity, terrain, commute — without cluttering the national template.',
    ],
  },
]

const phases = [
  {
    phase: '01 — Discover & benchmark',
    weeks: '2–3 weeks',
    work: 'Analytics review, competitor set, shopper interviews, technical SEO crawl, content audit (including forms and third-party scripts).',
  },
  {
    phase: '02 — Design & prototype',
    weeks: '4–6 weeks',
    work: 'Sitemap v2, wireframes, art direction, mobile-first UI kit, key templates (home, PLP, PDP, cart, checkout handoff), clickable prototype.',
  },
  {
    phase: '03 — Build & integrate',
    weeks: '8–12 weeks',
    work: 'Front-end and/or Shopify theme, CMS blocks, app stack (reviews, search, ESP, WhatsApp), payments/shipping, QA across devices.',
  },
  {
    phase: '04 — Launch & learn',
    weeks: 'Ongoing',
    work: 'Launch playbook, monitoring, A/B hooks for hero and PLP, iteration backlog from real behaviour.',
  },
]

export default function LakhaniFootwearReport() {
  return (
    <PitchShell eyebrow="Lakhani Footwear · Strategic & creative report">
      <main className="pb-20">
        <section className="relative overflow-hidden border-b border-black/10 bg-ink px-6 py-16 text-white sm:px-10 sm:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_30%_20%,rgba(215,38,56,0.15),transparent)]" />
          <div className="pointer-events-none absolute -right-20 top-1/3 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
          <motion.div
            {...reveal}
            className="relative mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(320px,440px)]"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-white/45">Public site review · planning only</p>
              <h1 className="mt-6 font-display text-[clamp(1.85rem,4.5vw,3.25rem)] font-semibold leading-[1.08] tracking-tight">
                Lakhani Footwear digital: what we can deliver on the website — and how we’d shape the creative work
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65">
                This report is based on the public storefront at{' '}
                <a href={publicSite} className="font-medium text-white underline-offset-4 hover:underline" target="_blank" rel="noreferrer noopener">
                  lakhanifootwear.com
                </a>
                , typical D2C footwear patterns, and the same build muscles described in our custom and Shopify pitch routes. Use it to align teams on
                scope before a formal SOW.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#visual-reference"
                  className="inline-flex rounded-full bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink transition hover:bg-white/90"
                >
                  Visual reference
                </a>
                <a
                  href="#image-gallery"
                  className="inline-flex rounded-full border border-white/30 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 transition hover:bg-white/10"
                >
                  Photo gallery
                </a>
                <a
                  href="#improvement-board"
                  className="inline-flex rounded-full border border-white/30 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 transition hover:bg-white/10"
                >
                  Before / after board
                </a>
                <a
                  href="#creative"
                  className="inline-flex rounded-full border border-white/30 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 transition hover:bg-white/10"
                >
                  Themes & copy
                </a>
                <a
                  href="#offerings"
                  className="inline-flex rounded-full border border-white/30 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 transition hover:bg-white/10"
                >
                  Website scope
                </a>
                <Link
                  to="/"
                  className="inline-flex rounded-full border border-white/30 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 transition hover:bg-white/10"
                >
                  ← Pitch overview
                </Link>
              </div>
            </div>
            <SiteReferenceHero />
          </motion.div>
        </section>

        <section className="px-6 py-16 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[800px]">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Who they are on the web today</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              <strong className="font-medium text-ink">Lakhani Footwear</strong> (Lakhani Armaan Group) presents as a full-range Indian footwear
              business: sports, outdoor, canvas, sandals, Hawai chappals, PU series, and multiple house brands aimed at men, women, and kids. The site
              supports catalogue browsing, account flows, wishlists, cart, testimonials, blog content, and standard trust/footer elements — a classic
              catalogue-plus-commerce footprint with room to elevate brand, performance, and lifecycle marketing.
            </p>
          </motion.div>
        </section>

        <section id="visual-reference" className="border-y border-black/10 bg-gradient-to-b from-page to-white px-6 py-16 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1100px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">Visual reference</p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Current storefront — structure & real assets</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink/65">
              Below uses the same public image URLs your Magento skin serves (logo, category tiles). It is not a full screenshot — it is a structured
              board so stakeholders see what shoppers already recognise, then where we would intervene.
            </p>
            <div className="mt-10">
              <SiteReferenceAnnotated />
            </div>
          </motion.div>
        </section>

        <section id="image-gallery" className="border-y border-black/10 bg-white px-6 py-16 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1100px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-highlight">Real pixels from the live store</p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Image gallery — banners, products, blog, brands</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink/65">
              These files load from the same public URLs as{' '}
              <a href={publicSite} className="font-medium text-accent underline-offset-2 hover:underline" target="_blank" rel="noreferrer noopener">
                lakhanifootwear.com
              </a>
              — useful for reviews with design and merchandising in the same room.
            </p>
            <div className="mt-10">
              <LakhaniRealImageGallery />
            </div>
          </motion.div>
        </section>

        <section id="improvement-board" className="px-6 py-16 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1100px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-highlight">Creative board</p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">What we can improve — illustrated before / after</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink/65">
              Each pair is a schematic, not a literal pixel diff. The left column sketches common catalogue-density patterns; the right sketches the
              calmer, Lakhani-forward layout system we would design toward.
            </p>
            <div className="mt-10">
              <ImprovementCreativesBento />
            </div>
            <div className="mt-14 space-y-10">
              <JourneyMapVisual />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-ink/40">Creative depth</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink sm:text-2xl">Art direction lanes we would explore</h3>
                <p className="mt-3 max-w-3xl text-sm text-ink/60">
                  Companion panels to the wireframes above — where photography, motion, and inclusive casting meet commerce goals.
                </p>
                <div className="mt-6">
                  <CreativeDetailWall />
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="border-y border-black/10 bg-page px-6 py-16 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1000px]">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">What we observe (strengths)</h2>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-ink/75">
              {observedStrengths.map((s) => (
                <li key={s} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-highlight/70" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>
        </section>

        <section className="px-6 py-16 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1000px]">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Gaps, risks, and hygiene</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink/65">
              Constructive priorities — not a public shaming list — so engineering and marketing can triage before a redesign.
            </p>
            <div className="mt-8 space-y-6">
              {observedRisks.map((r) => (
                <div key={r.title} className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
                  <h3 className="font-display text-lg font-semibold text-ink">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{r.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="offerings" className="border-t border-black/10 bg-white px-6 py-16 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1000px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-accent">Detailed scope</p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Website-level: what we can provide</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink/65">
              These map cleanly to either a <Link to="/custom" className="font-medium text-accent underline-offset-2 hover:underline">custom flagship</Link>{' '}
              experience, a <Link to="/shopify" className="font-medium text-[#2d5016] underline-offset-2 hover:underline">Shopify</Link>-led store, or a
              hybrid (headless front + commerce back). Below is capability-level detail — pick the basket that matches budget and roadmap.
            </p>
            <div className="mt-10 space-y-8">
              {websiteLevelOfferings.map((block) => (
                <div key={block.title} className="rounded-2xl border border-black/8 bg-page p-6 sm:p-8">
                  <h3 className="font-display text-xl font-semibold text-ink">{block.title}</h3>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink/75">
                    {block.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-accent/80">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="creative" className="border-y border-black/10 bg-ink px-6 py-16 text-white sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1000px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/45">Creative report</p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">Creative directions worth funding</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/60">
              Footwear is emotional and skeptical at the same time — shoppers want aspiration and proof. These themes translate into art direction,
              UX, and content systems rather than one-off banners.
            </p>
            <div className="mt-10 space-y-8">
              {creativeReport.map((c) => (
                <div key={c.theme} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
                  <h3 className="font-display text-lg font-semibold text-white">{c.theme}</h3>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/70">
                    {c.ideas.map((idea) => (
                      <li key={idea} className="flex gap-2">
                        <span className="text-accent/90">—</span>
                        {idea}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="px-6 py-16 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1000px]">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Channels beyond the page</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              The same programme can include <strong className="font-medium text-ink">WhatsApp Business API</strong> for order and delivery updates and
              opted-in campaigns, plus <strong className="font-medium text-ink">Klaviyo-class email/SMS</strong> for journeys — scoped in our pitch
              materials so the website is not the only place loyalty is built. See the dedicated sections on the{' '}
              <Link to="/shopify" className="font-medium text-[#2d5016] underline-offset-2 hover:underline">Shopify</Link> and{' '}
              <Link to="/custom" className="font-medium text-accent underline-offset-2 hover:underline">custom</Link> routes for deep dives.
            </p>
          </motion.div>
        </section>

        <section className="border-t border-black/10 bg-page px-6 py-16 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[900px]">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Indicative phasing</h2>
            <p className="mt-4 text-sm text-ink/60">Illustrative — calendar moves with inventory freeze, campaign calendar, and partner dependencies.</p>
            <div className="mt-8 space-y-4">
              {phases.map((p) => (
                <div key={p.phase} className="flex flex-col gap-2 rounded-2xl border border-black/8 bg-white p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                  <div>
                    <p className="font-display text-base font-semibold text-ink">{p.phase}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/70">{p.work}</p>
                  </div>
                  <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.15em] text-ink/45">{p.weeks}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="px-6 pb-8 pt-4 sm:px-10">
          <motion.div
            {...reveal}
            className="mx-auto max-w-[800px] rounded-3xl border border-black/10 bg-gradient-to-br from-white to-page p-8 sm:p-10"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-ink/40">Disclaimer</p>
            <p className="mt-3 text-xs leading-relaxed text-ink/55">
              This report is a strategic and creative brief for discussion. It is not a technical audit of backend systems we have not accessed, and
              it does not imply endorsement by Lakhani Armaan Group. Commerce metrics, legal compliance, and final integrations require your team’s
              confirmation and vendor contracts.
            </p>
            <a
              href="mailto:hello@lakhani.example?subject=Lakhani%20Footwear%20—%20Website%20report%20follow-up"
              className="mt-8 inline-flex rounded-full bg-ink px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-ink/90"
            >
              Request a workshop
            </a>
          </motion.div>
        </section>
      </main>
    </PitchShell>
  )
}
