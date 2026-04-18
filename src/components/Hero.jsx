import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { shoes } from '../stockImages.js'

const ease = [0.42, 0, 0.58, 1]

export default function Hero() {
  return (
    <section className="relative isolate min-h-[78vh] overflow-hidden bg-[#1a1a1a] lg:min-h-[85vh]">
      <img
        src={shoes.hero}
        alt=""
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-[center_38%] sm:object-[center_35%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/25 sm:from-black/70 sm:via-black/35 sm:to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_50%,transparent_0%,rgba(0,0,0,0.35)_100%)]" />

      <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-[1600px] flex-col justify-end px-6 pb-16 pt-32 sm:px-10 lg:min-h-[85vh] lg:pb-24 lg:pt-40">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease }}
        >
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.4em] text-white/75">Lakhani — SS26</p>
          <h1 className="font-display text-[clamp(2.75rem,8vw,5.5rem)] font-semibold leading-[0.92] tracking-tight text-white">
            Move easy.
            <br />
            <span className="text-white/90">Look sharp.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/80">
            Footwear built for India’s streets—premium materials, honest pricing, zero noise.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <motion.a
              href="#latest"
              className="inline-flex items-center justify-center bg-white px-10 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-white/90"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.25, ease }}
            >
              Shop now
            </motion.a>
            <motion.a
              href="#collections"
              className="inline-flex items-center justify-center border border-white/40 px-10 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-colors hover:bg-white/10"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.25, ease }}
            >
              Explore
            </motion.a>
          </div>
          <motion.div className="mt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.5 }}>
            <Link
              to="/pitch"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 border-b border-white/25 pb-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/75 transition hover:border-accent hover:text-white"
            >
              <span className="h-px w-8 bg-accent transition group-hover:w-12" />
              The Ascension deck — strategic vision
              <span className="text-accent" aria-hidden>
                ↗
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
