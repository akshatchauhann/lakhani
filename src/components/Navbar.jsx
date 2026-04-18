import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ease = [0.42, 0, 0.58, 1]

const navLinks = [
  { label: 'New in', href: '#latest' },
  { label: 'Collections', href: '#collections' },
  { label: 'Story', href: '#story' },
  { label: 'Vision', href: '/pitch', newTab: true },
]

const mobileLinks = [
  ...navLinks,
  { label: 'Help', href: '#' },
  { label: 'Account', href: '#' },
]

function IconSearch({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
    </svg>
  )
}

function IconBag({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M6 7h12l-1 12H7L6 7z" strokeLinejoin="round" />
      <path d="M9 7V5a3 3 0 016 0v2" strokeLinecap="round" />
    </svg>
  )
}

function IconMenu({ className }) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  )
}

function IconClose({ className }) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
    </svg>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <motion.header
        className={`fixed left-0 right-0 top-0 z-[80] transition-[box-shadow,background-color,border-color] duration-300 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-ink/[0.97] shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl'
            : 'border-b border-white/[0.06] bg-ink/85 backdrop-blur-md'
        }`}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-full h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <div className="relative mx-auto flex h-[56px] max-w-[1600px] items-center px-4 sm:h-[60px] sm:px-8 lg:px-10">
          <div className="flex flex-1 items-center gap-1 sm:gap-2">
            <button
              type="button"
              className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <IconClose /> : <IconMenu />}
            </button>

            <nav className="pointer-events-auto hidden items-center gap-1 md:flex" aria-label="Primary">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  {...(link.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group relative px-3 py-2 text-[13px] font-medium text-white/75 transition-colors hover:text-white"
                >
                  {link.label}
                  <span className="absolute bottom-1 left-3 right-3 h-px origin-left scale-x-0 bg-white/70 transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </a>
              ))}
            </nav>
          </div>

          <a
            href="#"
            className="pointer-events-auto absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-lg font-semibold tracking-[0.02em] text-white sm:text-xl"
          >
            Lakhani
          </a>

          <div className="flex flex-1 items-center justify-end gap-1 sm:gap-2">
            <button
              type="button"
              className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Search"
            >
              <IconSearch />
            </button>
            <a
              href="#latest"
              className="pointer-events-auto relative flex h-10 items-center gap-2 rounded-full pl-2 pr-3 text-white/85 transition-colors hover:bg-white/10 hover:text-white sm:pr-4"
            >
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/10 sm:h-10 sm:w-10">
                <IconBag />
                <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold tabular-nums text-white">
                  0
                </span>
              </span>
              <span className="hidden text-[13px] font-medium sm:inline">Bag</span>
            </a>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              id="mobile-nav"
              className="fixed bottom-0 left-0 top-0 z-[110] flex w-[min(100vw-3rem,320px)] flex-col bg-ink shadow-2xl md:hidden"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.35, ease }}
            >
              <div className="flex h-[56px] items-center justify-between border-b border-white/10 px-4 sm:h-[60px]">
                <span className="font-display text-lg font-semibold text-white">Menu</span>
                <button
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 hover:bg-white/10"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                >
                  <IconClose />
                </button>
              </div>
              <div className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-6">
                {mobileLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    {...(link.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="border-b border-white/5 py-4 text-[15px] font-medium text-white/90 transition hover:text-white"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04, ease }}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
              <div className="border-t border-white/10 p-4">
                <p className="text-[11px] leading-relaxed text-white/45">Free shipping on orders above ₹999</p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
