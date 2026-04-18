/**
 * One-glance horizontal flow diagram — SVG nodes + connectors for quick scanning.
 */

function NodeCircle({ x, y, r, n, accentHex }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={accentHex} fillOpacity={0.12} stroke={accentHex} strokeWidth={2} />
      <circle cx={x} cy={y} r={r - 6} fill={accentHex} />
      <text x={x} y={y + 5} textAnchor="middle" fill="white" fontSize={13} fontWeight={700} fontFamily="system-ui, sans-serif">
        {n}
      </text>
    </g>
  )
}

export default function FlowGlanceVisual({ nodes, accent = 'accent', caption = 'Follow the thread left → right' }) {
  if (!nodes?.length) return null

  const accentHex = accent === 'highlight' ? '#2d5016' : '#D72638'
  const n = nodes.length
  const w = Math.min(920, 120 + n * 140)
  const h = 132
  const pad = 56
  const cy = 44
  const r = 22
  const usable = w - 2 * pad
  const step = n <= 1 ? 0 : usable / (n - 1)

  const xs = nodes.map((_, i) => pad + i * step)

  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 bg-gradient-to-b from-white via-page to-white p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] sm:p-6">
      <p className="mb-1 text-center text-[10px] font-semibold uppercase tracking-[0.32em] text-ink/40">{caption}</p>
      <div className="hidden sm:block">
        <svg viewBox={`0 0 ${w} ${h}`} className="h-[140px] w-full" role="img" aria-label="Flow diagram at a glance">
          <title>Flow at a glance</title>
          <defs>
            <linearGradient id={`flow-line-${accent}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={accentHex} stopOpacity={0.25} />
              <stop offset="50%" stopColor={accentHex} stopOpacity={0.55} />
              <stop offset="100%" stopColor={accentHex} stopOpacity={0.25} />
            </linearGradient>
            <marker id={`arrow-${accent}`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="strokeWidth">
              <path d="M0,0 L8,4 L0,8 z" fill={accentHex} fillOpacity={0.65} />
            </marker>
          </defs>
          {/* curved connectors */}
          {xs.slice(0, -1).map((x, i) => {
            const x1 = x + r + 2
            const x2 = xs[i + 1] - r - 2
            const mid = (x1 + x2) / 2
            const d = `M ${x1} ${cy} Q ${mid} ${cy - 22} ${x2} ${cy}`
            return (
              <path
                key={`e-${i}`}
                d={d}
                fill="none"
                stroke={`url(#flow-line-${accent})`}
                strokeWidth={2.5}
                strokeLinecap="round"
                markerEnd={`url(#arrow-${accent})`}
              />
            )
          })}
          {xs.map((x, i) => (
            <NodeCircle key={i} x={x} y={cy} r={r} n={i + 1} accentHex={accentHex} />
          ))}
          {xs.map((x, i) => (
            <g key={`t-${i}`}>
              <text x={x} y={cy + 52} textAnchor="middle" fill="#111" fillOpacity={0.88} fontSize={11} fontWeight={600} fontFamily="system-ui, sans-serif">
                {nodes[i].title}
              </text>
              <text x={x} y={cy + 68} textAnchor="middle" fill="#111" fillOpacity={0.45} fontSize={9} fontFamily="system-ui, sans-serif">
                {nodes[i].micro}
              </text>
            </g>
          ))}
        </svg>
      </div>
      {/* Mobile: vertical stack */}
      <ol className="space-y-3 sm:hidden">
        {nodes.map((node, i) => (
          <li key={node.title} className="flex items-start gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
              style={{ backgroundColor: accentHex }}
            >
              {i + 1}
            </span>
            <div className="min-w-0 border-l-2 border-black/10 pl-3 pt-0.5">
              <p className="font-display text-sm font-semibold text-ink">{node.title}</p>
              <p className="text-xs text-ink/50">{node.micro}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Prebuilt visitor-flow nodes for custom (5) and shopify (7) */
export const visitorGlanceCustom = [
  { title: 'Land', micro: 'First impression' },
  { title: 'Explore', micro: 'Categories' },
  { title: 'Believe', micro: 'Story & craft' },
  { title: 'Act', micro: 'CTA & spotlight' },
  { title: 'Return', micro: 'Launches' },
]

export const visitorGlanceShopify = [
  { title: 'Enter', micro: 'Store home' },
  { title: 'Browse', micro: 'PLP & filters' },
  { title: 'Focus', micro: 'Product page' },
  { title: 'Bag', micro: 'Cart' },
  { title: 'Pay', micro: 'Checkout' },
  { title: 'Done', micro: 'Confirmation' },
  { title: 'Again', micro: 'Post-purchase' },
]
