import { motion } from 'framer-motion'

const ease = [0.42, 0, 0.58, 1]

const reviews = [
  {
    name: 'A. Mehta',
    city: 'Mumbai',
    quote: 'Clean lines and comfort that lasts all day.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'K. Rao',
    city: 'Bengaluru',
    quote: 'Finally a brand that doesn’t shout—the fit is spot on.',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'S. Khan',
    city: 'Delhi',
    quote: 'Office to dinner without a shoe change.',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'P. Iyer',
    city: 'Chennai',
    quote: 'Premium feel without the gimmicks.',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
  },
]

export default function SocialProof() {
  return (
    <section className="border-b border-black/10 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <motion.div
          className="mb-12 max-w-xl"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease }}
        >
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-ink/40">Voices</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Loved across cities</h2>
        </motion.div>
        <div className="-mx-6 overflow-x-auto scroll-smooth px-6 snap-x snap-mandatory sm:-mx-10 sm:px-10 [scrollbar-width:thin]">
          <div className="flex w-max gap-4 pb-2 pr-4">
            {reviews.map((r, i) => (
              <motion.figure
                key={r.name}
                className="w-[min(88vw,340px)] shrink-0 snap-start border border-black/8 bg-page p-6 sm:w-[320px]"
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05, ease }}
              >
                <div className="mb-5 flex items-center gap-4">
                  <img src={r.img} alt="" className="h-11 w-11 rounded-full object-cover ring-1 ring-black/10" />
                  <figcaption>
                    <p className="font-display text-sm font-medium">{r.name}</p>
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink/40">{r.city}</p>
                  </figcaption>
                </div>
                <blockquote className="text-[15px] leading-relaxed text-ink/65">“{r.quote}”</blockquote>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
