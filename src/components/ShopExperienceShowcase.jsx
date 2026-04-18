import { shopFlowIntro, shopPagesDetail } from '../data/shopExperiencePitch.js'

function BrowserMock({ src, caption, label, alt }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-black/10 bg-[#0a0a0a] shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.06] px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </span>
        <span className="ml-2 flex-1 truncate rounded bg-white/10 px-2 py-0.5 text-[9px] text-white/45">lakhani · {label}</span>
      </div>
      <div className="relative aspect-[16/10] bg-black/40">
        <img src={src} alt={alt || 'Page mock preview'} className="h-full w-full object-cover object-center" loading="lazy" decoding="async" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      </div>
      {caption && (
        <figcaption className="border-t border-white/10 bg-white/[0.04] px-3 py-2 text-[10px] leading-snug text-white/55">{caption}</figcaption>
      )}
    </figure>
  )
}

export default function ShopExperienceShowcase({ variant = 'shopify' }) {
  const intro = shopFlowIntro[variant]
  const pages = shopPagesDetail[variant]
  if (!intro || !pages?.length) return null

  return (
    <div className="w-full">
      <header className="mb-12 max-w-3xl">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{intro.title}</h2>
        <p className="mt-4 text-[17px] leading-relaxed text-ink/75">{intro.lead}</p>
        <p className="mt-4 text-sm leading-relaxed text-ink/60">{intro.bridge}</p>
        <p className="mt-3 text-[11px] leading-relaxed text-ink/45">
          Visuals are <strong className="font-medium text-ink/55">demo mockups</strong> (browser frame + representative photography). Final screens follow
          your approved UI; structure and flow stay as described.
        </p>
      </header>

      {/* Flow strip: page order at a glance */}
      <div className="mb-14 overflow-x-auto pb-2 [-webkit-overflow-scrolling:touch]">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-ink/40">Page flow (tap through below)</p>
        <div className="flex min-w-max items-stretch gap-3">
          {pages.map((p, i) => (
            <div key={p.key} className="flex items-center gap-3">
              <a
                href={`#shop-page-${p.key}`}
                className="group flex w-[100px] shrink-0 flex-col overflow-hidden rounded-lg border border-black/10 bg-white shadow-sm transition hover:border-ink/25 hover:shadow-md"
              >
                <div className="relative aspect-[4/3]">
                  <img src={p.mock} alt={p.title} className="h-full w-full object-cover" loading="lazy" />
                </div>
                <span className="border-t border-black/5 bg-page px-1.5 py-1.5 text-[8px] font-semibold uppercase leading-tight tracking-[0.06em] text-ink/70 group-hover:text-ink">
                  {i + 1} · {p.key.replace(/-/g, ' ')}
                </span>
              </a>
              {i < pages.length - 1 && (
                <span className="text-lg font-light text-ink/20" aria-hidden>
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Detailed steps with mocks */}
      <div className="space-y-16">
        {pages.map((p, index) => (
          <article
            key={p.key}
            id={`shop-page-${p.key}`}
            className="scroll-mt-28 rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-8 lg:p-10"
          >
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-ink/40">{p.label}</span>
              <span className="font-display text-sm font-semibold text-ink/35">Screen {index + 1} / {pages.length}</span>
            </div>
            <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h3>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-10">
              <BrowserMock
                src={p.mock}
                caption={p.mockCaption}
                label={p.key.replace(/-/g, ' ')}
                alt={`Lakhani shop demo — ${p.title}`}
              />
              <div className="space-y-6">
                <div>
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/45">How it works</h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">{p.howItWorks}</p>
                </div>
                <div
                  className={`rounded-2xl border p-5 ${
                    variant === 'shopify'
                      ? 'border-highlight/25 bg-[#f4f9f2]'
                      : 'border-accent/20 bg-accent/[0.04]'
                  }`}
                >
                  <h4
                    className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
                      variant === 'shopify' ? 'text-[#2d5016]' : 'text-accent'
                    }`}
                  >
                    Premium & seamless — out of the box
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">{p.premiumDiff}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
