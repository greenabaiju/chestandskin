import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  Send,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CLINIC_HOURS, CLINIC_PROFILE, getLiveClinicStatus } from '../data/clinicData'

const ENQUIRY_CHIPS = [
  'Appointment Booking',
  'Allergy Testing',
  'Lung Spirometry (PFT)',
  'Skin & Eczema Care',
  'Fees & Packages',
  'Urgent Flare-Up',
]

const TIME_SLOTS = [
  'Morning (9:30 – 1:00)',
  'Afternoon (2:00 – 5:00)',
  'Evening (5:00 – 7:30)',
]

const FAQS = [
  {
    category: 'General',
    q: 'Do I need a prior doctor referral to visit Dr. Babu?',
    a: 'No referral is required. You may submit an appointment enquiry directly online or visit during regular consulting hours for chest, skin, or allergy care.',
  },
  {
    category: 'Allergy Testing',
    q: 'Is skin prick allergy testing safe and comfortable for children?',
    a: 'Yes. Skin prick testing uses ultra-fine micro-lancets touching only the top layer of skin—causing zero bleeding and minimal discomfort, suitable for children and adults alike.',
  },
  {
    category: 'Lung Lab',
    q: 'How long does a computerized Spirometry (PFT) test take?',
    a: 'Spirometry typically takes 15–20 minutes inside our pulmonary suite, and Dr. Babu explains your airflow readings during the same appointment.',
  },
  {
    category: 'Dermatology',
    q: 'Can eczema and chronic hives (urticaria) be managed without heavy daily steroids?',
    a: 'Yes. Our focus is identifying exact contact, food, or airborne triggers and pairing barrier-restoring dermatology with targeted, steroid-sparing relief.',
  },
  {
    category: 'Booking',
    q: 'How soon will my Appointment Enquiry be confirmed?',
    a: 'Our clinic front desk contacts you promptly during working hours (Mon – Sat) via phone or WhatsApp to confirm your consultation and testing slot.',
  },
]

export default function ClinicLocationAndEnquirySection({ onOpenBooking, showFaq = true }) {
  const liveStatus = useMemo(() => getLiveClinicStatus(), [])

  const [selectedChip, setSelectedChip] = useState(ENQUIRY_CHIPS[0])
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0])
  const [patientName, setPatientName] = useState('')
  const [patientPhone, setPatientPhone] = useState('')
  const [patientMessage, setPatientMessage] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [enquiryRef, setEnquiryRef] = useState('')
  const [formSent, setFormSent] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  const handleInlineSubmit = (e) => {
    e.preventDefault()
    const digits = patientPhone.replace(/\D/g, '')
    if (digits.length < 10) {
      setPhoneError('Please enter a valid 10-digit phone or WhatsApp number.')
      return
    }
    setPhoneError('')
    setEnquiryRef(`DB-${String(Math.floor(1000 + Math.random() * 9000))}`)
    setFormSent(true)
  }

  return (
    <>
      {/* =====================================================================
          DIRECT APPOINTMENT ENQUIRY DESK + LIVE CLINIC HOURS
      ===================================================================== */}
      <section
        id="appointment-enquiry"
        className="border-b border-[#EAE2E4] bg-[#F8F6F7] py-18 md:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-[640px]">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
              <CalendarCheck className="h-3.5 w-3.5" />
              Appointment Enquiry Desk
            </p>
            <h2 className="mt-2.5 text-[clamp(1.95rem,3.4vw,2.95rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#171012]">
              Book your visit or send a{' '}
              <span className="font-editorial italic font-normal text-[#991B2E]">
                direct enquiry.
              </span>
            </h2>
          </div>

          <div className="mt-10 grid gap-7 lg:grid-cols-12">
            {/* Inline Multi-Input Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[22px] border border-[#E8E0E3] bg-white p-7 md:p-9">
                {formSent ? (
                  <div className="py-12 text-center">
                    <div className="mx-auto flex h-13 w-13 items-center justify-center rounded-full bg-[#F8F1F3] text-[#991B2E]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <span className="mt-4 inline-block rounded-full bg-[#FAF4F5] px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#991B2E]">
                      Reference · {enquiryRef}
                    </span>
                    <h3 className="mt-3 text-[21px] font-semibold tracking-[-0.025em] text-[#171012]">
                      Appointment enquiry received
                    </h3>
                    <p className="mx-auto mt-2 max-w-[420px] text-[14px] leading-relaxed text-[#4A3F43]">
                      Thank you, {patientName || 'patient'}. Our desk at{' '}
                      <strong>{CLINIC_PROFILE.fullName}</strong> has received your{' '}
                      <strong>{selectedChip}</strong> request ({selectedSlot}) and will confirm via
                      phone shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFormSent(false)
                        setPatientName('')
                        setPatientPhone('')
                        setPatientMessage('')
                      }}
                      className="cardia-cta-btn mt-7 rounded-full px-6 py-2.5 text-[12.5px] font-medium text-white cursor-pointer"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInlineSubmit} className="space-y-5">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#574B4F]">
                        1. Enquiry Category
                      </span>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {ENQUIRY_CHIPS.map((chip) => {
                          const active = selectedChip === chip
                          return (
                            <button
                              key={chip}
                              type="button"
                              onClick={() => setSelectedChip(chip)}
                              className={`rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#991B2E] bg-[#991B2E] text-white'
                                  : 'border-[#E5DCE0] bg-[#FAF8F9] text-[#4E4246] hover:border-[#991B2E] hover:text-[#991B2E]'
                              }`}
                            >
                              {chip}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#574B4F]">
                        2. Preferred Time Window
                      </span>
                      <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                        {TIME_SLOTS.map((slot) => {
                          const active = selectedSlot === slot
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setSelectedSlot(slot)}
                              className={`rounded-xl border px-3 py-2.5 text-[12px] font-medium transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#991B2E] bg-[#FAF4F5] text-[#991B2E]'
                                  : 'border-[#EAE2E4] bg-white text-[#574B4F] hover:border-[#CFC0C5]'
                              }`}
                            >
                              {slot}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inline-patient-name"
                          className="mb-1.5 block text-[12px] font-medium text-[#4E4246]"
                        >
                          Patient Full Name *
                        </label>
                        <input
                          id="inline-patient-name"
                          name="patientName"
                          type="text"
                          autoComplete="name"
                          required
                          value={patientName}
                          onChange={(e) => setPatientName(e.target.value)}
                          placeholder="Full name"
                          className="w-full rounded-xl border border-[#E5DCE0] bg-[#FAF8F9] px-4 py-2.5 text-[14px] text-[#171012] placeholder:text-[#95878C] focus:border-[#991B2E] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="inline-patient-phone"
                          className="mb-1.5 block text-[12px] font-medium text-[#4E4246]"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="inline-patient-phone"
                          name="patientPhone"
                          type="tel"
                          autoComplete="tel"
                          required
                          aria-invalid={Boolean(phoneError)}
                          aria-describedby={phoneError ? 'inline-phone-error' : undefined}
                          value={patientPhone}
                          onChange={(e) => {
                            setPatientPhone(e.target.value)
                            if (phoneError) setPhoneError('')
                          }}
                          placeholder="+91 98XXX XXXXX"
                          className={`w-full rounded-xl border bg-[#FAF8F9] px-4 py-2.5 text-[14px] text-[#171012] placeholder:text-[#95878C] focus:bg-white focus:outline-none ${
                            phoneError
                              ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                              : 'border-[#E5DCE0] focus:border-[#991B2E]'
                          }`}
                        />
                        {phoneError && (
                          <p
                            id="inline-phone-error"
                            role="alert"
                            className="mt-1.5 text-[12px] font-medium text-[#B91C1C]"
                          >
                            {phoneError}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inline-patient-msg"
                        className="mb-1.5 block text-[12px] font-medium text-[#4E4246]"
                      >
                        Brief Symptoms or Notes (Optional)
                      </label>
                      <textarea
                        id="inline-patient-msg"
                        name="patientMessage"
                        rows={3}
                        value={patientMessage}
                        onChange={(e) => setPatientMessage(e.target.value)}
                        placeholder="e.g., Persistent cough, skin allergy rash, spirometry check..."
                        className="w-full resize-none rounded-xl border border-[#E5DCE0] bg-[#FAF8F9] px-4 py-2.5 text-[14px] text-[#171012] placeholder:text-[#95878C] focus:border-[#991B2E] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="cardia-cta-btn flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full py-3 text-[13.5px] font-semibold text-white cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Appointment Enquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Live Clinic Opening Hours & Map Page Link */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="rounded-[22px] border border-[#E8E0E3] bg-white p-7">
                <div className="flex items-center justify-between border-b border-[#EFE9EB] pb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#991B2E]" />
                    <h3 className="text-[16px] font-semibold text-[#171012]">Consulting Hours</h3>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                      liveStatus.isOpenNow
                        ? 'bg-[#FAF2F4] text-[#991B2E]'
                        : 'bg-[#F5F2F3] text-[#6E6065]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        liveStatus.isOpenNow ? 'bg-[#991B2E]' : 'bg-[#9C8D92]'
                      }`}
                    />
                    {liveStatus.isOpenNow ? 'Open Now' : 'Online Enquiries Open'}
                  </span>
                </div>

                <ul className="mt-3 divide-y divide-[#F3EEF0] text-[13px]">
                  {CLINIC_HOURS.map((row) => {
                    const isToday = row.dayIdx === liveStatus.todayIdx
                    return (
                      <li
                        key={row.day}
                        className={`flex items-center justify-between py-2.5 ${
                          isToday ? 'font-semibold text-[#991B2E]' : 'text-[#4E4246]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {row.day}
                          {isToday && (
                            <span className="rounded-full bg-[#FAF2F4] px-2 py-0.5 text-[9.5px] uppercase tracking-[0.06em] text-[#991B2E]">
                              Today
                            </span>
                          )}
                        </span>
                        <span className={row.open ? '' : 'text-[#8F8186]'}>{row.hours}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div className="rounded-[22px] border border-[#E8E0E3] bg-white p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FAF2F4] text-[#991B2E]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-[15.5px] font-semibold text-[#171012]">
                      {CLINIC_PROFILE.fullName}
                    </h3>
                    <p className="mt-1 text-[13px] leading-[1.58] text-[#4A3F43]">
                      {CLINIC_PROFILE.addressLine1}, {CLINIC_PROFILE.addressLine2}
                    </p>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-[#E2D6DA] bg-[#FAF8F9] py-2.5 text-[12.5px] font-semibold text-[#171012] transition-colors hover:border-[#991B2E] hover:text-[#991B2E]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#991B2E]" />
                  <span>View Map, Directions &amp; Contact Desk</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CLINICAL FAQ ACCORDION (Home Page)
      ===================================================================== */}
      {showFaq && (
        <section id="faq" className="mx-auto max-w-[1240px] px-5 py-18 sm:px-8 md:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
                Clinical FAQ
              </p>
              <h2 className="mt-2.5 text-[clamp(1.8rem,3vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#171012]">
                Common patient{' '}
                <span className="font-editorial italic font-normal text-[#991B2E]">questions.</span>
              </h2>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#4A3F43]">
                Clear guidance on allergy testing, spirometry, dermatology care, and appointment
                scheduling.
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking('Ask a Clinical Question')}
                className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#991B2E] hover:underline cursor-pointer"
              >
                <span>Ask our front desk directly</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="divide-y divide-[#EAE2E4] border-y border-[#EAE2E4] lg:col-span-8">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-[15.5px] font-medium tracking-[-0.015em] text-[#171012]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#991B2E] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-3 max-w-[680px] text-[14.5px] leading-[1.68] text-[#4A3F43]">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
