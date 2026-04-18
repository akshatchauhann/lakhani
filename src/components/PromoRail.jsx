import { motion } from 'framer-motion'
import { shoes } from '../stockImages.js'

const ease = [0.42, 0, 0.58, 1]

const tiles = [
  { title: 'City Runner', subtitle: 'New drop', img: shoes.promo1, href: '#latest' },
  { title: 'Leather Edit', subtitle: 'Formal', img: shoes.promo2, href: '#collections' },
  { title: 'Studio Line', subtitle: 'Everyday', img: shoes.promo3, href: '#latest' },
  { title: 'Heritage', subtitle: 'Classic', img: shoes.promo4, href: '#collections' },
]

export default function PromoRail() {
  return (
    <section className="border-b border-black/10 bg-white">
      <div className="overflow-x-auto scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max">
          {tiles.map((t, i) => (
            <motion.a
              key={t.title}
              href={t.href}
              className="group relative flex h-[min(52vh,420px)] w-[min(88vw,380px)] shrink-0 snap-start overflow-hidden border-r border-black/10 sm:h-[min(48vh,480px)] sm:w-[min(42vw,520px)] lg:w-[min(34vw,440px)]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06, ease }}
            >
              <img src={t.img} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="relative z-10 mt-auto flex w-full flex-col gap-1 p-6 sm:p-8">
                <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/70">{t.subtitle}</span>
                <span className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{t.title}</span>
                <span className="mt-3 inline-flex w-fit items-center border border-white/40 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-ink">
                  Shop now
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
