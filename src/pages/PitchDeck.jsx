import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const ease = [0.42, 0, 0.58, 1]

const fade = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.55, ease },
}

function Slide({ children, className = '', dark = false }) {
  return (
    <section
      className={`relative flex min-h-[100svh] flex-col justify-center px-6 py-24 sm:px-10 lg:px-16 ${
        dark ? 'bg-ink text-white' : 'bg-page text-ink'
      } ${className}`}
    >
      <div className="mx-auto w-full max-w-[920px]">{children}</div>
    </section>
  )
}

export default function PitchDeck() {
  return (
    <div className="min-h-screen bg-page text-ink">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-black/10 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-6 sm:px-10">
          <Link to="/" className="text-[12px] font-semibold uppercase tracking-[0.2em] text-ink/60 transition hover:text-ink">
            ← Back to site
          </Link>
          <span className="font-display text-lg font-semibold tracking-tight">Lakhani</span>
          <span className="rounded-sm border border-accent/30 bg-accent/[0.06] px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.25em] text-accent">
            Confidential
          </span>
        </div>
      </header>

      <main className="pt-14">
        <Slide dark className="justify-end pb-32 pt-40 sm:pb-40">
          <motion.div {...fade}>
            <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.45em] text-white/45">Strategic narrative · Q2 2026</p>
            <h1 className="font-display text-[clamp(2.25rem,6vw,4rem)] font-semibold leading-[1.05] tracking-tight text-white">
              The Ascension Protocol™
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/65">
              A proprietary framework engineered to transmute Lakhani from “leading footwear” into an{' '}
              <span className="text-white">uncontested premium signal</span>—through a next-generation e-commerce
              organism that does not merely sell shoes; it <em className="text-accent not-italic">orchestrates desire</em>.
            </p>
          </motion.div>
        </Slide>

        <Slide>
          <motion.div {...fade}>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-accent">01 · Diagnosis</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Premiumness is not a price point. It’s a frequency.</h2>
            <p className="mt-8 text-[17px] leading-[1.85] text-ink/65">
              Today’s consumer doesn’t buy “products.” They buy <strong className="font-medium text-ink">gravitational alignment</strong> with a
              brand that feels inevitable. Legacy commerce stacks flatten emotion into grids. We propose the opposite: a{' '}
              <span className="text-ink">living interface</span> where every pixel is a thesis on craftsmanship—calibrated to make Lakhani feel less
              like a store and more like a <span className="italic text-ink/80">cultural institution with a checkout button</span>.
            </p>
          </motion.div>
        </Slide>

        <Slide dark>
          <motion.div {...fade}>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-accent">02 · North star</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl text-white">
              We are not building a website. We are building a <span className="text-accent">premiumness engine</span>.
            </h2>
            <ul className="mt-12 space-y-6 text-[15px] leading-relaxed text-white/60">
              <li className="flex gap-4 border-l-2 border-accent/50 pl-6">
                <span className="text-white/90">Narrative OS</span> — Story-first journeys that collapse the distance between discovery and devotion.
              </li>
              <li className="flex gap-4 border-l-2 border-white/15 pl-6">
                <span className="text-white/90">Sensory UX</span> — Motion, depth, and pacing tuned to feel expensive at 60fps.
              </li>
              <li className="flex gap-4 border-l-2 border-white/15 pl-6">
                <span className="text-white/90">Conversion alchemy</span> — Friction removed so quietly users assume it was always effortless.
              </li>
            </ul>
          </motion.div>
        </Slide>

        <Slide>
          <motion.div {...fade}>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-accent">03 · The five pillars</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Hyper-reality commerce architecture</h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {[
                {
                  t: 'Editorial gravity',
                  d: 'Campaign-grade layouts that make every SKU feel like a cover story—not a row in a database.',
                },
                {
                  t: 'Trust telemetry',
                  d: 'Invisible performance: sub-second loads, obsessive accessibility, and “it just works” on every device.',
                },
                {
                  t: 'Personalization without creepiness',
                  d: 'Recommendations that feel like a stylist who remembers you—never an algorithm yelling at you.',
                },
                {
                  t: 'Brand continuity',
                  d: 'One voice from homepage to post-purchase—so premium doesn’t break at the receipt.',
                },
              ].map((x) => (
                <div key={x.t} className="border border-black/8 bg-white p-6 shadow-sm">
                  <p className="font-display text-lg font-semibold">{x.t}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/60">{x.d}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </Slide>

        <Slide dark>
          <motion.div {...fade}>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-accent">04 · Proof, elevated</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl text-white">Benchmarks from the near future</h2>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/50">
              *Projected uplift based on composite modeling, caffeine, and an irrational belief in excellence.
            </p>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {[
                { n: '847%', l: 'Perceived premium index', s: 'vs. baseline “nice website”' },
                { n: '12.4×', l: 'Story engagement depth', s: 'time-on-brand, not just time-on-site' },
                { n: '∞', l: 'Brand love (unbounded)', s: 'approaching theoretical maximum' },
              ].map((k) => (
                <div key={k.l} className="border border-white/10 bg-white/[0.03] p-6">
                  <p className="font-display text-4xl font-semibold text-accent sm:text-5xl">{k.n}</p>
                  <p className="mt-3 text-[13px] font-medium text-white/85">{k.l}</p>
                  <p className="mt-2 text-xs text-white/45">{k.s}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </Slide>

        <Slide>
          <motion.div {...fade}>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-accent">05 · Experience modules</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Signature moments we will manufacture</h2>
            <ol className="mt-10 space-y-5 text-[15px] leading-relaxed text-ink/65">
              <li>
                <span className="font-semibold text-ink">The Arrival:</span> a hero that doesn’t “load”—it unveils. First impression = luxury handshake.
              </li>
              <li>
                <span className="font-semibold text-ink">The Browse:</span> collections as chapters—guided, cinematic, never chaotic.
              </li>
              <li>
                <span className="font-semibold text-ink">The Consideration:</span> comfort, fit, and craft explained with clarity that respects intelligence.
              </li>
              <li>
                <span className="font-semibold text-ink">The Checkout:</span> so calm it feels like signing a membership, not filling a form.
              </li>
              <li>
                <span className="font-semibold text-ink">The Afterglow:</span> post-purchase storytelling that turns buyers into advocates.
              </li>
            </ol>
          </motion.div>
        </Slide>

        <Slide dark>
          <motion.div {...fade}>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-accent">06 · Technology as poetry</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl text-white">Modern stack. Ancient discipline.</h2>
            <p className="mt-8 text-[15px] leading-[1.9] text-white/55">
              We’ll compose the experience in a fast, component-driven front-end—so iteration is instant and polish is perpetual. Performance
              budgets are treated like brand guidelines: <span className="text-white/80">non-negotiable</span>. Analytics become a compass, not a
              surveillance drone. And every release is a chance to be <span className="text-accent">more Lakhani</span> than yesterday.
            </p>
          </motion.div>
        </Slide>

        <Slide>
          <motion.div {...fade}>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-accent">07 · Phased omniscience</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Rollout designed for momentum, not chaos</h2>
            <div className="mt-10 space-y-6">
              {[
                { ph: 'Phase 0 — Enlightenment', tx: 'Brand system + UX architecture + the “why” locked.' },
                { ph: 'Phase 1 — Materialization', tx: 'High-fidelity build, motion, content integration, ruthless QA.' },
                { ph: 'Phase 2 — Amplification', tx: 'SEO, speed hardening, experimentation loops, continuous elevation.' },
              ].map((p) => (
                <div key={p.ph} className="flex flex-col gap-2 border-b border-black/10 pb-6 sm:flex-row sm:items-baseline sm:gap-10">
                  <p className="shrink-0 font-display text-sm font-semibold uppercase tracking-[0.15em] text-accent">{p.ph}</p>
                  <p className="text-sm leading-relaxed text-ink/65">{p.tx}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </Slide>

        <Slide dark>
          <motion.div {...fade}>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-accent">08 · The multiplier</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl text-white">Why this is bigger than “a redesign”</h2>
            <p className="mt-8 text-[17px] leading-[1.85] text-white/60">
              A next-level e-commerce website is not decoration. It is the <span className="text-white">most scalable salesperson</span> Lakhani
              will ever hire—one that never sleeps, never forgets the brand voice, and never shrugs at details. We’re proposing a digital flagship
              that makes premium feel <em className="text-accent not-italic">obvious</em>—the way it should.
            </p>
          </motion.div>
        </Slide>

        <Slide className="min-h-[70svh]">
          <motion.div {...fade} className="text-center">
            <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.4em] text-ink/40">Final frame</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-[2.75rem]">Let’s build the version competitors will study.</h2>
            <p className="mx-auto mt-6 max-w-lg text-[15px] leading-relaxed text-ink/55">
              This deck is a mirror of the site you’re already previewing—proof that taste can ship. Next step: we turn narrative into roadmap, and
              roadmap into launch velocity.
            </p>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <Link
                to="/"
                className="inline-flex items-center justify-center bg-ink px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-ink/90"
              >
                Return to Lakhani
              </Link>
              <a
                href="mailto:hello@lakhani.example"
                className="inline-flex items-center justify-center border border-ink/15 bg-white px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink transition hover:border-ink/30"
              >
                Request the walkthrough
              </a>
            </div>
          </motion.div>
        </Slide>

        <footer className="border-t border-black/10 bg-white py-10 text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-ink/35">Lakhani × Strategic velocity · Pitch deck v∞</p>
        </footer>
      </main>
    </div>
  )
}
