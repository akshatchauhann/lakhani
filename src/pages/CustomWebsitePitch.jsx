import { motion } from 'framer-motion'
import PitchShell from '../components/PitchShell.jsx'
import WebsiteFlowDiagram from '../components/WebsiteFlowDiagram.jsx'
import ShopExperienceShowcase from '../components/ShopExperienceShowcase.jsx'
import AdminDashboardFlow from '../components/AdminDashboardFlow.jsx'
import MarketingWhatsAppDeepDive from '../components/MarketingWhatsAppDeepDive.jsx'

const ease = [0.42, 0, 0.58, 1]

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, ease },
}

const creativePillars = [
  {
    title: 'The opening frame',
    body: 'First seconds matter like a trailer: one bold visual idea, one line that lands, and a path forward that feels inevitable—not a carousel of noise.',
  },
  {
    title: 'One voice, every scroll',
    body: 'Type, colour, spacing, and photography sing the same tune so the site never feels stitched from random templates—more like a single authored piece.',
  },
  {
    title: 'Craft before coupon codes',
    body: 'Comfort, materials, and the “why Lakhani” story arrive before hard selling—so premium feels earned, not shouted.',
  },
  {
    title: 'Polish in the pocket',
    body: 'The same quiet confidence on a phone on the metro as on a laptop at a desk—layouts that breathe, tap targets that forgive thumbs, and motion that whispers instead of shouts.',
  },
]

const serviceBreakdown = [
  {
    service: 'Brand direction',
    items: [
      'Paint the visual world: mood, palette, type rhythm, and what “premium Lakhani” looks like in pixels',
      'Brief the lens: how products are shot, cropped, and sequenced so every frame feels on-brand',
      'Lock a tone of voice so headlines, captions, and microcopy feel like one author—not a committee',
    ],
  },
  {
    service: 'Website planning',
    items: [
      'Map the rooms: which pages exist, how they link, and what each one must accomplish',
      'Draw the visitor’s thread from first glance to “I get it” without dead ends',
      'Stress-test the plan for a first-timer, a loyal fan, and someone who only has ten seconds',
    ],
  },
  {
    service: 'Page design',
    items: [
      'Design signature screens—home, collection worlds, stories, and launch templates—with room to breathe',
      'Build a kit of reusable blocks so new campaigns ship fast without breaking the aesthetic',
    ],
  },
  {
    service: 'Website development',
    items: [
      'Ship a fast, bespoke front-end that feels tactile—snappy loads, smooth transitions, no bloat',
      'Tailor layouts for thumb, trackpad, and wide glass alike',
      'Lay clean foundations so search engines and sharing previews read Lakhani the way you intend',
    ],
  },
  {
    service: 'Content management setup',
    items: [
      'Give marketing keys to the castle: edit copy and swap hero art without waiting on a ticket queue',
      'Drop-in modules for drops, lookbooks, and limited-time stories—repeatable, on-brand, low drama',
    ],
  },
  {
    service: 'Admin dashboard & workflows',
    items: [
      'Custom dashboard experience: Pulse home, section composer, media library, preview links, publish/schedule—see dedicated flow diagram in this pitch',
      'Roles and approvals so drafts and live content stay separated; optional analytics tiles for quick reads',
      'WhatsApp Business Platform (Cloud API) for transactional and opt-in messages—order and fulfilment updates, campaign nudges, support handoff—designed around consent and template rules',
      'Marketing stack in the Klaviyo class: email/SMS segments, journeys, and launches fed by your storefront and CRM data—whether we wire Klaviyo, Customer.io, or a lighter tool you prefer',
      'Bespoke integrations: webhooks and APIs to your ERP, OMS, or internal tools—documented, testable, and scoped so custom does not mean unmaintainable',
    ],
  },
  {
    service: 'Testing and launch',
    items: [
      'Walk the site in the wild: devices, browsers, slow networks, edge cases',
      'Run a launch ritual: checklist, rollback plan, and calm go-live support',
      'Hand over a simple playbook so your team owns day two with confidence',
    ],
  },
]

const uniqueIdeas = [
  '“Season skins”: one tap reshapes the homepage mood—monsoon mist, festive gold, summer heat—without rebuilding from scratch.',
  'Horizontal lookbook rails that feel like flipping a magazine, not scrolling a spreadsheet.',
  '“Under the hood” cards: stitch, sole, lining—explained like a maker’s note, not a spec sheet.',
  'A living heritage strip: milestones that scroll like film credits, anchoring trust in motion.',
  'Launch capsules: plug-and-play landing pages for collabs and drops—same brand spine, new costume each time.',
]

const phases = [
  {
    n: '01',
    title: 'Immersion & plot',
    t: 'Weeks 1-2',
    d: 'Stakeholder interviews, competitive gaze, creative territories, and a locked sitemap—so design has a plot, not a guess.',
  },
  {
    n: '02',
    title: 'Design in high fidelity',
    t: 'Weeks 3-5',
    d: 'Key pages designed end-to-end, content strategy sharpened, and review rounds until the work feels undeniable.',
  },
  {
    n: '03',
    title: 'Build & wire the CMS',
    t: 'Weeks 6-9',
    d: 'Front-end comes alive, interactions tuned, CMS blocks connected—plus WhatsApp Business API and other integrations where you need them—polish replaces placeholder.',
  },
  {
    n: '04',
    title: 'Dress rehearsal & opening night',
    t: 'Weeks 10-12',
    d: 'Performance pass, accessibility sweep, SEO sanity check, training, and launch with a steady hand on the curtain.',
  },
]

export default function CustomWebsitePitch() {
  return (
    <PitchShell eyebrow="Custom website · Lakhani Shoes">
      <main>
        <section className="relative overflow-hidden border-b border-black/10 bg-ink px-6 pb-24 pt-20 text-white sm:px-10 sm:pt-28">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_70%_20%,rgba(215,38,56,0.18),transparent)]" />
          <div className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
          <motion.div {...reveal} className="relative mx-auto max-w-[900px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-white/45">The brand layer · pitch only</p>
            <h1 className="mt-6 font-display text-[clamp(2.25rem,6vw,4.25rem)] font-semibold leading-[1.02] tracking-tight">
              Build a custom website that feels like Lakhani’s flagship—online
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/65">
              This chapter is only about the custom site: the place where desire, detail, and reputation are shaped. We choreograph first impressions,
              deep dives, and decisive moments—then let your chosen next step (enquiry, locator, link, or other) shine in the spotlight you pick.{' '}
              <strong className="font-medium text-white/85">WhatsApp Business API</strong> (Meta Cloud API) is available on the custom stack too: the
              same transactional, opt-in, and support use cases—wired to your backend, not bolted on as an afterthought.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#creative"
                className="inline-flex rounded-full bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink transition hover:bg-white/90"
              >
                Creative spine
              </a>
              <a
                href="#website-flow"
                className="inline-flex rounded-full border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 transition hover:bg-white/10"
              >
                Visitor flow map
              </a>
              <a
                href="#shop-experience"
                className="inline-flex rounded-full border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 transition hover:bg-white/10"
              >
                Shop flow & page demos
              </a>
              <a
                href="#marketing-whatsapp"
                className="inline-flex rounded-full border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 transition hover:bg-white/10"
              >
                Marketing & WhatsApp — detail
              </a>
              <a
                href="#admin-dashboard"
                className="inline-flex rounded-full border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 transition hover:bg-white/10"
              >
                Admin dashboard flow
              </a>
              <a
                href="#services"
                className="inline-flex rounded-full border border-white/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 transition hover:bg-white/10"
              >
                What we ship
              </a>
            </div>
          </motion.div>
        </section>

        <section id="philosophy" className="px-6 py-20 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[900px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent">North star</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Make “premium” something people feel, not read in a tagline</h2>
            <p className="mt-6 text-[17px] leading-[1.85] text-ink/70">
              A custom site is Lakhani’s slow handshake with the internet: room for texture, silence, and story. We design it so strangers lean in,
              regulars return for the next drop, and every scroll reinforces the same thought—this brand knows what it is doing with leather, comfort,
              and style.
            </p>
          </motion.div>
        </section>

        <section id="creative" className="border-y border-black/10 bg-white px-6 py-20 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1100px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent">Design philosophy</p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">Four pillars that keep the experience unmistakably Lakhani</h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {creativePillars.map((p) => (
                <article key={p.title} className="rounded-2xl border border-black/8 bg-page p-6 sm:p-8">
                  <h3 className="font-display text-xl font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{p.body}</p>
                </article>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="px-6 py-20 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[900px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent">Signature moves</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Ideas with personality—built to be remembered</h2>
            <ul className="mt-8 space-y-4">
              {uniqueIdeas.map((idea) => (
                <li key={idea} className="flex gap-4 border-l-2 border-accent/40 pl-5 text-sm leading-relaxed text-ink/75">
                  {idea}
                </li>
              ))}
            </ul>
          </motion.div>
        </section>

        <section id="website-flow" className="border-y border-black/10 bg-page px-6 py-20 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1100px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent">The red thread</p>
            <p className="mt-2 max-w-2xl text-sm text-ink/55">
              Trace the visitor like a camera move: skim the strip for the arc, then dive into each beat—see, act, outcome—before the curtain rises on
              the next scene.
            </p>
            <div className="mt-10">
              <WebsiteFlowDiagram variant="custom" />
            </div>
          </motion.div>
        </section>

        <section id="shop-experience" className="bg-white px-6 py-20 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1100px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent">Seamless shopping experience</p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/55">
              Below, each step pairs a <strong className="font-medium text-ink">demo mock</strong> (representative imagery in a browser frame) with how
              the screen behaves and what makes it feel premium versus a default template. This is the same Lakhani shop journey your brand site
              points toward—one continuous, low-friction path from browse to checkout.
            </p>
            <div className="mt-12">
              <ShopExperienceShowcase variant="custom" />
            </div>
          </motion.div>
        </section>

        <MarketingWhatsAppDeepDive variant="custom" />

        <section id="admin-dashboard" className="border-y border-black/10 bg-page px-6 py-20 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1100px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent">Behind the scenes</p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/55">
              The public site is only half the story. Above this block, the{' '}
              <a href="#marketing-whatsapp" className="font-medium text-accent underline-offset-2 hover:underline">
                marketing & WhatsApp deep dive
              </a>{' '}
              explains how channels plug in; below is the <strong className="font-medium text-ink">admin side</strong> in plain language: a big sample
              dashboard mock, a one-line rhythm you can scan in seconds, then each step with embedded UI mocks—including integrations in the closing
              step—so the idea sticks without jargon.
            </p>
            <div className="mt-10">
              <AdminDashboardFlow />
            </div>
          </motion.div>
        </section>

        <section id="services" className="px-6 py-20 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[1100px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent">Scope, carved clean</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Everything inside the custom website fence</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/65">
              Below is the craft list for this site only—no checkout rails, no catalogue ops, no cart logic. If you later want a full commerce build,
              that becomes its own proposal with its own cast and budget.
            </p>
            <div className="mt-12 space-y-8">
              {serviceBreakdown.map((block) => (
                <div key={block.service} className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
                  <h3 className="font-display text-xl font-semibold text-accent">{block.service}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-ink/75">
                    {block.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-ink/35">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="border-t border-black/10 bg-page px-6 py-20 sm:px-10">
          <motion.div {...reveal} className="mx-auto max-w-[900px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent">Rhythm of delivery</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Four acts from blank canvas to live site</h2>
            <div className="mt-10 space-y-5">
              {phases.map((ph) => (
                <div key={ph.n} className="flex flex-col gap-2 rounded-xl border border-black/8 bg-white p-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                  <div className="flex gap-4">
                    <span className="font-display text-2xl font-semibold text-accent">{ph.n}</span>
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
            className="mx-auto max-w-[900px] rounded-3xl border border-black/10 bg-gradient-to-br from-white to-page p-8 sm:p-10"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent">Curtain call</p>
            <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl">Ready when you are</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/65">
              Share your launch ambitions, hero products, and the story only Lakhani can tell—we’ll translate them into a timeline, content ask, and
              approval cadence. Commerce stays off this page unless you invite it back as its own brief.
            </p>
            <a
              href="mailto:hello@lakhani.example?subject=Custom%20Website%20—%20Lakhani"
              className="mt-8 inline-flex rounded-full bg-ink px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-ink/90"
            >
              Open the conversation
            </a>
          </motion.div>
        </section>
      </main>
    </PitchShell>
  )
}
