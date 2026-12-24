import { ArrowRight, ArrowUpRight, Check, ShieldCheck, Sparkles, Wind } from 'lucide-react'
import { Link } from 'react-router-dom'
import SubpageHero from '../components/SubpageHero'
import { SPECIALTIES } from '../data/clinicData'

const ICONS = {
  'chest-pulmonology': Wind,
  'skin-dermatology': Sparkles,
  'allergy-immunology': ShieldCheck,
}

const SYMPTOM_ROUTES = [
  { label: 'Persistent Night Cough', to: '/services/chest-pulmonology' },
  { label: 'Wheezing & Shortness of Breath', to: '/services/chest-pulmonology' },
  { label: 'Recurring Eczema & Itching', to: '/services/skin-dermatology' },
  { label: 'Chronic Hives (Urticaria)', to: '/services/skin-dermatology' },
  { label: 'Dust, Sinus & Morning Sneezing', to: '/services/allergy-immunology' },
  { label: 'Skin Prick / Patch Allergy Test', to: '/allergy-testing' },
]

export default function ServicesOverviewPage({ onOpenBooking }) {
  return (
    <div className="bg-white text-[#171012]">
      <SubpageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        eyebrow="Clinical Specialties"
        title="Comprehensive care across"
        italicAccent="chest, skin, and allergy."
        subtitle="Select a speciality below to view detailed conditions treated, consultation workflows, in-clinic diagnostics, and answers to common clinical questions."
        ctaLabel="Appointment Enquiry"
        onCtaClick={() => onOpenBooking('Specialist Consultation Enquiry')}
        secondaryLink={{ label: 'Allergy Testing & PFT Lab', to: '/allergy-testing' }}
      />

      {/* Quick Symptom Router */}
      <section className="border-b border-[#EAE2E4] bg-white py-8">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="mr-1 text-[12.5px] font-semibold text-[#5C4F54]">
              Jump by symptom:
            </span>
            {SYMPTOM_ROUTES.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="rounded-full border border-[#E5DCE0] bg-[#FAF8F9] px-4 py-1.5 text-[12.5px] font-medium text-[#2E2427] transition-colors hover:border-[#991B2E] hover:text-[#991B2E]"
              >
                {item.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Full Department Cards */}
      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 md:py-22">
        <div className="space-y-8">
          {SPECIALTIES.map((spec) => {
            const Icon = ICONS[spec.slug] || ShieldCheck
            return (
              <article
                key={spec.slug}
                className="grid overflow-hidden rounded-[24px] border border-[#E8E0E3] bg-white transition-all hover:border-[#C9B0B8] lg:grid-cols-12"
              >
                <div className="h-[260px] bg-[#F3EEF0] lg:col-span-4 lg:h-auto">
                  <img
                    src={spec.heroImage}
                    alt={spec.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between p-7 lg:col-span-8 lg:p-9">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.11em] text-[#991B2E]">
                        <Icon className="h-4 w-4" />
                        {spec.shortTitle}
                      </span>
                      <span className="rounded-full bg-[#F8F3F5] px-3 py-1 text-[11px] font-semibold text-[#991B2E]">
                        {spec.metric}
                      </span>
                    </div>

                    <h2 className="mt-3 text-[24px] font-semibold tracking-[-0.025em] text-[#171012]">
                      {spec.title}
                    </h2>
                    <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#4A3F43]">
                      {spec.overview}
                    </p>

                    <div className="mt-6 grid gap-2.5 border-t border-[#EFE9EB] pt-5 sm:grid-cols-2">
                      {spec.conditions.slice(0, 4).map((cond) => (
                        <div
                          key={cond.name}
                          className="flex items-start gap-2 text-[13.5px] text-[#2E2427]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#991B2E]" />
                          <span>{cond.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#EFE9EB] pt-5">
                    <Link
                      to={`/services/${spec.slug}`}
                      className="cardia-cta-btn inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold text-white"
                    >
                      <span>View Full Clinical Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(spec.title)}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#E2D6DA] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#171012] transition-colors hover:border-[#991B2E] hover:text-[#991B2E] cursor-pointer"
                    >
                      <span>Appointment Enquiry</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
