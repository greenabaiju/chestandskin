import { AnimatePresence, motion } from 'framer-motion'
import { Activity, HeartPulse, Pause, Play, Wind } from 'lucide-react'
import { useEffect, useRef } from 'react'

const SCENES = [
  { id: 0, label: 'Chest & Lungs', organ: '3D Lungs', icon: Wind },
  { id: 1, label: 'Skin & Allergy', organ: '3D Heart', icon: HeartPulse },
]

export default function ControlsPopover({
  isOpen,
  activeScene,
  isTouring,
  onSelectScene,
  onToggleTour,
  onClose,
}) {
  const popoverRef = useRef(null)

  useEffect(() => {
    if (!isOpen || !onClose) return
    const handleOutside = (e) => {
      if (e.target?.closest?.('[data-controls-trigger="true"]')) return
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        onClose()
      }
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('mousedown', handleOutside)
    window.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      window.removeEventListener('keydown', handleEsc)
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={popoverRef}
          initial={{ opacity: 0, y: -8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="cardia-glass pointer-events-auto absolute top-[72px] right-5 z-30 w-[244px] rounded-[16px] p-3.5 shadow-[0_18px_40px_-14px_rgba(120,14,36,0.22)] md:top-[76px] md:right-8 lg:right-10"
        >
          <div className="mb-2.5 flex items-center justify-between px-1">
            <span className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#4A3F43]">
              <Activity className="h-3 w-3 text-[#991B2E]" />
              3D Clinic Views
            </span>
            <span className="text-[10.5px] text-[#6C5E63]">Scroll or click</span>
          </div>

          <div className="space-y-1">
            {SCENES.map((scene) => {
              const Icon = scene.icon
              const active = activeScene === scene.id
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => onSelectScene(scene.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-white font-medium text-[#171012] shadow-xs ring-1 ring-[#991B2E]/15'
                      : 'text-[#4A3F43] hover:bg-white/70'
                  }`}
                >
                  <span className="flex items-center gap-2 text-[12.5px]">
                    <Icon
                      className={`h-3.5 w-3.5 ${
                        active ? 'text-[#991B2E]' : 'text-[#6C5E63]'
                      }`}
                    />
                    {scene.label}
                  </span>
                  <span className="text-[10.5px] text-[#6C5E63]">{scene.organ}</span>
                </button>
              )
            })}
          </div>

          <div className="my-2.5 h-px bg-[#991B2E]/10" />

          <button
            type="button"
            onClick={onToggleTour}
            className="cardia-cta-btn flex w-full items-center justify-center gap-2 rounded-full py-2 text-[11.5px] font-medium text-white cursor-pointer"
          >
            {isTouring ? (
              <>
                <Pause className="h-3 w-3 fill-current" />
                <span>Pause 3D tour</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3 fill-current" />
                <span>Play 3D tour</span>
              </>
            )}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
