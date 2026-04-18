import { motion } from 'framer-motion'
import { shoes } from '../stockImages.js'

const ease = [0.42, 0, 0.58, 1]

export default function Story() {
  return (
    <section id="story" className="border-b border-black/10 bg-page py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-6 sm:gap-16 lg:grid-cols-2 lg:gap-20 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease }}
        >
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-ink/40">Our story</p>
          <h2 className="mb-8 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Designed for the everyday Indian pace
          </h2>
          <div className="space-y-5 text-[15px] leading-[1.85] text-ink/65">
            <p>
              From morning metros to late dinners, Lakhani is built for movement that doesn’t stop. We obsess over fit,
              finish, and how a pair feels on hour twelve—not just hour one.
            </p>
            <p>
              Every silhouette is prototyped with care and priced with honesty. No noise—just footwear that earns a
              place in your rotation.
            </p>
          </div>
        </motion.div>
        <motion.div
          className="relative aspect-[16/11] overflow-hidden bg-neutral-200"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.06, ease }}
        >
          <img src={shoes.story} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/25 to-transparent" />
        </motion.div>
      </div>
    </section>
  )
}
