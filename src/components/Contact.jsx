import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  Phone,
  Radio,
} from 'lucide-react'
import { BrandEmblem, CornerBrackets, SectionHeader } from './HudShell'
import { accentMap } from '../utils/accents'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

const iconMap = {
  email: Mail,
  github: GithubIcon,
  linkedin: LinkedinIcon,
}

export default function Contact({ contact, meta }) {
  const [copiedKey, setCopiedKey] = useState(null)

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = text
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 2200)
  }

  return (
    <>
      <section
        id="signal"
        className="relative scroll-mt-20 py-20 sm:py-24"
      >
        {/* Subtle bottom command glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-[radial-gradient(ellipse_at_bottom,rgba(225,29,72,0.14)_0%,rgba(56,189,248,0.08)_40%,transparent_72%)]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={contact.eyebrow}
            title={contact.title}
            subtitle={contact.subtitle}
            align="center"
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-4xl border border-sky-400/25 bg-[#081229]/88 p-6 sm:p-9 backdrop-blur-md clip-chamfer glow-arc relative"
          >
            <CornerBrackets color="gold" />

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-sky-400/15 pb-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-emerald-300 uppercase">
                <Radio className="h-4 w-4 text-emerald-400" />
                <span>Comms Channels Open</span>
              </div>
              <div className="font-mono text-[11px] text-slate-400 uppercase tracking-widest">
                {contact.location}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {contact.links.map((link) => {
                const Icon = iconMap[link.id] || Mail
                const a = accentMap[link.accent] || accentMap.blue
                const isCopied = copiedKey === link.id

                return (
                  <div
                    key={link.id}
                    className={`flex flex-col border ${a.border} ${a.borderHover} ${a.shadow} bg-[#050b1c]/90 p-5 transition duration-200 clip-chamfer-sm`}
                  >
                    <div
                      className={`mb-3 flex h-11 w-11 items-center justify-center border ${a.border} ${a.bgSoft} ${a.text}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                      {link.label}
                    </div>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="mt-1 break-all text-sm font-semibold text-white transition hover:text-sky-300"
                    >
                      {link.value}
                    </a>

                    <div className="mt-auto flex items-center gap-2 pt-4">
                      <a
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        className={`inline-flex flex-1 items-center justify-center gap-1.5 border ${a.border} ${a.bgSoft} px-3 py-2 font-mono text-[10px] font-semibold tracking-wider ${a.text} uppercase transition hover:brightness-125 clip-btn`}
                      >
                        {link.external ? 'Open' : 'Transmit'}
                        {link.external && <ExternalLink className="h-3 w-3" />}
                      </a>

                      {link.copyable && (
                        <button
                          type="button"
                          onClick={() => handleCopy(link.id, link.value)}
                          aria-label="Copy email address"
                          className="inline-flex items-center justify-center gap-1 border border-slate-600/80 bg-slate-900/90 px-3 py-2 font-mono text-[10px] font-semibold tracking-wider text-slate-200 uppercase transition hover:border-sky-400 hover:text-sky-300 clip-btn cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-400" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copy
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Direct phone relay row (verified from attached resume) */}
            {contact.phone && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-sky-400/15 pt-4 font-mono text-xs">
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 text-slate-300 transition hover:text-amber-300"
                >
                  <Phone className="h-3.5 w-3.5 text-amber-400" />
                  <span>{contact.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', contact.phone)}
                  className="inline-flex items-center gap-1.5 border border-slate-700 bg-slate-900/80 px-2.5 py-1 text-[10px] uppercase tracking-wider text-slate-300 transition hover:border-amber-400 hover:text-amber-300 cursor-pointer"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      Copied Number
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy Phone
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-sky-400/15 bg-[#030611]/95 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <BrandEmblem className="h-8 w-8" monogram={meta.monogram} />
            <div className="font-mono text-xs tracking-[0.16em] text-slate-400 uppercase">
              Parth Sharma <span className="text-sky-400">//</span> Command Portfolio
            </div>
          </div>

          <div className="flex items-center gap-5 font-mono text-[11px] tracking-widest text-slate-400 uppercase">
            <a href="#home" className="transition hover:text-sky-300">
              Back to Top ↑
            </a>
            <span className="hidden text-slate-700 sm:inline">|</span>
            <span className="hidden text-slate-500 sm:inline">
              React · Vite · Tailwind · Framer Motion
            </span>
          </div>
        </div>
      </footer>
    </>
  )
}
