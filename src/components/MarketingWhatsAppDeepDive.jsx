import { motion } from 'framer-motion'
import { marketingWhatsAppDeepDiveShopify, marketingWhatsAppDeepDiveCustom } from '../data/marketingWhatsAppDeepDive.js'

const ease = [0.42, 0, 0.58, 1]

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5, ease },
}

function BlockColumn({ accentClass, ringClass, bulletClass, title, intro, facets }) {
  return (
    <div
      className={`rounded-2xl border border-black/10 bg-white p-6 shadow-sm sm:p-8 ${ringClass}`}
    >
      <h3 className={`font-display text-xl font-semibold tracking-tight sm:text-2xl ${accentClass}`}>{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink/70">{intro}</p>
      <div className="mt-6 space-y-6">
        {facets.map((facet) => (
          <div key={facet.subtitle}>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/45">{facet.subtitle}</h4>
            <ul className="mt-2 space-y-2.5 text-sm leading-relaxed text-ink/75">
              {facet.points.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <span className={`mt-2 h-1 w-1 shrink-0 rounded-full ${bulletClass}`} aria-hidden />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

/**
 * @param {{ variant: 'shopify' | 'custom' }} props
 */
export default function MarketingWhatsAppDeepDive({ variant }) {
  const data = variant === 'shopify' ? marketingWhatsAppDeepDiveShopify : marketingWhatsAppDeepDiveCustom
  const accent = variant === 'shopify' ? 'text-[#2d5016]' : 'text-accent'
  const bullet = variant === 'shopify' ? 'bg-highlight/55' : 'bg-accent/55'
  const ring = variant === 'shopify' ? 'ring-1 ring-highlight/10' : 'ring-1 ring-accent/10'
  const eyebrow = variant === 'shopify' ? 'text-highlight' : 'text-accent'

  return (
    <section id="marketing-whatsapp" className={variant === 'shopify' ? 'border-t border-black/10 bg-white px-6 py-20 sm:px-10' : 'border-y border-black/10 bg-white px-6 py-20 sm:px-10'}>
      <motion.div {...reveal} className="mx-auto max-w-[1100px]">
        <p className={`text-[11px] font-semibold uppercase tracking-[0.35em] ${eyebrow}`}>{data.eyebrow}</p>
        <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{data.title}</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink/65">
          {data.lead}
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-10">
          <BlockColumn
            accentClass={accent}
            ringClass={ring}
            bulletClass={bullet}
            title={data.whatsapp.title}
            intro={data.whatsapp.intro}
            facets={data.whatsapp.facets}
          />
          <BlockColumn
            accentClass={accent}
            ringClass={ring}
            bulletClass={bullet}
            title={data.marketing.title}
            intro={data.marketing.intro}
            facets={data.marketing.facets}
          />
        </div>
      </motion.div>
    </section>
  )
}
