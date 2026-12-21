import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { MODES, type Mode } from '@/data/demo-context'
import { TRANSITION } from '@/lib/motion-config'
import { useReducedMotion } from '@/lib/use-reduced-motion'
import { useWebGLSupport } from '@/lib/use-webgl'
import type { RoomId } from '@/lib/scene-config'
import { ModeSelector } from './ModeSelector'
import { ContextPanel } from './ContextPanel'
import { ContextInspector } from './ContextInspector'
import { SoftwarePanel } from './SoftwarePanel'
import { SceneFallback } from './SceneFallback'

const LivingSpace = lazy(() => import('@/components/scene/LivingSpace'))

const STEPS = MODES.length + 1 // hero + three stages

interface StepCopy {
  kicker: string
  title: string
  body: string
}

const STEP_COPY: Record<Mode, StepCopy> = {
  physical: {
    kicker: '01 — PHYSICAL',
    title: 'The physical world',
    body: 'People move. Devices operate. Rooms change. Most software cannot see any of it.',
  },
  observations: {
    kicker: '01 — SENSE',
    title: 'Your world, connected.',
    body: 'Room1 radar, watch, necklace and your apps send observations to Edge Brain.',
  },
  understanding: {
    kicker: '03 — UNDERSTANDING',
    title: 'Understanding',
    body: 'Thoth models transform sensor observations into meaningful physical state.',
  },
  context: {
    kicker: '02 — UNDERSTAND',
    title: 'A continuous memory.',
    body: 'Edge Brain combines observations into a timeline and working context for Thoth.',
  },
  software: {
    kicker: '03 — ACT',
    title: 'One assistant, everywhere.',
    body: 'Speak to Thoth or delegate tasks from the desktop, phone, Chrome or Hub.',
  },
}

function useIsMobile() {
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 900px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)')
    const onChange = () => setMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return mobile
}

export function LivingSpaceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [step, setStep] = useState(0) // 0 = hero, 1..3 = modes
  const [selectedRoom, setSelectedRoom] = useState<RoomId | null>(null)
  const reducedMotion = useReducedMotion()
  const isMobile = useIsMobile()
  const webgl = useWebGLSupport()

  const mode: Mode = step === 0 ? 'physical' : MODES[step - 1]

  /* Scroll → step. Desktop only; mobile uses the selector directly. */
  useEffect(() => {
    if (isMobile) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = sectionRef.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const scrollable = el.offsetHeight - window.innerHeight
        const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, scrollable)))
        setStep(Math.min(STEPS - 1, Math.floor(progress * STEPS)))
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [isMobile])

  /* Selector → scroll (desktop) or state (mobile). Same state either way. */
  const handleModeChange = useCallback(
    (m: Mode) => {
      const targetStep = MODES.indexOf(m) + 1
      if (targetStep === 0) return
      if (isMobile) {
        setStep(targetStep)
        return
      }
      const el = sectionRef.current
      if (!el) return
      const scrollable = el.offsetHeight - window.innerHeight
      const top = el.getBoundingClientRect().top + window.scrollY
      window.scrollTo({
        top: top + (targetStep / STEPS) * scrollable + 2,
        behavior: reducedMotion ? 'auto' : 'smooth',
      })
    },
    [isMobile, reducedMotion],
  )

  const copy = step === 0 ? null : STEP_COPY[mode]
  const showContext = mode === 'context' || mode === 'software'

  return (
    <section
      ref={sectionRef}
      className="living-section"
      style={{ height: isMobile ? 'auto' : `${STEPS * 100}vh` }}
      aria-label="Illustrative scene: how Thothcraft connects your devices"
    >
      <div className="living-sticky">
        {/* Scene layer */}
        <div className="scene-layer">
          {webgl ? (
            <Suspense fallback={<SceneFallback />}>
              <LivingSpace
                mode={mode}
                isMobile={isMobile}
                reducedMotion={reducedMotion}
                selectedRoom={selectedRoom}
                onSelectRoom={(r) => setSelectedRoom((cur) => (cur === r ? null : r))}
              />
            </Suspense>
          ) : (
            <SceneFallback />
          )}
          {/* scene fade for context/software modes */}
          <div className={`scene-veil ${showContext ? 'is-on' : ''}`} aria-hidden="true" />
          <p className="visually-hidden">
            A small open-plan interior with an office, a living area, and a bedroom.
            Room1, Edge Brain, wearables and apps connect observations to context and actions. This is a conceptual demonstration, not live sensor data.
          </p>
        </div>

        {/* Copy layer */}
        <div className="copy-layer">
          <AnimatePresence mode="wait">
            {step === 0 ? (
              <motion.div
                key="hero"
                className="hero-copy-block"
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={TRANSITION.panel}
              >
                <h1>Your computer, everywhere.</h1>
                <p className="hero-sub">
                  Thothcraft connects your devices to Thoth, your persistent AI assistant on Edge Brain.
                </p>
                <p className="hero-sequence" aria-label="Sense, understand, act">
                  <span>Sense</span><i aria-hidden="true">→</i>
                  <span>Understand</span><i aria-hidden="true">→</i>
                  <span>Act</span>
                </p>
                <div className="hero-ctas">
                  <button className="btn btn-primary" onClick={() => handleModeChange('observations')}>
                    Explore person1
                  </button>
                  <a className="btn btn-ghost" href="https://hub.thothcraft.com/auth">Sign in</a>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={mode}
                className="step-copy-block"
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={TRANSITION.panel}
              >
                <p className="kicker">{copy!.kicker}</p>
                <h2>{copy!.title}</h2>
                <p>{copy!.body}</p>
                <p className="kicker">Illustrative demo</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Context + software overlays */}
        <AnimatePresence>
          {mode === 'context' && (
            <motion.div
              key="context-panel"
              className="overlay-slot"
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={TRANSITION.panel}
            >
              <ContextPanel />
            </motion.div>
          )}
          {mode === 'software' && (
            <motion.div
              key="software-panel"
              className="overlay-slot"
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={TRANSITION.panel}
            >
              <ContextPanel />
              <SoftwarePanel />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Room inspector */}
        <AnimatePresence>
          {selectedRoom && (
            <motion.div
              key="inspector"
              className="inspector-slot"
              initial={reducedMotion ? false : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={TRANSITION.panel}
            >
              <ContextInspector room={selectedRoom} onClose={() => setSelectedRoom(null)} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Persistent mode control */}
        <div className="mode-slot">
          <ModeSelector mode={mode} onChange={handleModeChange} />
        </div>
      </div>
    </section>
  )
}
