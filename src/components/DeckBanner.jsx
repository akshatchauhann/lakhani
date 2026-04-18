import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function DeckBanner() {
  return (
    <motion.div
      className="border-b border-accent/15 bg-gradient-to-r from-accent/[0.1] via-page to-white"
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.35, ease: [0.42, 0, 0.58, 1] }}
    >
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-center gap-3 px-4 py-3 text-center sm:justify-between sm:px-8 sm:text-left lg:px-10">
        <p className="max-w-[48ch] text-[11px] font-medium uppercase leading-relaxed tracking-[0.18em] text-ink/75">
          <span className="font-semibold text-accent">Signal detected</span> — Strategic vision for Lakhani’s next digital era
        </p>
        <Link
          to="/pitch"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-accent/30 bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-ink shadow-sm transition hover:border-accent hover:bg-accent/[0.04]"
        >
          Open transformation deck
          <span aria-hidden className="text-accent">
            ↗
          </span>
        </Link>
      </div>
    </motion.div>
  )
}
