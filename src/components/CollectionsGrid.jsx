import { motion } from 'framer-motion'
import { shoes } from '../stockImages.js'

const ease = [0.42, 0, 0.58, 1]

const blocks = [
  { title: 'Sneakers', img: shoes.col1, href: '#latest' },
  { title: 'Formal', img: shoes.col2, href: '#latest' },
  { title: 'Sports', img: shoes.col3, href: '#latest' },
  { title: 'Outdoor', img: shoes.col4, href: '#latest' },
  { title: 'Everyday', img: shoes.col5, href: '#latest' },
  { title: 'Slides', img: shoes.col6, href: '#latest' },
]

export default function CollectionsGrid() {
  return (
    <section id="collections" className="border-b border-black/10 bg-page py-16 sm:py-24">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <motion.div
          className="mb-12 flex flex-col gap-3 sm:mb-16 sm:flex-row sm:items-end sm:justify-between"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease }}
        >
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.75rem]">
            Discover collections
          </h2>
          <a
            href="#latest"
            className="text-sm font-medium uppercase tracking-[0.15em] text-ink/50 underline decoration-ink/20 underline-offset-4 transition hover:text-ink"
          >
            View all
          </a>
        </motion.div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {blocks.map((b, i) => (
            <motion.a
              key={b.title}
              href={b.href}
              className="group relative aspect-[4/5] overflow-hidden bg-neutral-300 sm:aspect-[5/6]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.05, ease }}
            >
              <img
                src={b.img}
                alt=""
                className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                <span className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{b.title}</span>
                <span className="shrink-0 border border-white/50 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white transition group-hover:bg-white group-hover:text-ink">
                  Shop
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
