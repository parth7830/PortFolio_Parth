import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { Menu, X, FileText, Search } from 'lucide-react'
import { BrandEmblem } from './HudShell'

export default function Navbar({ navItems, monogram, onOpenResume, onOpenCommand }) {
  const [activeId, setActiveId] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [navItems])

  useEffect(() => {
    if (!mobileOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [mobileOpen])

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? 'bg-[#040814]/88 backdrop-blur-xl border-b border-sky-400/18 shadow-[0_8px_32px_rgba(2,6,23,0.65)]'
          : 'bg-[#040814]/60 backdrop-blur-md border-b border-white/5'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="group flex items-center gap-2.5 shrink-0"
          aria-label="Parth Sharma Command Center Home"
        >
          <BrandEmblem
            className="h-9 w-9 transition-transform duration-300 group-hover:scale-105"
            monogram={monogram}
          />
          <div className="leading-none">
            <div className="font-display text-lg font-extrabold tracking-[0.12em] text-white uppercase">
              Parth Sharma
            </div>
            <div className="font-mono text-[10px] tracking-[0.22em] text-sky-400 uppercase">
              Command Deck
            </div>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
                  isActive
                    ? 'text-sky-300 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-bar"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute right-2 -bottom-0.5 left-2 h-[2px] bg-gradient-to-r from-rose-500 via-amber-400 to-sky-400"
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick command search"
            className="inline-flex items-center gap-1.5 border border-sky-400/35 bg-[#081229]/85 px-2.5 py-1.5 font-mono text-[11px] text-sky-200 transition hover:border-sky-300 hover:bg-sky-400/12 clip-btn cursor-pointer"
          >
            <Search className="h-3.5 w-3.5 text-sky-400" />
            <span className="hidden md:inline text-[10px] text-slate-300">⌘K</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 border border-amber-400/60 bg-amber-400/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.15em] text-amber-300 uppercase transition hover:bg-amber-400/20 hover:border-amber-300 clip-btn cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-sky-400/30 bg-slate-900/70 text-slate-200 transition hover:border-sky-400 hover:text-sky-300 lg:hidden clip-btn cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll telemetry bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="h-[2px] origin-left bg-gradient-to-r from-rose-500 via-amber-400 to-sky-400"
      />

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-sky-400/15 bg-[#060d20]/98 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl gap-1 px-4 py-4">
              {navItems.map((item) => {
                const isActive = activeId === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-3 py-2.5 font-mono text-xs tracking-[0.16em] uppercase transition ${
                      isActive
                        ? 'border-l-2 border-sky-400 bg-sky-400/10 text-sky-300 font-semibold'
                        : 'border-l-2 border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rotate-45 bg-amber-400" />}
                  </a>
                )
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenResume()
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 border border-amber-400/60 bg-amber-400/12 px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.16em] text-amber-300 uppercase clip-btn cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                Open Resume Dossier
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
