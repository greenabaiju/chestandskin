import { Check, ClipboardCheck, Clock, Search, ShieldCheck, Wind } from 'lucide-react'
import { useState } from 'react'
import DentaviaPillButton from '../components/DentaviaPillButton'
import SubpageHero from '../components/SubpageHero'
import { ALLERGEN_PANELS } from '../data/clinicData'

const TEST_METHODS = [
  {
    id: 'prick-testing',
    badge: 'Same-Day Results',
    title: 'Skin Prick Allergy Testing',
    duration: '30 – 40 minutes',
    comfort: 'Painless micro-lancets · Zero bleeding',
    bestFor: 'Dust mites, pollens, molds, pet dander, sneezing, asthma & food triggers',
    summary:
      'Tiny drops of standardized allergen extracts are gently placed on the forearm. Reactions are measured cleanly within 20 minutes and reviewed immediately by Dr. Babu.',
  },
  {
    id: 'patch-testing',
    badge: 'Contact Rashes',
    title: 'Dermatology Patch Testing',
    duration: 'Multi-day clinical read',
    comfort: 'Non-invasive hypoallergenic dermal patches',
    bestFor: 'Hand eczema, jewellery/nickel reactions, hair dye, fragrances & workplace rashes',
    summary:
      'Identifies delayed contact skin allergies by applying standardized micro-chambers to the upper back to pinpoint exact cosmetic, metal, or chemical triggers.',
  },
  {
    id: 'spirometry',
    badge: 'Pulmonary Lab',
    title: 'Computerized Spirometry (PFT)',
    duration: '15 – 20 minutes',
    comfort: 'Guided deep-breath airflow measurement',
    bestFor: 'Bronchial asthma, COPD, chronic cough, wheezing & baseline lung capacity',
    summary:
      'Measures FEV₁, FVC, and bronchodilator reversibility objectively so asthma and airway narrowing are diagnosed accurately—never guessed.',
  },
]

const PREP_CHECKLIST = [
  'Pause oral antihistamines (cetirizine, levocetirizine, fexofenadine, hydroxyzine) 48–72 hours prior to Skin Prick Testing if clinically safe—check with our desk first.',
  'Keep forearms and upper back clean and free from thick lotions, oils, or steroid creams on testing day.',
  'Continue essential prescribed asthma controller inhalers unless specifically instructed otherwise.',
  'For Spirometry (PFT), avoid heavy meals or vigorous exercise for 1–2 hours before your slot.',
  'Bring previous chest X-rays, blood IgE reports, and photos of current inhalers or creams.',
]

export default function AllergyTestingPage({ onOpenBooking }) {
  const [activePanelId, setActivePanelId] = useState(ALLERGEN_PANELS[0].id)
  const [searchTerm, setSearchTerm] = useState('')
  const [checkedPrep, setCheckedPrep] = useState({})

  const activePanel =
    ALLERGEN_PANELS.find((p) => p.id === activePanelId) || ALLERGEN_PANELS[0]

  const trimmed = searchTerm.trim().toLowerCase()
  const displayedAllergens = trimmed
    ? ALLERGEN_PANELS.flatMap((panel) =>
        panel.items
          .filter((item) => item.toLowerCase().includes(trimmed))
          .map((item) => ({ item, group: panel.label }))
      )
    : activePanel.items.map((item) => ({ item, group: activePanel.label }))

  return (
    <div className="bg-white text-[#171012]">
      <SubpageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Allergy Testing & PFT Lab' }]}
        eyebrow="In-House Diagnostic Suite"
        title="Allergy testing & computerized"
        italicAccent="lung diagnostics."
        subtitle="Explore our standardized 40+ allergen prick and patch panels alongside computerized Spirometry (PFT)—performed calmly in-clinic with clear same-day clinical interpretation."
        ctaLabel="Book Testing Enquiry"
        onCtaClick={() => onOpenBooking('Allergy Testing & Spirometry (PFT) Enquiry')}
        secondaryLink={{ label: 'View Clinic Hours', to: '/contact' }}
      />

      {/* 3 Core In-Clinic Diagnostic Methods */}
      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 md:py-22">
        <div className="max-w-[620px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
            Diagnostic Methods
          </p>
          <h2 className="mt-2.5 text-[clamp(1.85rem,3.1vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#171012]">
            Three objective tests,{' '}
            <span className="font-editorial italic font-normal text-[#991B2E]">
              under one roof.
            </span>
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {TEST_METHODS.map((test) => (
            <article
              key={test.id}
              id={test.id}
              className="flex scroll-mt-24 flex-col justify-between rounded-[22px] border border-[#E8E0E3] bg-white p-7"
            >
              <div>
                <span className="inline-block rounded-full bg-[#F8F3F5] px-3 py-1 text-[11px] font-semibold text-[#991B2E]">
                  {test.badge}
                </span>
                <h3 className="mt-4 text-[20px] font-semibold text-[#171012]">{test.title}</h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4A3F43]">{test.summary}</p>

                <dl className="mt-5 space-y-2.5 border-t border-[#EFE9EB] pt-5 text-[13px]">
                  <div>
                    <dt className="font-semibold text-[#171012]">Duration:</dt>
                    <dd className="text-[#4A3F43]">{test.duration}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#171012]">Patient Comfort:</dt>
                    <dd className="text-[#4A3F43]">{test.comfort}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#171012]">Ideal For:</dt>
                    <dd className="text-[#4A3F43]">{test.bestFor}</dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() => onOpenBooking(`Testing Enquiry: ${test.title}`)}
                className="mt-7 inline-flex min-h-[42px] w-full items-center justify-center rounded-full border border-[#E2D6DA] bg-[#FAF8F9] py-2.5 text-[12.5px] font-semibold text-[#171012] transition-colors hover:border-[#991B2E] hover:bg-[#991B2E] hover:text-white cursor-pointer"
              >
                Enquire for {test.title}
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive 40+ Allergen Panel Explorer */}
      <section className="border-y border-[#EAE2E4] bg-[#F8F6F7] py-16 md:py-22">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[600px]">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
                <ShieldCheck className="h-3.5 w-3.5" />
                40+ Allergen Panel Explorer
              </p>
              <h2 className="mt-2.5 text-[clamp(1.85rem,3.1vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#171012]">
                Check the allergens we screen
              </h2>
            </div>

            {/* Search Filter Input */}
            <div className="relative w-full max-w-[340px]">
              <label htmlFor="allergen-search" className="sr-only">
                Search allergens
              </label>
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#76686D]" />
              <input
                id="allergen-search"
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search e.g. dust, milk, pollen, nickel..."
                className="w-full rounded-full border border-[#E2D6DA] bg-white py-2.5 pr-4 pl-10 text-[13.5px] text-[#171012] placeholder:text-[#8E7F85] focus:border-[#991B2E] focus:outline-none"
              />
            </div>
          </div>

          {/* Category Tabs */}
          {!trimmed && (
            <div className="mt-8 flex flex-wrap gap-2">
              {ALLERGEN_PANELS.map((panel) => {
                const active = panel.id === activePanelId
                return (
                  <button
                    key={panel.id}
                    type="button"
                    onClick={() => setActivePanelId(panel.id)}
                    className={`min-h-[40px] rounded-full border px-4 py-2 text-[12.5px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[#991B2E] bg-[#991B2E] text-white'
                        : 'border-[#E5DCE0] bg-white text-[#4A3F43] hover:border-[#991B2E] hover:text-[#991B2E]'
                    }`}
                  >
                    {panel.label} ({panel.count})
                  </button>
                )
              })}
            </div>
          )}

          {/* Panel Grid */}
          <div className="mt-6 rounded-[22px] border border-[#E8E0E3] bg-white p-6 md:p-8">
            <p className="text-[14px] text-[#4A3F43]">
              {trimmed
                ? `Showing ${displayedAllergens.length} matching allergen(s) for "${searchTerm}"`
                : activePanel.summary}
            </p>

            {displayedAllergens.length === 0 ? (
              <div className="mt-6 rounded-xl bg-[#FAF8F9] p-6 text-center text-[14px] text-[#4A3F43]">
                No direct match in this preview list—our clinic screens additional region-specific
                allergens upon request.{' '}
                <button
                  type="button"
                  onClick={() => onOpenBooking(`Specific Allergen Enquiry: ${searchTerm}`)}
                  className="font-semibold text-[#991B2E] underline cursor-pointer"
                >
                  Ask our lab desk
                </button>
              </div>
            ) : (
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {displayedAllergens.map(({ item, group }) => (
                  <div
                    key={`${group}-${item}`}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#EFE9EB] bg-[#FAF8F9] px-4 py-3 text-[13.5px] font-medium text-[#171012]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#991B2E]" />
                      {item}
                    </span>
                    {trimmed && (
                      <span className="shrink-0 text-[11px] font-normal text-[#76686D]">
                        {group}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pre-Test Preparation Checklist + Safety Note */}
      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 md:py-22">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
              <ClipboardCheck className="h-3.5 w-3.5" />
              Pre-Test Preparation
            </p>
            <h2 className="mt-2.5 text-[clamp(1.85rem,3vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#171012]">
              How to prepare for{' '}
              <span className="font-editorial italic font-normal text-[#991B2E]">
                accurate results.
              </span>
            </h2>
            <p className="mt-3.5 text-[14.5px] leading-[1.7] text-[#4A3F43]">
              Following these simple guidelines ensures your skin prick or spirometry study yields
              crystal-clear readings on your very first visit.
            </p>

            <div className="mt-6 space-y-3 rounded-[20px] border border-[#E8E0E3] bg-[#FAF8F9] p-6 text-[13.5px] text-[#4A3F43]">
              <div className="flex items-center gap-2 font-semibold text-[#171012]">
                <Clock className="h-4 w-4 text-[#991B2E]" />
                <span>Pediatric &amp; Senior Safety</span>
              </div>
              <p className="leading-[1.6]">
                All allergy testing is conducted under direct medical supervision inside our clinic
                with child-friendly micro-lancets and dedicated observation support.
              </p>
            </div>

            <div className="mt-7">
              <DentaviaPillButton onClick={() => onOpenBooking('Allergy Testing & PFT Slot')}>
                Schedule Diagnostic Slot
              </DentaviaPillButton>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[22px] border border-[#E8E0E3] bg-white p-7 md:p-8">
              <div className="flex items-center justify-between border-b border-[#EFE9EB] pb-4">
                <h3 className="text-[17px] font-semibold text-[#171012]">
                  Interactive Pre-Test Checklist
                </h3>
                <Wind className="h-4.5 w-4.5 text-[#991B2E]" />
              </div>

              <ul className="mt-5 space-y-3">
                {PREP_CHECKLIST.map((tip, idx) => {
                  const done = Boolean(checkedPrep[idx])
                  return (
                    <li key={tip}>
                      <button
                        type="button"
                        onClick={() => setCheckedPrep((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                        className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors cursor-pointer ${
                          done
                            ? 'border-[#C9A5AE] bg-[#FAF5F6]'
                            : 'border-[#EFE9EB] bg-white hover:border-[#D9C7CC]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border ${
                            done
                              ? 'border-[#991B2E] bg-[#991B2E] text-white'
                              : 'border-[#CFC2C6] bg-white'
                          }`}
                        >
                          {done && <Check className="h-3 w-3" />}
                        </span>
                        <span
                          className={`text-[13.5px] leading-[1.6] ${
                            done ? 'text-[#84767B] line-through' : 'text-[#2E2427]'
                          }`}
                        >
                          {tip}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
