import { motion } from 'framer-motion'
import { Cpu, Lock, Zap } from 'lucide-react'
import { CornerBrackets, SectionHeader } from './HudShell'
import { accentMap } from '../utils/accents'

const iconList = [Cpu, Lock, Zap]

export default function About({ about }) {
  return (
    <section
      id="origin"
      className="relative scroll-mt-20 border-b border-sky-400/12 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={about.eyebrow}
          title={about.title}
          subtitle={about.subtitle}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Primary Origin narrative dossier */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="relative border border-sky-400/22 bg-[#081229]/80 p-6 sm:p-8 backdrop-blur-sm clip-chamfer lg:col-span-7"
          >
            <CornerBrackets color="crimson" />

            <div className="mb-4 flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-rose-400 uppercase">
              <span className="h-2 w-2 bg-rose-500" />
              Briefing Summary
            </div>

            <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
              {about.summary}
            </p>

            {/* Key metrics strip */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-sky-400/15 pt-6 sm:grid-cols-3">
              {about.metrics.map((m) => {
                const a = accentMap[m.accent] || accentMap.blue
                return (
                  <div
                    key={m.label}
                    className={`border ${a.border} ${a.bgSoft} px-4 py-3 clip-chamfer-sm`}
                  >
                    <div className={`font-display text-3xl font-extrabold tracking-wide ${a.text}`}>
                      {m.value}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] tracking-[0.12em] text-slate-300 uppercase">
                      {m.label}
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          {/* Tactical pillar stack */}
          <div className="grid gap-4 lg:col-span-5">
            {about.pillars.map((pillar, idx) => {
              const Icon = iconList[idx % iconList.length]
              const a = accentMap[pillar.accent] || accentMap.blue
              return (
                <motion.div
                  key={pillar.code}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.48, delay: idx * 0.08 }}
                  className={`group relative border ${a.border} ${a.borderHover} ${a.shadow} bg-[#071026]/85 p-5 transition duration-200 clip-chamfer-sm`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center border ${a.border} ${a.bgSoft} ${a.text}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                        {pillar.code}
                      </div>
                      <h3 className="mt-0.5 font-display text-xl font-bold tracking-wide text-white uppercase">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
