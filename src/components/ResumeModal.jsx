import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, ExternalLink, Printer, X } from 'lucide-react'

export default function ResumeModal({ open, portfolio, onClose }) {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!open) return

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
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="print-resume-root fixed inset-0 z-50 flex items-center justify-center bg-[#02050d]/88 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="print-resume-sheet relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-amber-400/40 bg-white text-slate-900 shadow-2xl"
          >
            {/* Sticky Action Bar (hidden when printing) */}
            <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#071024] px-5 py-3 text-white">
              <div className="font-mono text-xs tracking-[0.16em] text-amber-300 uppercase">
                Resume Dossier // Parth Sharma
              </div>
              <div className="flex items-center gap-2">
                {portfolio.meta.resumePdfUrl && (
                  <a
                    href={portfolio.meta.resumePdfUrl}
                    download
                    className="inline-flex items-center gap-1.5 border border-sky-400/60 bg-sky-400/15 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase text-sky-200 transition hover:bg-sky-400/25"
                  >
                    <Download className="h-3.5 w-3.5" />
                    PDF
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 bg-gradient-to-r from-rose-600 to-amber-500 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase text-white transition hover:brightness-110 cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume dossier"
                  className="inline-flex h-8 w-8 items-center justify-center border border-slate-600 text-slate-200 transition hover:border-rose-400 hover:text-rose-300 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Clean ATS-friendly resume sheet */}
            <div className="p-6 sm:p-10 text-[13px] leading-relaxed text-slate-800">
              <header className="border-b-2 border-slate-900 pb-4 text-center">
                <h2
                  id="resume-modal-title"
                  className="text-3xl font-extrabold tracking-wide text-slate-950 uppercase"
                >
                  {portfolio.identity.name}
                </h2>
                <p className="mt-1 font-semibold text-slate-700">
                  {portfolio.resume.headerLine}
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-700">
                  <a
                    href={`mailto:${portfolio.contact.email}`}
                    className="text-blue-700 hover:underline"
                  >
                    {portfolio.contact.email}
                  </a>
                  <span>|</span>
                  <span>{portfolio.contact.phone}</span>
                  <span>|</span>
                  <a
                    href="https://github.com/parth7830"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-blue-700 hover:underline"
                  >
                    GitHub <ExternalLink className="h-2.5 w-2.5 no-print" />
                  </a>
                  <span>|</span>
                  <a
                    href="https://www.linkedin.com/in/parth-sharma-170189343/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-blue-700 hover:underline"
                  >
                    LinkedIn <ExternalLink className="h-2.5 w-2.5 no-print" />
                  </a>
                </div>
              </header>

              {/* Summary */}
              <section className="mt-5">
                <h3 className="border-b border-slate-400 pb-0.5 text-xs font-extrabold tracking-wider text-slate-950 uppercase">
                  Summary
                </h3>
                <p className="mt-2">{portfolio.resume.summary}</p>
              </section>

              {/* Experience */}
              <section className="mt-5">
                <h3 className="border-b border-slate-400 pb-0.5 text-xs font-extrabold tracking-wider text-slate-950 uppercase">
                  Experience
                </h3>
                {portfolio.experience.items.map((exp) => (
                  <div key={exp.code} className="mt-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="font-bold text-slate-950">
                        {exp.company} — {exp.role}
                      </div>
                      <div className="text-xs font-medium text-slate-700">
                        {exp.period}
                      </div>
                    </div>
                    <div className="text-xs italic text-slate-600">
                      {exp.location} | {exp.team}
                    </div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5">
                      {exp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              {/* Projects */}
              <section className="mt-5">
                <h3 className="border-b border-slate-400 pb-0.5 text-xs font-extrabold tracking-wider text-slate-950 uppercase">
                  Projects
                </h3>
                <div className="mt-2.5 space-y-3.5">
                  {portfolio.missions.items.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="font-bold text-slate-950">
                          {proj.title} — {proj.classification}
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <a
                            href={proj.links.code}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-700 hover:underline"
                          >
                            GitHub
                          </a>
                          <span className="text-slate-400">|</span>
                          <a
                            href={proj.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-700 hover:underline"
                          >
                            Live Demo
                          </a>
                        </div>
                      </div>
                      <div className="text-xs italic text-slate-600">
                        {proj.stackSummary}
                      </div>
                      <ul className="mt-1 list-disc space-y-0.5 pl-5">
                        {proj.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Skills */}
              <section className="mt-5">
                <h3 className="border-b border-slate-400 pb-0.5 text-xs font-extrabold tracking-wider text-slate-950 uppercase">
                  Technical Skills
                </h3>
                <div className="mt-2 space-y-1">
                  {portfolio.resume.skillsFormatted.map((row) => (
                    <p key={row.category}>
                      <strong className="text-slate-950">{row.category}:</strong>{' '}
                      {row.list}
                    </p>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section className="mt-5">
                <h3 className="border-b border-slate-400 pb-0.5 text-xs font-extrabold tracking-wider text-slate-950 uppercase">
                  Education
                </h3>
                <div className="mt-2 space-y-2.5">
                  {portfolio.education.items.map((edu) => (
                    <div key={edu.code}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-bold text-slate-950">
                          {edu.institution}, {edu.location}
                        </span>
                        <span className="text-xs text-slate-700">
                          {edu.period}
                        </span>
                      </div>
                      <div>
                        {edu.degree} | {edu.scoreLabel}: {edu.scoreValue}
                        {edu.accent === 'gold' ? ' | Rank 1 in Department' : ''}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Achievements */}
              <section className="mt-5">
                <h3 className="border-b border-slate-400 pb-0.5 text-xs font-extrabold tracking-wider text-slate-950 uppercase">
                  Achievements
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {portfolio.resume.achievementsBullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
