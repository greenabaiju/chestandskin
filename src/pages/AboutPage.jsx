import { ArrowUpRight, CheckCircle2, Clock, ShieldCheck, Stethoscope } from 'lucide-react'
import { Link } from 'react-router-dom'
import DentaviaPillButton from '../components/DentaviaPillButton'
import SubpageHero from '../components/SubpageHero'
import { CLINIC_PROFILE, DOCTOR_PROFILE } from '../data/clinicData'

export default function AboutPage({ onOpenBooking }) {
  return (
    <div className="bg-white text-[#171012]">
      <SubpageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Dr. Babu & Clinic' }]}
        eyebrow="About Our Speciality Centre"
        title="Integrated chest, skin & allergy care,"
        italicAccent="led by clinical precision."
        subtitle="Discover why Dr. Babu's Chest & Skin Allergy Speciality Clinic unites Pulmonary Medicine, Clinical Dermatology, and In-House Allergy Diagnostics under one calm roof."
        ctaLabel="Consult Dr. Babu"
        onCtaClick={() => onOpenBooking('Consultation with Dr. Babu')}
        secondaryLink={{ label: 'Explore Services', to: '/services' }}
      />

      {/* Founder & Lead Physician Biography */}
      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[22px] border border-[#E8E0E3] bg-[#F3EEF0]">
              <img
                src={DOCTOR_PROFILE.image}
                alt={`${DOCTOR_PROFILE.name} consulting with a patient`}
                className="aspect-[4/3.6] w-full object-cover"
              />
            </div>

            <div className="mt-5 rounded-[18px] border border-[#E8E0E3] bg-[#FAF8F9] p-6">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#991B2E]">
                Consulting Schedule
              </div>
              <div className="mt-2 flex items-center gap-2 text-[14px] font-semibold text-[#171012]">
                <Clock className="h-4 w-4 text-[#991B2E]" />
                <span>{DOCTOR_PROFILE.consultingHours}</span>
              </div>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#4A3F43]">
                {CLINIC_PROFILE.addressLine1}, {CLINIC_PROFILE.addressLine2}
              </p>
              <Link
                to="/contact"
                className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#991B2E] hover:underline"
              >
                <span>View clinic map &amp; hours</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F8F3F5] px-3.5 py-1 text-[11px] font-semibold text-[#991B2E]">
              <Stethoscope className="h-3.5 w-3.5" />
              {DOCTOR_PROFILE.role}
            </span>
            <h2 className="mt-4 text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#171012]">
              {DOCTOR_PROFILE.name}
            </h2>
            <p className="mt-1.5 text-[15px] font-medium text-[#991B2E]">
              {DOCTOR_PROFILE.qualifications}
            </p>
            <p className="mt-1 text-[13px] font-medium text-[#6C5E63]">
              {DOCTOR_PROFILE.experience}
            </p>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#4A3F43]">
              {DOCTOR_PROFILE.fullBio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-[#EAE2E4] pt-7">
              <h3 className="text-[16px] font-semibold text-[#171012]">
                Core Clinical Areas of Focus
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {DOCTOR_PROFILE.specialInterests.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-[14px] text-[#2E2427]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#991B2E]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <DentaviaPillButton onClick={() => onOpenBooking('Appointment with Dr. Babu')}>
                Schedule Consultation Enquiry
              </DentaviaPillButton>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Care Principles */}
      <section className="border-y border-[#EAE2E4] bg-[#F8F6F7] py-16 md:py-22">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-[600px]">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Clinical Philosophy
            </p>
            <h2 className="mt-2.5 text-[clamp(1.85rem,3.1vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#171012]">
              Built around clarity, safety, and{' '}
              <span className="font-editorial italic font-normal text-[#991B2E]">
                lasting relief.
              </span>
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DOCTOR_PROFILE.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rounded-[20px] border border-[#E8E0E3] bg-white p-6"
              >
                <span className="text-[12px] font-semibold text-[#991B2E]">0{idx + 1}</span>
                <h3 className="mt-3 text-[16.5px] font-semibold text-[#171012]">{pillar.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#4A3F43]">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* In-House Diagnostic Infrastructure */}
      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
              In-House Diagnostics
            </p>
            <h2 className="mt-2.5 text-[clamp(1.85rem,3.1vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#171012]">
              Pulmonary &amp; allergy testing{' '}
              <span className="font-editorial italic font-normal text-[#991B2E]">
                without external lab delays.
              </span>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#4A3F43]">
              Our sunlit, calm diagnostic suite houses computerized Spirometry (PFT), oxygen
              profiling, and standardized Skin Prick &amp; Contact Patch allergy panels—allowing
              Dr. Babu to correlate your clinical exam directly with objective measurements in one
              visit.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/allergy-testing"
                className="cardia-cta-btn inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-[13px] font-semibold text-white"
              >
                <span>Explore Allergy Testing &amp; PFT</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#E2D6DA] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#171012] transition-colors hover:border-[#991B2E] hover:text-[#991B2E]"
              >
                Visit Clinic &amp; Directions
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[22px] border border-[#E8E0E3] bg-[#F3EEF0]">
              <img
                src="/images/clinic-lab-suite.jpg"
                alt="In-house computerized Spirometry and Allergy Testing Suite"
                className="aspect-[4/3.1] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
