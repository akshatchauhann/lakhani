import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PitchShell from '../components/PitchShell.jsx'
import WebsiteFlowDiagram from '../components/WebsiteFlowDiagram.jsx'
import ShopExperienceShowcase from '../components/ShopExperienceShowcase.jsx'
import MarketingWhatsAppDeepDive from '../components/MarketingWhatsAppDeepDive.jsx'

const ease = [0.42, 0, 0.58, 1]

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, ease },
}

const commercePillars = [
  {
    title: 'Aisles that feel curated, not chaotic',
    body: 'Collections, filters, and grouping tuned so someone finds “the right Lakhani” before patience runs out—whether they shop by mood, price, or occasion.',
  },
  {
    title: 'Product pages that finish the argument',
    body: 'Size, fit, materials, care, delivery promises, and proof points staged where doubt actually shows up—so the add-to-cart moment feels obvious.',
  },
  {
    title: 'Checkout that doesn’t break the spell',
    body: 'Mobile-first, calm typography, honest totals, and payment paths people already trust—COD included when you want it.',
  },
  {
    title: 'Backstage your team can run in flats',
    body: 'Admin flows your crew can rehearse: inventory, promos, tags, launches—no PhD required when Monday’s sale goes live.',
  },
]

const storeArchitecture = [
  {
    layer: 'Step 1: Set design · the store’s face',
    detail:
      'Lock a visual language that feels Lakhani on every template—hero, collection, cart, confirmation—so the brand never “turns generic” at checkout.',
  },
  {
    layer: 'Step 2: Choreograph the aisles',
    detail:
      'Menus, mega-nav, search synonyms, and collection rules that scale as SKU count grows—customers glide, they don’t guess.',
  },
  {
    layer: 'Step 3: Product storytelling in commerce form',
    detail:
      'Metafields and blocks that carry craft details, launch dates, and editorial cross-links—data that merchandisers can refresh without panic.',
  },
  {
    layer: 'Step 4: Future-proof the rigging',
    detail:
      'Clean naming, shipping profiles, and content slots ready for new markets, new lines, or new campaigns—tomorrow’s drop doesn’t require yesterday’s rebuild.',
  },
]

const appsIntegrations = [
  {
    category: 'Reviews & social proof',
    examples: 'Photo reviews, rating highlights, and moderation so praise feels real—not bot farm.',
  },
  {
    category: 'Search & discovery',
    examples: 'Synonyms for how people actually type (“sneaker”, “gym”, “office”), smart filters, “complete the look” when margin allows.',
  },
  {
    category: 'Email & SMS marketing (Klaviyo-class)',
    examples:
      'Klaviyo, Omnisend, or similar—segments, flows, and campaigns fed by Shopify customer and order events: abandoned cart, post-purchase, win-back, launches. Same playbook merchants know from Shopify App Store staples.',
  },
  {
    category: 'WhatsApp Business API',
    examples:
      'Meta WhatsApp Business Platform (Cloud API) via approved apps or partners: order and shipping updates, back-in-stock nudges where shoppers opt in, and a calmer support lane than email alone—always template-compliant and consent-first.',
  },
  {
    category: 'Lifecycle & retention',
    examples: 'Abandoned cart whispers, win-back notes, launch blasts—timed like a stylist, not a megaphone—coordinated with email/SMS and WhatsApp where it fits.',
  },
  {
    category: 'Signal dashboards',
    examples: 'Lightweight analytics so you see what sells, what stalls, and what deserves the next hero slot.',
  },
  {
    category: 'Ops & logistics',
    examples: 'Shipping rules, COD choreography, return flows—so support hears fewer “where is my order?” repeats.',
  },
  {
    category: 'Custom integrations',
    examples:
      'ERP, OMS, inventory, finance, or internal tools—webhooks, middleware, and documented APIs so “custom” is maintainable, not mystery glue. We scope what ships in v1 versus what waits for phase two.',
  },
]

const serviceBreakdown = [
  {
    service: 'Business discovery & scorecard',
    items: [
      'Translate revenue goals into store behaviours—conversion, AOV, repeat, discovery',
      'Study how Indian footwear shoppers actually move on mobile (spoiler: fast thumbs, low patience)',
      'Line up payments, GST realities, shipping partners, and COD policies so launch week isn’t improvisation',
    ],
  },
  {
    service: 'Journey architecture',
    items: [
      'Blueprint every shelf: home, collections, PDP, cart, account, policies',
      'Wire the emotional beats for first purchase vs “I already love Lakhani” repeat visits',
    ],
  },
  {
    service: 'Shopify visual design',
    items: [
      'Dress the templates so the store feels bespoke, not “theme demo #47”',
      'Ship a modular kit of promo strips, badges, and hero patterns your team can remix',
    ],
  },
  {
    service: 'Store development',
    items: [
      'Build or bend Shopify templates until every breakpoint feels intentional',
      'Obsess over speed—because slow PDPs kill desire faster than bad copy',
      'Bake in accessibility basics so more customers can shop without friction',
    ],
  },
  {
    service: 'Catalog choreography',
    items: [
      'Import variants, options, and metafields with naming your ops team can pronounce',
      'Automate collections where it helps, hand-curate where it sells',
    ],
  },
  {
    service: 'Apps, payments, shipping',
    items: [
      'Curate a lean app stack—each tool earns its rent',
      'Walk payments and shipping end-to-end until finance and CX both nod',
      'Wire WhatsApp Business API flows where they help (order updates, opt-in campaigns, support)—without spamming or breaking Meta policies',
      'Plug email/SMS marketing in the Klaviyo mould: segments and automations driven by real store events',
      'Map custom integrations (ERP, inventory, internal dashboards) with clear ownership and rollback if an API changes',
    ],
  },
  {
    service: 'Visibility & polish',
    items: [
      'Meta templates and structured snippets so Google sees shoes, not mystery blobs',
      'Image pipelines that stay sharp without crushing load times',
    ],
  },
  {
    service: 'Opening night & notes',
    items: [
      'Hand over a playbook: how to run a flash sale, swap a hero, add a collection',
      'Stay close post-launch—triage bugs, tune copy, celebrate the first hundred orders',
    ],
  },
]

const creativeShopifyIdeas = [
  '“Fit confidence” strips: illustrated size journey + micro video loop—because guessing size kills carts.',
  'Collection headers that read like magazine covers—each drop gets its own moodboard.',
  'Loyalty UI baked in early—even if points go live later, the account area already feels like a club.',
  'Limited-run timers with waitlist capture—scarcity without sleaze.',
  'Post-purchase emails that sound like Lakhani’s voice, not a receipt robot.',
]

const phases = [
  {
    n: '01',
    title: 'Brief the house',
    t: 'Weeks 1-2',
    d: 'Goals, catalog reality check, integrations, and the creative line on what “Lakhani store” means.',
  },
  {
    n: '02',
    title: 'Design the runway',
    t: 'Weeks 3-5',
    d: 'Template designs, mobile PDP obsession, cart/checkout storyboards—approve before a line of theme code ships.',
  },
  {
    n: '03',
    title: 'Build, plug, rehearse',
    t: 'Weeks 6-10',
    d: 'Theme dev, metafields, apps, payments, shipping, WhatsApp Business API—QA until the flow feels boringly reliable (that’s the compliment).',
  },
  {
    n: '04',
    title: 'Lights on, iterate',
    t: 'Weeks 11-12',
    d: 'Launch, watch the numbers, tighten copy and merchandising based on real behaviour—not hunches.',
  },
]

export default function ShopifyWebsitePitch() {
  return (
    <PitchShell eyebrow="Shopify store · Lakhani Shoes">
      <main>
        <section className="relative overflow-hidden border-b border-black/10 bg-[#0f1410] px-6 pb-24 pt-20 text-white sm:px-10 sm:pt-28">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_20%_30%,rgba(124,179,66,0.12),transparent)]" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-highlight/15 blur-3xl" />
          <motion.div {...reveal} className="relative mx-auto max-w-[900px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-highlight/90">The commerce chapter · pitch only</p>
            <h1 className="mt-6 font-display text-[clamp(2.25rem,6vw,4.25rem)] font-semibold leading-[1.02] tracking-tight">
              A Shopify store proposal where every click feels like Lakhani—until the box arrives
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/65">
              This page is the backstage pass to the store itself: merchandising, templates, checkout drama kept to zero, apps chosen with taste, and
              operations your team can run without holding their breath.{' '}
              <strong className="font-medium text-white/85">WhatsApp Business API</strong> (Meta Cloud API) is in scope: order and shipping updates,
              opt-in campaigns, and support—wired through Shopify apps or approved partners, always compliant with Meta templates. Flow diagrams,
              build steps, and service lines—each written to be read aloud in a meeting.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#store"
                className="inline-flex rounded-full bg-highlight px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0f1410] transition hover:bg-highlight/90"
              >
                Build choreography
              </a>
              <a
                href="#website-flow"
                className="inline-flex rounded-full border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 transition hover:bg-white/10"
              >
                Customer flow map
              </a>
              <a
                href="#shop-experience"
                className="inline-flex rounded-full border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 transition hover:bg-white/10"
              >
                Shop flow & page demos
              </a>
              <a
                href="#services"
                className="inline-flex rounded-full border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 transition hover:bg-white/10"
              >
                Line-by-line scope
              </a>
              <a
                href="#integrations"
                className="inline-flex rounded-full border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 transition hover:bg-white/10"
              >
                WhatsApp & integrations
              </a>
              <a
                href="#marketing-whatsapp"
                className="inline-flex rounded-full border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 transition hover:bg-white/10"
              >
                Marketing & WhatsApp — detail
              </a>
            </div>
          </motion.div>
        </section>

        <section className="px-6 py-20 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[900px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-highlight">Spotlight outcome</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Turn browsers into loyalists—without cheap tricks</h2>
            <p className="mt-6 text-[17px] leading-[1.85] text-ink/70">
              The store should sell shoes the way a great salesperson does: listen, narrow, reassure, close, follow up. Shopify gives the rails; we
              give Lakhani the voice, the choreography, and the operational calm so every launch feels repeatable—not lucky.
            </p>
          </motion.div>
        </section>

        <section id="pillars" className="border-y border-black/10 bg-white px-6 py-20 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1100px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-highlight">Store doctrine</p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">Four promises we design into every template</h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {commercePillars.map((p) => (
                <article key={p.title} className="rounded-2xl border border-black/8 bg-page p-6 sm:p-8">
                  <h3 className="font-display text-xl font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{p.body}</p>
                </article>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="creative" className="px-6 py-20 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[900px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-highlight">Retail theatre</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Moments that make the cart feel inevitable</h2>
            <ul className="mt-8 space-y-4">
              {creativeShopifyIdeas.map((idea) => (
                <li key={idea} className="flex gap-4 border-l-2 border-highlight/50 pl-5 text-sm leading-relaxed text-ink/75">
                  {idea}
                </li>
              ))}
            </ul>
          </motion.div>
        </section>

        <section id="store" className="bg-ink px-6 py-20 text-white sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1000px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-highlight/90">Construction order</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">How we stack the build—no surprises</h2>
            <div className="mt-10 space-y-8">
              {storeArchitecture.map((row) => (
                <div key={row.layer}>
                  <h3 className="font-display text-lg font-semibold text-highlight/95">{row.layer}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{row.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="website-flow" className="border-t border-black/10 bg-page px-6 py-20 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1100px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-highlight">Customer choreography</p>
            <p className="mt-2 max-w-2xl text-sm text-ink/55">
              Swipe the strip for the bird’s-eye arc; each card below is a scene—what shoppers see, what they do, and why the moment earns the next
              click.
            </p>
            <div className="mt-10">
              <WebsiteFlowDiagram variant="shopify" />
            </div>
          </motion.div>
        </section>

        <section id="shop-experience" className="border-t border-black/10 bg-white px-6 py-20 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1100px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-highlight">Seamless shopping experience</p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/55">
              Each screen below uses a <strong className="font-medium text-ink">demo mock</strong> to show the page flow: how shoppers move from
              store home → collections → listing → product detail → wishlist → cart → checkout. Copy explains <strong className="font-medium text-ink">how it works</strong> in the storefront and <strong className="font-medium text-ink">how we differentiate</strong> from off-the-shelf setups for a premium, seamless experience.
            </p>
            <div className="mt-12">
              <ShopExperienceShowcase variant="shopify" />
            </div>
          </motion.div>
        </section>

        <section id="integrations" className="border-t border-black/10 bg-page px-6 py-20 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1000px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-highlight">Toolkit curation</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Apps with job descriptions—not decoration</h2>
            <p className="mt-4 text-sm text-ink/65">
              Every integration must earn its place: we document why it exists, who touches it, and what happens if we rip it out. No graveyard of
              forgotten widgets. For{' '}
              <a href="#marketing-whatsapp" className="font-medium text-[#2d5016] underline-offset-2 hover:underline">
                step-by-step detail on WhatsApp and marketing
              </a>
              , see the section below.
            </p>
            <div className="mt-10 space-y-5">
              {appsIntegrations.map((a) => (
                <div key={a.category} className="rounded-xl border border-black/8 bg-white p-5 sm:flex sm:justify-between sm:gap-8">
                  <p className="font-display font-semibold text-ink">{a.category}</p>
                  <p className="mt-2 text-sm text-ink/65 sm:mt-0 sm:max-w-[65%]">{a.examples}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <MarketingWhatsAppDeepDive variant="shopify" />

        <section id="services" className="px-6 py-20 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1100px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-highlight">Scope, thread by thread</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">What “Shopify build” actually unpacks into</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/65">
              This list is commerce-only. If you also want the cinematic brand site, that lives in its own pitch—same Lakhani soul, different stage
              and contract.
            </p>
            <div className="mt-12 space-y-8">
              {serviceBreakdown.map((block) => (
                <div key={block.service} className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
                  <h3 className="font-display text-xl font-semibold text-[#2d5016]">{block.service}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-ink/75">
                    {block.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-highlight/70">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="border-t border-black/10 bg-white px-6 py-20 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[900px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-highlight">Calendar energy</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Four movements from brief to live carts</h2>
            <div className="mt-10 space-y-5">
              {phases.map((ph) => (
                <div key={ph.n} className="flex flex-col gap-2 rounded-xl border border-black/8 bg-page p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                  <div className="flex gap-4">
                    <span className="font-display text-2xl font-semibold text-highlight">{ph.n}</span>
                    <div>
                      <p className="font-display text-lg font-semibold">{ph.title}</p>
                      <p className="mt-1 text-sm text-ink/65">{ph.d}</p>
                    </div>
                  </div>
                  <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.15em] text-ink/45 sm:pt-1">{ph.t}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="px-6 pb-24 pt-4 sm:px-10">
          <motion.div
            {...reveal}
            className="mx-auto max-w-[900px] rounded-3xl border border-black/10 bg-gradient-to-br from-[#f4f9f2] to-page p-8 sm:p-10"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-highlight">Green room</p>
            <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl">Tell us what “sold out” should feel like</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/65">
              Craving the brand theatre too? Peek the{' '}
              <Link to="/custom" className="font-medium text-[#2d5016] underline-offset-2 hover:underline">
                custom website pitch
              </Link>
              —different contract, different craft. Or stay here and we’ll obsess over carts, COD, and conversion alone.
            </p>
            <a
              href="mailto:hello@lakhani.example?subject=Shopify%20Website%20—%20Lakhani"
              className="mt-8 inline-flex rounded-full bg-ink px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-ink/90"
            >
              Book a store walkthrough
            </a>
          </motion.div>
        </section>
      </main>
    </PitchShell>
  )
}
