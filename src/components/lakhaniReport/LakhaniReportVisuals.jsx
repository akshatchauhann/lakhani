import { useId, useState } from 'react'

/**
 * Visual treatments for the Lakhani Footwear strategic report.
 * Category/logo URLs are public assets from lakhanifootwear.com (reference only).
 */

const SITE = 'https://www.lakhanifootwear.com/'
const SKIN = `${SITE}skin/frontend/rwd/default/images/`

const categoryStrip = [
  { src: `${SKIN}sports.png`, label: 'Sports' },
  { src: `${SKIN}canvas.png`, label: 'Canvas' },
  { src: `${SKIN}outdoor.png`, label: 'Outdoor' },
  { src: `${SKIN}sandals.png`, label: 'Sandals' },
  { src: `${SKIN}hawai.png`, label: 'Hawai' },
  { src: `${SKIN}puseries.png`, label: 'PU series' },
]

function SafeImg({ src, alt, className, fallbackClass = 'rounded-lg bg-white/10 ring-1 ring-white/15' }) {
  const [ok, setOk] = useState(true)
  if (!ok) {
    return <div className={`${fallbackClass} ${className}`} aria-hidden />
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setOk(false)}
    />
  )
}

function BrowserChrome({ children, className = '' }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-black/15 bg-white shadow-[0_24px_80px_rgba(0,0,0,0.12)] ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-black/8 bg-[#ececec] px-3 py-2.5 sm:px-4">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <div className="ml-1 flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-black/10 bg-white px-2.5 py-1">
          <span className="text-[10px]" aria-hidden>
            🔒
          </span>
          <span className="truncate font-mono text-[10px] text-ink/55">www.lakhanifootwear.com</span>
        </div>
      </div>
      {children}
    </div>
  )
}

/** Compact reference for hero column */
export function SiteReferenceHero() {
  return (
    <BrowserChrome className="max-w-xl lg:max-w-none">
      <div className="relative bg-gradient-to-b from-[#2a2a2a] via-[#1f1f1f] to-[#141414] p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
          <SafeImg
            src={`${SKIN}footwear-logo-inner.png`}
            alt="Lakhani Footwear logo as shown on current site"
            className="h-9 w-auto object-contain brightness-110 sm:h-11"
          />
          <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[9px] font-medium uppercase tracking-wider text-white/50">
            Live reference
          </span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {categoryStrip.map((c) => (
            <div
              key={c.label}
              className="flex flex-col items-center rounded-xl border border-white/10 bg-white/[0.06] p-2 transition hover:bg-white/[0.1]"
            >
              <SafeImg src={c.src} alt="" className="h-10 w-10 object-contain sm:h-12 sm:w-12" />
              <span className="mt-1.5 text-center text-[8px] font-medium uppercase tracking-wide text-white/45">{c.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-[4/5] rounded-lg bg-gradient-to-br from-white/12 to-white/[0.04] ring-1 ring-white/10" />
          ))}
        </div>
        <p className="mt-3 text-center text-[10px] leading-relaxed text-white/40">
          Category art & logo from the public storefront · product tiles shown as neutral placeholders
        </p>
        <a
          href={SITE}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-ink transition hover:bg-white/90"
        >
          Open full site in new tab
          <span aria-hidden>↗</span>
        </a>
      </div>
    </BrowserChrome>
  )
}

/** Wide annotated reference — same assets + callout pins */
export function SiteReferenceAnnotated() {
  const callouts = [
    { n: '1', t: 'Brand mosaic', d: 'Many sub-brands compete for attention — hierarchy can guide “who is this for?” faster.' },
    { n: '2', t: 'Category entry', d: 'Icons read well; pairing each lane with editorial context lifts conversion.' },
    { n: '3', t: 'Trust strip', d: 'Shipping, returns, and freshness cues belong in the first scroll, not only the footer.' },
  ]

  return (
    <BrowserChrome>
      <div className="relative bg-gradient-to-b from-[#f0f0f0] to-[#e4e4e4] p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-4">
          <SafeImg
            src={`${SKIN}footwear-logo.png`}
            alt="Lakhani Footwear — header logo from current site"
            className="h-10 w-auto max-w-[200px] object-contain object-left sm:h-12"
            fallbackClass="rounded-lg bg-ink/10 ring-1 ring-black/10"
          />
          <div className="flex flex-wrap gap-2 text-[10px] text-ink/45">
            <span className="rounded-md border border-black/10 bg-white px-2 py-1">Shop online</span>
            <span className="rounded-md border border-black/10 bg-white px-2 py-1">Catalog</span>
            <span className="rounded-md border border-black/10 bg-white px-2 py-1">Account</span>
          </div>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <SafeImg
            src={`${SITE}media/responsivebannerslider/responsivebannerslider/banner-1_2.jpg`}
            alt="Current Lakhani homepage slider banner"
            className="h-32 w-full rounded-xl object-cover ring-1 ring-black/10 sm:h-40"
            fallbackClass="h-32 rounded-xl bg-gradient-to-r from-accent/20 to-highlight/20 ring-1 ring-black/10 sm:h-40"
          />
          <SafeImg
            src={`${SITE}media/responsivebannerslider/responsivebannerslider/banner-2_3.jpg`}
            alt="Current Lakhani homepage slider banner alternate"
            className="h-32 w-full rounded-xl object-cover ring-1 ring-black/10 sm:h-40"
            fallbackClass="h-32 rounded-xl bg-gradient-to-r from-ink/15 to-ink/5 ring-1 ring-black/10 sm:h-40"
          />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {categoryStrip.map((c) => (
            <div key={c.label} className="rounded-xl border border-black/10 bg-white p-2 text-center shadow-sm">
              <SafeImg
                src={c.src}
                alt=""
                className="mx-auto h-11 w-11 object-contain"
                fallbackClass="rounded-lg bg-ink/8 ring-1 ring-black/10"
              />
              <p className="mt-1 text-[9px] font-semibold uppercase tracking-wide text-ink/55">{c.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-xl border border-black/8 bg-white p-2 shadow-sm">
              <div className="aspect-square rounded-lg bg-gradient-to-br from-ink/10 to-ink/[0.02]" />
              <div className="mt-2 h-2 w-3/4 rounded bg-ink/10" />
              <div className="mt-1 h-2 w-1/2 rounded bg-ink/10" />
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {callouts.map((c) => (
            <div
              key={c.n}
              className="relative rounded-xl border border-accent/20 bg-white p-4 shadow-[0_8px_30px_rgba(215,38,56,0.08)]"
            >
              <span className="absolute -top-2.5 left-4 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-white shadow-md">
                {c.n}
              </span>
              <p className="mt-2 font-display text-sm font-semibold text-ink">{c.t}</p>
              <p className="mt-2 text-xs leading-relaxed text-ink/60">{c.d}</p>
            </div>
          ))}
        </div>

        <p className="mt-5 rounded-xl border border-black/10 bg-ink/[0.03] px-4 py-3 text-center text-[11px] leading-relaxed text-ink/55">
          The live site sends <strong className="font-medium text-ink">X-Frame-Options: SAMEORIGIN</strong>, so we cannot embed the real homepage in
          an iframe here — this board uses their public images plus neutral placeholders to mirror structure.{' '}
          <a href={SITE} className="font-medium text-accent underline-offset-2 hover:underline" target="_blank" rel="noreferrer noopener">
            Open lakhanifootwear.com
          </a>{' '}
          alongside this report for a true-pixel audit.
        </p>
      </div>
    </BrowserChrome>
  )
}

function SketchNav({ messy }) {
  return (
    <svg viewBox="0 0 280 56" className="min-h-[72px] w-full" aria-hidden>
      {messy ? (
        <>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect
              key={i}
              x={8 + (i % 4) * 68}
              y={12 + Math.floor(i / 4) * 22}
              width="60"
              height="10"
              rx="2"
              fill="currentColor"
              className="text-ink/22"
            />
          ))}
        </>
      ) : (
        <>
          <rect x="10" y="18" width="48" height="12" rx="4" fill="currentColor" className="text-accent/30" />
          {[64, 118, 168, 214].map((x, i) => (
            <rect key={i} x={x} y="20" width="36" height="10" rx="3" fill="currentColor" className="text-ink/16" />
          ))}
          <rect x="10" y="38" width="260" height="6" rx="2" fill="currentColor" className="text-ink/10" />
        </>
      )}
    </svg>
  )
}

function SketchHero({ busy }) {
  return (
    <svg viewBox="0 0 280 100" className="min-h-[88px] w-full" aria-hidden>
      {busy ? (
        <>
          <rect x="8" y="8" width="160" height="84" rx="5" fill="currentColor" className="text-ink/18" />
          <rect x="176" y="8" width="96" height="22" rx="3" fill="currentColor" className="text-ink/12" />
          <rect x="176" y="36" width="96" height="22" rx="3" fill="currentColor" className="text-ink/12" />
          <rect x="176" y="64" width="96" height="28" rx="3" fill="currentColor" className="text-ink/10" />
        </>
      ) : (
        <>
          <rect x="8" y="8" width="264" height="52" rx="8" fill="currentColor" className="text-accent/14" />
          <rect x="20" y="68" width="100" height="10" rx="3" fill="currentColor" className="text-ink/20" />
          <rect x="20" y="82" width="72" height="8" rx="2" fill="currentColor" className="text-ink/12" />
          <rect x="200" y="70" width="72" height="22" rx="4" fill="currentColor" className="text-highlight/22" />
        </>
      )}
    </svg>
  )
}

function SketchPdp({ flat }) {
  return (
    <svg viewBox="0 0 280 100" className="min-h-[88px] w-full" aria-hidden>
      {flat ? (
        <>
          <rect x="8" y="8" width="100" height="84" rx="4" fill="currentColor" className="text-ink/16" />
          {[14, 26, 38, 50, 62, 74].map((y, i) => (
            <rect key={i} x="118" y={y} width="154" height="7" rx="2" fill="currentColor" className="text-ink/12" />
          ))}
        </>
      ) : (
        <>
          <rect x="8" y="8" width="112" height="84" rx="5" fill="currentColor" className="text-ink/16" />
          <rect x="128" y="10" width="144" height="12" rx="3" fill="currentColor" className="text-accent/22" />
          <rect x="128" y="28" width="88" height="8" rx="2" fill="currentColor" className="text-ink/18" />
          <rect x="128" y="42" width="144" height="34" rx="4" fill="currentColor" className="text-highlight/12" />
          <rect x="128" y="82" width="68" height="10" rx="3" fill="currentColor" className="text-ink/14" />
        </>
      )}
    </svg>
  )
}

function SketchFooter({ weak }) {
  return (
    <svg viewBox="0 0 280 52" className="min-h-[88px] w-full" aria-hidden>
      {weak ? (
        <>
          {[8, 48, 88, 128, 168, 208].map((x, i) => (
            <rect key={i} x={x} y="10" width="36" height="8" rx="2" fill="currentColor" className="text-ink/12" />
          ))}
          <rect x="8" y="26" width="264" height="5" rx="2" fill="currentColor" className="text-ink/8" />
          <rect x="8" y="36" width="200" height="4" rx="1" fill="currentColor" className="text-ink/6" />
        </>
      ) : (
        <>
          <rect x="10" y="12" width="72" height="28" rx="4" fill="currentColor" className="text-highlight/22" />
          <rect x="92" y="16" width="88" height="8" rx="2" fill="currentColor" className="text-ink/18" />
          <rect x="92" y="28" width="64" height="6" rx="2" fill="currentColor" className="text-ink/12" />
          <rect x="190" y="14" width="82" height="24" rx="3" fill="currentColor" className="text-accent/12" />
        </>
      )}
    </svg>
  )
}

/** Mobile PLP — dense tiles vs editorial cards */
function SketchMobilePLP({ dense }) {
  return (
    <svg viewBox="0 0 280 120" className="min-h-[100px] w-full" aria-hidden>
      <rect x="6" y="6" width="268" height="10" rx="3" fill="currentColor" className="text-ink/12" />
      {dense ? (
        <>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={8 + (i % 2) * 136} y={22 + Math.floor(i / 2) * 44} width="124" height="36" rx="3" fill="currentColor" className="text-ink/16" />
              <rect x={16 + (i % 2) * 136} y={50 + Math.floor(i / 2) * 44} width="48" height="4" rx="1" fill="currentColor" className="text-ink/10" />
            </g>
          ))}
        </>
      ) : (
        <>
          <rect x="8" y="22" width="160" height="88" rx="5" fill="currentColor" className="text-ink/14" />
          <rect x="176" y="22" width="96" height="26" rx="3" fill="currentColor" className="text-accent/14" />
          <rect x="176" y="54" width="96" height="26" rx="3" fill="currentColor" className="text-ink/10" />
          <rect x="176" y="86" width="96" height="24" rx="3" fill="currentColor" className="text-highlight/12" />
        </>
      )}
    </svg>
  )
}

/** Search & filters — flat field vs chips + synonyms */
function SketchSearch({ basic }) {
  return (
    <svg viewBox="0 0 280 96" className="min-h-[88px] w-full" aria-hidden>
      <rect x="8" y="10" width="264" height="14" rx="4" fill="currentColor" className="text-ink/12" />
      {basic ? (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={10 + i * 52} y="34" width="44" height="8" rx="2" fill="currentColor" className="text-ink/10" />
          ))}
          <rect x="8" y="52" width="264" height="34" rx="3" fill="currentColor" className="text-ink/8" />
        </>
      ) : (
        <>
          <rect x="10" y="34" width="56" height="12" rx="6" fill="currentColor" className="text-accent/25" />
          <rect x="72" y="36" width="48" height="10" rx="5" fill="currentColor" className="text-ink/12" />
          <rect x="126" y="36" width="52" height="10" rx="5" fill="currentColor" className="text-ink/12" />
          <rect x="184" y="36" width="44" height="10" rx="5" fill="currentColor" className="text-ink/12" />
          <rect x="8" y="54" width="264" height="32" rx="3" fill="currentColor" className="text-ink/8" />
          <circle cx="24" cy="70" r="3" fill="currentColor" className="text-highlight/40" />
          <circle cx="44" cy="70" r="3" fill="currentColor" className="text-highlight/40" />
        </>
      )}
    </svg>
  )
}

/** Checkout trust row */
function SketchCheckout({ thin }) {
  return (
    <svg viewBox="0 0 280 88" className="min-h-[84px] w-full" aria-hidden>
      <rect x="8" y="8" width="120" height="72" rx="4" fill="currentColor" className="text-ink/12" />
      <rect x="136" y="8" width="136" height="14" rx="2" fill="currentColor" className="text-ink/15" />
      <rect x="136" y="28" width="100" height="8" rx="2" fill="currentColor" className="text-ink/10" />
      {thin ? (
        <rect x="136" y="44" width="136" height="36" rx="3" fill="currentColor" className="text-ink/8" />
      ) : (
        <>
          <rect x="136" y="44" width="42" height="16" rx="3" fill="currentColor" className="text-highlight/22" />
          <rect x="184" y="44" width="42" height="16" rx="3" fill="currentColor" className="text-accent/15" />
          <rect x="232" y="44" width="40" height="16" rx="3" fill="currentColor" className="text-ink/12" />
          <rect x="136" y="66" width="136" height="14" rx="3" fill="currentColor" className="text-ink/10" />
        </>
      )}
    </svg>
  )
}

/** Blog / story module */
function SketchEditorial({ listy }) {
  return (
    <svg viewBox="0 0 280 100" className="min-h-[92px] w-full" aria-hidden>
      {listy ? (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="8" y={10 + i * 28} width="72" height="20" rx="2" fill="currentColor" className="text-ink/14" />
              <rect x="86" y={12 + i * 28} width="186" height="6" rx="2" fill="currentColor" className="text-ink/12" />
              <rect x="86" y={22 + i * 28} width="140" height="4" rx="1" fill="currentColor" className="text-ink/8" />
            </g>
          ))}
        </>
      ) : (
        <>
          <rect x="8" y="10" width="264" height="44" rx="5" fill="currentColor" className="text-accent/12" />
          <rect x="16" y="62" width="120" height="8" rx="2" fill="currentColor" className="text-ink/18" />
          <rect x="16" y="74" width="200" height="6" rx="2" fill="currentColor" className="text-ink/10" />
          <rect x="16" y="84" width="160" height="6" rx="2" fill="currentColor" className="text-ink/8" />
        </>
      )}
    </svg>
  )
}

/** Seasonal skin / campaign strip */
function SketchSeason({ flat }) {
  const gid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 280 72" className="min-h-[76px] w-full" aria-hidden>
      {flat ? (
        <>
          <rect x="8" y="12" width="264" height="48" rx="3" fill="currentColor" className="text-ink/10" />
          <rect x="20" y="24" width="80" height="6" rx="2" fill="currentColor" className="text-ink/15" />
        </>
      ) : (
        <>
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="280" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D72638" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#7CB342" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <rect x="8" y="10" width="264" height="52" rx="6" fill={`url(#${gid})`} stroke="#111111" strokeOpacity="0.12" strokeWidth="1" />
          <rect x="20" y="26" width="72" height="10" rx="3" fill="currentColor" className="text-white/40" />
          <rect x="100" y="28" width="100" height="6" rx="2" fill="currentColor" className="text-white/30" />
          <rect x="210" y="24" width="54" height="24" rx="4" fill="currentColor" className="text-white/35" />
        </>
      )}
    </svg>
  )
}

/** Wishlist / compare bar */
function SketchSocialProof({ minimal }) {
  return (
    <svg viewBox="0 0 280 80" className="min-h-[80px] w-full" aria-hidden>
      <rect x="8" y="10" width="100" height="60" rx="4" fill="currentColor" className="text-ink/14" />
      {minimal ? (
        <>
          <rect x="118" y="14" width="154" height="8" rx="2" fill="currentColor" className="text-ink/12" />
          <rect x="118" y="28" width="120" height="6" rx="2" fill="currentColor" className="text-ink/10" />
          <rect x="118" y="40" width="154" height="28" rx="3" fill="currentColor" className="text-ink/8" />
        </>
      ) : (
        <>
          <rect x="118" y="12" width="154" height="10" rx="3" fill="currentColor" className="text-highlight/20" />
          <rect x="118" y="28" width="72" height="20" rx="3" fill="currentColor" className="text-ink/10" />
          <rect x="196" y="28" width="76" height="20" rx="3" fill="currentColor" className="text-ink/10" />
          <rect x="118" y="54" width="154" height="16" rx="3" fill="currentColor" className="text-accent/10" />
        </>
      )}
    </svg>
  )
}

/** Mega detail PDP — spec wall vs guided buying */
function SketchPdpDeep({ specWall }) {
  return (
    <svg viewBox="0 0 280 140" className="min-h-[120px] w-full" aria-hidden>
      <rect x="6" y="6" width="96" height="128" rx="4" fill="currentColor" className="text-ink/16" />
      {specWall ? (
        <>
          {[10, 22, 34, 46, 58, 70, 82, 94, 106].map((y, i) => (
            <rect key={i} x="110" y={y} width="164" height="6" rx="2" fill="currentColor" className="text-ink/12" />
          ))}
        </>
      ) : (
        <>
          <rect x="110" y="10" width="164" height="12" rx="3" fill="currentColor" className="text-accent/22" />
          <rect x="110" y="28" width="100" height="8" rx="2" fill="currentColor" className="text-ink/15" />
          <rect x="110" y="42" width="164" height="36" rx="4" fill="currentColor" className="text-highlight/10" />
          <rect x="118" y="50" width="148" height="6" rx="2" fill="currentColor" className="text-ink/12" />
          <rect x="118" y="60" width="120" height="6" rx="2" fill="currentColor" className="text-ink/10" />
          <rect x="110" y="86" width="80" height="22" rx="3" fill="currentColor" className="text-accent/15" />
          <rect x="196" y="86" width="78" height="22" rx="3" fill="currentColor" className="text-ink/12" />
        </>
      )}
    </svg>
  )
}

const improvementTiles = [
  {
    title: 'Navigation & house of brands',
    subtitle: 'Reduce cognitive load without hiding range',
    before: <SketchNav messy />,
    after: <SketchNav messy={false} />,
    caption: 'Grouped lanes: occasion, brand, price — mega-menu depth only where data supports it.',
  },
  {
    title: 'Home & campaign heroes',
    subtitle: 'One story per scroll depth',
    before: <SketchHero busy />,
    after: <SketchHero busy={false} />,
    caption: 'Full-width editorial heroes with clear CTA; side clutter moves to lower intent zones.',
  },
  {
    title: 'Product detail (PDP)',
    subtitle: 'Proof next to the shoe',
    before: <SketchPdp flat />,
    after: <SketchPdp flat={false} />,
    caption: 'Size/fit module, trust badges, structured data, and variant clarity — fewer returns.',
  },
  {
    title: 'Trust & lifecycle strip',
    subtitle: 'Above the fold, not buried',
    before: <SketchFooter weak />,
    after: <SketchFooter weak={false} />,
    caption: 'Shipping threshold, secure pay, WhatsApp opt-in, and refreshed legal line — always current.',
  },
  {
    title: 'Mobile PLP density',
    subtitle: 'Thumb-scroll fatigue vs editorial pacing',
    before: <SketchMobilePLP dense />,
    after: <SketchMobilePLP dense={false} />,
    caption: 'Hero product + rail of recommendations instead of six equal-weight tiles fighting each other.',
  },
  {
    title: 'Search & filters',
    subtitle: 'Synonyms, chips, voice of shopper',
    before: <SketchSearch basic />,
    after: <SketchSearch basic={false} />,
    caption: 'Active filter chips, “running / jogging / training” synonyms, and clear empty states.',
  },
  {
    title: 'Cart & checkout reassurance',
    subtitle: 'COD + prepaid confidence',
    before: <SketchCheckout thin />,
    after: <SketchCheckout thin={false} />,
    caption: 'COD cut-off, delivery window, GST clarity, and WhatsApp order ping — inline, not hidden in FAQ.',
  },
  {
    title: 'Editorial & blog bridge',
    subtitle: 'Orphan articles vs story-to-shelf',
    before: <SketchEditorial listy />,
    after: <SketchEditorial listy={false} />,
    caption: 'One hero story with shoppable modules — blog traffic lands on products you choose.',
  },
  {
    title: 'Seasonal & festival skins',
    subtitle: 'Swap mood without redeploy',
    before: <SketchSeason flat />,
    after: <SketchSeason flat={false} />,
    caption: 'Scheduled skins (monsoon, festive, school season) with auto revert — marketing owns the calendar.',
  },
  {
    title: 'Reviews & social proof',
    subtitle: 'Text block vs structured proof',
    before: <SketchSocialProof minimal />,
    after: <SketchSocialProof minimal={false} />,
    caption: 'Star breakdown, verified buyer, photo reviews, and “worn on” tags — tuned for footwear.',
  },
  {
    title: 'PDP depth — specs vs guidance',
    subtitle: 'When the wall of text loses the sale',
    before: <SketchPdpDeep specWall />,
    after: <SketchPdpDeep specWall={false} />,
    caption: 'Fit finder, care, materials, and comparison — progressive disclosure instead of one long slab.',
  },
]

export function ImprovementCreativesBento() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {improvementTiles.map((tile) => (
        <div
          key={tile.title}
          className="overflow-hidden rounded-2xl border border-black/10 bg-gradient-to-b from-white to-page shadow-[0_16px_50px_rgba(0,0,0,0.06)]"
        >
          <div className="border-b border-black/8 bg-ink/[0.02] px-5 py-4">
            <p className="font-display text-lg font-semibold tracking-tight text-ink">{tile.title}</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-ink/40">{tile.subtitle}</p>
          </div>
          <div className="grid grid-cols-2 divide-x divide-black/10">
            <div className="p-3 sm:p-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-ink/35">Today (typical)</p>
              <div className="mt-2 min-h-[100px] rounded-xl border border-dashed border-ink/15 bg-ink/[0.03] p-2 sm:p-3 text-ink sm:min-h-[120px]">
                {tile.before}
              </div>
            </div>
            <div className="p-3 sm:p-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-accent/80">Improved vision</p>
              <div className="mt-2 min-h-[100px] rounded-xl border border-accent/15 bg-accent/[0.04] p-2 sm:p-3 text-ink sm:min-h-[120px]">
                {tile.after}
              </div>
            </div>
          </div>
          <p className="border-t border-black/8 px-4 py-3 text-xs leading-relaxed text-ink/60 sm:px-5">{tile.caption}</p>
        </div>
      ))}
    </div>
  )
}

/** Full-width shopper journey — awareness → repeat */
export function JourneyMapVisual() {
  return (
    <div className="overflow-hidden rounded-3xl border border-black/10 bg-gradient-to-br from-ink via-[#1a1a1a] to-[#0d0d0d] p-6 text-white shadow-xl sm:p-10">
      <p className="text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-white/40">End-to-end visual map</p>
      <h3 className="mt-2 text-center font-display text-xl font-semibold text-white sm:text-2xl">How we thread the journey on site</h3>
      <div className="mx-auto mt-8 max-w-[960px]">
        <svg viewBox="0 0 900 200" className="w-full text-white" aria-hidden>
          <defs>
            <linearGradient id="jmLine" x1="0" y1="0" x2="900" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D72638" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#7CB342" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <path
            d="M 40 100 Q 150 40 260 100 T 480 100 T 700 100 L 860 100"
            fill="none"
            stroke="url(#jmLine)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {[
            { x: 40, t: 'Discover', d: 'SEO, ads, social' },
            { x: 220, t: 'Browse', d: 'PLP, filters' },
            { x: 400, t: 'Consider', d: 'PDP, compare' },
            { x: 580, t: 'Buy', d: 'Cart, checkout' },
            { x: 760, t: 'Retain', d: 'Email, WA, reviews' },
          ].map((s, i) => (
            <g key={s.t}>
              <circle cx={s.x} cy="100" r="14" fill="#111" stroke={i % 2 === 0 ? '#D72638' : '#7CB342'} strokeWidth="3" />
              <text x={s.x} y="145" textAnchor="middle" fill="rgba(255,255,255,0.92)" fontSize="13" fontWeight="600" fontFamily="system-ui">
                {s.t}
              </text>
              <text x={s.x} y="165" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="10" fontFamily="system-ui">
                {s.d}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-white/50">
        Each stage gets matching UI density, analytics events, and creative — so a blog reader and a Google Shopping click receive different first
        frames, then converge on the same trustworthy PDP.
      </p>
    </div>
  )
}

/** Large decorative creative panels — scroll on mobile */
export function CreativeDetailWall() {
  const panels = [
    {
      title: 'Texture & macro',
      body: 'Sole flex, stitch close-ups, and on-foot video loops — the creative layer that answers “will it last?” before specs.',
      swatch: 'from-stone-400/30 via-ink/20 to-accent/20',
    },
    {
      title: 'Motion with budget',
      body: 'Scroll-linked parallax only where LCP is safe; static fallbacks for slow networks — premium feel without punishing India mobile.',
      swatch: 'from-highlight/25 via-ink/15 to-accent/15',
    },
    {
      title: 'Inclusive ranges',
      body: 'Kids, school, wedding party, monsoon commute — art direction that rotates with season modules, not one generic family shot.',
      swatch: 'from-accent/20 via-amber-200/15 to-highlight/20',
    },
  ]
  return (
    <div className="flex gap-4 overflow-x-auto pb-2 pt-1 [-ms-overflow-style:none] [scrollbar-width:thin] sm:grid sm:grid-cols-3 sm:overflow-visible">
      {panels.map((p) => (
        <div
          key={p.title}
          className={`w-[min(88vw,320px)] shrink-0 overflow-hidden rounded-2xl border border-black/10 bg-gradient-to-br ${p.swatch} p-6 shadow-lg sm:w-auto`}
        >
          <div className="h-24 rounded-xl bg-black/20 ring-1 ring-white/10 backdrop-blur-sm" />
          <h4 className="mt-5 font-display text-lg font-semibold text-ink">{p.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">{p.body}</p>
        </div>
      ))}
    </div>
  )
}
