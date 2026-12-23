import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react'
import { CornerBrackets, SectionHeader } from './HudShell'

export default function Experience({ experience, activeSkill }) {
  return (
    <section
      id="training"
      className="relative scroll-mt-20 border-b border-sky-400/12 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={experience.eyebrow}
          title={experience.title}
          subtitle={experience.subtitle}
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Glowing vertical command timeline rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-[2px] bg-gradient-to-b from-sky-400 via-amber-400/70 to-rose-500/40 sm:left-3"
          />

          <div className="space-y-8">
            {experience.items.map((item) => {
              const matchesSkill =
                activeSkill && item.skills.includes(activeSkill)

              return (
                <motion.article
                  key={item.code}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative border bg-[#081229]/85 p-6 sm:p-8 backdrop-blur-sm clip-chamfer transition duration-300 ${
                    matchesSkill
                      ? 'border-sky-400 shadow-[0_0_36px_rgba(56,189,248,0.28)]'
                      : 'border-sky-400/24 hover:border-amber-400/50'
                  }`}
                >
                  {/* Timeline node beacon */}
                  <span
                    aria-hidden="true"
                    className="absolute top-8 -left-[22px] flex h-4 w-4 items-center justify-center sm:-left-[34px]"
                  >
                    <span className="h-3.5 w-3.5 rotate-45 border-2 border-sky-300 bg-[#040814] shadow-[0_0_12px_#38bdf8]" />
                  </span>

                  <CornerBrackets color={matchesSkill ? 'sky' : 'gold'} />

                  <div className="flex flex-col gap-4 border-b border-sky-400/15 pb-5 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="mb-1.5 flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase">
                        <span className="text-amber-400">{item.code}</span>
                        <span className="text-slate-600">//</span>
                        <span className="text-sky-300">{item.team}</span>
                        {matchesSkill && (
                          <span className="border border-sky-400/60 bg-sky-400/15 px-2 py-0.5 text-[10px] text-sky-200">
                            Matches: {activeSkill}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-3xl font-extrabold tracking-wide text-white uppercase sm:text-4xl">
                        {item.role}{' '}
                        <span className="text-rose-400">—</span>{' '}
                        <span className="text-amber-300">{item.company}</span>
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-3 font-mono text-xs text-slate-300 md:flex-col md:items-end md:gap-1.5 shrink-0">
                      <span className="inline-flex items-center gap-1.5 border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-sky-200">
                        <Calendar className="h-3.5 w-3.5 text-sky-400" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-1 text-slate-300">
                        <MapPin className="h-3.5 w-3.5 text-rose-400" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {item.highlights.map((bullet, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-relaxed text-slate-200 sm:text-base"
                      >
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-amber-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-sky-400/12 pt-5">
                    <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                      <Briefcase className="h-3.5 w-3.5 text-sky-400" />
                      Core Focus:
                    </span>
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-slate-700/80 bg-[#050b1c] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
