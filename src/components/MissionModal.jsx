import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CheckCircle2,
  ExternalLink,
  Shield,
  X,
} from 'lucide-react'
import { CornerBrackets } from './HudShell'
import { accentMap } from '../utils/accents'
import { GithubIcon } from './BrandIcons'

export default function MissionModal({ mission, onClose }) {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!mission) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [mission, onClose])

  const a = mission ? accentMap[mission.accent] || accentMap.blue : accentMap.blue

  return (
    <AnimatePresence>
      {mission && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#02050d]/85 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="mission-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border ${a.border} bg-[#071024] p-6 sm:p-8 shadow-[0_0_64px_rgba(2,6,23,0.9)] clip-chamfer`}
          >
            <div
              aria-hidden="true"
              className={`absolute top-0 right-0 left-0 h-[3px] bg-gradient-to-r ${a.bar}`}
            />
            <CornerBrackets color={mission.accent} />

            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-sky-400/18 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase">
                  <Shield className={`h-3.5 w-3.5 ${a.text}`} />
                  <span className={a.text}>{mission.code}</span>
                  <span className="border border-emerald-400/40 bg-emerald-400/10 px-2 py-0.5 text-[10px] text-emerald-300">
                    {mission.status}
                  </span>
                </div>
                <h2
                  id="mission-modal-title"
                  className="mt-2 font-display text-4xl font-extrabold tracking-wide text-white uppercase sm:text-5xl leading-none"
                >
                  {mission.title}
                </h2>
                <p className="mt-1.5 font-mono text-xs tracking-wider text-amber-300 uppercase">
                  {mission.classification}
                </p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close mission dossier"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-slate-600/80 bg-slate-900/80 text-slate-200 transition hover:border-rose-400 hover:text-rose-300 clip-btn cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Summary */}
            <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
              {mission.shortDescription}
            </p>

            {/* Key capabilities */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {mission.capabilities.map((cap) => (
                <div
                  key={cap.label}
                  className="border border-slate-700/80 bg-[#050b1c] px-3 py-2.5"
                >
                  <div className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                    {cap.label}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-white">
                    {cap.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Engineering breakdown */}
            <div className="mt-7">
              <h3 className="mb-3 font-mono text-xs font-semibold tracking-[0.2em] text-sky-300 uppercase">
                Engineering Report
              </h3>
              <ul className="space-y-3">
                {mission.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-200 sm:text-base"
                  >
                    <CheckCircle2 className={`mt-1 h-4 w-4 shrink-0 ${a.text}`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech stack */}
            <div className="mt-7 border-t border-sky-400/15 pt-5">
              <h3 className="mb-3 font-mono text-xs font-semibold tracking-[0.2em] text-slate-400 uppercase">
                Verified Stack
              </h3>
              <p className="mb-3 font-mono text-xs text-slate-300">
                {mission.stackSummary}
              </p>
              <div className="flex flex-wrap gap-2">
                {mission.techBadges.map((tag) => (
                  <span
                    key={tag}
                    className={`border ${a.border} ${a.bgSoft} px-2.5 py-1 font-mono text-[11px] text-slate-100`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-sky-400/15 pt-5">
              <a
                href={mission.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 px-5 py-3 font-display text-base font-bold tracking-[0.14em] text-white uppercase transition hover:brightness-110 glow-crimson clip-btn"
              >
                <ExternalLink className="h-4 w-4" />
                Launch Live Demo
              </a>
              <a
                href={mission.links.code}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-sky-400/60 bg-sky-400/10 px-5 py-3 font-display text-base font-bold tracking-[0.14em] text-sky-200 uppercase transition hover:bg-sky-400/20 clip-btn"
              >
                <GithubIcon className="h-4 w-4" />
                View Source Code
              </a>
              <button
                type="button"
                onClick={onClose}
                className="ml-auto hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-slate-400 uppercase hover:text-white cursor-pointer"
              >
                Close [ESC]
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
