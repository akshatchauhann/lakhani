import { motion } from 'framer-motion'

const ease = [0.42, 0, 0.58, 1]

const linkParent = {
  rest: {},
  hover: {},
}

const underline = {
  rest: { scaleX: 0, opacity: 0.6 },
  hover: { scaleX: 1, opacity: 1 },
}

function FooterLink({ href, children }) {
  return (
    <motion.a
      href={href}
      className="group relative inline-block text-sm text-white/65"
      variants={linkParent}
      initial="rest"
      whileHover="hover"
      transition={{ duration: 0.35, ease }}
    >
      <span className="transition-colors duration-300 ease-in-out group-hover:text-white">{children}</span>
      <motion.span
        className="absolute -bottom-0.5 left-0 h-px w-full origin-left bg-white/60"
        variants={underline}
        transition={{ duration: 0.35, ease }}
      />
    </motion.a>
  )
}

const cols = [
  {
    title: 'Shop',
    links: [
      ['New arrivals', '#products'],
      ['Sneakers', '#categories'],
      ['Formal', '#categories'],
      ['Sale', '#products'],
    ],
  },
  {
    title: 'Help',
    links: [
      ['Shipping', '#'],
      ['Returns', '#'],
      ['Size guide', '#'],
      ['Contact', '#'],
    ],
  },
  {
    title: 'About',
    links: [
      ['Our story', '#'],
      ['Stores', '#'],
      ['Careers', '#'],
      ['Press', '#'],
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1400px] px-6 py-20 sm:px-10">
        <div className="mb-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-display text-2xl font-semibold tracking-tight">Lakhani</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              Premium footwear for India—quiet design, confident comfort.
            </p>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/40">
                {col.title}
              </p>
              <ul className="flex flex-col gap-3">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <FooterLink href={href}>{label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-4 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/45">© {new Date().getFullYear()} Lakhani. All rights reserved.</p>
          <div className="flex gap-8 text-xs text-white/45">
            <FooterLink href="#">Privacy</FooterLink>
            <FooterLink href="#">Terms</FooterLink>
          </div>
        </div>
      </div>
    </footer>
  )
}
