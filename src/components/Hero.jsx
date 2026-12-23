import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDownRight,
  Cpu,
  FileText,
  Mail,
  Search,
  ShieldCheck,
  Terminal,
} from 'lucide-react'
import { CornerBrackets } from './HudShell'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export default function Hero({
  identity,
  contact,
  meta,
  onOpenResume,
  onOpenCommand,
}) {
  const prefersReduced = useReducedMotion()
  const [parallax, setParallax] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (prefersReduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setParallax({ x: nx * 18, y: ny * 18 })
  }

  const resetParallax = () => setParallax({ x: 0, y: 0 })

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetParallax}
      className="relative overflow-hidden border-b border-sky-400/12 pt-10 pb-16 sm:pt-14 sm:pb-24 lg:min-h-[calc(100vh-4rem)] lg:flex lg:items-center"
    >
      {/* Dramatic command-center lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18)_0%,rgba(225,29,72,0.10)_42%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[360px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.12)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left: Identity File copy */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-5 inline-flex flex-wrap items-center gap-3 border border-sky-400/30 bg-[#081229]/85 px-3.5 py-1.5 backdrop-blur-sm clip-chamfer-sm"
          >
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-sky-300 uppercase">
              {identity.fileCode}
            </span>
            <span className="hidden h-3 w-px bg-sky-400/30 sm:inline-block" />
            <span className="font-mono text-[10px] tracking-[0.16em] text-amber-300 uppercase">
              {meta.statusBadge}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-6xl font-extrabold tracking-tight uppercase leading-[0.88] sm:text-7xl md:text-8xl lg:text-[6.2rem]"
          >
            <span className="block hero-name-gradient">{identity.firstName}</span>
            <span className="block hero-accent-gradient">{identity.lastName}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-5 flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
          >
            <span className="inline-flex items-center gap-2 font-display text-2xl font-bold tracking-wide text-white uppercase sm:text-3xl">
              <Terminal className="h-5 w-5 text-sky-400 shrink-0" />
              {identity.role}
            </span>
            <span className="hidden text-rose-500 sm:inline">◆</span>
            <span className="font-mono text-xs tracking-[0.18em] text-amber-300 uppercase sm:text-sm">
              {identity.institutionLine}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            {identity.tagline}
          </motion.p>

          {/* Verified telemetry pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.26 }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {identity.quickBadges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 border border-slate-700/90 bg-slate-900/75 px-3 py-1 font-mono text-[11px] text-slate-200"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
                {badge}
              </span>
            ))}
          </motion.div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href={identity.primaryCta.href}
              className="group inline-flex items-center gap-2 bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 px-6 py-3.5 font-display text-lg font-bold tracking-[0.14em] text-white uppercase transition duration-200 hover:brightness-110 glow-crimson clip-btn"
            >
              {identity.primaryCta.label}
              <ArrowDownRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 border-2 border-amber-400/75 bg-amber-400/10 px-6 py-3 font-display text-lg font-bold tracking-[0.14em] text-amber-300 uppercase transition duration-200 hover:bg-amber-400/20 hover:border-amber-300 clip-btn cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              {identity.secondaryCta.label}
            </button>

            <button
              type="button"
              onClick={onOpenCommand}
              className="hidden sm:inline-flex items-center gap-2 border border-sky-400/40 bg-[#081229]/85 px-4 py-3 font-mono text-xs text-sky-200 transition hover:border-sky-300 hover:bg-sky-400/12 clip-btn cursor-pointer"
            >
              <Search className="h-3.5 w-3.5 text-sky-400" />
              <span>Quick Jump</span>
              <kbd className="ml-1 border border-sky-400/30 bg-[#040814] px-1.5 py-0.5 text-[10px] text-slate-300">
                Ctrl K
              </kbd>
            </button>
          </motion.div>

          {/* Direct quick links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-5 font-mono text-xs text-slate-400"
          >
            <a
              href="https://github.com/parth7830"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-sky-300"
            >
              <GithubIcon className="h-4 w-4 text-sky-400" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/parth-sharma-170189343/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-amber-300"
            >
              <LinkedinIcon className="h-4 w-4 text-amber-400" />
              LinkedIn
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-rose-300"
            >
              <Mail className="h-4 w-4 text-rose-400" />
              {contact.email}
            </a>
          </motion.div>
        </div>

        {/* Right: Elevated Portrait & Dossier Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:col-span-5"
        >
          <div
            className="relative border border-sky-400/28 bg-[#071026]/86 p-6 sm:p-7 backdrop-blur-md clip-chamfer glow-arc transition-transform duration-200 ease-out"
            style={{
              transform: prefersReduced
                ? undefined
                : `perspective(900px) rotateX(${-parallax.y * 0.25}deg) rotateY(${parallax.x * 0.25}deg)`,
            }}
          >
            <CornerBrackets color="sky" />

            <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-sky-300/90 uppercase">
              <span>Identity File</span>
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Verified Profile
              </span>
            </div>

            {/* Precision HUD Portrait Frame */}
            <div className="relative mx-auto my-2 flex aspect-square max-w-[272px] items-center justify-center">
              {/* Outer segmented ring */}
              <svg
                viewBox="0 0 280 280"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full animate-spin-slow"
              >
                <circle
                  cx="140"
                  cy="140"
                  r="132"
                  fill="none"
                  stroke="rgba(56,189,248,0.22)"
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                />
                <path
                  d="M140 8 A132 132 0 0 1 255 76"
                  fill="none"
                  stroke="#e11d48"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M140 272 A132 132 0 0 1 25 204"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M25 76 A132 132 0 0 1 92 17"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>

              {/* Counter-rotating gold reticle */}
              <svg
                viewBox="0 0 250 250"
                aria-hidden="true"
                className="absolute inset-3.5 h-[calc(100%-28px)] w-[calc(100%-28px)] animate-spin-reverse-slow"
              >
                <circle
                  cx="125"
                  cy="125"
                  r="116"
                  fill="none"
                  stroke="rgba(245,158,11,0.42)"
                  strokeWidth="1.5"
                  strokeDasharray="24 14"
                />
                <circle
                  cx="125"
                  cy="125"
                  r="102"
                  fill="none"
                  stroke="rgba(56,189,248,0.45)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
              </svg>

              {/* Subtle radial glow halo */}
              <div
                aria-hidden="true"
                className="absolute h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.34)_0%,rgba(225,29,72,0.16)_52%,transparent_75%)] animate-pulse-core"
              />

              {/* Circular portrait with subtle scan sweep */}
              <div
                className="relative z-10 h-44 w-44 overflow-hidden rounded-full border-2 border-sky-400/75 bg-[#050b1a] shadow-[0_0_38px_rgba(56,189,248,0.35)] transition-transform duration-200 sm:h-48 sm:w-48"
                style={{
                  transform: prefersReduced
                    ? undefined
                    : `translate3d(${parallax.x * 0.25}px, ${parallax.y * 0.25}px, 0)`,
                }}
              >
                {identity.avatarUrl && (
                  <img
                    src={identity.avatarUrl}
                    alt={`${identity.name} portrait`}
                    className="h-full w-full object-cover object-[center_18%] scale-105 contrast-[1.04] brightness-[1.02]"
                    loading="eager"
                  />
                )}
                {/* Delicate HUD scan line shimmer */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-sky-300/20 to-transparent animate-scan-sweep"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-sky-300/30 bg-[radial-gradient(circle_at_center,transparent_62%,rgba(4,8,20,0.45)_100%)]"
                />
              </div>
            </div>

            {/* Verified dossier stats grid */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-sky-400/18 pt-4">
              {identity.coreStats.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-slate-700/60 bg-[#050b1b]/85 px-3 py-2"
                >
                  <div className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                    {stat.label}
                  </div>
                  <div className="mt-0.5 font-display text-sm font-bold tracking-wide text-slate-100 uppercase sm:text-base">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Recruiter Action Footer */}
            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <a
                href="#lab"
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap border border-sky-400/55 bg-sky-400/12 px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-sky-200 uppercase transition hover:bg-sky-400/22 hover:border-sky-300 clip-btn"
              >
                <Cpu className="h-3.5 w-3.5 text-sky-300" />
                System Lab
              </a>
              <a
                href="#signal"
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap border border-amber-400/55 bg-amber-400/10 px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-amber-200 uppercase transition hover:bg-amber-400/22 hover:border-amber-300 clip-btn"
              >
                <Mail className="h-3.5 w-3.5 text-amber-300" />
                Contact Me
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
