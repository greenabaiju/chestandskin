import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown, ChevronRight, ClipboardCheck } from 'lucide-react'
import { useState } from 'react'
import DentaviaPillButton from './DentaviaPillButton'

const VISIT_STEPS = [
  {
    num: '01',
    title: 'Submit your appointment enquiry',
    body: 'Choose Morning, Afternoon, or Evening and share whether you are visiting for chest, skin, or allergy concerns.',
  },
  {
    num: '02',
    title: 'Unhurried evaluation & in-clinic testing',
    body: 'Dr. Babu reviews your full history and conducts computerized Spirometry (PFT) or gentle allergy testing if clinically indicated.',
  },
  {
    num: '03',
    title: 'Clear written relief & prevention plan',
    body: 'Leave with your test reports explained clearly, verified inhaler/skin regimens, and practical trigger-avoidance guidance.',
  },
]

const PREP_TABS = [
  {
    id: 'allergy',
    label: 'Allergy Testing',
    headline: 'Before Skin Prick or Patch Testing',
    tips: [
      'Pause oral antihistamines (cetirizine, fexofenadine, levocetirizine) 48–72 hours prior if safe—confirm with our clinic desk.',
      'Avoid lotions, oils, or steroid creams on your forearms or upper back on the morning of testing.',
      'Continue essential asthma inhalers as prescribed unless advised otherwise.',
      'Set aside 40–45 relaxed minutes in-clinic for accurate skin reaction reading.',
    ],
  },
  {
    id: 'lung',
    label: 'Spirometry (PFT)',
    headline: 'Before Lung Function Testing',
    tips: [
      'Avoid heavy meals or strenuous exercise for 1–2 hours before your breathing test.',
      'Wear comfortable, loose-fitting clothing that allows unrestricted deep breathing.',
      'Avoid smoking or strong caffeine for 4–6 hours prior for accurate baseline airflow curves.',
      'Bring your current inhalers so Dr. Babu can also check inhalation technique.',
    ],
  },
  {
    id: 'bring',
    label: 'What to Bring',
    headline: 'First-Visit Documents Checklist',
    tips: [
      'Any previous chest X-rays, CT scans, IgE/CBC blood results, or old spirometry reports.',
      'Photos or packaging of inhalers, tablets, and skin creams used over the past 3 months.',
      'Brief notes on when flare-ups occur (night, seasonal changes, dust, or specific foods).',
      'Arrive 10 minutes early for calm registration and oxygen saturation screening.',
    ],
  },
]

export default function PatientCareAndReviewsSection({ onOpenBooking }) {
  const [openStep, setOpenStep] = useState(0)
  const [activePrep, setActivePrep] = useState('allergy')
  const [checkedItems, setCheckedItems] = useState({})

  const currentPrep = PREP_TABS.find((t) => t.id === activePrep) || PREP_TABS[0]

  return (
    <section
      id="new-patients"
      className="border-y border-[#EAE2E4] bg-[#F8F6F7] py-18 md:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left (5 cols): Deep Crimson Numbered First-Visit Accordion */}
          <div className="flex flex-col justify-between rounded-[24px] bg-gradient-to-br from-[#6D0F20] via-[#891529] to-[#9E1A30] p-7 text-white lg:col-span-5 lg:p-9">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/75">
                Your First Visit
              </p>
              <h2 className="mt-2.5 text-[clamp(1.75rem,2.8vw,2.45rem)] font-medium leading-[1.1] tracking-[-0.025em]">
                Three calm steps to{' '}
                <span className="font-editorial italic font-normal text-white/95">
                  clear answers.
                </span>
              </h2>

              <div className="mt-7 divide-y divide-white/20 border-y border-white/20">
                {VISIT_STEPS.map((step, idx) => {
                  const active = openStep === idx
                  return (
                    <div key={step.num} className="py-4.5">
                      <button
                        type="button"
                        onClick={() => setOpenStep(idx)}
                        aria-expanded={active}
                        className="flex w-full items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`text-[20px] font-light tabular-nums ${
                              active ? 'text-white' : 'text-white/45'
                            }`}
                          >
                            {step.num}
                          </span>
                          <span
                            className={`text-[15.5px] font-medium ${
                              active ? 'text-white' : 'text-white/70 hover:text-white'
                            }`}
                          >
                            {step.title}
                          </span>
                        </div>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                            active
                              ? 'bg-white text-[#891529]'
                              : 'border border-white/35 text-white'
                          }`}
                        >
                          {active ? (
                            <ChevronDown className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronRight className="h-3.5 w-3.5" />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {active && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <p className="mt-2.5 pl-9 text-[13.5px] leading-[1.62] text-white/86">
                              {step.body}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="mt-8">
              <DentaviaPillButton
                variant="white"
                onClick={() => onOpenBooking('First Visit Appointment Enquiry')}
              >
                Book Your First Visit
              </DentaviaPillButton>
            </div>
          </div>

          {/* Right (7 cols): Crisp White Interactive Preparation Checklist */}
          <div className="flex flex-col justify-between rounded-[24px] border border-[#E8E0E3] bg-white p-7 lg:col-span-7 lg:p-9">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EFE9EB] pb-5">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.13em] text-[#991B2E]">
                    <ClipboardCheck className="h-3.5 w-3.5" />
                    Pre-Visit Preparation Checklist
                  </p>
                  <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.025em] text-[#171012]">
                    {currentPrep.headline}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1 rounded-full border border-[#E6DCE0] bg-[#F8F6F7] p-1">
                  {PREP_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActivePrep(tab.id)}
                      className={`rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                        activePrep === tab.id
                          ? 'bg-[#991B2E] text-white'
                          : 'text-[#574B4F] hover:text-[#171012]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <ul className="mt-6 space-y-2.5">
                {currentPrep.tips.map((tip, idx) => {
                  const key = `${currentPrep.id}-${idx}`
                  const done = Boolean(checkedItems[key])
                  return (
                    <li key={key}>
                      <button
                        type="button"
                        onClick={() =>
                          setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }))
                        }
                        className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                          done
                            ? 'border-[#C9A5AE] bg-[#FAF5F6]'
                            : 'border-[#EFE9EB] bg-white hover:border-[#D9C7CC]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition-colors ${
                            done
                              ? 'border-[#991B2E] bg-[#991B2E] text-white'
                              : 'border-[#CFC2C6] bg-white'
                          }`}
                        >
                          {done && <Check className="h-3 w-3" />}
                        </span>
                        <span
                          className={`text-[13.5px] leading-[1.58] ${
                            done ? 'text-[#84767B] line-through' : 'text-[#352B2E]'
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

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFE9EB] pt-4 text-[12.5px] text-[#6E6065]">
              <span>Check with our desk before stopping any regular medication.</span>
              <button
                type="button"
                onClick={() => onOpenBooking('Pre-Visit Preparation Question')}
                className="font-semibold text-[#991B2E] hover:underline cursor-pointer"
              >
                Ask Clinic Desk →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
