import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Cpu, Radio, X } from 'lucide-react'
import { CornerBrackets, SectionHeader } from './HudShell'
import { accentMap } from '../utils/accents'

export default function PowerGrid({
  skills,
  missions,
  experience,
  activeSkill,
  onSelectSkill,
  onOpenMission,
}) {
  const matchedMissions = activeSkill
    ? missions.items.filter((m) => m.relatedSkills.includes(activeSkill))
    : []

  const matchedTraining = activeSkill
    ? experience.items.filter((e) => e.skills.includes(activeSkill))
    : []

  const missionCountBySkill = {}
  missions.items.forEach((m) => {
    m.relatedSkills.forEach((sk) => {
      missionCountBySkill[sk] = (missionCountBySkill[sk] || 0) + 1
    })
  })

  return (
    <section
      id="power-grid"
      className="relative scroll-mt-20 border-b border-sky-400/12 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={skills.eyebrow}
          title={skills.title}
          subtitle={skills.subtitle}
        />

        {/* Interactive skill node grid — strictly NO percentage bars */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.groups.map((group, idx) => {
            const a = accentMap[group.accent] || accentMap.blue
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative border border-sky-400/20 bg-[#081229]/82 p-5 sm:p-6 backdrop-blur-sm clip-chamfer-sm"
              >
                <div className="mb-4 flex items-center justify-between border-b border-sky-400/15 pb-3">
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rotate-45 ${a.dot}`} />
                    <h3 className="font-display text-2xl font-bold tracking-wide text-white uppercase">
                      {group.label}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400">
                    {group.code}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const isActive = activeSkill === skill
                    const linkedCount = missionCountBySkill[skill] || 0
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => onSelectSkill(skill)}
                        aria-pressed={isActive}
                        className={`group inline-flex items-center gap-2 border px-3 py-2 font-mono text-xs transition duration-150 clip-btn cursor-pointer ${
                          isActive
                            ? 'border-sky-300 bg-sky-400/22 text-white shadow-[0_0_20px_rgba(56,189,248,0.38)]'
                            : linkedCount > 0
                              ? 'border-sky-400/35 bg-[#050c1f] text-slate-100 hover:border-sky-300 hover:bg-sky-400/12'
                              : 'border-slate-700/80 bg-[#050b1a] text-slate-300 hover:border-amber-400/60 hover:text-amber-200'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full transition ${
                            isActive
                              ? 'bg-sky-300 shadow-[0_0_8px_#38bdf8]'
                              : linkedCount > 0
                                ? 'bg-amber-400'
                                : 'bg-slate-600 group-hover:bg-amber-400'
                          }`}
                        />
                        <span>{skill}</span>
                        {linkedCount > 0 && (
                          <span className="ml-0.5 text-[10px] text-sky-300/90">
                            ({linkedCount})
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Live Power Grid readout panel */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            {activeSkill ? (
              <motion.div
                key={activeSkill}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="relative border border-sky-400/50 bg-[#07122b]/95 p-5 sm:p-6 shadow-[0_0_32px_rgba(56,189,248,0.18)] clip-chamfer-sm"
              >
                <CornerBrackets color="sky" />
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-sky-300 uppercase">
                      <Radio className="h-3.5 w-3.5" />
                      Active Grid Node
                    </div>
                    <h4 className="mt-1 font-display text-3xl font-extrabold tracking-wide text-white uppercase">
                      {activeSkill}
                    </h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectSkill(activeSkill)}
                    className="inline-flex items-center gap-1.5 self-start border border-slate-600 bg-slate-900/90 px-3 py-1.5 font-mono text-[11px] tracking-wider text-slate-200 uppercase transition hover:border-rose-400 hover:text-rose-300 clip-btn cursor-pointer md:self-center"
                  >
                    <X className="h-3.5 w-3.5" />
                    Reset Node
                  </button>
                </div>

                {matchedMissions.length > 0 || matchedTraining.length > 0 ? (
                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-sky-400/18 pt-4">
                    {matchedMissions.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={(e) => onOpenMission(m, e.currentTarget)}
                        className="inline-flex items-center gap-2 border border-sky-400/50 bg-sky-400/12 px-3.5 py-2 font-mono text-xs text-sky-100 transition hover:bg-sky-400/22 clip-btn cursor-pointer"
                      >
                        <span className="text-amber-300">{m.code}:</span>
                        <strong>{m.title}</strong>
                        <ArrowUpRight className="h-3.5 w-3.5 text-sky-300" />
                      </button>
                    ))}
                    {matchedTraining.map((tr) => (
                      <a
                        key={tr.code}
                        href="#training"
                        className="inline-flex items-center gap-2 border border-amber-400/45 bg-amber-400/10 px-3.5 py-2 font-mono text-xs text-amber-200 transition hover:bg-amber-400/20 clip-btn"
                      >
                        <span>Field Training:</span>
                        <strong>{tr.company}</strong>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                    {matchedMissions.length > 0 && (
                      <a
                        href="#missions"
                        className="ml-auto font-mono text-[11px] tracking-wider text-sky-300 uppercase underline-offset-4 hover:underline"
                      >
                        Jump to highlighted missions →
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="mt-3 border-t border-sky-400/15 pt-3 text-sm text-slate-300">
                    Part of Parth’s core toolkit — not directly tagged to one of the two listed mission dossiers yet.
                  </p>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-wrap items-center gap-3 border border-slate-800 bg-[#060d20]/80 px-4 py-3 font-mono text-xs text-slate-400"
              >
                <span className="inline-flex h-2 w-2 rounded-full bg-amber-400" />
                <span>
                  Click any skill node above to highlight related missions. Nodes marked with a gold dot & count link directly to mission dossiers.
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Additional CS fundamentals from attached resume */}
        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-sky-400/12 pt-6">
          <span className="mr-2 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] text-slate-400 uppercase">
            <Cpu className="h-3.5 w-3.5 text-amber-400" />
            CS Fundamentals &amp; Supporting Stack:
          </span>
          {skills.fundamentals.map((item) => (
            <span
              key={item}
              className="border border-slate-800 bg-[#050b1b] px-2.5 py-1 font-mono text-[11px] text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
