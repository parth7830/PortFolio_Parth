import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Database,
  GitBranch,
  KeyRound,
  Lock,
  Play,
  RotateCcw,
  Server,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { CornerBrackets, SectionHeader } from './HudShell'

const LAB_TABS = [
  { id: 'mesh', label: 'UPI Mesh Simulator', icon: Lock, badge: 'CRYPTO & RACE' },
  { id: 'grader', label: 'Repo Grade Rubric', icon: BarChart3, badge: 'REST + GRAPHQL' },
  { id: 'architecture', label: 'Spring Boot Trace', icon: Server, badge: 'HCL INTERNSHIP' },
]

function makePseudoHash(input) {
  let h1 = 0xdeadbeef ^ input.length
  let h2 = 0x41c6ce57 ^ input.length
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  const part = (n) => (n >>> 0).toString(16).padStart(8, '0')
  return `${part(h1)}${part(h2)}${part(h1 ^ h2)}${part(h1 + h2)}`
}

function MeshSimulator() {
  const [amount, setAmount] = useState('450')
  const [step, setStep] = useState(0) // 0=idle, 1=encrypted, 2=gossip, 3=race, 4=settled
  const [bridges, setBridges] = useState([
    { id: 'Bridge-1', state: 'standby' },
    { id: 'Bridge-2', state: 'standby' },
    { id: 'Bridge-3', state: 'standby' },
  ])
  const [running, setRunning] = useState(false)

  const packetHash = useMemo(
    () => makePseudoHash(`TXN:${amount}:OFFLINE_MESH_DEMO`),
    [amount]
  )

  const reset = () => {
    setStep(0)
    setRunning(false)
    setBridges([
      { id: 'Bridge-1', state: 'standby' },
      { id: 'Bridge-2', state: 'standby' },
      { id: 'Bridge-3', state: 'standby' },
    ])
  }

  const runSimulation = () => {
    if (running) return
    reset()
    setRunning(true)
    setStep(1)

    setTimeout(() => setStep(2), 450)
    setTimeout(() => {
      setStep(3)
      setBridges([
        { id: 'Bridge-1', state: 'uploading' },
        { id: 'Bridge-2', state: 'uploading' },
        { id: 'Bridge-3', state: 'uploading' },
      ])
    }, 1050)

    setTimeout(() => {
      // Simulate ConcurrentHashMap.putIfAbsent(hash, settlementId): exactly one winner
      setBridges([
        { id: 'Bridge-1', state: 'winner' },
        { id: 'Bridge-2', state: 'duplicate' },
        { id: 'Bridge-3', state: 'duplicate' },
      ])
      setStep(4)
      setRunning(false)
    }, 1750)
  }

  const nodes = [
    { label: 'Sender Phone', sub: 'Offline Pay', active: step >= 1, icon: Smartphone },
    { label: 'Relay Node A', sub: 'Encrypted Hop', active: step >= 2, icon: Lock },
    { label: 'Relay Node B', sub: 'TTL Decrement', active: step >= 2, icon: Activity },
    { label: 'Settlement Ledger', sub: 'putIfAbsent()', active: step >= 4, icon: Database },
  ]

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 border-b border-sky-400/15 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-rose-400 uppercase">
            Conceptual Flow Simulation · UPI Offline Mesh
          </p>
          <p className="mt-1 text-sm text-slate-300">
            Demonstrates hybrid RSA-2048 (OAEP) + AES-256-GCM envelope wrapping and atomic duplicate-settlement rejection across 3 concurrent bridges.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <label className="flex items-center gap-1.5 border border-slate-700 bg-[#050b1c] px-2.5 py-1.5 font-mono text-xs text-slate-300">
            <span>INR</span>
            <input
              type="number"
              min="1"
              max="10000"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value || '100')
                if (step === 4) reset()
              }}
              disabled={running}
              aria-label="Simulated payment amount"
              className="w-16 bg-transparent text-white font-semibold focus:outline-none"
            />
          </label>
          <button
            type="button"
            onClick={runSimulation}
            disabled={running}
            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-rose-600 to-amber-500 px-4 py-2 font-mono text-xs font-semibold tracking-wider text-white uppercase transition hover:brightness-110 disabled:opacity-60 clip-btn cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" />
            {running ? 'Running...' : 'Simulate 3-Bridge Race'}
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset simulation"
            className="inline-flex h-9 w-9 items-center justify-center border border-slate-700 bg-slate-900/80 text-slate-300 transition hover:border-sky-400 hover:text-sky-300 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Mesh Hop Pipeline */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node, i) => {
          const Icon = node.icon
          return (
            <div
              key={node.label}
              className={`relative border p-4 transition-all duration-300 clip-chamfer-sm ${
                node.active
                  ? 'border-sky-400/80 bg-sky-400/12 shadow-[0_0_24px_rgba(56,189,248,0.18)]'
                  : 'border-slate-700/70 bg-[#050b1b]/85'
              }`}
            >
              <div className="flex items-center justify-between">
                <Icon
                  className={`h-5 w-5 ${
                    node.active ? 'text-sky-300' : 'text-slate-500'
                  }`}
                />
                <span className="font-mono text-[10px] text-slate-400">
                  HOP 0{i + 1}
                </span>
              </div>
              <div className="mt-3 font-display text-lg font-bold tracking-wide text-white uppercase">
                {node.label}
              </div>
              <div className="font-mono text-[11px] text-slate-400">
                {node.sub}
              </div>
            </div>
          )
        })}
      </div>

      {/* Envelope & Concurrent Bridge Race */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="border border-slate-700/75 bg-[#040917] p-4 font-mono text-[11px] leading-relaxed">
          <div className="mb-2 flex items-center gap-2 text-amber-300 uppercase tracking-wider">
            <KeyRound className="h-3.5 w-3.5" />
            Simulated Packet Envelope
          </div>
          <div className="space-y-1 text-slate-300 break-all">
            <div>
              <span className="text-sky-400">packetHash (SHA-256):</span>{' '}
              <span className="text-slate-100">{packetHash}</span>
            </div>
            <div>
              <span className="text-sky-400">keyWrap:</span> RSA-2048 (OAEP)
            </div>
            <div>
              <span className="text-sky-400">cipher:</span> AES-256-GCM{' '}
              <span className="text-emerald-400">
                {step >= 1 ? '[CIPHERTEXT SEALED]' : '[READY]'}
              </span>
            </div>
            <div>
              <span className="text-sky-400">relayVisibility:</span>{' '}
              <span className="text-rose-300">
                Intermediaries cannot read payload or tamper undetected
              </span>
            </div>
          </div>
        </div>

        <div className="border border-slate-700/75 bg-[#040917] p-4">
          <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider">
            <span className="text-sky-300">Concurrent Bridge Delivery</span>
            <span className="text-slate-400">Atomic Dedup</span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {bridges.map((b) => (
              <div
                key={b.id}
                className={`border px-3 py-2.5 text-center transition-all duration-300 ${
                  b.state === 'winner'
                    ? 'border-emerald-400 bg-emerald-500/15 text-emerald-200'
                    : b.state === 'duplicate'
                      ? 'border-rose-500/70 bg-rose-500/12 text-rose-200'
                      : b.state === 'uploading'
                        ? 'border-amber-400/70 bg-amber-400/12 text-amber-200'
                        : 'border-slate-700 bg-slate-900/70 text-slate-400'
                }`}
              >
                <div className="font-mono text-[11px] font-semibold">
                  {b.id}
                </div>
                <div className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] uppercase">
                  {b.state === 'winner' && (
                    <>
                      <ShieldCheck className="h-3 w-3 text-emerald-400" />
                      Settled
                    </>
                  )}
                  {b.state === 'duplicate' && (
                    <>
                      <ShieldAlert className="h-3 w-3 text-rose-400" />
                      Rejected
                    </>
                  )}
                  {b.state === 'uploading' && 'Racing...'}
                  {b.state === 'standby' && 'Standby'}
                </div>
              </div>
            ))}
          </div>
          {step === 4 && (
            <p className="mt-3 font-mono text-[11px] text-emerald-300">
              Result: 1 settlement committed, 2 duplicate bridge uploads rejected cleanly.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

function RepoGraderDemo() {
  const [signals, setSignals] = useState({
    stars: 72,
    forks: 55,
    recency: 88,
    license: 100,
    description: 90,
    activity: 80,
  })
  const [apiMode, setApiMode] = useState('graphql')

  const score = useMemo(() => {
    const weighted =
      signals.stars * 0.22 +
      signals.forks * 0.14 +
      signals.recency * 0.22 +
      signals.license * 0.12 +
      signals.description * 0.12 +
      signals.activity * 0.18
    return Math.round(weighted)
  }, [signals])

  const gradeInfo = useMemo(() => {
    if (score >= 88) return { grade: 'A', color: 'text-emerald-400 border-emerald-400/60 bg-emerald-500/12' }
    if (score >= 74) return { grade: 'B', color: 'text-sky-300 border-sky-400/60 bg-sky-400/12' }
    if (score >= 58) return { grade: 'C', color: 'text-amber-300 border-amber-400/60 bg-amber-400/12' }
    if (score >= 42) return { grade: 'D', color: 'text-orange-300 border-orange-400/60 bg-orange-400/12' }
    return { grade: 'F', color: 'text-rose-400 border-rose-500/60 bg-rose-500/12' }
  }, [score])

  const sliders = [
    { key: 'stars', label: 'Stars' },
    { key: 'forks', label: 'Forks' },
    { key: 'recency', label: 'Recency' },
    { key: 'license', label: 'License' },
    { key: 'description', label: 'Description' },
    { key: 'activity', label: 'Activity' },
  ]

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 border-b border-sky-400/15 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-sky-400 uppercase">
            Interactive Rubric Illustration · GitHub Profile Analyzer
          </p>
          <p className="mt-1 text-sm text-slate-300">
            Adjust the 6 scoring signals used in the analyzer to preview the A–F repository grade calculation and inspect the GraphQL → REST fallback path.
          </p>
        </div>

        {/* Grade Badge */}
        <div
          className={`inline-flex shrink-0 items-center gap-3 border px-4 py-2 clip-chamfer-sm ${gradeInfo.color}`}
        >
          <span className="font-mono text-[10px] uppercase tracking-widest opacity-85">
            Grade
          </span>
          <span className="font-display text-4xl font-extrabold leading-none">
            {gradeInfo.grade}
          </span>
          <span className="font-mono text-xs">{score}/100</span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
          {sliders.map((s) => (
            <label
              key={s.key}
              className="border border-slate-700/70 bg-[#050b1c] px-3.5 py-2.5"
            >
              <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                <span className="text-slate-200 uppercase">{s.label}</span>
                <span className="text-sky-300">{signals[s.key]}</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={signals[s.key]}
                onChange={(e) =>
                  setSignals((prev) => ({
                    ...prev,
                    [s.key]: Number(e.target.value),
                  }))
                }
                className="w-full accent-sky-400 cursor-pointer"
              />
            </label>
          ))}
        </div>

        <div className="border border-slate-700/75 bg-[#040917] p-4 lg:col-span-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
              API Resilience Path
            </span>
            <div className="flex border border-slate-700 bg-slate-900">
              <button
                type="button"
                onClick={() => setApiMode('graphql')}
                className={`px-2.5 py-1 font-mono text-[10px] uppercase cursor-pointer ${
                  apiMode === 'graphql'
                    ? 'bg-sky-400/20 text-sky-200'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                GraphQL
              </button>
              <button
                type="button"
                onClick={() => setApiMode('rest')}
                className={`px-2.5 py-1 font-mono text-[10px] uppercase cursor-pointer ${
                  apiMode === 'rest'
                    ? 'bg-amber-400/20 text-amber-200'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                REST Fallback
              </button>
            </div>
          </div>

          <div className="space-y-2.5 font-mono text-xs text-slate-300">
            {apiMode === 'graphql' ? (
              <>
                <div className="border-l-2 border-sky-400 bg-sky-400/8 p-3">
                  <div className="text-sky-300 font-semibold">
                    Primary: GitHub GraphQL API
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                    Fetches contribution calendar data and structured profile statistics through Spring WebClient.
                  </p>
                </div>
                <div className="border-l-2 border-slate-700 bg-slate-900/60 p-3">
                  <div className="text-slate-200 font-semibold">
                    Paginated Repository Fetch
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                    REST API fetches up to 300 repositories for weighted A–F scoring and language breakdowns.
                  </p>
                </div>
              </>
            ) : (
              <div className="border-l-2 border-amber-400 bg-amber-400/10 p-3">
                <div className="text-amber-300 font-semibold">
                  Fallback: GitHub REST Events API
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-200">
                  When GraphQL contribution data is unavailable or unauthenticated, the backend automatically falls back to REST events so the heatmap remains populated.
                </p>
              </div>
            )}
          </div>
          <p className="mt-3 font-mono text-[10px] text-slate-500">
            * Weights shown above are an interactive illustration of the scoring factors listed in the project dossier.
          </p>
        </div>
      </div>
    </div>
  )
}

function SpringTraceDemo() {
  const layers = [
    {
      id: 'controller',
      name: 'Controller Layer',
      role: 'REST Endpoints & Validation',
      color: 'text-sky-300 border-sky-400/60 bg-sky-400/12',
      details: [
        'Exposes CRUD REST endpoints for the internal employee data-management portal.',
        'Parses incoming JSON payloads and returns structured HTTP status codes.',
        'Keeps routing and request handling decoupled from business logic.',
      ],
    },
    {
      id: 'service',
      name: 'Service Layer',
      role: 'Business Logic',
      color: 'text-amber-300 border-amber-400/60 bg-amber-400/12',
      details: [
        'Coordinates employee data operations and domain rules across modules.',
        'Separates reusable logic for clearer peer code reviews and testing.',
        'Orchestrates repository calls cleanly without leaking SQL into controllers.',
      ],
    },
    {
      id: 'repository',
      name: 'Repository Layer',
      role: 'Spring Data JPA',
      color: 'text-rose-300 border-rose-500/60 bg-rose-500/12',
      details: [
        'Maps entities and executes parameterized CRUD queries against MySQL.',
        'Supports targeted query optimization identified on high-traffic endpoints.',
      ],
    },
    {
      id: 'mysql',
      name: 'MySQL + Indexes',
      role: 'Query Optimization',
      color: 'text-emerald-300 border-emerald-400/60 bg-emerald-500/12',
      details: [
        'Diagnosed slow queries on high-traffic employee data endpoints.',
        'Added targeted MySQL indexes to cut lookup latency and avoid full table scans.',
      ],
    },
  ]

  const [selectedId, setSelectedId] = useState('controller')
  const selected = layers.find((l) => l.id === selectedId) || layers[0]

  return (
    <div className="space-y-5">
      <div className="border-b border-sky-400/15 pb-4">
        <p className="font-mono text-[10px] tracking-[0.2em] text-amber-400 uppercase">
          Layered Architecture Walkthrough · HCL Infosystems Internship
        </p>
        <p className="mt-1 text-sm text-slate-300">
          Select any tier below to inspect the controller–service–repository pattern and MySQL indexing work used in the internal employee data portal.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {layers.map((layer, idx) => {
          const active = layer.id === selectedId
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => setSelectedId(layer.id)}
              className={`relative border p-4 text-left transition-all cursor-pointer clip-chamfer-sm ${
                active
                  ? layer.color
                  : 'border-slate-700/75 bg-[#050b1c] text-slate-300 hover:border-slate-500'
              }`}
            >
              <div className="mb-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider opacity-80">
                <span>Layer 0{idx + 1}</span>
                {idx < layers.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 hidden lg:inline" />
                )}
              </div>
              <div className="font-display text-xl font-bold uppercase text-white">
                {layer.name}
              </div>
              <div className="mt-0.5 font-mono text-[11px]">{layer.role}</div>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="border border-sky-400/25 bg-[#040917] p-5"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-display text-2xl font-extrabold uppercase text-white">
              {selected.name} — {selected.role}
            </h4>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-slate-400">
              <GitBranch className="h-3.5 w-3.5 text-sky-400" />
              Reviewed via Git Peer PRs
            </span>
          </div>
          <ul className="space-y-2.5">
            {selected.details.map((d, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-slate-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default function EngineeringLab() {
  const [activeTab, setActiveTab] = useState('mesh')

  return (
    <section
      id="lab"
      className="relative scroll-mt-20 border-b border-sky-400/12 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="INTERACTIVE SYSTEM LAB"
          title="Architecture Lab"
          subtitle="Hands-on visual demos of the encryption, concurrency, API resilience, and backend layering behind Parth's projects."
        />

        {/* Tab Selector */}
        <div
          role="tablist"
          aria-label="Architecture Lab demos"
          className="mb-5 flex flex-wrap gap-2.5"
        >
          {LAB_TABS.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 border px-4 py-2.5 transition cursor-pointer clip-btn ${
                  isActive
                    ? 'border-sky-400 bg-sky-400/16 text-white shadow-[0_0_24px_rgba(56,189,248,0.24)]'
                    : 'border-slate-700/80 bg-[#071024]/85 text-slate-300 hover:border-amber-400/60 hover:text-white'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-sky-300' : 'text-slate-400'}`} />
                <span className="font-display text-base font-bold tracking-wide uppercase">
                  {tab.label}
                </span>
                <span className="hidden border border-white/10 bg-black/25 px-1.5 py-0.5 font-mono text-[9px] text-amber-300 sm:inline">
                  {tab.badge}
                </span>
              </button>
            )
          })}
        </div>

        {/* Active Demo Panel */}
        <div className="relative border border-sky-400/25 bg-[#081229]/88 p-5 sm:p-7 backdrop-blur-md clip-chamfer">
          <CornerBrackets color={activeTab === 'mesh' ? 'crimson' : activeTab === 'grader' ? 'sky' : 'gold'} />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeTab === 'mesh' && <MeshSimulator />}
              {activeTab === 'grader' && <RepoGraderDemo />}
              {activeTab === 'architecture' && <SpringTraceDemo />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
