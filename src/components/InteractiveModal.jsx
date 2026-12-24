import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, CheckCircle2, Play, Sparkles, X } from 'lucide-react'
import { useState } from 'react'

const ENQUIRY_SERVICES = [
  { id: 'chest', label: 'Chest, Asthma & Pulmonology Consultation', meta: 'Spirometry / PFT' },
  { id: 'skin', label: 'Skin, Eczema & Dermatology Consultation', meta: 'Root-cause care' },
  { id: 'allergy', label: 'Allergy Testing (Skin Prick / Patch) & Relief', meta: '40+ allergens' },
  { id: 'screening', label: 'Complete Asthma, Lung & Allergy Screening', meta: 'Promo package' },
]

function topicToServiceId(topic) {
  const lower = (topic || '').toLowerCase()
  if (lower.includes('skin') || lower.includes('eczema') || lower.includes('derma')) return 'skin'
  if (lower.includes('allergy') && !lower.includes('lung')) return 'allergy'
  if (lower.includes('screening') || lower.includes('package')) return 'screening'
  return 'chest'
}

function BookingModalDialog({ initialTopic, onClose }) {
  const [selectedService, setSelectedService] = useState(() => topicToServiceId(initialTopic))
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [refCode, setRefCode] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (phone.replace(/\D/g, '').length < 10) {
      setPhoneError('Please enter a valid 10-digit phone or WhatsApp number.')
      return
    }
    setPhoneError('')
    setRefCode(`DB-${String(Math.floor(1000 + Math.random() * 9000))}`)
    setSubmitted(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D050A]/40 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[480px] overflow-hidden rounded-[22px] border border-white/85 bg-white/96 p-6 shadow-[0_32px_80px_-20px_rgba(95,10,28,0.34)] backdrop-blur-xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close appointment enquiry modal"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF4F5] text-[#6B545B] transition-colors hover:bg-[#F3E4E7] hover:text-[#14090C] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF2F4] text-[#991B2E]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <span className="mt-3 inline-block rounded-full bg-[#FAF4F5] px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#991B2E]">
              Reference · {refCode}
            </span>
            <h3 className="mt-3 text-[20px] font-semibold tracking-[-0.025em] text-[#171012]">
              Appointment enquiry submitted
            </h3>
            <p className="mx-auto mt-2 max-w-[350px] text-[13.5px] leading-relaxed text-[#4A3F43]">
              Thank you, {name || 'patient'}. The front desk at{' '}
              <strong>Dr. Babu&apos;s Chest &amp; Skin Allergy Speciality Clinic</strong> will call
              you shortly to confirm your preferred appointment slot.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="cardia-cta-btn mt-6 rounded-full px-6 py-2.5 text-[12.5px] font-medium text-white cursor-pointer"
            >
              Back to Home Page
            </button>
          </div>
        ) : (
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#ECCAD1] bg-[#FDF7F8] px-3 py-1 text-[11px] font-medium text-[#A8122D]">
              <Sparkles className="h-3 w-3" />
              <span>{initialTopic || "Dr. Babu's Speciality Clinic"}</span>
            </div>

            <h3 className="mt-3 text-[21px] font-semibold tracking-[-0.035em] text-[#14090C]">
              Appointment Enquiry
            </h3>
            <p className="mt-1 text-[12.5px] text-[#5C444B]">
              Dr. Babu&apos;s Chest &amp; Skin Allergy Speciality Clinic · Mon – Sat, 9:30 AM – 7:30 PM
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5C444B]">
                  Select Consultation / Testing Service
                </label>
                <div className="grid gap-1.5">
                  {ENQUIRY_SERVICES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedService(item.id)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-[12.5px] transition-colors cursor-pointer ${
                        selectedService === item.id
                          ? 'border-[#991B2E] bg-[#FAF4F5] font-medium text-[#171012]'
                          : 'border-[#EAE2E4] bg-white text-[#4A3F43] hover:border-[#CFC0C5]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="ml-2 shrink-0 text-[11px] text-[#76686D]">{item.meta}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label
                    htmlFor="clinic-enquiry-name"
                    className="mb-1 block text-[11.5px] font-medium text-[#4A3F43]"
                  >
                    Patient Name *
                  </label>
                  <input
                    id="clinic-enquiry-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-[#E5DCE0] bg-[#FAF8F9] px-3.5 py-2.5 text-[13px] text-[#171012] placeholder:text-[#95878C] focus:border-[#991B2E] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="clinic-enquiry-phone"
                    className="mb-1 block text-[11.5px] font-medium text-[#4A3F43]"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="clinic-enquiry-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    aria-invalid={Boolean(phoneError)}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value)
                      if (phoneError) setPhoneError('')
                    }}
                    placeholder="+91 98XXX XXXXX"
                    className={`w-full rounded-xl border bg-[#FAF8F9] px-3.5 py-2.5 text-[13px] text-[#171012] placeholder:text-[#95878C] focus:bg-white focus:outline-none ${
                      phoneError
                        ? 'border-[#B91C1C] focus:border-[#B91C1C]'
                        : 'border-[#E5DCE0] focus:border-[#991B2E]'
                    }`}
                  />
                </div>
              </div>
              {phoneError && (
                <p role="alert" className="-mt-1 text-[12px] font-medium text-[#B91C1C]">
                  {phoneError}
                </p>
              )}

              <div>
                <label htmlFor="clinic-enquiry-notes" className="sr-only">
                  Brief symptoms or preferred day
                </label>
                <input
                  id="clinic-enquiry-notes"
                  name="notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Brief symptoms or preferred timing (optional)"
                  className="w-full rounded-xl border border-[#E8D8DC] bg-[#FCF9FA] px-3.5 py-2.5 text-[12.5px] text-[#14090C] placeholder:text-[#967C84] focus:border-[#B3122F] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="cardia-cta-btn mt-1 flex w-full items-center justify-center gap-2 rounded-full py-3 text-[13px] font-medium text-white cursor-pointer"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Submit Appointment Enquiry</span>
              </button>
            </form>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

export function BookingModal({ isOpen, initialTopic, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <BookingModalDialog
          key={initialTopic || 'default'}
          initialTopic={initialTopic}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  )
}

export function StoryPreviewModal({ story, onClose, onBook }) {
  return (
    <AnimatePresence>
      {story && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D050A]/45 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[540px] overflow-hidden rounded-[22px] border border-white/80 bg-white shadow-[0_32px_80px_-20px_rgba(95,10,28,0.4)]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFE4E7]">
              <img
                src={story.imageSrc}
                alt={story.title}
                className="animate-preview-breathe h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#24060D]/70 via-transparent to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/88 text-[#14090C] backdrop-blur-md transition-colors hover:bg-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute right-5 bottom-4 left-5 flex items-end justify-between text-white">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B3122F]/70 px-2.5 py-0.5 text-[10.5px] font-medium backdrop-blur-md">
                    <Play className="h-2.5 w-2.5 fill-current" />
                    Patient Care Overview
                  </span>
                  <h3 className="mt-1.5 text-[20px] font-semibold tracking-[-0.03em]">
                    {story.title}
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-5">
              <p className="text-[13px] leading-relaxed text-[#5C444B]">
                {story.description}
              </p>
              <div className="mt-4 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full px-4 py-2 text-[12px] font-medium text-[#6B545B] transition-colors hover:bg-[#FAF2F4] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose()
                    onBook(story.title)
                  }}
                  className="cardia-cta-btn rounded-full px-5 py-2 text-[12px] font-medium text-white cursor-pointer"
                >
                  Appointment Enquiry
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
