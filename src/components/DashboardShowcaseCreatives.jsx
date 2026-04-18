/**
 * Decorative “dashboard” visuals for the pitch — CSS mock UIs + optional photos.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

const dash = {
  bg: '#060606',
  panel: '#0c0c0c',
  card: '#101010',
  border: 'rgba(255,255,255,0.07)',
  muted: 'rgba(255,255,255,0.5)',
}

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]'

function IconNav({ children, className = '' }) {
  return (
    <span
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded text-[9px] ${className || 'text-white/70'}`}
    >
      {children}
    </span>
  )
}

const CHART_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const CHART_HEIGHTS = [42, 58, 48, 72, 55, 38, 64]
const CHART_EDITS = [28, 36, 31, 44, 38, 24, 41]
const CHART_PUBLISHES = [12, 18, 14, 22, 16, 9, 19]

function WeekChartDetailed({ showEdits, showPublishes }) {
  const [hover, setHover] = useState(null)

  useEffect(() => {
    if (!showEdits && !showPublishes) setHover(null)
  }, [showEdits, showPublishes])

  return (
    <div className="relative">
      <div className="mb-2 flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="max-w-[300px] text-[9px] leading-relaxed text-white/48">
            Gross sales (₹ thousands) and order count by day — same idea as a Shopify-style home report, built for Lakhani.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3 text-[8px] text-white/45" aria-hidden>
          <span className={`flex items-center gap-1.5 ${showEdits ? 'opacity-100' : 'opacity-35'}`}>
            <span className="h-2 w-2 rounded-sm bg-accent shadow-sm shadow-accent/20" /> Sales
          </span>
          <span className={`flex items-center gap-1.5 ${showPublishes ? 'opacity-100' : 'opacity-35'}`}>
            <span className="h-2 w-2 rounded-sm bg-white/30" /> Orders
          </span>
        </div>
      </div>
      <div className="relative rounded-2xl border border-white/[0.06] bg-black/25 p-2 pt-3">
        {!showEdits && !showPublishes ? (
          <div className="flex min-h-[72px] flex-col items-center justify-center gap-0.5 px-2 py-2 text-center">
            <p className="text-[10px] font-medium text-white/55">Chart is hidden</p>
            <p className="max-w-[260px] text-[9px] leading-relaxed text-white/40">
              Turn on <span className="text-accent/90">Sales</span> or <span className="text-white/60">Orders</span> above to compare both series.
            </p>
          </div>
        ) : (
          <div className="flex gap-2">
            <div className="flex w-4 shrink-0 flex-col justify-between pb-4 pt-0.5 text-[6px] leading-tight tabular-nums text-white/25">
              <span>75</span>
              <span>50</span>
              <span>25</span>
              <span>0</span>
            </div>
            <div className="relative min-w-0 flex-1">
              <div className="pointer-events-none absolute inset-x-0 top-0 flex h-[64px] flex-col justify-between">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="h-px w-full bg-white/[0.035]" />
                ))}
              </div>
              <div className="relative flex h-[68px] items-end justify-between gap-1.5 px-0.5">
                {CHART_HEIGHTS.map((pct, i) => {
                  const isHot = hover === i
                  return (
                    <div key={CHART_DAYS[i]} className="flex min-w-0 flex-1 flex-col items-center gap-1">
                      <div className="relative flex w-full items-end justify-center gap-0.5" style={{ height: 64 }}>
                        {showPublishes && (
                          <button
                            type="button"
                            aria-label={`${CHART_DAYS[i]}: ${CHART_PUBLISHES[i]} orders`}
                            className={`w-[42%] rounded-t-lg transition-all ${focusRing} ${
                              isHot ? 'bg-white/35 ring-1 ring-white/20' : 'bg-white/14 hover:bg-white/20'
                            }`}
                            style={{ height: `${Math.max(pct - 15, 8)}%` }}
                            onMouseEnter={() => setHover(i)}
                            onMouseLeave={() => setHover(null)}
                            onFocus={() => setHover(i)}
                            onBlur={() => setHover(null)}
                          />
                        )}
                        {showEdits && (
                          <button
                            type="button"
                            aria-label={`${CHART_DAYS[i]}: ${CHART_EDITS[i]} thousand rupees gross sales`}
                            className={`w-[42%] rounded-t-lg bg-gradient-to-t from-accent to-accent/75 transition-all ${focusRing} ${
                              isHot ? 'brightness-110 ring-1 ring-accent/40' : 'hover:brightness-105'
                            }`}
                            style={{ height: `${pct}%` }}
                            onMouseEnter={() => setHover(i)}
                            onMouseLeave={() => setHover(null)}
                            onFocus={() => setHover(i)}
                            onBlur={() => setHover(null)}
                          />
                        )}
                      </div>
                      <span
                        className={`text-[8px] font-medium tabular-nums transition-colors ${
                          isHot ? 'text-accent' : 'text-white/42'
                        }`}
                      >
                        {CHART_DAYS[i]}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </div>
      {hover !== null && (showEdits || showPublishes) && (
        <div
          className="mt-2 rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5"
          role="status"
          aria-live="polite"
        >
          <p className="text-[8px] font-semibold uppercase tracking-wider text-white/40">Daily breakdown</p>
          <p className="mt-1 text-[10px] font-medium text-white">{CHART_DAYS[hover]}</p>
          <p className="mt-0.5 text-[9px] text-white/60">
            <span className="text-white/45">Gross sales (₹K)</span>{' '}
            <span className="tabular-nums text-accent">{CHART_EDITS[hover]}</span>
            <span className="mx-1.5 text-white/25">·</span>
            <span className="text-white/45">Orders</span>{' '}
            <span className="tabular-nums text-white/90">{CHART_PUBLISHES[hover]}</span>
          </p>
        </div>
      )}
    </div>
  )
}

const NAV_ITEMS = [
  { id: 'overview', n: 'Overview', badge: null, icon: '⌂' },
  { id: 'orders', n: 'Orders', badge: '3', icon: '▢' },
  { id: 'products', n: 'Products', badge: null, icon: '◫' },
  { id: 'customers', n: 'Customers', badge: null, icon: '◎' },
  { id: 'analytics', n: 'Analytics', badge: null, icon: '◐' },
  { id: 'online_store', n: 'Online store', badge: '2', icon: '◇' },
]

/** Sidebar used by compact step previews — includes Media between Products and Customers */
const COMPACT_NAV_ITEMS = [
  NAV_ITEMS[0],
  NAV_ITEMS[1],
  NAV_ITEMS[2],
  { id: 'media', n: 'Media', badge: '12', icon: '▣' },
  NAV_ITEMS[3],
  NAV_ITEMS[4],
  NAV_ITEMS[5],
]

/**
 * Static, step-specific Lakhani admin frames — same chrome as the hero, different main panels.
 * @param {{ variant: 'online-store' | 'media' | 'campaign' | 'analytics' }} props
 */
function DashboardStepCompact({ variant }) {
  const activeNav =
    variant === 'online-store'
      ? 'online_store'
      : variant === 'media'
        ? 'media'
        : variant === 'campaign'
          ? 'online_store'
          : 'analytics'

  const urlLabel =
    variant === 'online-store'
      ? 'Online store · Pages'
      : variant === 'media'
        ? 'Media · Library'
        : variant === 'campaign'
          ? 'Online store · Campaigns'
          : 'Analytics · Overview'

  return (
    <div
      className="relative overflow-hidden rounded-[1.75rem] border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.35)] sm:rounded-[2rem]"
      style={{ background: dash.bg }}
    >
      <div className="flex items-center gap-2 border-b border-white/[0.07] bg-[#0a0a0a] px-3 py-2 sm:px-4">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/90" />
        </span>
        <div className="ml-2 flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-white/[0.06] bg-black/50 px-2 py-1">
          <span className="text-[9px] text-white/25" aria-hidden>
            🔒
          </span>
          <span className="truncate text-[9px] text-white/45">
            admin.lakhani.com/store · {urlLabel}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="flex min-h-[260px] min-w-[640px]">
          <aside
            className="flex w-[200px] shrink-0 flex-col border-r border-white/[0.06] px-2 py-2.5"
            style={{ background: '#070707' }}
          >
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/18 font-display text-[11px] font-bold text-accent ring-1 ring-white/10">
                L
              </div>
              <div>
                <p className="font-display text-[12px] font-semibold leading-tight text-white">Lakhani</p>
                <p className="text-[7px] uppercase tracking-[0.18em] text-white/35">Store admin</p>
              </div>
            </div>
            <p className="mt-3 text-[7px] font-semibold uppercase tracking-[0.16em] text-white/45">Menu</p>
            <nav className="mt-1 flex flex-1 flex-col gap-0.5 text-[9px] font-medium" aria-label="Store navigation">
              {COMPACT_NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id
                return (
                  <div
                    key={item.id}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex w-full items-center justify-between gap-1 rounded-lg py-1 pl-1.5 pr-1.5 ${
                      isActive
                        ? 'border-l-2 border-accent bg-accent/15 pl-[4px] text-white shadow-sm shadow-black/20'
                        : 'border-l-2 border-transparent text-neutral-200'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-1.5 truncate">
                      <IconNav className={isActive ? '!text-accent' : '!text-neutral-300'}>{item.icon}</IconNav>
                      <span className="truncate">{item.n}</span>
                    </span>
                    {item.badge && (
                      <span
                        className={`shrink-0 rounded-full px-1.5 py-0.5 text-[6px] font-semibold ${
                          isActive ? 'bg-white/15 text-white' : 'bg-white/10 text-neutral-100'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                )
              })}
            </nav>
          </aside>

          <main className="min-w-0 flex-1 bg-[#0a0a0a]">
            {variant === 'online-store' && (
              <>
                <header className="border-b border-white/[0.06] px-3 py-2">
                  <p className="text-[8px] text-white/38">Store / Online store / Pages</p>
                  <p className="mt-0.5 text-[11px] font-semibold text-white">Pages & blocks</p>
                </header>
                <div className="space-y-1.5 p-2.5">
                  {[
                    { t: 'Home', st: 'Live', b: '8 blocks', tag: 'Default' },
                    { t: 'Monsoon story', st: 'Draft', b: '5 blocks', tag: 'Season' },
                    { t: 'Festive landing', st: 'Scheduled', b: '6 blocks', tag: 'Campaign' },
                  ].map((row) => (
                    <div
                      key={row.t}
                      className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.06] bg-black/30 px-2.5 py-2"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[10px] font-medium text-white/90">{row.t}</p>
                        <p className="mt-0.5 text-[8px] text-white/40">{row.b}</p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-0.5">
                        <span className="rounded-md bg-white/[0.06] px-1.5 py-0.5 text-[7px] font-medium text-white/55">
                          {row.tag}
                        </span>
                        <span
                          className={`text-[7px] font-semibold ${
                            row.st === 'Live' ? 'text-emerald-400/90' : row.st === 'Draft' ? 'text-amber-300/90' : 'text-accent/90'
                          }`}
                        >
                          {row.st}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {variant === 'media' && (
              <>
                <header className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2">
                  <div>
                    <p className="text-[11px] font-semibold text-white">Media library</p>
                    <p className="mt-0.5 text-[8px] text-white/40">Tagged by season · auto-sized for web</p>
                  </div>
                  <span className="rounded-lg border border-white/[0.08] bg-black/40 px-2 py-1 text-[8px] text-white/55">
                    12 assets
                  </span>
                </header>
                <div className="grid grid-cols-3 gap-2 p-2.5">
                  {[
                    'from-neutral-600 to-neutral-900',
                    'from-stone-600 to-stone-900',
                    'from-zinc-600 to-zinc-900',
                    'from-neutral-700 to-neutral-950',
                    'from-amber-900/50 to-stone-900',
                    'from-slate-600 to-slate-900',
                  ].map((grad, i) => (
                    <div
                      key={i}
                      className={`aspect-square rounded-xl bg-gradient-to-br ${grad} ring-1 ring-white/[0.08]`}
                    />
                  ))}
                </div>
              </>
            )}

            {variant === 'campaign' && (
              <div className="p-2.5">
                <div className="rounded-xl border border-amber-400/35 bg-gradient-to-br from-amber-950/50 via-[#141010] to-[#0a0a0a] p-3 ring-1 ring-amber-400/15">
                  <p className="text-[8px] font-semibold uppercase tracking-[0.15em] text-amber-200/85">Festive skin</p>
                  <p className="mt-1 text-[11px] font-medium text-white/95">Live · ends automatically 12 Nov · 23:59 IST</p>
                  <p className="mt-1.5 text-[8px] leading-relaxed text-white/45">
                    Strip + hero swap — shoppers see the new look without a deploy.
                  </p>
                </div>
                <div className="mt-2 space-y-1.5">
                  {[
                    { name: 'Monsoon', when: 'Ended · archived', on: false },
                    { name: 'Festive', when: 'Now · auto-off scheduled', on: true },
                    { name: 'New drop preview', when: 'Starts 18 Nov · 10:00', on: false },
                  ].map((row) => (
                    <div
                      key={row.name}
                      className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.06] bg-black/35 px-2.5 py-2"
                    >
                      <div>
                        <p className="text-[10px] font-medium text-white/85">{row.name}</p>
                        <p className="text-[8px] text-white/38">{row.when}</p>
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[7px] font-semibold ${
                          row.on ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/[0.06] text-white/45'
                        }`}
                      >
                        {row.on ? 'On' : 'Off'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {variant === 'analytics' && (
              <>
                <header className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2">
                  <p className="text-[10px] font-medium text-white/80">Last 7 days · INR</p>
                  <span className="text-[8px] font-medium text-accent/90">Export CSV</span>
                </header>
                <div className="grid grid-cols-3 gap-2 p-2.5">
                  {[
                    { l: 'Sessions', v: '12.4k', d: '+6%' },
                    { l: 'PDP views', v: '8.1k', d: '+3%' },
                    { l: 'Add to cart', v: '3.2%', d: '−0.4%' },
                  ].map((k) => (
                    <div key={k.l} className="rounded-xl border border-white/[0.06] bg-black/35 p-2">
                      <p className="text-[7px] font-medium uppercase tracking-wider text-white/38">{k.l}</p>
                      <p className="mt-1 text-[14px] font-semibold tabular-nums text-white">{k.v}</p>
                      <p className={`mt-0.5 text-[8px] font-medium ${k.d.startsWith('−') ? 'text-rose-300/80' : 'text-emerald-400/85'}`}>
                        {k.d} vs prior week
                      </p>
                    </div>
                  ))}
                </div>
                <div className="px-2.5 pb-2.5">
                  <p className="mb-1 text-[7px] font-medium uppercase tracking-wider text-white/35">Traffic → PDP (sample)</p>
                  <div className="flex h-[72px] items-end gap-1 rounded-xl border border-white/[0.06] bg-black/25 px-2 pb-1.5 pt-2">
                    {[38, 52, 45, 61, 55, 48, 58].map((pct, i) => (
                      <div key={i} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-1">
                        <div
                          className="w-full max-w-[20px] rounded-t-md bg-gradient-to-t from-accent/90 to-accent/60"
                          style={{ height: `${pct}%` }}
                        />
                        <span className="text-[6px] tabular-nums text-white/30">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

function SectionPlaceholder({ activeId, onSelectOverview }) {
  const meta = {
    orders: {
      title: 'Orders',
      intro: 'Like Shopify: every order in one pipeline — pay, pack, ship, and refund without leaving the admin.',
      lines: [
        { k: 'Pipeline', v: 'Unfulfilled, on hold, and delivered with clear timestamps.' },
        { k: 'Actions', v: 'Print packing slips, partial fulfill, and capture payments in context.' },
        { k: 'Search', v: 'Find by order #, customer phone, or SKU from the global search bar.' },
      ],
    },
    products: {
      title: 'Products',
      intro: 'Catalogue, variants, and inventory tuned for footwear — not a generic spreadsheet bolt-on.',
      lines: [
        { k: 'Variants', v: 'Size, width, colour — stock tracked per SKU with low-stock nudges.' },
        { k: 'Merch', v: 'Collections, drops, and lookbooks stay tied to real inventory.' },
        { k: 'Media', v: 'On-foot and pack shots wired to PDP and PLP without duplicate uploads.' },
      ],
    },
    customers: {
      title: 'Customers',
      intro: 'See lifetime value, tags, and order history — the same spine Shopify merchants expect.',
      lines: [
        { k: 'Profiles', v: 'Merge guests into accounts when emails match.' },
        { k: 'Segments', v: 'VIP, wholesale, and campaign cohorts for email and SMS hand-offs.' },
        { k: 'Notes', v: 'Internal notes stay with the profile, not lost in inboxes.' },
      ],
    },
    analytics: {
      title: 'Analytics',
      intro: 'Revenue, conversion, and traffic with Lakhani-specific funnels — custom, not a generic widget dump.',
      lines: [
        { k: 'Sales', v: 'Gross sales, discounts, and returns in INR with date ranges you actually use.' },
        { k: 'Behaviour', v: 'PLP → PDP → cart with drop-off hints for merchandising.' },
        { k: 'Exports', v: 'CSV for finance and ops — same habit as Shopify reports.' },
      ],
    },
    online_store: {
      title: 'Online store',
      intro: 'Theme, navigation, and content — your brand site and checkout skin in one place.',
      lines: [
        { k: 'Theme', v: 'Festive skins and campaign strips without redeploying the whole stack.' },
        { k: 'Content', v: 'Story, lookbook, and legal pages versioned like a real CMS.' },
        { k: 'SEO', v: 'Redirects, meta templates, and sitemap — production-safe by default.' },
      ],
    },
  }
  const m = meta[activeId]
  if (!m) return null
  return (
    <div className="flex min-h-[280px] flex-col justify-center p-4 sm:p-5">
      <div className="mx-auto w-full max-w-lg rounded-3xl border border-white/[0.08] bg-[#0e0e0e] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/38">Lakhani store admin</p>
        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white">{m.title}</h3>
        <p className="mt-2 text-[11px] leading-relaxed text-white/50">{m.intro}</p>
        <dl className="mt-5 space-y-3 border-t border-white/[0.06] pt-5">
          {m.lines.map((line) => (
            <div key={line.k}>
              <dt className="text-[9px] font-semibold uppercase tracking-wider text-white/40">{line.k}</dt>
              <dd className="mt-1 text-[11px] leading-relaxed text-white/65">{line.v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 rounded-2xl bg-black/35 px-3 py-2 text-[9px] leading-relaxed text-white/45">
          <span className="font-medium text-white/55">Tip:</span> Overview is your Shopify-style home — sales, orders, and what needs action today.
        </p>
        <button
          type="button"
          onClick={onSelectOverview}
          className={`mt-4 w-full rounded-2xl border border-accent/40 bg-accent/12 py-2.5 text-[10px] font-semibold text-accent transition hover:bg-accent/20 ${focusRing}`}
        >
          ← Back to Overview
        </button>
      </div>
    </div>
  )
}

/** Commerce admin mock — Shopify-style structure, Lakhani/custom implementation */
export function DashboardHeroMock() {
  const kpis = [
    {
      id: 'sales',
      l: "Today's sales",
      v: '₹2.4L',
      d: '+12%',
      up: true,
      hint: 'vs yesterday · INR',
      detail: 'Gross sales after discounts, before returns. Payout schedule unchanged.',
    },
    {
      id: 'orders',
      l: 'Orders',
      v: '24',
      d: '+3',
      up: true,
      hint: 'Last 24 hours',
      detail: 'Mix of prepaid and COD. Peak between 7–10 PM IST.',
    },
    {
      id: 'fulfill',
      l: 'Awaiting ship',
      v: '3',
      d: '2 unpaid',
      up: null,
      hint: 'Action queue',
      detail: 'Two orders are paid and ready to pack. One is unpaid COD — hold or release.',
    },
    {
      id: 'products',
      l: 'Active SKUs',
      v: '186',
      d: '+4',
      up: true,
      hint: 'In stock',
      detail: 'Low stock on 6 runners — reorder suggested before the Monsoon drop.',
    },
  ]

  const [activeNav, setActiveNav] = useState('overview')
  const [search, setSearch] = useState('')
  const [expandedKpi, setExpandedKpi] = useState(null)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [selectedApproval, setSelectedApproval] = useState(null)
  const [alertsOpen, setAlertsOpen] = useState(false)
  const [alertNotes, setAlertNotes] = useState([
    { id: 1, t: 'Payout', b: 'Next transfer to your bank account is scheduled for Monday.' },
    { id: 2, t: 'Inventory', b: '6 SKUs below reorder point — review before the weekend rush.' },
  ])
  const [previewToast, setPreviewToast] = useState(false)
  const [showEdits, setShowEdits] = useState(true)
  const [showPublishes, setShowPublishes] = useState(true)
  const [settingsFlash, setSettingsFlash] = useState(false)
  const [helpFlash, setHelpFlash] = useState(false)

  const approvalsRef = useRef(null)
  const alertsRef = useRef(null)

  const [approvalRows, setApprovalRows] = useState([
    { id: 'a1', t: '#10482 · Runner 2 · UK 9', who: 'Mumbai', s: 'Unfulfilled' },
    { id: 'a2', t: '#10479 · Monsoon slip-on', who: 'Delhi', s: 'Unfulfilled' },
    { id: 'a3', t: '#10461 · Gift card ₹2k', who: 'Bangalore', s: 'Digital' },
  ])

  const scheduled = [
    { t: 'Festive sale ends', when: '12 Nov · 23:59' },
    { t: 'Payout to bank', when: '14 Nov · 10:00' },
  ]

  const allEdits = [
    { order: '#10482', payment: 'Prepaid · UPI', fulfillment: 'Unfulfilled', time: '2m ago' },
    { order: '#10479', payment: 'COD', fulfillment: 'Unfulfilled', time: '1h ago' },
    { order: '#10471', payment: 'Refunded', fulfillment: 'Returned', time: '3h ago' },
    { order: '#10450', payment: 'Prepaid', fulfillment: 'Shipped', time: 'yesterday' },
  ]

  const q = search.trim().toLowerCase()
  const filteredEdits = useMemo(() => {
    if (!q) return allEdits
    return allEdits.filter(
      (row) =>
        row.order.toLowerCase().includes(q) ||
        row.payment.toLowerCase().includes(q) ||
        row.fulfillment.toLowerCase().includes(q)
    )
  }, [q])

  const filteredApprovals = useMemo(() => {
    if (!q) return approvalRows
    return approvalRows.filter(
      (a) => a.t.toLowerCase().includes(q) || a.who.toLowerCase().includes(q)
    )
  }, [approvalRows, q])

  const dismissAlert = useCallback((id) => {
    setAlertNotes((prev) => prev.filter((n) => n.id !== id))
  }, [])

  useEffect(() => {
    if (!alertsOpen) return
    const onDoc = (e) => {
      if (alertsRef.current && !alertsRef.current.contains(e.target)) setAlertsOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [alertsOpen])

  useEffect(() => {
    if (!previewToast) return
    const t = setTimeout(() => setPreviewToast(false), 2600)
    return () => clearTimeout(t)
  }, [previewToast])

  const scrollToApprovals = () => {
    approvalsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }

  const approveOne = (id) => {
    setApprovalRows((prev) => prev.filter((a) => a.id !== id))
    setSelectedApproval(null)
  }

  const breadcrumbLabel =
    activeNav === 'overview'
      ? 'Overview'
      : NAV_ITEMS.find((n) => n.id === activeNav)?.n ?? 'Overview'

  const pendingApprovals = approvalRows.length

  return (
    <div
      className="relative overflow-hidden rounded-[1.75rem] border border-white/10 shadow-[0_32px_100px_rgba(0,0,0,0.35)] sm:rounded-[2rem] md:rounded-[2.25rem] lg:rounded-[2.5rem]"
      style={{ background: dash.bg }}
    >
      {previewToast && (
        <div
          className="pointer-events-none absolute right-4 top-14 z-20 max-w-[240px] rounded-2xl border border-accent/35 bg-[#141010] px-3 py-2.5 text-[10px] leading-snug text-accent shadow-lg"
          role="status"
        >
          Opening your storefront preview — cart and checkout behave like production.
        </div>
      )}
      {settingsFlash && (
        <div className="pointer-events-none absolute left-1/2 top-14 z-20 max-w-[280px] -translate-x-1/2 rounded-2xl border border-white/12 bg-[#141414] px-3 py-2 text-[10px] leading-snug text-white/75 shadow-lg">
          Store settings: payments, shipping, markets, and staff — full control in the real build.
        </div>
      )}
      {helpFlash && (
        <div className="pointer-events-none absolute left-1/2 top-24 z-20 max-w-[280px] -translate-x-1/2 rounded-2xl border border-white/12 bg-[#141414] px-3 py-2 text-[10px] leading-snug text-white/75 shadow-lg">
          Help includes guides, video walkthroughs, and a direct line to support — demo only.
        </div>
      )}

      {/* Browser chrome — inset from parent clip so top curve reads clearly */}
      <div className="flex items-center gap-2 border-b border-white/[0.07] bg-[#0a0a0a] px-3 py-2 sm:px-4 sm:py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/90" />
        </span>
        <div className="ml-2 flex flex-1 items-center gap-2 rounded-xl border border-white/[0.06] bg-black/50 px-2 py-1">
          <span className="text-[9px] text-white/25" aria-hidden>
            🔒
          </span>
          <span className="truncate text-[9px] text-white/45">
            admin.lakhani.com/store · {breadcrumbLabel}
            {activeNav === 'overview' ? ' · Home' : ''}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="flex min-h-0 min-w-[720px] lg:min-w-0">
          {/* Sidebar */}
          <aside
            className="flex w-[218px] shrink-0 flex-col border-r border-white/[0.06] px-2.5 py-3"
            style={{ background: '#070707' }}
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-accent/18 font-display text-[12px] font-bold text-accent ring-1 ring-white/10">
                L
              </div>
              <div>
                <p className="font-display text-[13px] font-semibold leading-tight text-white">Lakhani</p>
                <p className="text-[8px] uppercase tracking-[0.2em] text-white/38">Store admin</p>
              </div>
            </div>
            <div className="mt-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-2.5 py-1.5">
              <p className="text-[8px] font-medium uppercase tracking-wider text-white/40">Store</p>
              <p className="mt-0.5 text-[10px] font-medium text-white/85">India · lakhani.com</p>
              <p className="mt-1 text-[8px] leading-snug text-white/40">Checkout live · INR · signed in</p>
            </div>
            <p className="mt-4 text-[8px] font-semibold uppercase tracking-[0.18em] text-white/55">Menu</p>
            <nav className="mt-1.5 flex flex-1 flex-col gap-0.5 text-[10px] font-medium" aria-label="Store navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveNav(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex w-full items-center justify-between gap-1 rounded-xl py-1.5 pl-2 pr-2 text-left transition-colors ${focusRing} ${
                      isActive
                        ? 'border-l-2 border-accent bg-accent/15 pl-[6px] text-white shadow-sm shadow-black/20'
                        : 'border-l-2 border-transparent text-neutral-200 hover:bg-white/[0.08] hover:text-white'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2 truncate">
                      <IconNav className={isActive ? '!text-accent' : '!text-neutral-300'}>{item.icon}</IconNav>
                      <span className="truncate">{item.n}</span>
                    </span>
                    {item.badge && (
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[7px] font-semibold ${
                          isActive ? 'bg-white/15 text-white' : 'bg-white/12 text-neutral-100'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                )
              })}
            </nav>
            <div className="mt-auto space-y-2 border-t border-white/[0.06] pt-2.5">
              <div className="rounded-xl bg-white/[0.03] p-2">
                <p className="text-[8px] font-medium uppercase tracking-wider text-white/40">Plan usage</p>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-accent/90 to-accent/60" />
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <p className="text-[9px] tabular-nums text-white/70">
                    <span className="text-white/90">6.2</span> / 10 GB
                  </p>
                  <p className="text-[8px] text-emerald-400/90">3.8 GB free</p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 text-[9px]">
                <button
                  type="button"
                  onClick={() => {
                    setSettingsFlash(true)
                    setTimeout(() => setSettingsFlash(false), 2000)
                  }}
                  className={`rounded-xl px-2 py-1.5 text-white/45 transition hover:bg-white/[0.06] hover:text-white/80 ${focusRing}`}
                >
                  Settings
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHelpFlash(true)
                    setTimeout(() => setHelpFlash(false), 2000)
                  }}
                  className={`rounded-xl px-2 py-1.5 text-white/45 transition hover:bg-white/[0.06] hover:text-white/80 ${focusRing}`}
                >
                  Help
                </button>
              </div>
            </div>
          </aside>

          {/* Main */}
          <main className="min-w-0 flex-1">
            {activeNav !== 'overview' ? (
              <SectionPlaceholder activeId={activeNav} onSelectOverview={() => setActiveNav('overview')} />
            ) : (
              <>
                {/* Top bar */}
                <header className="border-b border-white/[0.06] bg-[#0a0a0a] px-3 py-2 sm:px-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="hidden items-center gap-1.5 text-[10px] text-white/40 sm:flex">
                      <span className="text-white/55">Store</span>
                      <span className="text-white/25" aria-hidden>
                        /
                      </span>
                      <span className="font-medium text-white/80">Overview</span>
                    </div>
                    <div className="min-w-[120px] flex-1 sm:max-w-md">
                      <label htmlFor="dash-mock-search" className="sr-only">
                        Search orders, products, and customers
                      </label>
                      <div className="relative">
                        <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px] text-white/30">⌕</span>
                        <input
                          id="dash-mock-search"
                          type="search"
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          placeholder="Search orders, products, customers…"
                          autoComplete="off"
                          className={`w-full rounded-xl border border-white/[0.08] bg-black/35 py-1.5 pl-7 pr-2.5 text-[10px] text-white/90 placeholder:text-white/32 outline-none transition focus:border-accent/35 focus:bg-black/45 ${focusRing}`}
                        />
                      </div>
                      <p id="dash-mock-search-hint" className="mt-1 text-[8px] text-white/38">
                        Filters <span className="text-white/55">orders to fulfill</span> and{' '}
                        <span className="text-white/55">recent orders</span> — clear to reset.
                      </p>
                    </div>
                    <div className="ml-auto flex flex-wrap items-center gap-2">
                    <div className="relative" ref={alertsRef}>
                      <button
                        type="button"
                        onClick={() => setAlertsOpen((o) => !o)}
                        aria-expanded={alertsOpen}
                        aria-haspopup="menu"
                        className={`relative rounded-2xl border px-2.5 py-2 text-[10px] font-medium transition ${focusRing} ${
                          alertsOpen
                            ? 'border-accent/45 bg-accent/12 text-white'
                            : 'border-white/[0.08] bg-black/35 text-white/55 hover:border-white/18 hover:text-white/85'
                        }`}
                      >
                        Alerts
                        {alertNotes.length > 0 && (
                          <span className="absolute -right-1 -top-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-accent px-0.5 text-[7px] font-bold text-white">
                            {alertNotes.length}
                          </span>
                        )}
                      </button>
                      {alertsOpen && (
                        <div
                          className="absolute right-0 z-30 mt-1.5 w-[min(100vw-2rem,280px)] rounded-2xl border border-white/10 bg-[#111] py-1 shadow-2xl"
                          role="menu"
                          aria-label="Notifications"
                        >
                          {alertNotes.length === 0 ? (
                            <p className="px-3 py-4 text-[10px] leading-relaxed text-white/50">
                              You&apos;re all caught up — payouts, chargebacks, and low-stock alerts land here.
                            </p>
                          ) : (
                            alertNotes.map((n) => (
                              <div key={n.id} className="border-b border-white/[0.06] px-3 py-2.5 last:border-0">
                                <p className="text-[10px] font-semibold text-white/90">{n.t}</p>
                                <p className="mt-1 text-[9px] leading-relaxed text-white/48">{n.b}</p>
                                <button
                                  type="button"
                                  className={`mt-2 text-[9px] font-medium text-accent hover:underline ${focusRing}`}
                                  onClick={() => dismissAlert(n.id)}
                                >
                                  Dismiss
                                </button>
                              </div>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                    <div
                      className="flex items-center gap-2 rounded-2xl border border-white/[0.08] bg-black/35 py-1 pl-1 pr-2.5"
                      title="Signed in as store owner"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-white/12 text-[9px] font-semibold text-white">
                        AS
                      </span>
                      <span className="hidden text-[9px] text-white/55 sm:block">Owner</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPreviewToast(true)}
                      className={`rounded-full border border-accent/45 bg-accent/14 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-wide text-accent transition hover:bg-accent/22 ${focusRing}`}
                    >
                      View store
                    </button>
                  </div>
                  </div>
                </header>

                <div className="space-y-3 p-3 sm:p-4">
                  {/* Greeting row */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 max-w-xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/42">Today</p>
                        <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[9px] tabular-nums text-white/60">Fri 17 Apr</span>
                      </div>
                      <h2 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">Good morning, team</h2>
                      <p className="mt-1.5 text-[10px] leading-snug text-white/48">
                        {pendingApprovals > 0 ? (
                          <>
                            <span className="font-medium text-white/75">{pendingApprovals} order{pendingApprovals === 1 ? '' : 's'}</span> need packing or
                            payment follow-up. Traffic and checkout are healthy — same familiar flow as a Shopify admin, tailored to Lakhani.
                          </>
                        ) : (
                          <>No orders stuck in the queue. Payouts and scheduled campaigns look clear for the week.</>
                        )}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 sm:min-w-[180px]">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 text-[8px] text-white/60">
                        <span className="h-1.5 w-1.5 rounded-full bg-white/35" aria-hidden />
                        Store · Live
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-2.5 py-0.5 text-[8px] font-medium text-emerald-400/95">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/90" aria-hidden />
                        CDN · Synced
                      </span>
                      <p className="hidden text-right text-[7px] text-white/35 sm:block">Last deploy is live for visitors.</p>
                    </div>
                  </div>

                  {/* KPIs */}
                  <section aria-labelledby="dash-at-a-glance">
                    <div className="flex flex-wrap items-end justify-between gap-2">
                      <div>
                        <h3 id="dash-at-a-glance" className="text-[11px] font-semibold tracking-tight text-white/90">
                          Store snapshot
                        </h3>
                        <p className="mt-0.5 text-[9px] text-white/42">Sales, orders, fulfillment — tap a card for detail.</p>
                      </div>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2 lg:grid-cols-4">
                    {kpis.map((c) => {
                      const isOpen = expandedKpi === c.id
                      return (
                        <button
                          key={c.id}
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setExpandedKpi((prev) => (prev === c.id ? null : c.id))}
                          className={`rounded-2xl border p-2.5 text-left transition ${focusRing} ${
                            isOpen ? 'border-accent/40 bg-white/[0.03] ring-1 ring-accent/20' : 'border-white/[0.07] hover:border-white/14 hover:bg-white/[0.02]'
                          }`}
                          style={{ background: dash.card }}
                        >
                          <div className="flex items-start justify-between gap-1">
                            <p className="text-[8px] font-semibold uppercase tracking-[0.12em] text-white/42">{c.l}</p>
                            {c.up === true && (
                              <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-400/95">{c.d}</span>
                            )}
                            {c.up === null && c.d !== 'stable' && (
                              <span className="text-[8px] font-medium text-accent/90">{c.d}</span>
                            )}
                            {c.d === 'stable' && (
                              <span className="text-[8px] font-medium text-white/38">{c.d}</span>
                            )}
                          </div>
                          <p className="mt-1.5 font-display text-2xl font-semibold tabular-nums tracking-tight text-white">{c.v}</p>
                          <p className="mt-0.5 text-[8px] leading-snug text-white/45">{c.hint}</p>
                          {isOpen && (
                            <p className="mt-2 border-t border-white/[0.07] pt-2 text-[8px] leading-relaxed text-white/58">{c.detail}</p>
                          )}
                        </button>
                      )
                    })}
                    </div>
                  </section>

                  <div className="grid gap-3 lg:grid-cols-5">
                    {/* Chart — 3 cols */}
                    <div className="rounded-2xl border border-white/[0.07] p-3 lg:col-span-3" style={{ background: dash.card }}>
                      <div className="mb-1 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-medium text-white/75">Sales &amp; orders</p>
                          <p className="mt-0.5 text-[9px] text-white/40">Toggle series — same rhythm as a Shopify home report.</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            aria-pressed={showEdits}
                            onClick={() => setShowEdits((v) => !v)}
                            className={`rounded-xl px-2.5 py-1.5 text-[9px] font-semibold transition ${focusRing} ${
                              showEdits ? 'bg-accent/22 text-accent' : 'bg-white/[0.05] text-white/45 hover:bg-white/10'
                            }`}
                          >
                            Sales
                          </button>
                          <button
                            type="button"
                            aria-pressed={showPublishes}
                            onClick={() => setShowPublishes((v) => !v)}
                            className={`rounded-xl px-2.5 py-1.5 text-[9px] font-semibold transition ${focusRing} ${
                              showPublishes ? 'bg-white/16 text-white/90' : 'bg-white/[0.05] text-white/45 hover:bg-white/10'
                            }`}
                          >
                            Orders
                          </button>
                        </div>
                      </div>
                      <WeekChartDetailed showEdits={showEdits} showPublishes={showPublishes} />
                    </div>
                    {/* Right column — queues */}
                    <div className="flex flex-col gap-3 lg:col-span-2">
                      <div
                        ref={approvalsRef}
                        className="rounded-2xl border border-white/[0.07] p-3 scroll-mt-4"
                        style={{ background: dash.card }}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h4 className="text-[11px] font-semibold text-white/90">Orders to fulfill</h4>
                            <p className="mt-1 text-[9px] leading-relaxed text-white/42">
                              Pack or capture payment — marking done removes the row (demo).
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full bg-white/[0.08] px-2 py-0.5 text-[9px] font-semibold tabular-nums text-white/70">
                            {filteredApprovals.length} open
                          </span>
                        </div>
                        {filteredApprovals.length === 0 ? (
                          <div className="mt-2 rounded-xl border border-dashed border-white/10 bg-black/20 px-2 py-3 text-center">
                            <p className="text-[10px] font-medium text-white/55">Nothing to show</p>
                            <p className="mt-1 text-[9px] leading-relaxed text-white/40">
                              Clear the search box or approve the remaining items to empty this queue.
                            </p>
                          </div>
                        ) : (
                          <ul className="mt-2 space-y-1.5">
                            {filteredApprovals.map((a) => {
                              const sel = selectedApproval === a.id
                              return (
                                <li key={a.id}>
                                  <div
                                    className={`rounded-xl border px-2.5 py-2 transition ${
                                      sel ? 'border-accent/45 bg-accent/[0.09]' : 'border-white/[0.05] hover:border-white/12 hover:bg-white/[0.03]'
                                    }`}
                                  >
                                    <button
                                      type="button"
                                      onClick={() => setSelectedApproval((id) => (id === a.id ? null : a.id))}
                                      className={`flex w-full items-start justify-between gap-2 text-left ${focusRing} rounded-xl`}
                                    >
                                      <span className="text-[10px] font-medium leading-snug text-white/82">{a.t}</span>
                                      <span className="shrink-0 text-[8px] text-white/38">{a.who}</span>
                                    </button>
                                    {sel && (
                                      <div className="mt-3 flex flex-wrap gap-2 border-t border-white/[0.07] pt-3">
                                        <button
                                          type="button"
                                          onClick={() => approveOne(a.id)}
                                          className={`min-h-[32px] flex-1 rounded-xl bg-accent px-2 py-1.5 text-[9px] font-semibold text-white transition hover:bg-accent/95 ${focusRing}`}
                                        >
                                          Mark fulfilled
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setSelectedApproval(null)}
                                          className={`min-h-[32px] rounded-xl border border-white/14 px-3 py-1.5 text-[9px] font-medium text-white/65 transition hover:bg-white/[0.06] ${focusRing}`}
                                        >
                                          Not now
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </li>
                              )
                            })}
                          </ul>
                        )}
                        <button
                          type="button"
                          onClick={scrollToApprovals}
                          title="Scrolls this card into view"
                          className={`mt-2 w-full rounded-xl border border-white/[0.1] bg-white/[0.04] py-1.5 text-[8px] font-medium text-white/58 transition hover:border-white/18 hover:text-white/88 ${focusRing}`}
                        >
                          Jump to review queue
                        </button>
                      </div>
                      <div className="rounded-2xl border border-white/[0.07] p-3" style={{ background: dash.card }}>
                        <h4 className="text-[10px] font-semibold text-white/90">Scheduled</h4>
                        <p className="mt-0.5 text-[8px] text-white/42">Campaigns &amp; payouts · IST</p>
                        <ul className="mt-2 space-y-1.5">
                          {scheduled.map((s) => (
                            <li
                              key={s.t}
                              className="flex items-start justify-between gap-2 rounded-xl border border-white/[0.05] bg-black/20 px-2 py-1.5"
                            >
                              <span className="text-[10px] font-medium leading-snug text-white/78">{s.t}</span>
                              <span className="shrink-0 text-[9px] tabular-nums text-accent/90">{s.when}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Table */}
                  <div className="overflow-hidden rounded-2xl border border-white/[0.07]" style={{ background: dash.card }}>
                    <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/[0.06] px-3 py-2">
                      <div>
                        <h4 className="text-[10px] font-semibold text-white/90">Recent orders</h4>
                        <p className="mt-0.5 text-[8px] text-white/42">Order # · payment · fulfillment status</p>
                      </div>
                      <span className="text-[9px] text-white/40">
                        {filteredEdits.length} of {allEdits.length} shown · Last 24h · auto-saved
                      </span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[520px] text-left text-[9px]">
                        <caption className="sr-only">Recent orders with payment and fulfillment status</caption>
                        <thead>
                          <tr className="border-b border-white/[0.06] text-[8px] font-semibold uppercase tracking-wider text-white/38">
                            <th scope="col" className="px-3 py-1.5">
                              Order
                            </th>
                            <th scope="col" className="px-3 py-1.5">
                              Payment
                            </th>
                            <th scope="col" className="px-3 py-1.5">
                              Fulfillment
                            </th>
                            <th scope="col" className="px-3 py-1.5">
                              Time
                            </th>
                          </tr>
                        </thead>
                        <tbody className="text-white/72">
                          {filteredEdits.length === 0 ? (
                            <tr>
                              <td colSpan={4} className="px-3 py-5 text-center text-[9px] text-white/45">
                                No rows match your search. Clear the field above to see everything again.
                              </td>
                            </tr>
                          ) : (
                            filteredEdits.map((row) => {
                              const isSel = selectedOrder === row.order
                              const toggle = () => setSelectedOrder((p) => (p === row.order ? null : row.order))
                              return (
                                <tr
                                  key={row.order}
                                  tabIndex={0}
                                  className={`cursor-pointer border-b border-white/[0.04] transition last:border-0 ${
                                    isSel ? 'bg-accent/[0.09]' : 'hover:bg-white/[0.04]'
                                  }`}
                                  onClick={toggle}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                      e.preventDefault()
                                      toggle()
                                    }
                                  }}
                                >
                                  <td className="px-3 py-1.5 font-mono text-[8px] text-white/85">{row.order}</td>
                                  <td className="px-3 py-1.5 text-white/58">{row.payment}</td>
                                  <td className="px-3 py-1.5">
                                    <span
                                      className={`inline-block rounded-full px-2.5 py-0.5 text-[8px] font-semibold ${
                                        row.fulfillment === 'Shipped' || row.fulfillment === 'Paid'
                                          ? 'bg-emerald-500/15 text-emerald-400'
                                          : row.fulfillment === 'Unfulfilled' || row.fulfillment === 'Returned'
                                            ? 'bg-amber-500/15 text-amber-300'
                                            : 'bg-white/10 text-white/65'
                                      }`}
                                    >
                                      {row.fulfillment}
                                    </span>
                                  </td>
                                  <td className="px-3 py-1.5 tabular-nums text-white/45">{row.time}</td>
                                </tr>
                              )
                            })
                          )}
                        </tbody>
                      </table>
                    </div>
                    {selectedOrder && (
                      <div className="border-t border-white/[0.06] bg-black/25 px-3 py-1.5 text-[8px] text-white/52">
                        <span className="text-white/40">Focused order · </span>
                        <span className="font-mono text-white/78">{selectedOrder}</span>
                        <span className="text-white/38"> — Enter or click again to clear.</span>
                      </div>
                    )}
                  </div>

                  {/* Footer strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.06] bg-black/40 px-2.5 py-1.5 text-[7px] text-white/40">
                    <span>Last sync · today 09:12 · orders &amp; inventory</span>
                    <span className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500/90" />
                      Live traffic · edge cache warm
                    </span>
                  </div>
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

function MockLogin() {
  return (
    <div className="rounded-xl border border-black/10 bg-white p-4 shadow-inner">
      <div className="mx-auto max-w-[140px] space-y-2">
        <div className="h-2 rounded bg-black/10" />
        <div className="h-2 rounded bg-black/8" />
        <div className="mt-3 h-8 rounded-lg bg-accent/90" />
      </div>
      <div className="mt-3 flex justify-center gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        <span className="h-1.5 w-1.5 rounded-full bg-black/15" />
      </div>
    </div>
  )
}

function MockPulse() {
  return (
    <div className="rounded-xl border border-black/10 bg-gradient-to-br from-page to-white p-3">
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-accent/15 p-2 text-center">
          <p className="text-[8px] text-ink/50">Due</p>
          <p className="font-display text-lg text-accent">2</p>
        </div>
        <div className="rounded-lg bg-ink/5 p-2 text-center">
          <p className="text-[8px] text-ink/50">Live</p>
          <p className="font-display text-lg text-ink">24</p>
        </div>
      </div>
      <div className="mt-2 h-10 rounded-lg bg-ink/[0.06]" />
    </div>
  )
}

function MockCompose() {
  return (
    <div className="space-y-2 rounded-xl border border-black/10 bg-white p-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-2 rounded-lg border border-black/8 bg-page px-2 py-2">
          <span className="h-8 w-8 shrink-0 rounded bg-accent/20" />
          <div className="min-w-0 flex-1 space-y-1">
            <div className="h-1.5 w-[85%] rounded bg-black/12" />
            <div className="h-1 w-[55%] rounded bg-black/8" />
          </div>
        </div>
      ))}
    </div>
  )
}

function MockMedia() {
  return (
    <div className="grid grid-cols-3 gap-1 rounded-xl border border-black/10 bg-page p-2">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="aspect-square rounded-md bg-gradient-to-br from-accent/30 to-ink/20" />
      ))}
    </div>
  )
}

function MockCampaign() {
  return (
    <div className="rounded-xl border border-black/10 bg-white p-3">
      <div className="flex items-center justify-between">
        <span className="text-[9px] font-semibold text-ink">Festive skin</span>
        <span className="rounded-full bg-green-500/15 px-2 py-0.5 text-[7px] font-semibold text-green-800">ON</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-black/10">
        <div className="h-2 w-2/3 rounded-full bg-accent" />
      </div>
      <p className="mt-2 text-[7px] text-ink/45">Ends · 12 Nov</p>
    </div>
  )
}

function MockPreview() {
  return (
    <div className="overflow-hidden rounded-xl border border-accent/30 bg-ink text-white">
      <div className="bg-accent px-2 py-1 text-[7px] font-semibold uppercase tracking-wider">Preview link</div>
      <div className="p-3">
        <div className="h-12 rounded-lg bg-white/10" />
        <div className="mt-2 flex gap-1">
          <div className="h-6 flex-1 rounded bg-white/15" />
          <div className="h-6 w-8 rounded bg-white/20" />
        </div>
      </div>
    </div>
  )
}

function MockPublish() {
  return (
    <div className="rounded-xl border border-black/10 bg-page p-3 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-500/20 text-lg text-green-700">✓</div>
      <p className="mt-2 text-[9px] font-semibold text-ink">Published</p>
      <p className="text-[7px] text-ink/45">Visitors see it now</p>
    </div>
  )
}

function MockInsight() {
  return (
    <div className="rounded-xl border border-black/10 bg-white p-3">
      <div className="flex gap-2">
        <div className="h-10 flex-1 rounded-lg bg-ink/5" />
        <div className="h-10 flex-1 rounded-lg bg-ink/5" />
      </div>
      <div className="mt-2 h-8 rounded-lg bg-gradient-to-r from-accent/20 to-transparent" />
    </div>
  )
}

const MOCK_BY_TAG = {
  login: MockLogin,
  pulse: MockPulse,
  compose: MockCompose,
  media: MockMedia,
  campaign: MockCampaign,
  preview: MockPreview,
  publish: MockPublish,
  insight: MockInsight,
}

export function DashboardStepCreative({ tag }) {
  const Cmp = MOCK_BY_TAG[tag] || MockPulse
  return (
    <div className="relative w-full max-w-[200px] shrink-0">
      <div className="pointer-events-none absolute -inset-2 rounded-2xl bg-gradient-to-br from-accent/15 via-transparent to-ink/5 blur-sm" aria-hidden />
      <div className="relative">
        <Cmp />
      </div>
    </div>
  )
}

const LARGE_STEP_BY_VISUAL = {
  login: MockLogin,
  compose: MockCompose,
  media: MockMedia,
  campaign: MockCampaign,
  preview: MockPreview,
  publish: MockPublish,
  insight: MockInsight,
}

const DASHBOARD_COMPACT_BY_VISUAL = {
  'dashboard-online-store': 'online-store',
  'dashboard-media': 'media',
  'dashboard-campaign': 'campaign',
  'dashboard-analytics': 'analytics',
}

/**
 * Step imagery for the pitch: `dashboard-overview` = scaled `DashboardHeroMock`;
 * other `dashboard-*` = distinct compact admin frames; login / preview / publish = enlarged mocks.
 */
export function AdminStepVisual({ visual }) {
  if (visual === 'dashboard-overview' || visual === 'dashboard') {
    return (
      <div className="relative mx-auto w-full overflow-hidden rounded-2xl border border-black/10 bg-[#050505] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <p className="sr-only">Lakhani store admin — overview home: sales, orders, and queues (same live mock as the section above, shown smaller).</p>
        <div className="pointer-events-none relative mx-auto h-[min(280px,50vw)] max-h-[300px] w-full overflow-hidden sm:h-[300px]">
          <div className="absolute left-1/2 top-0 w-[720px] max-w-[720px] -translate-x-1/2 origin-top scale-[0.4] sm:scale-[0.46] md:scale-[0.5]">
            <DashboardHeroMock />
          </div>
        </div>
      </div>
    )
  }

  const compactVariant = DASHBOARD_COMPACT_BY_VISUAL[visual]
  if (compactVariant) {
    const sr =
      compactVariant === 'online-store'
        ? 'Lakhani store admin — pages and blocks: Home, seasonal stories, and campaign landings.'
        : compactVariant === 'media'
          ? 'Lakhani store admin — media library grid with tagged campaign assets.'
          : compactVariant === 'campaign'
            ? 'Lakhani store admin — seasonal skins and scheduled campaign themes.'
            : 'Lakhani store admin — analytics tiles and a simple traffic trend strip.'

    return (
      <div className="relative mx-auto w-full overflow-hidden rounded-2xl border border-black/10 bg-[#050505] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <p className="sr-only">{sr}</p>
        <div className="pointer-events-none relative mx-auto h-[min(280px,50vw)] max-h-[300px] w-full overflow-hidden sm:h-[300px]">
          <div className="absolute left-1/2 top-0 w-[640px] max-w-[640px] -translate-x-1/2 origin-top scale-[0.42] sm:scale-[0.48] md:scale-[0.52]">
            <DashboardStepCompact variant={compactVariant} />
          </div>
        </div>
      </div>
    )
  }

  const Cmp = LARGE_STEP_BY_VISUAL[visual] || MockLogin
  return (
    <div className="flex min-h-[220px] w-full items-center justify-center rounded-2xl border border-black/10 bg-gradient-to-b from-white to-page p-6 shadow-md">
      <div className="pointer-events-none scale-110 sm:scale-125">
        <Cmp />
      </div>
    </div>
  )
}

export function DashboardPhotoCard({ src, alt }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-black/10 shadow-md">
      <img src={src} alt={alt} className="aspect-[4/3] w-full object-cover sm:aspect-[16/10]" loading="lazy" decoding="async" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
    </div>
  )
}
