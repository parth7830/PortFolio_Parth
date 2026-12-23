import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  ExternalLink,
  FileText,
  Layers,
  Mail,
  Phone,
  Search,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react'

export default function CommandPalette({
  open,
  portfolio,
  onClose,
  onOpenResume,
  onOpenMission,
  onSelectSkill,
}) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copiedId, setCopiedId] = useState(null)
  const inputRef = useRef(null)

  const copyValue = async (id, value) => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = value
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1600)
  }

  const actions = useMemo(() => {
    const items = [
      // Quick Recruiter Actions
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Open Printable Resume Dossier',
        hint: 'ATS-clean PDF view',
        icon: FileText,
        run: () => {
          onClose()
          onOpenResume()
        },
      },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: `Copy Email (${portfolio.contact.email})`,
        hint: copiedId === 'email' ? 'Copied!' : 'Clipboard',
        icon: copiedId === 'email' ? Check : Copy,
        keepOpen: true,
        run: () => copyValue('email', portfolio.contact.email),
      },
      {
        id: 'act-copy-phone',
        group: 'Quick Actions',
        label: `Copy Phone (${portfolio.contact.phone})`,
        hint: copiedId === 'phone' ? 'Copied!' : 'Clipboard',
        icon: copiedId === 'phone' ? Check : Phone,
        keepOpen: true,
        run: () => copyValue('phone', portfolio.contact.phone),
      },
      // Project Dossiers
      ...portfolio.missions.items.map((m) => ({
        id: `mission-${m.id}`,
        group: 'Project Dossiers',
        label: `Inspect ${m.title}`,
        hint: m.classification,
        icon: Layers,
        run: () => {
          onClose()
          onOpenMission(m)
        },
      })),
      // Skill Filters
      ...['Java', 'Spring Boot', 'React', 'Docker', 'MySQL', 'JPA'].map((sk) => ({
        id: `skill-${sk}`,
        group: 'Filter by Skill',
        label: `Highlight "${sk}" Experience & Missions`,
        hint: 'Power Grid',
        icon: Code2,
        run: () => {
          onSelectSkill(sk)
          onClose()
          document.getElementById('missions')?.scrollIntoView({ behavior: 'smooth' })
        },
      })),
      // Navigation Sections
      ...portfolio.nav.map((n) => ({
        id: `nav-${n.id}`,
        group: 'Sections',
        label: `Jump to ${n.label}`,
        hint: `#${n.id}`,
        icon: ArrowRight,
        run: () => {
          onClose()
          document.getElementById(n.id)?.scrollIntoView({ behavior: 'smooth' })
        },
      })),
      // External Links
      {
        id: 'ext-github',
        group: 'External Links',
        label: 'Open GitHub Profile',
        hint: 'github.com/parth7830',
        icon: ExternalLink,
        run: () => {
          window.open('https://github.com/parth7830', '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
      {
        id: 'ext-linkedin',
        group: 'External Links',
        label: 'Open LinkedIn Profile',
        hint: 'in/parth-sharma-170189343',
        icon: ExternalLink,
        run: () => {
          window.open(
            'https://www.linkedin.com/in/parth-sharma-170189343/',
            '_blank',
            'noopener,noreferrer'
          )
          onClose()
        },
      },
      {
        id: 'ext-hackerrank',
        group: 'External Links',
        label: 'Verify HackerRank Certificate',
        hint: 'Software Engineer Intern',
        icon: Sparkles,
        run: () => {
          window.open(
            'https://www.hackerrank.com/certificates/148ce5a8380a',
            '_blank',
            'noopener,noreferrer'
          )
          onClose()
        },
      },
      {
        id: 'ext-mailto',
        group: 'External Links',
        label: 'Compose Email',
        hint: portfolio.contact.email,
        icon: Mail,
        run: () => {
          window.location.href = `mailto:${portfolio.contact.email}`
          onClose()
        },
      },
    ]
    return items
  }, [portfolio, copiedId, onClose, onOpenResume, onOpenMission, onSelectSkill])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    )
  }, [actions, query])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => inputRef.current?.focus())

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setQuery('')
        setActiveIndex(0)
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const handleClose = () => {
    setQuery('')
    setActiveIndex(0)
    onClose()
  }

  const safeActiveIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0

  const handleInputKeyDown = (e) => {
    if (!filtered.length) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => (prev + 1) % filtered.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const chosen = filtered[safeActiveIndex]
      if (chosen) {
        if (!chosen.keepOpen) {
          setQuery('')
          setActiveIndex(0)
        }
        chosen.run()
      }
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-[#02050d]/82 px-4 pt-[12vh] backdrop-blur-md"
          onClick={handleClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden border border-sky-400/40 bg-[#071024] shadow-[0_24px_80px_rgba(2,6,23,0.92),0_0_40px_rgba(56,189,248,0.18)] clip-chamfer"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-sky-400/20 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-sky-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActiveIndex(0)
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to section, open resume, inspect project, copy email..."
                aria-label="Search commands"
                className="w-full bg-transparent font-mono text-sm text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close command palette"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-slate-700 text-slate-400 transition hover:border-rose-400 hover:text-rose-300 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[54vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono text-xs text-slate-400">
                  No matching commands for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon
                  const isActive = idx === safeActiveIndex
                  const prevGroup = idx > 0 ? filtered[idx - 1].group : null
                  return (
                    <div key={item.id}>
                      {item.group !== prevGroup && (
                        <div className="px-3 pt-3 pb-1 font-mono text-[10px] tracking-[0.2em] text-amber-400/90 uppercase">
                          {item.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => {
                          if (!item.keepOpen) {
                            setQuery('')
                            setActiveIndex(0)
                          }
                          item.run()
                        }}
                        className={`flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left transition cursor-pointer ${
                          isActive
                            ? 'bg-sky-400/18 text-white border-l-2 border-sky-400'
                            : 'text-slate-300 hover:bg-white/5 border-l-2 border-transparent'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              isActive ? 'text-sky-300' : 'text-slate-400'
                            }`}
                          />
                          <span className="truncate text-sm font-medium">
                            {item.label}
                          </span>
                        </span>
                        <span className="shrink-0 font-mono text-[10px] text-slate-400">
                          {item.hint}
                        </span>
                      </button>
                    </div>
                  )
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sky-400/15 bg-[#040917] px-4 py-2 font-mono text-[10px] text-slate-400">
              <div className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-sky-400" />
                <span>Recruiter Quick-Nav</span>
              </div>
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>ESC Close</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
