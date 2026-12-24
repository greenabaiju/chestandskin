import { ArrowUpRight, CheckCircle2, Clock, ShieldCheck, Sparkles, Wind } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import DentaviaPillButton from './DentaviaPillButton'

const SUPPORT_UNITS = [
  {
    icon: Sparkles,
    title: 'Clinical Dermatology & Skin Allergy Desk',
    text: 'Dedicated care for eczema, chronic urticaria (hives), psoriasis, contact dermatitis, acne, and scalp disorders.',
    topic: 'Skin & Dermatology Specialist Consultation',
  },
  {
    icon: Wind,
    title: 'In-House Pulmonary & Allergy Diagnostic Lab',
    text: 'Certified Spirometry (PFT) airflow curves, pulse oximetry, and 40+ allergen skin prick & contact patch testing.',
    topic: 'In-Clinic Lung PFT & Allergy Testing',
  },
]

const FEE_TABS = [
  { id: 'consult', label: 'Consultations' },
  { id: 'lung', label: 'Lung & Chest Tests' },
  { id: 'allergy', label: 'Allergy Panels' },
  { id: 'skin', label: 'Skin Care' },
]

const FEE_ITEMS = {
  consult: [
    {
      name: 'Specialist Chest & Allergy Consultation',
      detail: 'Comprehensive history, airway exam, review of prior reports & written plan',
      duration: '20 – 30 min',
      tag: 'Walk-in / Booked',
    },
    {
      name: 'Dermatology & Skin Allergy Consultation',
      detail: 'Root-cause evaluation for eczema, hives, rashes, psoriasis, acne & scalp care',
      duration: '20 – 30 min',
      tag: 'All Ages',
    },
    {
      name: 'Follow-Up & Asthma Control Review',
      detail: 'Symptom tracking, inhaler dose optimization & seasonal prevention adjustments',
      duration: '15 min',
      tag: 'Priority Slot',
    },
    {
      name: 'Pediatric Chest & Skin Allergy Consultation',
      detail: 'Gentle evaluation for childhood wheezing, dust allergy & atopic dermatitis',
      duration: '25 min',
      tag: 'Child Friendly',
    },
  ],
  lung: [
    {
      name: 'Computerized Spirometry (PFT)',
      detail: 'Pre- and post-bronchodilator lung capacity & airway obstruction profiling',
      duration: '15 – 20 min',
      tag: 'Same-Day Report',
    },
    {
      name: 'Pulse Oximetry & Peak Expiratory Flow (PEFR)',
      detail: 'Rapid oxygen saturation check and daily asthma baseline charting',
      duration: '10 min',
      tag: 'Instant Result',
    },
    {
      name: 'Complete Asthma & Lung Health Package',
      detail: 'Spirometry (PFT) + allergy trigger assessment + consultation with Dr. Babu',
      duration: '45 min',
      tag: 'Recommended',
    },
  ],
  allergy: [
    {
      name: 'Respiratory Inhalant Allergy Prick Panel',
      detail: 'Screens dust mites, pollens, molds, pet dander & airborne allergens',
      duration: '30 – 40 min',
      tag: 'Same-Day Read',
    },
    {
      name: 'Comprehensive Food & Environmental Allergy Panel',
      detail: '40+ common respiratory, food & seasonal allergens evaluated cleanly',
      duration: '45 min',
      tag: '40+ Allergens',
    },
    {
      name: 'Dermatology Contact Patch Testing',
      detail: 'Identifies cosmetic, metal, dye & workplace chemical skin triggers',
      duration: 'Multi-day Read',
      tag: 'Contact Rashes',
    },
    {
      name: 'Allergen Immunotherapy Program',
      detail: 'Long-term desensitization protocol tailored to your positive allergy profile',
      duration: 'Structured Plan',
      tag: 'Long-Term Relief',
    },
  ],
  skin: [
    {
      name: 'Chronic Eczema & Urticaria (Hives) Protocol',
      detail: 'Barrier-repair dermatology paired with systemic allergy trigger management',
      duration: 'Personalized',
      tag: 'Steroid-Sparing',
    },
    {
      name: 'Acne, Pigmentation & Sensitive Skin Regimen',
      detail: 'Medical dermatology plans built specifically for allergy-prone skin',
      duration: '30 min',
      tag: 'Clinical Care',
    },
    {
      name: 'Fungal, Scalp & Hair Fall Evaluation',
      detail: 'Targeted diagnosis for scalp allergy, dandruff, fungal infections & thinning',
      duration: '25 min',
      tag: 'Specialist Review',
    },
  ],
}

export default function DoctorAndFeesSection({ onOpenBooking }) {
  const [activeFeeTab, setActiveFeeTab] = useState('consult')
  const items = FEE_ITEMS[activeFeeTab]

  return (
    <section className="mx-auto max-w-[1240px] px-5 py-18 sm:px-8 md:py-24">
      {/* ===================================================================
          LEAD PHYSICIAN EXECUTIVE SPOTLIGHT (`#doctors`)
      =================================================================== */}
      <div id="doctors" className="scroll-mt-24">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
          Medical Leadership
        </p>
        <h2 className="mt-2.5 text-[clamp(1.95rem,3.4vw,2.95rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#171012]">
          Led by specialist{' '}
          <span className="font-editorial italic font-normal text-[#991B2E]">
            clinical expertise.
          </span>
        </h2>

        {/* Dignified Full-Width Physician Card */}
        <div className="mt-10 grid overflow-hidden rounded-[24px] border border-[#E8E0E3] bg-white lg:grid-cols-12">
          <div className="h-[290px] bg-[#EFE9EB] lg:col-span-5 lg:h-auto">
            <img
              src="/images/clinic-consultation.jpg"
              alt="Dr. Babu consulting with a patient in the Chest & Skin Allergy Speciality Clinic"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-7 lg:col-span-7 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#F8F3F5] px-3 py-1 text-[11px] font-semibold text-[#991B2E]">
                  Founder &amp; Chief Consultant
                </span>
                <span className="text-[12px] font-medium text-[#76686D]">
                  15+ Years Clinical Practice
                </span>
              </div>

              <h3 className="mt-4 text-[26px] font-semibold tracking-[-0.03em] text-[#171012]">
                Dr. Babu
              </h3>
              <p className="mt-1 text-[13.5px] font-medium text-[#991B2E]">
                MD (Pulmonary Medicine) · Specialist in Chest, Asthma, Skin &amp; Allergy Care
              </p>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#4A3F43]">
                Dedicated to uncovering the shared allergic and inflammatory roots behind chronic
                respiratory and dermatological conditions. Known for clear explanations, accurate
                in-house testing, and gentle, conservative long-term treatment plans.
              </p>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {[
                  'Bronchial Asthma & COPD Care',
                  'Allergy Prick & Patch Diagnostics',
                  'Spirometry (PFT) Interpretation',
                  'Allergen Immunotherapy Protocols',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2 text-[13.5px] font-medium text-[#2E2427]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#991B2E]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#EFE9EB] pt-6">
              <div className="flex items-center gap-2 text-[12.5px] text-[#574B4F]">
                <Clock className="h-4 w-4 text-[#991B2E]" />
                <span>Consulting Mon – Sat · 9:30 AM – 7:30 PM</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/about"
                  className="text-[13px] font-semibold text-[#4A3F43] transition-colors hover:text-[#991B2E]"
                >
                  Full Biography →
                </Link>
                <DentaviaPillButton onClick={() => onOpenBooking('Consultation with Dr. Babu')}>
                  Consult Dr. Babu
                </DentaviaPillButton>
              </div>
            </div>
          </div>
        </div>

        {/* Two Clinical Support Units */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {SUPPORT_UNITS.map((unit) => {
            const Icon = unit.icon
            return (
              <div
                key={unit.title}
                className="flex items-start justify-between gap-4 rounded-[20px] border border-[#E8E0E3] bg-[#FAF8F9] p-6"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#991B2E] ring-1 ring-[#E8E0E3]">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h4 className="text-[15.5px] font-semibold text-[#171012]">{unit.title}</h4>
                    <p className="mt-1 text-[12.5px] leading-[1.58] text-[#574B4F]">{unit.text}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenBooking(unit.topic)}
                  aria-label={`Enquire about ${unit.title}`}
                  className="shrink-0 rounded-full border border-[#E2D6DA] bg-white p-2 text-[#171012] transition-colors hover:border-[#991B2E] hover:text-[#991B2E] cursor-pointer"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* ===================================================================
          TRANSPARENT CONSULTATION & TESTING GUIDE (`#fees`)
      =================================================================== */}
      <div id="fees" className="mt-20 scroll-mt-24 border-t border-[#EAE2E4] pt-18 md:mt-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[560px]">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Consultation &amp; Testing Schedule
            </p>
            <h2 className="mt-2.5 text-[clamp(1.85rem,3.1vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#171012]">
              Transparent diagnostic guide
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-full border border-[#E5DCE0] bg-[#F8F6F7] p-1">
            {FEE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFeeTab(tab.id)}
                className={`rounded-full px-4 py-2 text-[12px] font-medium transition-colors cursor-pointer ${
                  activeFeeTab === tab.id
                    ? 'bg-[#991B2E] text-white'
                    : 'text-[#574B4F] hover:text-[#171012]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-9 overflow-hidden rounded-[22px] border border-[#E8E0E3] bg-white">
          <div className="divide-y divide-[#EFE9EB]">
            {items.map((row) => (
              <div
                key={row.name}
                className="flex flex-col justify-between gap-3 px-6 py-5 transition-colors hover:bg-[#FAF8F9] sm:flex-row sm:items-center md:px-7"
              >
                <div className="max-w-[640px]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-[15px] font-semibold text-[#171012]">{row.name}</h3>
                    <span className="rounded-full bg-[#F8F3F5] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#991B2E]">
                      {row.tag}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] text-[#4A3F43]">{row.detail}</p>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-6 sm:justify-end">
                  <span className="text-[12px] font-medium text-[#76686D]">{row.duration}</span>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(`Fee & Slot Enquiry: ${row.name}`)}
                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#991B2E] hover:underline underline-offset-4 cursor-pointer"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-[#EFE9EB] bg-[#F8F6F7] px-6 py-4 text-[12px] text-[#574B4F] sm:flex-row sm:items-center md:px-7">
            <span>
              Diagnostic panels are advised strictly based on clinical symptoms—no unnecessary tests.
            </span>
            <button
              type="button"
              onClick={() => onOpenBooking('Complete Fee Schedule Request')}
              className="shrink-0 font-semibold text-[#991B2E] hover:underline cursor-pointer"
            >
              Request fee details →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
