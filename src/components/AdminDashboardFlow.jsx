import { motion } from 'framer-motion'
import FlowGlanceVisual from './FlowGlanceVisual.jsx'
import { DashboardHeroMock, DashboardStepCreative, AdminStepVisual } from './DashboardShowcaseCreatives.jsx'
import { adminIntro, adminGlanceNodes, adminDetailSteps } from '../data/adminDashboardFlow.js'

const ease = [0.42, 0, 0.58, 1]

export default function AdminDashboardFlow() {
  return (
    <div className="w-full">
      <header className="mb-8 max-w-3xl">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{adminIntro.title}</h2>
        <p className="mt-4 text-[17px] leading-relaxed text-ink/75">{adminIntro.lead}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink/50">{adminIntro.note}</p>
      </header>

      {/* Hero creative: full fake dashboard UI */}
      <div className="mb-10">
        <p className="mb-3 text-center text-[10px] font-semibold uppercase tracking-[0.28em] text-ink/40">
          Store admin · Shopify-familiar, Lakhani-custom
        </p>
        <DashboardHeroMock />
        <p className="mt-3 text-center text-[11px] leading-relaxed text-ink/45">
          Interactive mock — orders, products, and payouts behave like a real commerce stack; final UI follows what we approve together.
        </p>
      </div>

      <FlowGlanceVisual nodes={adminGlanceNodes} accent="accent" caption="Seven beats at a glance · detailed steps below" />

      <ol className="mx-auto mt-14 max-w-[960px] list-none space-y-0 p-0">
        {adminDetailSteps.map((s, idx) => (
          <motion.li
            key={s.step}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease }}
          >
            <article className="mb-8 overflow-hidden rounded-3xl border border-black/10 bg-gradient-to-b from-white to-page shadow-[0_12px_40px_rgba(0,0,0,0.06)]">
              <div className={`flex flex-col lg:flex-row ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Visual column: photo + mini UI mock */}
                <div
                  className={`relative border-b border-black/10 bg-gradient-to-br from-accent/[0.04] to-page p-5 lg:w-[44%] lg:border-b-0 lg:border-black/10 ${
                    idx % 2 === 1 ? 'lg:border-l' : 'lg:border-r'
                  }`}
                >
                  <div className="space-y-4">
                    <AdminStepVisual visual={s.visual} />
                    <div className="flex justify-center lg:justify-start">
                      <DashboardStepCreative tag={s.creativeTag} />
                    </div>
                  </div>
                  <div
                    className="pointer-events-none absolute right-4 top-4 rounded-full border border-accent/20 bg-white/90 px-2 py-1 text-[9px] font-bold text-accent shadow-sm"
                    aria-hidden
                  >
                    Step {s.step}
                  </div>
                </div>

                {/* Copy column */}
                <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">{s.title}</h3>

                  <div className="mt-5 space-y-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/40">In plain words</p>
                      <p className="mt-2 text-sm leading-relaxed text-ink/80">{s.body}</p>
                    </div>
                    <div className="rounded-2xl border border-accent/25 bg-accent/[0.06] p-4 sm:p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">Why it beats a basic tool</p>
                      <p className="mt-2 text-sm leading-relaxed text-ink/75">{s.better}</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}
