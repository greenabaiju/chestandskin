import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Menu, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { CLINIC_PROFILE } from '../data/clinicData'

const TOP_NAV_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Allergy Testing', to: '/allergy-testing' },
  { label: 'Advice', to: '/articles' },
  { label: 'Contact & Map', to: '/contact' },
]

const MEGA_COLUMNS = [
  {
    heading: 'Chest & Pulmonology',
    links: [
      { label: 'Asthma, COPD & Respiratory Care', to: '/services/chest-pulmonology' },
      { label: 'Computerized Spirometry (PFT)', to: '/allergy-testing#spirometry' },
      { label: 'Urgent Flare-Up Care', to: '/contact#urgent-care' },
    ],
  },
  {
    heading: 'Skin & Dermatology',
    links: [
      { label: 'Clinical Skin & Hair Dermatology', to: '/services/skin-dermatology' },
      { label: 'Eczema & Chronic Hives Care', to: '/services/skin-dermatology' },
      { label: 'Contact Patch Testing', to: '/allergy-testing#patch-testing' },
    ],
  },
  {
    heading: 'Allergy & Patient Center',
    links: [
      { label: 'Allergy Testing & Immunotherapy', to: '/services/allergy-immunology' },
      { label: '40+ Allergen Panel Explorer', to: '/allergy-testing' },
      { label: 'All Clinic Services Directory', to: '/services' },
      { label: 'Patient Advice & Guides', to: '/articles' },
      { label: 'First Visit Prep & FAQ', to: '/#new-patients' },
    ],
  },
]

const MOBILE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Dr. Babu & Clinic', to: '/about' },
  { label: 'All Services Directory', to: '/services' },
  { label: 'Chest & Pulmonology', to: '/services/chest-pulmonology' },
  { label: 'Skin & Dermatology', to: '/services/skin-dermatology' },
  { label: 'Allergy & Immunology', to: '/services/allergy-immunology' },
  { label: 'Allergy Testing & PFT Lab', to: '/allergy-testing' },
  { label: 'Patient Advice Guides', to: '/articles' },
  { label: 'Contact, Hours & Map', to: '/contact' },
]

/**
 * Multi-page Router Navbar supporting 3 presentation modes:
 * - mode="hero"     : overlaid cleanly inside the rounded 3D Hero stage on `/`
 * - mode="floating" : pill bar floating over content once scrolled past the Home hero
 * - mode="sticky"   : full-width crisp white sticky header on all inner clinic pages
 */
export default function Navbar({
  onSelectScene,
  onOpenBooking,
  onToggleControls,
  controlsOpen = false,
  mode = 'sticky',
}) {
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef(null)
  const location = useLocation()

  const isServicesRoute = location.pathname.startsWith('/services')

  useEffect(() => {
    if (!megaOpen && !mobileOpen) return
    const onOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMegaOpen(false)
        setMobileOpen(false)
      }
    }
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', onOutside)
    window.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('mousedown', onOutside)
      window.removeEventListener('keydown', onEsc)
    }
  }, [megaOpen, mobileOpen])

  const closeMenus = () => {
    setMegaOpen(false)
    setMobileOpen(false)
  }

  const wrapperClass =
    mode === 'floating'
      ? 'fixed inset-x-0 top-3 z-40 mx-auto w-[min(94vw,1160px)]'
      : mode === 'sticky'
        ? 'sticky top-0 z-40 w-full border-b border-[#EAE2E4] bg-white/96 backdrop-blur-md'
        : 'pointer-events-auto relative z-40'

  const headerClass =
    mode === 'floating'
      ? 'flex items-center justify-between rounded-full border border-[#E8DFE2] bg-white/96 px-5 py-2 shadow-[0_12px_34px_-16px_rgba(23,16,18,0.16)] backdrop-blur-md'
      : mode === 'sticky'
        ? 'mx-auto flex max-w-[1240px] items-center justify-between px-5 py-3.5 sm:px-8'
        : 'flex items-center justify-between px-5 pt-4 md:px-8 md:pt-5 lg:px-10 lg:pt-6'

  const isSolidCta = mode !== 'hero'

  const WrapperTag = mode === 'floating' ? motion.div : 'div'
  const wrapperMotionProps =
    mode === 'floating'
      ? {
          initial: { opacity: 0, y: -14 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -14 },
          transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
        }
      : {}

  return (
    <WrapperTag
      ref={navRef}
      onMouseLeave={() => setMegaOpen(false)}
      className={wrapperClass}
      {...wrapperMotionProps}
    >
      <header className={headerClass}>
        {/* Left: Clinic Wordmark + Multi-Page Navigation */}
        <div className="flex items-center gap-8 lg:gap-12">
          <Link
            to="/"
            onClick={() => {
              closeMenus()
              if (location.pathname === '/' && onSelectScene) onSelectScene(0)
            }}
            className="flex flex-col text-left transition-opacity hover:opacity-80"
          >
            <span className="flex items-baseline text-[17px] font-semibold leading-none tracking-[-0.03em] text-[#171012] md:text-[18.5px]">
              <span>{CLINIC_PROFILE.shortName}</span>
              <sup className="ml-[2px] -top-[0.38em] text-[11px] font-bold text-[#991B2E]">+</sup>
            </span>
            <span className="mt-0.5 hidden text-[10px] font-medium tracking-[0.025em] text-[#6C5E63] sm:block">
              Chest &amp; Skin Allergy Speciality Clinic
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex lg:gap-7" aria-label="Primary">
            <NavLink
              to="/"
              end
              onClick={closeMenus}
              className={({ isActive }) =>
                `relative py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                  isActive ? 'text-[#991B2E]' : 'text-[#4A3F43] hover:text-[#171012]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>Home</span>
                  {isActive && (
                    <span className="absolute right-0 bottom-0 left-0 mx-auto h-[3px] w-[3px] rounded-full bg-[#991B2E]" />
                  )}
                </>
              )}
            </NavLink>

            {/* Services Mega-Menu Trigger */}
            <button
              type="button"
              onMouseEnter={() => setMegaOpen(true)}
              onClick={() => setMegaOpen((v) => !v)}
              aria-expanded={megaOpen}
              className={`relative inline-flex items-center gap-1 py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors cursor-pointer ${
                megaOpen || isServicesRoute
                  ? 'text-[#991B2E]'
                  : 'text-[#4A3F43] hover:text-[#171012]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  megaOpen ? 'rotate-180 text-[#991B2E]' : ''
                }`}
              />
              {isServicesRoute && (
                <span className="absolute right-0 bottom-0 left-0 mx-auto h-[3px] w-[3px] rounded-full bg-[#991B2E]" />
              )}
            </button>

            {TOP_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeMenus}
                className={({ isActive }) =>
                  `relative py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                    isActive ? 'text-[#991B2E]' : 'text-[#4A3F43] hover:text-[#171012]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute right-0 bottom-0 left-0 mx-auto h-[3px] w-[3px] rounded-full bg-[#991B2E]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Right: Primary Appointment Enquiry Pill + Optional 3D Controls + Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              closeMenus()
              onOpenBooking('Appointment Enquiry')
            }}
            className={`group flex items-center gap-2.5 rounded-full py-1.5 pr-1.5 pl-4 text-[12px] font-semibold tracking-[-0.01em] transition-all active:scale-[0.98] md:pl-5 md:text-[13px] cursor-pointer ${
              isSolidCta
                ? 'cardia-cta-btn text-white'
                : 'bg-white text-[#171012] shadow-[0_6px_18px_-8px_rgba(23,16,18,0.18)] ring-1 ring-[#171012]/8 hover:text-[#991B2E]'
            }`}
          >
            <span className="hidden sm:inline">Appointment Enquiry</span>
            <span className="sm:hidden">Enquire</span>
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                isSolidCta ? 'bg-white text-[#8F1528]' : 'bg-[#991B2E] text-white'
              }`}
            >
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-250 group-hover:-rotate-45" />
            </span>
          </button>

          {mode === 'hero' && onToggleControls && (
            <button
              type="button"
              data-controls-trigger="true"
              onClick={onToggleControls}
              aria-label="Open 3D clinic showcase controls"
              aria-expanded={controlsOpen}
              className={`hidden h-10 w-10 items-center justify-center rounded-full shadow-[0_6px_18px_-8px_rgba(23,16,18,0.18)] transition-all md:flex cursor-pointer ${
                controlsOpen
                  ? 'bg-[#991B2E] text-white'
                  : 'bg-white text-[#171012] ring-1 ring-[#171012]/8 hover:text-[#991B2E]'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" strokeWidth={1.9} />
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#171012] shadow-xs ring-1 ring-[#171012]/10 transition-colors hover:text-[#991B2E] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </header>

      {/* Desktop Architectural Mega-Menu Card */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.99 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 z-50 mt-2 hidden w-[min(92vw,1000px)] -translate-x-1/2 overflow-hidden rounded-[22px] border border-[#E8DFE2] bg-white p-6 shadow-[0_24px_60px_-24px_rgba(23,16,18,0.22)] md:block"
          >
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="grid grid-cols-3 gap-6 lg:col-span-8">
                {MEGA_COLUMNS.map((col) => (
                  <div key={col.heading}>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#991B2E]">
                      {col.heading}
                    </div>
                    <ul className="mt-3.5 space-y-2.5">
                      {col.links.map((lnk) => (
                        <li key={lnk.label}>
                          <Link
                            to={lnk.to}
                            onClick={closeMenus}
                            className="block py-0.5 text-[13.5px] font-medium text-[#2A2023] transition-colors hover:text-[#991B2E]"
                          >
                            {lnk.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="flex flex-col justify-between rounded-[16px] bg-[#22060C] p-5 text-white lg:col-span-4">
                <div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#E6A5B0]">
                    In-House Diagnostics
                  </span>
                  <h4 className="mt-2.5 text-[17px] font-semibold leading-[1.25] tracking-[-0.02em]">
                    40+ Allergen Panel &amp; Spirometry (PFT)
                  </h4>
                  <p className="mt-2 text-[12.5px] leading-[1.55] text-white/75">
                    Explore every allergen we screen and how to prepare for day-one testing.
                  </p>
                </div>

                <Link
                  to="/allergy-testing"
                  onClick={closeMenus}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-[12.5px] font-semibold text-[#171012] transition-colors hover:bg-[#F7F1F3]"
                >
                  <span>Explore Testing Lab</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#991B2E]" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Clean Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="mx-3 mt-2 max-h-[calc(100dvh-96px)] overflow-y-auto rounded-[22px] border border-[#E8DFE2] bg-white p-5 shadow-[0_24px_60px_-20px_rgba(23,16,18,0.28)] md:hidden"
          >
            <div className="grid grid-cols-1 divide-y divide-[#F2ECEE]">
              {MOBILE_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={closeMenus}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center justify-between text-[14.5px] font-medium transition-colors ${
                      isActive ? 'text-[#991B2E]' : 'text-[#171012] hover:text-[#991B2E]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#991B2E]" />
                </NavLink>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                closeMenus()
                onOpenBooking('Appointment Enquiry')
              }}
              className="cardia-cta-btn mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full py-3 text-[13.5px] font-semibold text-white cursor-pointer"
            >
              <span>Book Appointment Enquiry</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </WrapperTag>
  )
}
