import { motion } from 'framer-motion'
import { Award, GraduationCap, MapPin } from 'lucide-react'
import { CornerBrackets, SectionHeader } from './HudShell'
import { accentMap } from '../utils/accents'

export default function Education({ education }) {
  return (
    <section
      id="education"
      className="relative scroll-mt-20 border-b border-sky-400/12 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={education.eyebrow}
          title={education.title}
          subtitle={education.subtitle}
        />

        <div className="grid gap-6 md:grid-cols-2">
          {education.items.map((edu, idx) => {
            const a = accentMap[edu.accent] || accentMap.blue
            return (
              <motion.article
                key={edu.code}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative flex flex-col border ${a.border} ${a.borderHover} ${a.shadow} bg-[#081229]/85 p-6 sm:p-7 backdrop-blur-sm clip-chamfer transition duration-200`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute top-0 right-0 left-0 h-[3px] bg-gradient-to-r ${a.bar}`}
                />
                <CornerBrackets color={edu.accent} />

                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase">
                    <GraduationCap className={`h-4 w-4 ${a.text}`} />
                    <span className={a.text}>{edu.code}</span>
                    <span className="text-slate-600">//</span>
                    <span className="text-slate-300">{edu.period}</span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 border ${a.border} ${a.bgSoft} px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${a.text} uppercase`}
                  >
                    {edu.accent === 'gold' && <Award className="h-3 w-3" />}
                    {edu.badge}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold tracking-wide text-white uppercase sm:text-3xl leading-tight">
                  {edu.institution}
                </h3>

                <p className="mt-2 text-base font-medium text-slate-200">
                  {edu.degree}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-rose-400" />
                    {edu.location}
                  </span>
                  <span>{edu.detailLine}</span>
                </div>

                <div className="mt-auto pt-6">
                  <div className="flex items-baseline justify-between border-t border-sky-400/15 pt-4">
                    <span className="font-mono text-xs tracking-[0.2em] text-slate-400 uppercase">
                      {edu.scoreLabel}
                    </span>
                    <span className={`font-display text-3xl font-extrabold tracking-wide ${a.text}`}>
                      {edu.scoreValue}
                    </span>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
