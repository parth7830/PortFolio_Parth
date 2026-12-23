import { motion } from 'framer-motion'
import {
  Code2,
  Crown,
  ExternalLink,
  ShieldCheck,
  Trophy,
} from 'lucide-react'
import { CornerBrackets, SectionHeader } from './HudShell'
import { accentMap } from '../utils/accents'

const iconMap = {
  crown: Crown,
  code: Code2,
  shield: ShieldCheck,
  trophy: Trophy,
}

export default function Achievements({ achievements }) {
  return (
    <section
      id="honour"
      className="relative scroll-mt-20 border-b border-sky-400/12 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={achievements.eyebrow}
          title={achievements.title}
          subtitle={achievements.subtitle}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.items.map((item, idx) => {
            const Icon = iconMap[item.icon] || Trophy
            const a = accentMap[item.accent] || accentMap.gold
            return (
              <motion.article
                key={item.code}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: idx * 0.08 }}
                className={`group relative flex h-full flex-col border ${a.border} ${a.borderHover} ${a.shadow} bg-[#081229]/85 p-5 sm:p-6 backdrop-blur-sm clip-chamfer-sm transition duration-200 hover:-translate-y-1`}
              >
                <CornerBrackets color={item.accent} />

                <div className="mb-4 flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center border ${a.border} ${a.bgSoft} ${a.text} transition-transform duration-200 group-hover:scale-105`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                    {item.code}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold tracking-wide text-white uppercase leading-tight">
                  {item.title}
                </h3>
                <p className={`mt-1 font-mono text-[11px] uppercase tracking-wider ${a.text}`}>
                  {item.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>

                {item.link && (
                  <div className="mt-auto pt-5">
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 border ${a.border} ${a.bgSoft} px-3 py-2 font-mono text-[11px] font-semibold tracking-wider ${a.text} uppercase transition hover:brightness-125 clip-btn`}
                    >
                      {item.link.label}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
