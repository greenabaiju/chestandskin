import { AnimatePresence } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import ControlsPopover from '../components/ControlsPopover'
import GlassInfoCard from '../components/GlassInfoCard'
import HomeSections from '../components/HomeSections'
import Navbar from '../components/Navbar'
import ParticleStage from '../components/ParticleStage'
import SteppedNotch from '../components/SteppedNotch'
import VideoPreviewCard from '../components/VideoPreviewCard'

function evaluateTimeline(scrollNorm) {
  const s = Math.max(0, Math.min(1, scrollNorm))
  let morph

  if (s <= 0.28) {
    morph = 0
  } else if (s < 0.68) {
    morph = (s - 0.28) / 0.4
  } else {
    morph = 1
  }

  let visibleScene = null
  if (morph < 0.16) visibleScene = 0
  else if (morph > 0.84) visibleScene = 1

  const activeScene = morph < 0.5 ? 0 : 1
  return { morph, visibleScene, activeScene }
}

const SCENE_SCROLL_TARGETS = [0.0, 0.92]
const ORGAN_PILLS = [
  { id: 0, label: 'Chest & Lungs' },
  { id: 1, label: 'Skin & Allergy' },
]

export default function HomePage({ onOpenBooking, onOpenStory, modalOpen }) {
  const heroRunwayRef = useRef(null)
  const morphProgressRef = useRef(0)
  const tourRafRef = useRef(0)

  const [visibleScene, setVisibleScene] = useState(0)
  const [activeScene, setActiveScene] = useState(0)
  const [hasScrolled, setHasScrolled] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const [controlsOpen, setControlsOpen] = useState(false)
  const [isTouring, setIsTouring] = useState(false)

  const getHeroScrollSpan = useCallback(() => {
    const el = heroRunwayRef.current
    if (!el) return Math.max(1, window.innerHeight * 1.2)
    return Math.max(1, el.offsetHeight - window.innerHeight)
  }, [])

  const syncScrollState = useCallback(() => {
    const heroSpan = getHeroScrollSpan()
    const y = window.scrollY
    const norm = Math.max(0, Math.min(1, y / heroSpan))
    const { morph, visibleScene: nextVisible, activeScene: nextActive } = evaluateTimeline(norm)

    morphProgressRef.current = morph
    setVisibleScene((prev) => (prev === nextVisible ? prev : nextVisible))
    setActiveScene((prev) => (prev === nextActive ? prev : nextActive))

    // Show floating pill navbar as soon as the hero navbar scrolls past top edge (~96px)
    const isBelowHero = y > heroSpan + 96
    setPastHero((prev) => (prev === isBelowHero ? prev : isBelowHero))
    if (isBelowHero) setControlsOpen(false)
    setHasScrolled((prev) => (prev === (y > 40) ? prev : y > 40))
  }, [getHeroScrollSpan])

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        syncScrollState()
        ticking = false
      })
    }

    const initRaf = requestAnimationFrame(syncScrollState)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(initRaf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [syncScrollState])

  const stopTour = useCallback(() => {
    if (tourRafRef.current) {
      cancelAnimationFrame(tourRafRef.current)
      tourRafRef.current = 0
    }
    setIsTouring(false)
  }, [])

  useEffect(() => {
    const cancelOnInput = () => {
      if (tourRafRef.current) stopTour()
    }
    window.addEventListener('wheel', cancelOnInput, { passive: true })
    window.addEventListener('touchstart', cancelOnInput, { passive: true })
    return () => {
      window.removeEventListener('wheel', cancelOnInput)
      window.removeEventListener('touchstart', cancelOnInput)
    }
  }, [stopTour])

  const scrollToScene = useCallback(
    (sceneIndex) => {
      stopTour()
      const idx = Math.max(0, Math.min(SCENE_SCROLL_TARGETS.length - 1, sceneIndex))
      const heroSpan = getHeroScrollSpan()
      const targetY = SCENE_SCROLL_TARGETS[idx] * heroSpan
      window.scrollTo({ top: targetY, behavior: 'smooth' })
    },
    [getHeroScrollSpan, stopTour]
  )

  useEffect(() => {
    const onKeyDown = (e) => {
      if (modalOpen) return
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.key === '1') scrollToScene(0)
      else if (e.key === '2') scrollToScene(1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [modalOpen, scrollToScene])

  const toggleTour = useCallback(() => {
    if (isTouring) {
      stopTour()
      return
    }
    setControlsOpen(false)
    setIsTouring(true)

    const heroSpan = getHeroScrollSpan()
    const startingY = window.scrollY > heroSpan * 0.85 ? 0 : window.scrollY
    if (startingY === 0) window.scrollTo(0, 0)

    const totalDuration = 6500 * (1 - startingY / heroSpan)
    const startTime = performance.now()

    const step = (now) => {
      const elapsed = now - startTime
      const t = Math.min(1, elapsed / Math.max(1000, totalDuration))
      const y = startingY + (heroSpan - startingY) * t
      window.scrollTo(0, y)
      syncScrollState()

      if (t < 1) {
        tourRafRef.current = requestAnimationFrame(step)
      } else {
        tourRafRef.current = 0
        setIsTouring(false)
      }
    }
    tourRafRef.current = requestAnimationFrame(step)
  }, [getHeroScrollSpan, isTouring, stopTour, syncScrollState])

  return (
    <div className="relative w-full bg-white">
      {/* Floating compact pill navbar once scrolled past the 3D Hero */}
      <AnimatePresence>
        {pastHero && (
          <Navbar
            key="floating-nav"
            mode="floating"
            onSelectScene={scrollToScene}
            onOpenBooking={onOpenBooking}
          />
        )}
      </AnimatePresence>

      {/* =====================================================================
          FAST 220vh STICKY 3D CRIMSON HERO (2-Organ Lungs -> Heart Morph)
      ===================================================================== */}
      <section ref={heroRunwayRef} className="relative h-[220vh] w-full bg-white">
        <div className="sticky top-0 h-dvh w-full bg-white p-2 sm:p-3 md:p-4">
          <main className="cardia-stage-bg relative h-full w-full overflow-hidden rounded-[22px] shadow-[0_20px_56px_-28px_rgba(23,16,18,0.2)] md:rounded-[26px]">
            <Navbar
              mode="hero"
              onSelectScene={scrollToScene}
              onOpenBooking={onOpenBooking}
              onToggleControls={() => setControlsOpen((v) => !v)}
              controlsOpen={controlsOpen}
            />

            <ControlsPopover
              isOpen={controlsOpen}
              activeScene={activeScene}
              isTouring={isTouring}
              onClose={() => setControlsOpen(false)}
              onSelectScene={(idx) => {
                setControlsOpen(false)
                scrollToScene(idx)
              }}
              onToggleTour={toggleTour}
            />

            <ParticleStage progressRef={morphProgressRef} />

            {/* Minimal vertical 2-scene quick-jump rail */}
            <div
              className="pointer-events-auto absolute top-1/2 right-3.5 z-20 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-full border border-white/75 bg-white/55 px-1.5 py-2.5 shadow-xs backdrop-blur-sm md:flex"
              aria-label="3D clinic showcase views"
            >
              {ORGAN_PILLS.map((organ) => {
                const isActive = activeScene === organ.id
                return (
                  <button
                    key={organ.id}
                    type="button"
                    title={`View ${organ.label}`}
                    aria-label={`View ${organ.label}`}
                    onClick={() => scrollToScene(organ.id)}
                    className={`rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'h-6 w-1.5 bg-[#991B2E]'
                        : 'h-1.5 w-1.5 bg-[#76686D]/45 hover:bg-[#991B2E]/75'
                    }`}
                  />
                )
              })}
            </div>

            {!hasScrolled && visibleScene === 0 && (
              <a
                href="#clinic-intro"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#clinic-intro')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="pointer-events-auto absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/80 bg-white/75 px-3.5 py-1.5 text-[11px] font-medium text-[#4A3F43] shadow-xs backdrop-blur-sm transition-colors hover:text-[#991B2E] 2xl:inline-flex"
              >
                <span>Scroll to explore clinic</span>
                <span aria-hidden="true">↓</span>
              </a>
            )}

            <div className="pointer-events-none absolute inset-0 z-20">
              <AnimatePresence mode="wait">
                {visibleScene === 0 && (
                  <div key="scene-chest" className="relative h-full w-full">
                    <VideoPreviewCard
                      imageSrc="/images/cardia-lungs-preview.jpg"
                      imageAlt="Patient breathing calmly during chest and allergy consultation"
                      captionLine1="Breathe easy at"
                      captionLine2="Dr. Babu's Clinic"
                      align="left"
                      onPlay={() =>
                        onOpenStory({
                          title: "Dr. Babu's Chest & Pulmonary Care",
                          imageSrc: '/images/cardia-lungs-preview.jpg',
                          description:
                            'Dedicated evaluation for asthma, chronic cough, COPD, sinusitis, and respiratory allergies—with in-clinic Spirometry (PFT) and personalized long-term breathing plans.',
                        })
                      }
                      className="absolute top-[80px] left-4 sm:left-5 md:top-[96px] md:left-8 lg:top-[104px] lg:left-10"
                    />

                    <SteppedNotch
                      side="left"
                      badge="Chest & Pulmonology"
                      sublabel="Speciality Clinic"
                      titleLine1="Every breath,"
                      titleLine2="seen clearly."
                      ctaLabel="Appointment Enquiry"
                      onCtaClick={() => onOpenBooking('Chest & Pulmonology Consultation')}
                    />

                    <GlassInfoCard
                      title={
                        <>
                          Dr. Babu&apos;s Chest &amp;
                          <br />
                          Skin Allergy Clinic
                        </>
                      }
                      body="Specialized respiratory, dermatology, and allergy diagnostics under one roof. Accurate lung testing and root-cause allergy care for children, adults, and seniors."
                      className="absolute right-8 bottom-7 hidden lg:block lg:right-10 lg:bottom-8"
                    />
                  </div>
                )}

                {visibleScene === 1 && (
                  <div key="scene-skin" className="relative h-full w-full">
                    <GlassInfoCard
                      title={
                        <>
                          Chest, skin &amp; allergy,
                          <br />
                          treated together
                        </>
                      }
                      body="Asthma, allergic rhinitis, eczema, and hives often share the same underlying triggers. We diagnose airway and skin allergies side by side for lasting relief."
                      className="absolute top-[104px] left-10 hidden lg:block"
                      delay={0.08}
                    />

                    <VideoPreviewCard
                      imageSrc="/images/cardia-heart-preview.jpg"
                      imageAlt="Calm patient experiencing allergy and skin relief"
                      captionLine1="Allergy & skin relief at"
                      captionLine2="Dr. Babu's Clinic"
                      align="right"
                      onPlay={() =>
                        onOpenStory({
                          title: "Dr. Babu's Skin & Allergy Care",
                          imageSrc: '/images/cardia-heart-preview.jpg',
                          description:
                            'Evidence-based treatment for eczema, chronic hives (urticaria), allergic rashes, acne, and allergy prick/patch testing—focused on finding and calming the true root trigger.',
                        })
                      }
                      className="absolute top-[80px] right-4 sm:right-5 md:top-[96px] md:right-8 lg:top-[104px] lg:right-10"
                    />

                    <SteppedNotch
                      side="right"
                      badge="Skin & Allergy Care"
                      sublabel="Dermatology & Allergy"
                      titleLine1="Clear skin,"
                      titleLine2="steady breath."
                      ctaLabel="Appointment Enquiry"
                      onCtaClick={() => onOpenBooking('Skin & Allergy Consultation')}
                    />
                  </div>
                )}
              </AnimatePresence>
            </div>
          </main>
        </div>
      </section>

      <HomeSections onSelectScene={scrollToScene} onOpenBooking={onOpenBooking} />
    </div>
  )
}
