import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  ExternalLink,
  Layers,
  Lock,
  BarChart3,
  X,
} from 'lucide-react'
import { CornerBrackets, SectionHeader } from './HudShell'
import { accentMap } from '../utils/accents'
import { GithubIcon } from './BrandIcons'

function MissionCard({
  mission,
  isHighlighted,
  isDimmed,
  activeSkill,
  onOpen,
  index,
}) {
  const prefersReduced = useReducedMotion()
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false })

  const a = accentMap[mission.accent] || accentMap.blue
  const MissionIcon = mission.id === 'upi-offline-mesh' ? Lock : BarChart3

  const handleMove = (e) => {
    if (prefersReduced || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = x / rect.width
    const py = y / rect.height
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 9,
      mx: px * 100,
      my: py * 100,
      active: true,
    })
  }

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false })
  }

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.52, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: prefersReduced
          ? undefined
          : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className={`group relative flex h-full flex-col border bg-[#081229]/90 p-6 sm:p-7 backdrop-blur-sm clip-chamfer transition-[transform,opacity,border-color,box-shadow] duration-200 ease-out will-change-transform ${
        isHighlighted
          ? 'border-sky-400 shadow-[0_0_40px_rgba(56,189,248,0.34)] ring-1 ring-sky-400/50'
          : isDimmed
            ? 'border-slate-700/60 opacity-45 hover:opacity-90'
            : `${a.border} ${a.borderHover} ${a.shadow}`
      }`}
    >
      {/* Interactive radial spotlight */}
      {!prefersReduced && tilt.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70 transition-opacity"
          style={{
            background: `radial-gradient(360px circle at ${tilt.mx}% ${tilt.my}%, rgba(56,189,248,0.14), transparent 60%)`,
          }}
        />
      )}

      {/* Top energy bar */}
      <div
        aria-hidden="true"
        className={`absolute top-0 right-0 left-0 h-[3px] bg-gradient-to-r ${a.bar}`}
      />

      <CornerBrackets color={isHighlighted ? 'sky' : mission.accent} />

      <div className="relative z-10 flex flex-1 flex-col">
        {/* Meta row */}
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase">
              <span className={a.text}>{mission.code}</span>
              <span className="border border-emerald-400/40 bg-emerald-400/10 px-2 py-0.5 text-[10px] text-emerald-300">
                {mission.status}
              </span>
              {isHighlighted && activeSkill && (
                <span className="border border-sky-400/70 bg-sky-400/20 px-2 py-0.5 text-[10px] font-semibold text-sky-200">
                  Skill: {activeSkill}
                </span>
              )}
            </div>
            <h3 className="mt-2 font-display text-3xl font-extrabold tracking-wide text-white uppercase sm:text-4xl">
              {mission.title}
            </h3>
            <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
              {mission.classification}
            </p>
          </div>

          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center border ${a.border} ${a.bgSoft} ${a.text}`}
          >
            <MissionIcon className="h-6 w-6" />
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          {mission.shortDescription}
        </p>

        {/* Capability readout grid */}
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          {mission.capabilities.map((cap) => (
            <div
              key={cap.label}
              className="border border-slate-700/70 bg-[#050b1c]/90 px-3 py-2"
            >
              <div className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                {cap.label}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-slate-100">
                {cap.value}
              </div>
            </div>
          ))}
        </div>

        {/* Tech tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {mission.techBadges.map((tag) => {
            const match =
              activeSkill &&
              tag.toLowerCase().includes(activeSkill.toLowerCase())
            return (
              <span
                key={tag}
                className={`border px-2 py-0.5 font-mono text-[10px] transition ${
                  match
                    ? 'border-sky-300 bg-sky-400/20 text-sky-200 font-semibold'
                    : 'border-slate-700/80 bg-slate-900/70 text-slate-300'
                }`}
              >
                {tag}
              </span>
            )
          })}
        </div>

        {/* Footer actions */}
        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center gap-2.5 border-t border-sky-400/15 pt-5">
            <button
              type="button"
              onClick={(e) => onOpen(mission, e.currentTarget)}
              className="inline-flex flex-1 items-center justify-center gap-2 bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 font-display text-base font-bold tracking-[0.12em] text-white uppercase transition hover:brightness-110 clip-btn cursor-pointer sm:flex-none"
            >
              <Layers className="h-4 w-4" />
              Open Dossier
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <a
              href={mission.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-amber-400/55 bg-amber-400/10 px-3.5 py-2.5 font-mono text-[11px] font-semibold tracking-wider text-amber-300 uppercase transition hover:bg-amber-400/20 clip-btn"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Demo
            </a>

            <a
              href={mission.links.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-slate-600/80 bg-slate-900/80 px-3.5 py-2.5 font-mono text-[11px] font-semibold tracking-wider text-slate-200 uppercase transition hover:border-sky-400 hover:text-sky-300 clip-btn"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              Code
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Missions({
  missions,
  activeSkill,
  onClearSkill,
  onOpenMission,
}) {
  const matchedIds = activeSkill
    ? missions.items
        .filter((m) => m.relatedSkills.includes(activeSkill))
        .map((m) => m.id)
    : []

  return (
    <section
      id="missions"
      className="relative scroll-mt-20 border-b border-sky-400/12 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow={missions.eyebrow}
            title={missions.title}
            subtitle={missions.subtitle}
          />

          {activeSkill && (
            <div className="mb-8 inline-flex flex-wrap items-center gap-2.5 self-start border border-sky-400/50 bg-sky-400/12 px-3.5 py-2 font-mono text-xs text-sky-200 sm:mb-12">
              <span>
                Filter:{' '}
                <strong className="text-white">{activeSkill}</strong> (
                {matchedIds.length} mission{matchedIds.length === 1 ? '' : 's'})
              </span>
              <button
                type="button"
                onClick={onClearSkill}
                className="inline-flex items-center gap-1 border border-sky-400/40 bg-[#050b1c] px-2 py-0.5 text-[10px] uppercase text-sky-200 transition hover:border-rose-400 hover:text-rose-300 cursor-pointer"
              >
                <X className="h-3 w-3" />
                Clear
              </button>
            </div>
          )}
        </div>

        <div className="grid gap-7 lg:grid-cols-2">
          {missions.items.map((mission, idx) => {
            const isHighlighted = Boolean(
              activeSkill && mission.relatedSkills.includes(activeSkill)
            )
            const isDimmed = Boolean(activeSkill && !isHighlighted)
            return (
              <MissionCard
                key={mission.id}
                mission={mission}
                index={idx}
                isHighlighted={isHighlighted}
                isDimmed={isDimmed}
                activeSkill={activeSkill}
                onOpen={onOpenMission}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}
