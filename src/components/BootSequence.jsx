import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { BrandEmblem } from './HudShell'

export default function BootSequence({ active, lines, monogram, onComplete }) {
  const [progress, setProgress] = useState(0)
  const [visibleLines, setVisibleLines] = useState(1)

  useEffect(() => {
    if (!active) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onComplete()
      }
    }
    window.addEventListener('keydown', handleKey)

    const start = performance.now()
    const duration = 2000
    let rafId

    const tick = (now) => {
      const elapsed = now - start
      const pct = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(pct)
      const count = Math.min(lines.length, Math.max(1, Math.ceil((pct / 100) * lines.length)))
      setVisibleLines(count)

      if (elapsed >= duration) {
        setTimeout(() => onComplete(), 160)
      } else {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = prevOverflow
    }
  }, [active, lines.length, onComplete])

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command Center Boot Sequence"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030611] px-5 text-slate-100"
        >
          {/* Ambient HUD layers */}
          <div className="pointer-events-none absolute inset-0 hud-grid-bg opacity-80" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.14)_0%,rgba(225,29,72,0.06)_38%,transparent_72%)]" />
          <div className="pointer-events-none absolute inset-0 scanlines opacity-40" />

          <div className="relative z-10 w-full max-w-md border border-sky-400/25 bg-[#070f23]/90 p-7 sm:p-9 backdrop-blur-md clip-chamfer shadow-[0_0_60px_rgba(56,189,248,0.15)]">
            <div className="flex flex-col items-center text-center">
              {/* Rotating energy ring emblem */}
              <div className="relative mb-6 flex h-28 w-28 items-center justify-center">
                <svg
                  viewBox="0 0 120 120"
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full animate-spin-slow"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="rgba(56,189,248,0.35)"
                    strokeWidth="1.5"
                    strokeDasharray="10 7"
                  />
                  <path
                    d="M60 6 A54 54 0 0 1 114 60"
                    fill="none"
                    stroke="#e11d48"
                    strokeWidth="2.5"
                  />
                </svg>
                <svg
                  viewBox="0 0 120 120"
                  aria-hidden="true"
                  className="absolute inset-2 h-[calc(100%-16px)] w-[calc(100%-16px)] animate-spin-reverse-slow"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="46"
                    fill="none"
                    stroke="rgba(245,158,11,0.55)"
                    strokeWidth="1.5"
                    strokeDasharray="24 14"
                  />
                </svg>
                <BrandEmblem className="h-14 w-14 relative z-10" monogram={monogram} />
              </div>

              <p className="font-mono text-[11px] tracking-[0.28em] text-amber-400 uppercase">
                Command Deck Initialization
              </p>
              <h1 className="mt-1 font-display text-3xl font-extrabold tracking-widest text-white uppercase sm:text-4xl">
                Parth Sharma
              </h1>

              {/* Diagnostic lines */}
              <div className="mt-6 w-full space-y-2 border-y border-sky-400/15 py-4 text-left font-mono text-[11px] sm:text-xs">
                {lines.map((line, idx) => {
                  const isReady = idx < visibleLines
                  return (
                    <div
                      key={line.id}
                      className={`flex items-center justify-between transition-opacity duration-200 ${
                        isReady ? 'opacity-100' : 'opacity-25'
                      }`}
                    >
                      <span className="text-slate-300">
                        <span className="mr-2 text-sky-400">[{line.id}]</span>
                        {line.label}
                      </span>
                      <span
                        className={
                          isReady
                            ? 'text-emerald-400 font-semibold'
                            : 'text-slate-500'
                        }
                      >
                        {isReady ? line.status : 'PENDING'}
                      </span>
                    </div>
                  )
                })}
              </div>

              {/* Progress bar */}
              <div className="mt-5 w-full">
                <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-sky-300">
                  <span>SYNCING TELEMETRY</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden bg-slate-800/90">
                  <div
                    className="h-full bg-gradient-to-r from-rose-500 via-amber-400 to-sky-400 transition-[width] duration-75"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={onComplete}
                autoFocus
                className="mt-6 inline-flex items-center gap-1.5 border border-slate-600/80 bg-slate-900/80 px-4 py-2 font-mono text-[11px] tracking-[0.18em] text-slate-200 uppercase transition hover:border-sky-400 hover:text-sky-300 clip-btn cursor-pointer"
              >
                Skip Intro
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="ml-1 text-slate-500">[ESC]</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
