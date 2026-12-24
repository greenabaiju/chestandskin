import { ArrowRight, ArrowUp, CheckCircle2, Mail } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CLINIC_PROFILE } from '../data/clinicData'

/**
 * Shared Executive Deep-Crimson Architectural Footer rendered across all pages.
 * Includes Dentavia's glass-bordered `Book your visit` quick-enquiry pill bar
 * on non-contact pages, circular Back-to-Top control, and architectural watermark.
 */
export default function SiteFooter({ onOpenBooking }) {
  const location = useLocation()
  const showQuickBar = location.pathname !== '/contact'

  const [quickQuery, setQuickQuery] = useState('')
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterSaved, setNewsletterSaved] = useState(false)

  const handleNewsletter = (e) => {
    e.preventDefault()
    if (newsletterEmail.trim()) {
      setNewsletterSaved(true)
      setNewsletterEmail('')
    }
  }

  return (
    <footer className="relative overflow-hidden bg-[#22060C] text-white">
      {/* Dentavia Glass-Pill Quick-Booking Bar (automatically hidden on /contact) */}
      {showQuickBar && (
        <div className="border-b border-white/10">
          <div className="mx-auto max-w-[820px] px-5 pt-18 pb-14 text-center sm:px-8">
            <h2 className="text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.035em] text-white">
              Book your{' '}
              <span className="font-editorial italic font-normal text-[#F1BAC4]">visit</span>
            </h2>
            <p className="mx-auto mt-3 max-w-[490px] text-[14.5px] leading-[1.6] text-white/74">
              Type a symptom, allergy panel, or lung test to start an immediate appointment enquiry
              with Dr. Babu&apos;s clinic desk.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                onOpenBooking(quickQuery.trim() || 'Quick Visit Appointment Enquiry')
                setQuickQuery('')
              }}
              className="mx-auto mt-7 flex max-w-[540px] items-center rounded-full border border-white/25 bg-white/8 p-1.5 backdrop-blur-md transition-colors focus-within:border-white/55"
            >
              <label htmlFor="footer-quick-visit" className="sr-only">
                Enter symptom or test to book
              </label>
              <input
                id="footer-quick-visit"
                name="quickQuery"
                type="text"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder="Asthma, eczema, skin prick test, Spirometry..."
                className="w-full bg-transparent px-5 py-2.5 text-[13.5px] text-white placeholder:text-white/55 focus:outline-none"
              />
              <button
                type="submit"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[12.5px] font-semibold text-[#171012] transition-colors hover:bg-[#F7F1F3] cursor-pointer"
              >
                <span>Book Visit</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#991B2E] transition-transform duration-250 group-hover:-rotate-45" />
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-[1240px] px-5 pt-14 pb-8 sm:px-8">
        <div className="grid gap-10 border-b border-white/12 pb-12 lg:grid-cols-12">
          {/* Clinic Brand & Quick Enquiry */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-baseline text-[21px] font-semibold tracking-[-0.03em] text-white transition-opacity hover:opacity-90"
            >
              <span>{CLINIC_PROFILE.shortName}</span>
              <sup className="ml-[2px] -top-[0.38em] text-[12px] font-bold text-[#E6A5B0]">+</sup>
            </Link>
            <p className="mt-2.5 max-w-[310px] text-[13.5px] leading-[1.65] text-white/72">
              {CLINIC_PROFILE.fullName} — unified Pulmonary Medicine, Clinical Dermatology, and
              Allergy Diagnostics.
            </p>
            <p className="mt-2 text-[12px] text-white/55">{CLINIC_PROFILE.hoursSummary}</p>

            <button
              type="button"
              onClick={() => onOpenBooking('Appointment Enquiry')}
              className="group mt-6 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-5 text-[12.5px] font-semibold text-[#171012] transition-colors hover:bg-[#F7F1F3] cursor-pointer"
            >
              <span>Appointment Enquiry</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#991B2E] text-white">
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-250 group-hover:-rotate-45" />
              </span>
            </button>
          </div>

          {/* Structured Multi-Page Navigation */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <h4 className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#E6A5B0]">
                Clinical Pages
              </h4>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/78">
                <li>
                  <Link to="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="transition-colors hover:text-white">
                    About Dr. Babu
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="transition-colors hover:text-white">
                    All Services
                  </Link>
                </li>
                <li>
                  <Link to="/allergy-testing" className="transition-colors hover:text-white">
                    Allergy Testing &amp; PFT
                  </Link>
                </li>
                <li>
                  <Link to="/articles" className="transition-colors hover:text-white">
                    Patient Advice Guides
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-white">
                    Contact &amp; Map
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#E6A5B0]">
                Specialties
              </h4>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/78">
                <li>
                  <Link
                    to="/services/chest-pulmonology"
                    className="transition-colors hover:text-white"
                  >
                    Chest &amp; Pulmonology
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/skin-dermatology"
                    className="transition-colors hover:text-white"
                  >
                    Skin &amp; Dermatology
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services/allergy-immunology"
                    className="transition-colors hover:text-white"
                  >
                    Allergy &amp; Immunology
                  </Link>
                </li>
                <li>
                  <Link to="/#fees" className="transition-colors hover:text-white">
                    Consultation &amp; Test Guide
                  </Link>
                </li>
                <li>
                  <Link to="/#faq" className="transition-colors hover:text-white">
                    Clinical FAQ
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Seasonal Health Advisories */}
          <div className="lg:col-span-4">
            <h4 className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#E6A5B0]">
              Seasonal Allergy &amp; Lung Advisories
            </h4>
            <p className="mt-3 text-[13px] leading-[1.6] text-white/72">
              Receive seasonal pollen alerts, preventive asthma tips, and clinic screening drive
              updates.
            </p>

            {newsletterSaved ? (
              <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-[13px] text-white">
                <CheckCircle2 className="h-4 w-4 text-[#E6A5B0]" />
                <span>Subscribed to clinic advisories.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="mt-4 flex gap-2">
                <label htmlFor="footer-health-email" className="sr-only">
                  Email for seasonal allergy advisories
                </label>
                <div className="relative flex-1">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-white/50" />
                  <input
                    id="footer-health-email"
                    name="newsletterEmail"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full rounded-full border border-white/20 bg-white/8 py-2.5 pr-4 pl-9 text-[13px] text-white placeholder:text-white/50 focus:border-white/55 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-white px-4 py-2.5 text-[12.5px] font-semibold text-[#171012] transition-colors hover:bg-[#F7F1F3] cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
            <p className="mt-4 text-[12px] text-white/55">
              {CLINIC_PROFILE.phoneDisplay} · {CLINIC_PROFILE.email}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 text-[12px] text-white/55 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {CLINIC_PROFILE.fullName}. All rights reserved.
          </span>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2.5 self-start text-[12.5px] font-medium text-white/78 transition-colors hover:text-white sm:self-auto cursor-pointer"
          >
            <span>Back to top</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white transition-all group-hover:bg-white group-hover:text-[#171012]">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </div>

      {/* Subtle Edge-to-Edge Architectural Watermark */}
      <div
        className="pointer-events-none mt-2 flex justify-center overflow-hidden select-none"
        aria-hidden="true"
      >
        <span className="-mb-[0.26em] whitespace-nowrap text-[clamp(4rem,14.5vw,13.5rem)] font-bold leading-[0.86] tracking-[-0.045em] text-white/[0.06]">
          DR. BABU&apos;S
        </span>
      </div>
    </footer>
  )
}
