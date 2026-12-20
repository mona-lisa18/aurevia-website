import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { LogoMark } from './LogoMark'
import { MagneticButton } from './MagneticButton'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Showcase', href: '#work' },
  { label: '3D Playground', href: '#playground' },
  { label: 'Process', href: '#process' },
  { label: 'Why Us', href: '#studio' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div
          className={`flex items-center justify-between rounded-full border px-5 py-2.5 transition-all duration-300 ${
            scrolled
              ? 'border-white/15 bg-[#0C0C10]/82 shadow-2xl shadow-black/40 backdrop-blur-2xl'
              : 'border-white/8 bg-[#0C0C10]/40 backdrop-blur-md'
          }`}
        >
          <a href="#top" className="group flex items-center gap-2.5 text-white">
            <LogoMark className="h-9 w-9 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3" />
            <div className="leading-tight">
              <span className="block text-[15px] font-bold tracking-tight">
                Aurevia{' '}
                <span className="font-serif text-[17px] font-normal italic text-[#F0C97D]">
                  Creative
                </span>
              </span>
              <span className="hidden text-[9px] font-semibold uppercase tracking-[0.22em] text-white/45 sm:block">
                Design Studio
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-semibold tracking-wide text-white/70 transition-colors hover:text-[#F0C97D]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <MagneticButton
              href="#contact"
              className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F0C97D] via-[#D4A04A] to-[#C28B34] px-5 py-2 text-xs font-bold text-[#09090B] shadow-lg shadow-[#D4A04A]/20 transition-shadow hover:shadow-[#F0C97D]/35"
            >
              Start a Project
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mt-2 overflow-hidden rounded-3xl border border-white/12 bg-[#0D0D12]/95 p-4 backdrop-blur-2xl md:hidden"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-white/85 hover:bg-white/6 hover:text-[#F0C97D]"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F0C97D] to-[#D4A04A] px-5 py-3 text-sm font-bold text-[#09090B]"
                >
                  Start a Project
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
