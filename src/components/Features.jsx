import { motion } from 'framer-motion'

const items = [
  { title: 'LIGHTWEIGHT FEEL', copy: 'Foam tuned for long days.' },
  { title: 'ALL-DAY COMFORT', copy: 'Linings that breathe.' },
  { title: 'SMART VALUE', copy: 'Honest price, real materials.' },
]

export default function Features() {
  return (
    <section className="border-b border-black/10 bg-ink py-16 text-white sm:py-20">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <div className="grid gap-12 sm:grid-cols-3 sm:gap-8 lg:gap-16">
          {items.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08, ease: [0.42, 0, 0.58, 1] }}
            >
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-white/45">{f.title}</p>
              <p className="text-sm leading-relaxed text-white/70">{f.copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
