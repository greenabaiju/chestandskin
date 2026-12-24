import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, ChevronDown, FlaskConical } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import DentaviaPillButton from '../components/DentaviaPillButton'
import SubpageHero from '../components/SubpageHero'
import { getSpecialtyBySlug, SPECIALTIES } from '../data/clinicData'

export default function ServiceDetailPage({ onOpenBooking }) {
  const { slug } = useParams()
  const specialty = getSpecialtyBySlug(slug)
  const [openFaq, setOpenFaq] = useState(0)

  if (!specialty) {
    return <Navigate to="/services" replace />
  }

  const otherSpecialties = SPECIALTIES.filter((s) => s.slug !== specialty.slug)

  return (
    <div className="bg-white text-[#171012]">
      <SubpageHero
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: specialty.shortTitle },
        ]}
        eyebrow={`${specialty.code} · ${specialty.shortTitle}`}
        title={specialty.title}
        subtitle={specialty.heroSubtitle}
        ctaLabel={`Enquire for ${specialty.shortTitle}`}
        onCtaClick={() => onOpenBooking(specialty.title)}
        secondaryLink={{ label: 'Allergy & PFT Diagnostics', to: '/allergy-testing' }}
      />

      {/* Clinical Overview & Photo */}
      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 md:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
              Clinical Approach
            </p>
            <h2 className="mt-2.5 text-[clamp(1.85rem,3vw,2.55rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#171012]">
              Accurate evaluation before{' '}
              <span className="font-editorial italic font-normal text-[#991B2E]">
                targeted treatment.
              </span>
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-[#4A3F43]">{specialty.overview}</p>

            {/* Related In-Clinic Tests */}
            <div className="mt-7 rounded-[20px] border border-[#E8E0E3] bg-[#FAF8F9] p-6">
              <div className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.11em] text-[#991B2E]">
                <FlaskConical className="h-4 w-4" />
                <span>In-Clinic Diagnostic Support</span>
              </div>
              <ul className="mt-3.5 space-y-2">
                {specialty.relatedTests.map((test) => (
                  <li
                    key={test}
                    className="flex items-center gap-2.5 text-[14px] font-medium text-[#2E2427]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#991B2E]" />
                    <span>{test}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/allergy-testing"
                className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#991B2E] hover:underline"
              >
                <span>View full diagnostic &amp; preparation guide</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[22px] border border-[#E8E0E3] bg-[#F3EEF0]">
              <img
                src={specialty.heroImage}
                alt={specialty.title}
                className="aspect-[4/3.5] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Conditions We Diagnose & Treat */}
      <section className="border-y border-[#EAE2E4] bg-[#F8F6F7] py-16 md:py-22">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-[620px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
              Conditions Treated
            </p>
            <h2 className="mt-2.5 text-[clamp(1.85rem,3vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#171012]">
              What we evaluate in{' '}
              <span className="font-editorial italic font-normal text-[#991B2E]">
                {specialty.shortTitle}.
              </span>
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {specialty.conditions.map((cond) => (
              <div
                key={cond.name}
                className="rounded-[20px] border border-[#E8E0E3] bg-white p-6"
              >
                <h3 className="text-[16.5px] font-semibold leading-[1.3] text-[#171012]">
                  {cond.name}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4A3F43]">{cond.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Consultation Pathway */}
      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 md:py-22">
        <div className="max-w-[580px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
            Consultation Pathway
          </p>
          <h2 className="mt-2.5 text-[clamp(1.85rem,3vw,2.55rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#171012]">
            What happens during your visit
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {specialty.visitWorkflow.map((item) => (
            <div
              key={item.step}
              className="rounded-[20px] border border-[#E8E0E3] bg-[#FAF8F9] p-7"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#991B2E] text-[12.5px] font-semibold text-white">
                {item.step}
              </span>
              <h3 className="mt-5 text-[17.5px] font-semibold text-[#171012]">{item.title}</h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4A3F43]">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <DentaviaPillButton onClick={() => onOpenBooking(specialty.title)}>
            Book {specialty.shortTitle} Enquiry
          </DentaviaPillButton>
        </div>
      </section>

      {/* Specialty FAQs */}
      <section className="border-t border-[#EAE2E4] bg-[#F8F6F7] py-16 md:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
                Specialty FAQ
              </p>
              <h2 className="mt-2.5 text-[clamp(1.75rem,2.8vw,2.35rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#171012]">
                Frequently asked questions
              </h2>
            </div>

            <div className="divide-y divide-[#E4DADF] border-y border-[#E4DADF] lg:col-span-8">
              {specialty.faqs.map((faq, idx) => {
                const open = openFaq === idx
                return (
                  <div key={faq.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-[15.5px] font-medium text-[#171012]">{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#991B2E] transition-transform duration-200 ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-3 text-[14.5px] leading-[1.68] text-[#4A3F43]">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Explore Other Specialties */}
          <div className="mt-16 border-t border-[#E4DADF] pt-12">
            <h3 className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[#6C5E63]">
              Other Clinic Departments
            </h3>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {otherSpecialties.map((other) => (
                <Link
                  key={other.slug}
                  to={`/services/${other.slug}`}
                  className="group flex items-center justify-between rounded-[20px] border border-[#E8E0E3] bg-white p-6 transition-colors hover:border-[#991B2E]"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#991B2E]">
                      {other.shortTitle}
                    </span>
                    <div className="mt-1 text-[18px] font-semibold text-[#171012] group-hover:text-[#991B2E]">
                      {other.title}
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-[#991B2E] transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
