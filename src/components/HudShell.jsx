import { motion } from 'framer-motion'

export function BrandEmblem({ className = 'h-9 w-9', monogram = 'PS' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <polygon
        points="32,4 56,17.8 56,46.2 32,60 8,46.2 8,17.8"
        fill="#081229"
        stroke="url(#emblem-crimson-gold)"
        strokeWidth="2.5"
      />
      <polygon
        points="32,11 49.5,21 49.5,43 32,53 14.5,43 14.5,21"
        stroke="#f59e0b"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      <circle
        cx="32"
        cy="32"
        r="14.5"
        stroke="#38bdf8"
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <text
        x="32"
        y="37.5"
        textAnchor="middle"
        fill="#f8fafc"
        fontFamily="Barlow Condensed, sans-serif"
        fontWeight="800"
        fontSize="18"
        letterSpacing="1"
      >
        {monogram}
      </text>
      <defs>
        <linearGradient id="emblem-crimson-gold" x1="8" y1="4" x2="56" y2="60">
          <stop offset="0%" stopColor="#e11d48" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function CornerBrackets({ color = 'sky' }) {
  const borderClass =
    color === 'crimson'
      ? 'border-rose-500/75'
      : color === 'gold'
        ? 'border-amber-400/75'
        : 'border-sky-400/70'

  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 ${borderClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 right-0 h-3.5 w-3.5 border-t-2 border-r-2 ${borderClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2 ${borderClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 right-0 h-3.5 w-3.5 border-b-2 border-r-2 ${borderClass}`}
      />
    </>
  )
}

export function SectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 md:mb-12 ${align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}
    >
      <div
        className={`mb-2.5 flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-amber-400 uppercase ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="inline-block h-[2px] w-7 bg-gradient-to-r from-rose-500 to-amber-400" />
        <span>{eyebrow}</span>
        <span className="inline-block h-1.5 w-1.5 rotate-45 bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
      </div>
      <h2 className="font-display text-4xl font-extrabold tracking-wide text-white uppercase sm:text-5xl md:text-6xl leading-[0.98]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
