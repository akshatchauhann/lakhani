import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PitchShell from '../components/PitchShell.jsx'

const ease = [0.42, 0, 0.58, 1]

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, ease },
}

const tracks = [
  {
    to: '/custom',
    label: 'Custom website',
    tag: 'The story layer',
    description:
      'A crafted digital flagship—editorial pacing, bold imagery, motion with intention, and a CMS your team can actually love. Built so Lakhani feels unforgettable before anyone taps “buy.”',
    accent: 'from-accent/20 to-transparent',
    border: 'border-accent/25',
    cta: 'Enter the brand pitch',
  },
  {
    to: '/shopify',
    label: 'Shopify website',
    tag: 'The engine room',
    description:
      'Where browsing turns into baskets: a store that looks like Lakhani, reads like a stylist, and runs like clockwork—catalog, checkout, apps, and the quiet magic that keeps orders moving.',
    accent: 'from-highlight/25 to-transparent',
    border: 'border-highlight/30',
    cta: 'Enter the store pitch',
  },
]

export default function Home() {
  return (
    <PitchShell eyebrow="Lakhani Shoes · Digital pitch suite">
      <main>
        <section className="relative overflow-hidden px-6 pb-16 pt-16 sm:px-10 sm:pb-24 sm:pt-20">
          <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-highlight/15 blur-3xl" />
          <motion.div {...reveal} className="relative mx-auto max-w-[960px] text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.38em] text-ink/45">Two doors · One brand · Zero confusion</p>
            <h1 className="mt-6 font-display text-[clamp(2rem,5.5vw,3.75rem)] font-semibold leading-[1.05] tracking-tight">
              Pick the pitch that matches the work:{' '}
              <span className="text-accent">the spectacle</span>
              {' '}or the{' '}
              <span className="text-[#2d5016]">sale</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/65">
              No merged “mega proposal.” Each route is written like its own chapter—ideas, flow diagrams, services, and timelines—so you can fund,
              sequence, or pause either story without untangling fine print.
            </p>
          </motion.div>

          <motion.div
            {...reveal}
            className="relative mx-auto mt-16 grid max-w-[1100px] gap-6 lg:grid-cols-2"
          >
            {tracks.map((track) => (
              <Link
                key={track.to}
                to={track.to}
                className={`group relative overflow-hidden rounded-3xl border bg-white p-8 shadow-[0_24px_60px_rgba(0,0,0,0.06)] transition hover:shadow-[0_28px_70px_rgba(0,0,0,0.08)] sm:p-10 ${track.border}`}
              >
                <div className={`pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-gradient-to-br ${track.accent} blur-2xl`} />
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-ink/40">{track.tag}</p>
                <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{track.label}</h2>
                <p className="mt-4 text-sm leading-relaxed text-ink/65">{track.description}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink group-hover:gap-3">
                  {track.cta}
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
                </span>
              </Link>
            ))}
          </motion.div>

          <motion.div {...reveal} className="mx-auto mt-14 max-w-2xl text-center">
            <p className="text-xs leading-relaxed text-ink/45">
              Want both worlds eventually? We can harmonize art direction across pitches—while contracts and deliverables stay politely in their own
              lanes.
            </p>
            <Link
              to="/footwear-report"
              className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/70 underline-offset-4 transition hover:text-ink hover:underline"
            >
              Lakhani Footwear — strategic & creative site report
              <span aria-hidden>→</span>
            </Link>
          </motion.div>
        </section>
      </main>
    </PitchShell>
  )
}
