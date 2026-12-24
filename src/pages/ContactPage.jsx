import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
} from 'lucide-react'
import { useState } from 'react'
import ClinicLocationAndEnquirySection from '../components/ClinicLocationAndEnquirySection'
import SubpageHero from '../components/SubpageHero'
import { CLINIC_PROFILE } from '../data/clinicData'

export default function ContactPage({ onOpenBooking }) {
  const [copied, setCopied] = useState(false)

  const fullAddress = `${CLINIC_PROFILE.addressLine1}, ${CLINIC_PROFILE.addressLine2}`

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="bg-white text-[#171012]">
      <SubpageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact, Hours & Map' }]}
        eyebrow="Visit Our Speciality Clinic"
        title="Directions, consulting hours &"
        italicAccent="direct enquiry."
        subtitle="Reach Dr. Babu's Chest & Skin Allergy Speciality Clinic by phone, WhatsApp, or online enquiry form—with same-day priority slots reserved for acute breathing or allergy flare-ups."
      />

      {/* Quick Contact Action Cards */}
      <section className="mx-auto max-w-[1240px] px-5 pt-14 pb-10 sm:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={CLINIC_PROFILE.phoneHref}
            className="group rounded-[20px] border border-[#E8E0E3] bg-white p-6 transition-colors hover:border-[#991B2E]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF2F4] text-[#991B2E]">
              <PhoneCall className="h-4.5 w-4.5" />
            </div>
            <div className="mt-4 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#76686D]">
              Clinic Reception
            </div>
            <div className="mt-1 text-[16px] font-semibold text-[#171012] group-hover:text-[#991B2E]">
              {CLINIC_PROFILE.phoneDisplay}
            </div>
            <div className="mt-1 text-[12.5px] text-[#574B4F]">Tap to call desk directly</div>
          </a>

          <a
            href={CLINIC_PROFILE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-[20px] border border-[#E8E0E3] bg-white p-6 transition-colors hover:border-[#991B2E]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF2F4] text-[#991B2E]">
              <MessageCircle className="h-4.5 w-4.5" />
            </div>
            <div className="mt-4 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#76686D]">
              WhatsApp Desk
            </div>
            <div className="mt-1 text-[16px] font-semibold text-[#171012] group-hover:text-[#991B2E]">
              Message Clinic Desk
            </div>
            <div className="mt-1 text-[12.5px] text-[#574B4F]">Fast slot confirmation</div>
          </a>

          <a
            href={`mailto:${CLINIC_PROFILE.email}`}
            className="group rounded-[20px] border border-[#E8E0E3] bg-white p-6 transition-colors hover:border-[#991B2E]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF2F4] text-[#991B2E]">
              <Mail className="h-4.5 w-4.5" />
            </div>
            <div className="mt-4 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#76686D]">
              Email Reports / Queries
            </div>
            <div className="mt-1 truncate text-[15px] font-semibold text-[#171012] group-hover:text-[#991B2E]">
              {CLINIC_PROFILE.email}
            </div>
            <div className="mt-1 text-[12.5px] text-[#574B4F]">Share prior test records</div>
          </a>

          <div className="rounded-[20px] border border-[#E8E0E3] bg-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF2F4] text-[#991B2E]">
                <MapPin className="h-4.5 w-4.5" />
              </div>
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-1 rounded-full border border-[#E5DCE0] px-2.5 py-1 text-[11px] font-semibold text-[#4A3F43] transition-colors hover:border-[#991B2E] hover:text-[#991B2E] cursor-pointer"
              >
                {copied ? <Check className="h-3 w-3 text-[#991B2E]" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <div className="mt-4 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#76686D]">
              Clinic Address
            </div>
            <div className="mt-1 text-[13.5px] font-medium leading-[1.45] text-[#171012]">
              {CLINIC_PROFILE.addressLine1}
            </div>
            <div className="mt-0.5 text-[12px] text-[#574B4F]">{CLINIC_PROFILE.addressLine2}</div>
          </div>
        </div>
      </section>

      {/* Shared Inline Appointment Enquiry Form + Live Consulting Hours */}
      <ClinicLocationAndEnquirySection onOpenBooking={onOpenBooking} showFaq={false} />

      {/* Embedded Map & Visiting Information */}
      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 md:py-22">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="overflow-hidden rounded-[22px] border border-[#E8E0E3] bg-[#F3EEF0] lg:col-span-8">
            <iframe
              title="Dr. Babu's Chest & Skin Allergy Speciality Clinic Map"
              src={CLINIC_PROFILE.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full border-0 md:h-full md:min-h-[380px]"
            />
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-[22px] border border-[#E8E0E3] bg-[#FAF8F9] p-7 lg:col-span-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
                Visiting Information
              </p>
              <h2 className="mt-2 text-[22px] font-semibold tracking-[-0.025em] text-[#171012]">
                Easy access &amp; patient parking
              </h2>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#4A3F43]">
                {CLINIC_PROFILE.landmark}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[#EAE2E4] pt-5 text-[13.5px] text-[#2E2427]">
                <li>• Ground-floor, wheelchair-accessible entry</li>
                <li>• Dedicated respiratory &amp; allergy testing suites</li>
                <li>• Calm waiting area separated for children &amp; seniors</li>
                <li>• On-site patient parking available</li>
              </ul>
            </div>

            <a
              href={CLINIC_PROFILE.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cardia-cta-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full py-3 text-[13px] font-semibold text-white"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Urgent Care Protocol Notice */}
        <div
          id="urgent-care"
          className="mt-10 flex scroll-mt-24 flex-col justify-between gap-4 rounded-[18px] border border-[#E8DADF] border-l-4 border-l-[#991B2E] bg-[#FAF7F8] px-6 py-5 md:flex-row md:items-center"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#991B2E]" />
            <div>
              <div className="text-[15px] font-semibold text-[#171012]">
                Acute Breathing or Allergic Emergency Guidance
              </div>
              <p className="mt-0.5 text-[13.5px] leading-[1.6] text-[#4A3F43]">
                Same-day stabilization slots are held daily for sudden asthma wheezing or hives. If
                you or a child experience severe breathing distress, blue lips, or throat swelling,
                proceed directly to the nearest hospital emergency department.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking('Urgent Priority Same-Day Slot')}
            className="shrink-0 rounded-full border border-[#991B2E] bg-white px-5 py-2.5 text-[12.5px] font-semibold text-[#991B2E] transition-colors hover:bg-[#991B2E] hover:text-white cursor-pointer"
          >
            Request Urgent Slot
          </button>
        </div>
      </section>
    </div>
  )
}
