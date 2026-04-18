import { useState } from 'react'
import { motion } from 'framer-motion'
import { shoes } from '../stockImages.js'

const ease = [0.42, 0, 0.58, 1]

const products = [
  { name: 'Arc Runner Mesh', price: '₹4,990', comfort: 0.78, image: shoes.p1 },
  { name: 'Court Classic Low', price: '₹3,750', comfort: 0.82, image: shoes.p2 },
  { name: 'Neon Lane Trainer', price: '₹4,290', comfort: 0.74, image: shoes.p3 },
  { name: 'Studio White Cupsole', price: '₹3,990', comfort: 0.8, image: shoes.p4 },
  { name: 'Trail Flex Outsole', price: '₹5,199', comfort: 0.88, image: shoes.p5 },
  { name: 'Urban Slip Knit', price: '₹3,499', comfort: 0.76, image: shoes.p6 },
  { name: 'Heritage Leather', price: '₹5,490', comfort: 0.85, image: shoes.p7 },
  { name: 'Velocity Knit', price: '₹4,599', comfort: 0.9, image: shoes.p8 },
]

function ComfortBar({ value, active }) {
  const pct = Math.round(value * 100)
  return (
    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-ink/40">
      <span className="shrink-0">Comfort</span>
      <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-ink/75"
          initial={{ width: '0%' }}
          animate={{ width: active ? `${pct}%` : '0%' }}
          transition={{ duration: active ? 0.45 : 0.25, ease }}
        />
      </div>
      <span className="w-7 tabular-nums text-ink/45">{pct}%</span>
    </div>
  )
}

function ProductCard({ product, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.article
      className="group w-[72vw] shrink-0 snap-start sm:w-[38vw] lg:w-auto lg:max-w-none"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.24), ease }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <div className="relative mb-4 overflow-hidden bg-neutral-200">
        <motion.div
          className="aspect-[3/4] w-full"
          animate={{ scale: hovered ? 1.05 : 1 }}
          transition={{ duration: 0.5, ease }}
        >
          <img src={product.image} alt="" className="h-full w-full object-cover" />
        </motion.div>
        <motion.button
          type="button"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/90 bg-white px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink shadow-lg"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
          transition={{ duration: 0.25, ease }}
        >
          Quick view
        </motion.button>
      </div>
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-base font-medium leading-snug tracking-tight">{product.name}</h3>
          <span className="shrink-0 text-sm tabular-nums text-ink/70">{product.price}</span>
        </div>
        <ComfortBar value={product.comfort} active={hovered} />
      </div>
    </motion.article>
  )
}

export default function ProductGrid() {
  return (
    <section id="latest" className="border-b border-black/10 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <motion.div
          className="mb-10 flex flex-col gap-3 sm:mb-14 sm:flex-row sm:items-end sm:justify-between"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease }}
        >
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-ink/40">Latest drop</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.75rem]">
              New arrivals
            </h2>
          </div>
          <a
            href="#latest"
            className="text-sm font-medium uppercase tracking-[0.15em] text-ink/50 underline decoration-ink/20 underline-offset-4 transition hover:text-ink"
          >
            Discover more
          </a>
        </motion.div>

        <div className="lg:hidden">
          <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {products.map((p, i) => (
              <ProductCard key={p.name} product={p} index={i} />
            ))}
          </div>
        </div>

        <div className="hidden gap-x-6 gap-y-12 lg:grid lg:grid-cols-4">
          {products.map((p, i) => (
            <ProductCard key={p.name} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
