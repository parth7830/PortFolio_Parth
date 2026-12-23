import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { portfolio } from './data/portfolio'
import BootSequence from './components/BootSequence'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Missions from './components/Missions'
import EngineeringLab from './components/EngineeringLab'
import MissionModal from './components/MissionModal'
import PowerGrid from './components/PowerGrid'
import Education from './components/Education'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import ResumeModal from './components/ResumeModal'
import CommandPalette from './components/CommandPalette'

const BOOT_KEY = 'ps_command_boot_seen'

export default function App() {
  // Open straight onto the Home/Hero page for instant recruiter load (no blocking splash screen)
  const [showBoot, setShowBoot] = useState(false)
  const [activeSkill, setActiveSkill] = useState(null)
  const [selectedMission, setSelectedMission] = useState(null)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const lastTriggerRef = useRef(null)

  const handleBootComplete = useCallback(() => {
    setShowBoot(false)
    try {
      window.sessionStorage.setItem(BOOT_KEY, '1')
    } catch {
      // ignore storage errors
    }
  }, [])

  const handleSelectSkill = useCallback((skill) => {
    setActiveSkill((prev) => (prev === skill ? null : skill))
  }, [])

  const handleOpenMission = useCallback((mission, triggerEl) => {
    lastTriggerRef.current = triggerEl || document.activeElement
    setSelectedMission(mission)
  }, [])

  const handleCloseMission = useCallback(() => {
    setSelectedMission(null)
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus?.()
    })
  }, [])

  const handleOpenResume = useCallback(() => {
    lastTriggerRef.current = document.activeElement
    setResumeOpen(true)
  }, [])

  const handleCloseResume = useCallback(() => {
    setResumeOpen(false)
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus?.()
    })
  }, [])

  const handleOpenCommand = useCallback(() => {
    lastTriggerRef.current = document.activeElement
    setCommandOpen(true)
  }, [])

  const handleCloseCommand = useCallback(() => {
    setCommandOpen(false)
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus?.()
    })
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (showBoot) return
        setCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [showBoot])

  useEffect(() => {
    document.title = `${portfolio.identity.name} — ${portfolio.identity.role}`
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#040814] text-slate-100">
        {/* Skip to content link for keyboard users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:border focus:border-sky-300 focus:bg-[#07122b] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-white focus:uppercase"
        >
          Skip to main content
        </a>

        {/* Global subtle HUD command-center canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 hud-grid-bg opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 hex-overlay opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_12%_18%,rgba(225,29,72,0.09)_0%,transparent_42%),radial-gradient(circle_at_88%_12%,rgba(56,189,248,0.11)_0%,transparent_40%),radial-gradient(circle_at_50%_92%,rgba(245,158,11,0.07)_0%,transparent_45%)]"
        />

        <BootSequence
          active={showBoot}
          lines={portfolio.meta.bootLines}
          monogram={portfolio.meta.monogram}
          onComplete={handleBootComplete}
        />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar
            navItems={portfolio.nav}
            monogram={portfolio.meta.monogram}
            onOpenResume={handleOpenResume}
            onOpenCommand={handleOpenCommand}
          />

          <main id="main-content" className="flex-1">
            <Hero
              identity={portfolio.identity}
              contact={portfolio.contact}
              meta={portfolio.meta}
              onOpenResume={handleOpenResume}
              onOpenCommand={handleOpenCommand}
            />
            <About about={portfolio.about} />
            <Experience
              experience={portfolio.experience}
              activeSkill={activeSkill}
            />
            <Missions
              missions={portfolio.missions}
              activeSkill={activeSkill}
              onClearSkill={() => setActiveSkill(null)}
              onOpenMission={handleOpenMission}
            />
            <EngineeringLab />
            <PowerGrid
              skills={portfolio.skills}
              missions={portfolio.missions}
              experience={portfolio.experience}
              activeSkill={activeSkill}
              onSelectSkill={handleSelectSkill}
              onOpenMission={handleOpenMission}
            />
            <Education education={portfolio.education} />
            <Achievements achievements={portfolio.achievements} />
            <Contact contact={portfolio.contact} meta={portfolio.meta} />
          </main>
        </div>

        <MissionModal
          mission={selectedMission}
          onClose={handleCloseMission}
        />

        <ResumeModal
          open={resumeOpen}
          portfolio={portfolio}
          onClose={handleCloseResume}
        />

        <CommandPalette
          open={commandOpen}
          portfolio={portfolio}
          onClose={handleCloseCommand}
          onOpenResume={handleOpenResume}
          onOpenMission={handleOpenMission}
          onSelectSkill={handleSelectSkill}
        />
      </div>
    </MotionConfig>
  )
}
