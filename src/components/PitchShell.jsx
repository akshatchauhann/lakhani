import { NavLink } from 'react-router-dom'

const nav = [
  { to: '/', label: 'Overview' },
  { to: '/custom', label: 'Custom website' },
  { to: '/shopify', label: 'Shopify website' },
  { to: '/footwear-report', label: 'Footwear report' },
]

export default function PitchShell({ children, eyebrow = 'Lakhani Shoes · Digital pitch' }) {
  return (
    <div className="min-h-screen bg-page text-ink">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-6 sm:h-[60px] sm:px-8">
          <NavLink to="/" className="shrink-0 font-display text-lg font-semibold tracking-tight sm:text-xl">
            Lakhani
          </NavLink>
          <nav className="flex flex-wrap items-center justify-end gap-1 sm:gap-2" aria-label="Pitch sections">
            {nav.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition sm:px-4 sm:text-xs sm:tracking-[0.16em] ${
                    isActive ? 'bg-ink text-white' : 'text-ink/60 hover:bg-black/5 hover:text-ink'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <a
            href="mailto:hello@lakhani.example?subject=Lakhani%20—%20Website%20Pitch"
            className="hidden shrink-0 rounded-full bg-ink px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-ink/90 sm:inline-flex"
          >
            Say hello
          </a>
        </div>
      </header>
      {children}
      <footer className="border-t border-black/10 bg-white py-10">
        <div className="mx-auto max-w-[1200px] px-6 text-center sm:px-8">
          <p className="text-[10px] uppercase tracking-[0.28em] text-ink/40">{eyebrow}</p>
        </div>
      </footer>
    </div>
  )
}
