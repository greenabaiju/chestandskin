import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Minus,
  PhoneCall,
  Plus,
  ShieldCheck,
  Sparkles,
  Wind,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ClinicLocationAndEnquirySection from './ClinicLocationAndEnquirySection'
import {
  HealthAdviceGrid,
  MasonryCareTeamSection,
  OrbitalSpecialtiesShowcase,
  StackingStoryDeck,
} from './DentaviaFeatures'
import DentaviaPillButton from './DentaviaPillButton'
import DoctorAndFeesSection from './DoctorAndFeesSection'
import PatientCareAndReviewsSection from './PatientCareAndReviewsSection'

/* ============================================================================
 * DATA — CURATED FOR DR. BABU'S CHEST & SKIN ALLERGY SPECIALITY CLINIC
 * ========================================================================== */
const APPROACH_ITEMS = [
  {
    id: 'diagnosis',
    title: 'Integrated Chest, Skin & Allergy Diagnosis',
    body: 'Respiratory allergies, asthma, chronic cough, eczema, and hives frequently share the same immune triggers. Dr. Babu evaluates airways and skin together to identify the underlying cause rather than masking symptoms.',
    image: '/images/clinic-consultation.jpg',
    caption: 'Specialist Consultation Suite · Dr. Babu',
  },
  {
    id: 'testing',
    title: 'In-House Spirometry & Painless Allergy Testing',
    body: 'Computerized Pulmonary Function Testing (Spirometry) and 40+ allergen skin prick and patch testing are performed calmly inside our clinic, giving you clear diagnostic answers the very same day.',
    image: '/images/clinic-lab-suite.jpg',
    caption: 'In-House Pulmonary & Allergy Lab',
  },
  {
    id: 'care',
    title: 'Unhurried, Evidence-Based Care for Every Age',
    body: 'Structured inhaler optimization, steroid-sparing dermatology regimens, and personalized allergen immunotherapy designed safely for children, adults, and seniors.',
    image: '/images/cardia-lungs-preview.jpg',
    caption: 'Calm, Patient-First Clinical Experience',
  },
]

const PROMO_DRIVES = [
  {
    id: 'lung-allergy',
    tab: '01 · Lung & Allergy Screening',
    badge: 'Preventive Health Package',
    title: 'Complete Asthma, Allergy & Lung Function Screening',
    subtitle:
      'Computerized Spirometry (PFT), respiratory airway check, allergy trigger review, and a 1-on-1 consultation with Dr. Babu in one structured visit.',
    highlights: [
      'Same-day Spirometry (PFT) airflow curve',
      'Dust, pollen & food trigger assessment',
      'Written breathing & prevention protocol',
    ],
    statValue: '3-in-1',
    statLabel: 'Spirometry, Allergy Screen & Review',
    topic: 'Complete Asthma, Allergy & Lung Screening',
  },
  {
    id: 'skin-allergy',
    tab: '02 · Skin Allergy Evaluation',
    badge: 'Dermatology Speciality Drive',
    title: 'Skin Allergy, Eczema & Chronic Hives Evaluation',
    subtitle:
      'Move beyond temporary creams. Identify exact contact, dietary, and environmental triggers behind persistent itching, eczema flare-ups, and chronic urticaria.',
    highlights: [
      'Prick & patch testing guidance',
      'Steroid-sparing barrier repair plan',
      'Long-term flare prevention roadmap',
    ],
    statValue: '40+',
    statLabel: 'Common Allergens Evaluated',
    topic: 'Skin Allergy & Eczema Evaluation',
  },
  {
    id: 'seasonal-cough',
    tab: '03 · Seasonal Cough & Sinus',
    badge: 'All-Age Respiratory Care',
    title: 'Persistent Cough, Sinus & Wheezing Relief Clinic',
    subtitle:
      'Focused evaluation for lingering night cough, allergic rhinitis, post-viral breathlessness, and weather-triggered asthma flare-ups.',
    highlights: [
      'Oxygen saturation & airway check',
      'Inhaler technique & dose optimization',
      'Gentle pediatric & senior protocols',
    ],
    statValue: 'Same Day',
    statLabel: 'In-Clinic Respiratory Workup',
    topic: 'Seasonal Cough & Sinus Relief Consultation',
  },
]

const DIAGNOSTIC_HIGHLIGHTS = [
  {
    tag: 'Allergy Testing Suite',
    title: 'Skin Prick & Contact Patch Allergy Testing',
    description:
      'Pinpoint dust mites, pollens, molds, foods, and contact chemicals accurately in one supervised session.',
    topic: 'Allergy Testing (Skin Prick / Patch)',
    to: '/allergy-testing',
  },
  {
    tag: 'Pulmonary Function Lab',
    title: 'Computerized Spirometry (PFT) & Oxygen Profiling',
    description:
      'Fast, painless lung-capacity assessment to diagnose asthma, COPD, and chronic bronchitis with precision.',
    topic: 'Spirometry (PFT) Lung Function Test',
    to: '/allergy-testing#spirometry',
  },
]

const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Specialties' },
  { id: 'chest', label: 'Chest & Pulmonology' },
  { id: 'skin', label: 'Skin & Dermatology' },
  { id: 'allergy', label: 'Allergy & Immunology' },
]

const COMMON_SYMPTOMS = [
  { label: 'Persistent Cough', category: 'chest', topic: 'Persistent Cough Evaluation' },
  { label: 'Wheezing & Asthma', category: 'chest', topic: 'Asthma & Wheezing Consultation' },
  { label: 'Eczema & Itching', category: 'skin', topic: 'Eczema & Itching Dermatology Care' },
  { label: 'Hives (Urticaria)', category: 'skin', topic: 'Chronic Urticaria (Hives) Care' },
  { label: 'Dust & Sinus Allergy', category: 'allergy', topic: 'Dust & Sinus Allergy Testing' },
  { label: 'Shortness of Breath', category: 'chest', topic: 'Spirometry (PFT) & Breathlessness Check' },
]

const SERVICES = [
  {
    slug: 'chest-pulmonology',
    category: 'chest',
    code: '01',
    specialty: 'Chest & Pulmonology',
    title: 'Asthma, COPD & Respiratory Care',
    sceneIndex: 0,
    icon: Wind,
    metric: 'In-House PFT',
    metricLabel: 'Computerized spirometry & airway lab',
    description:
      'Structured diagnosis and long-term control for wheezing, breathlessness, persistent cough, bronchitis, and post-infectious lung recovery.',
    items: [
      'Bronchial asthma & childhood wheezing care',
      'COPD, emphysema & chronic bronchitis management',
      'Computerized Spirometry (PFT) & peak flow charting',
      'Persistent chronic cough & chest tightness workup',
      'Snoring, sleep apnea & chest infection treatment',
    ],
  },
  {
    slug: 'skin-dermatology',
    category: 'skin',
    code: '02',
    specialty: 'Skin & Dermatology',
    title: 'Clinical Skin & Hair Dermatology',
    sceneIndex: 1,
    icon: Sparkles,
    metric: 'Root-Cause',
    metricLabel: 'Evidence-based dermatology protocols',
    description:
      'Medical-grade dermatology resolving chronic skin inflammation, allergic rashes, infections, acne, pigmentation, and scalp disorders.',
    items: [
      'Eczema, atopic dermatitis & sensitive skin repair',
      'Chronic urticaria (hives), itching & contact rashes',
      'Psoriasis & recurring inflammatory skin conditions',
      'Acne, pigmentation, dark spots & scar management',
      'Fungal, bacterial skin infections & hair fall care',
    ],
  },
  {
    slug: 'allergy-immunology',
    category: 'allergy',
    code: '03',
    specialty: 'Allergy & Immunology',
    title: 'Allergy Testing & Immunotherapy',
    sceneIndex: 1,
    icon: ShieldCheck,
    metric: '40+ Panels',
    metricLabel: 'Inhaled, food & contact trigger screening',
    description:
      'Comprehensive detection of respiratory, dietary, and contact allergens with targeted medical care and long-term desensitization.',
    items: [
      'Skin prick testing for dust, pollen, mold & food',
      'Patch testing for cosmetic, metal & workplace rashes',
      'Allergic rhinitis, chronic sinusitis & sneezing relief',
      'Drug & food allergy counselling and safety plans',
      'Allergen immunotherapy for sustained remission',
    ],
  },
]

const CLINIC_SUITES = [
  {
    tag: 'Pulmonary Lab',
    title: 'Spirometry (PFT) Suite',
    detail: 'Computerized lung volume, airflow curves & bronchodilator testing in 15 minutes.',
    image: '/images/clinic-lab-suite.jpg',
    topic: 'Spirometry (PFT) Suite Booking',
  },
  {
    tag: 'Specialist Room',
    title: "Dr. Babu's Consultation Suite",
    detail: 'Unhurried chest, asthma & allergy evaluation with clear digital report walkthroughs.',
    image: '/images/clinic-consultation.jpg',
    topic: "Dr. Babu's Specialist Consultation",
  },
  {
    tag: 'Allergy Bay',
    title: 'Prick & Patch Testing Suite',
    detail: 'Gentle, supervised skin prick & contact patch testing across 40+ local allergens.',
    image: '/images/cardia-heart-preview.jpg',
    topic: 'Allergy Prick & Patch Testing Suite',
  },
  {
    tag: 'Day Care',
    title: 'Asthma & Nebulization Care',
    detail: 'Calm breathing stabilization, inhaler coaching & acute flare-up support.',
    image: '/images/cardia-lungs-preview.jpg',
    topic: 'Asthma & Nebulization Care Enquiry',
  },
]

export default function HomeSections({ onSelectScene, onOpenBooking }) {
  const [activeApproach, setActiveApproach] = useState(APPROACH_ITEMS[0].id)
  const [activePromoIdx, setActivePromoIdx] = useState(0)
  const [activeCategory, setActiveCategory] = useState('all')

  const suitesRef = useRef(null)
  const [canPrevSuite, setCanPrevSuite] = useState(false)
  const [canNextSuite, setCanNextSuite] = useState(true)

  const currentApproach =
    APPROACH_ITEMS.find((item) => item.id === activeApproach) || APPROACH_ITEMS[0]
  const currentPromo = PROMO_DRIVES[activePromoIdx]
  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory)

  const updateSuiteButtons = () => {
    const el = suitesRef.current
    if (!el) return
    setCanPrevSuite(el.scrollLeft > 8)
    setCanNextSuite(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
  }

  useEffect(() => {
    updateSuiteButtons()
    window.addEventListener('resize', updateSuiteButtons)
    return () => window.removeEventListener('resize', updateSuiteButtons)
  }, [])

  return (
    <div className="relative z-20 bg-white text-[#171012]">
      {/* =====================================================================
          1. CLINIC INTRODUCTION + PHOTO-SYNCED APPROACH + URGENT CARE BAR
      ===================================================================== */}
      <section
        id="clinic-intro"
        className="mx-auto max-w-[1240px] px-5 pt-20 pb-18 sm:px-8 md:pt-26 md:pb-22"
      >
        {/* Executive Header & Key Clinical Credentials Strip */}
        <div className="grid gap-8 border-b border-[#EAE2E4] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
              Clinic Introduction
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#171012]">
              Dr. Babu&apos;s Chest &amp; Skin Allergy{' '}
              <span className="font-editorial italic font-normal text-[#991B2E]">
                Speciality Clinic
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[15.5px] leading-[1.7] text-[#4A3F43]">
              A dedicated medical centre uniting Pulmonary Medicine, Clinical Dermatology, and
              Scientific Allergy Diagnostics—delivering calm, evidence-based care for children,
              adults, and seniors under one roof.
            </p>
          </div>
        </div>

        {/* Clean 4-Metric Institutional Trust Strip */}
        <div className="grid grid-cols-2 gap-6 border-b border-[#EAE2E4] py-8 md:grid-cols-4">
          {[
            { value: '15+ Years', label: 'Specialist chest & allergy practice' },
            { value: '3-in-1 Care', label: 'Pulmonology, skin & immunology united' },
            { value: 'Same-Day', label: 'Spirometry (PFT) & allergy testing' },
            { value: 'All Ages', label: 'Pediatric, adult & senior protocols' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-[22px] font-semibold tracking-[-0.03em] text-[#171012] md:text-[24px]">
                {stat.value}
              </div>
              <div className="mt-1 text-[12px] text-[#6E6065]">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Dentavia Photo-Synced Care Philosophy Accordion (50/50 Split) */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h3 className="text-[clamp(1.7rem,2.7vw,2.35rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#171012]">
              Root-cause medicine,{' '}
              <span className="font-editorial italic font-normal text-[#991B2E]">
                explained clearly.
              </span>
            </h3>

            <div className="mt-7 divide-y divide-[#EAE2E4] border-y border-[#EAE2E4]">
              {APPROACH_ITEMS.map((item) => {
                const open = item.id === activeApproach
                return (
                  <div key={item.id} className="py-5">
                    <button
                      type="button"
                      onClick={() => setActiveApproach(item.id)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span
                        className={`text-[16.5px] font-medium tracking-[-0.02em] transition-colors md:text-[18px] ${
                          open ? 'text-[#171012]' : 'text-[#786A6F] hover:text-[#171012]'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                          open
                            ? 'bg-[#991B2E] text-white'
                            : 'bg-[#F8F5F6] text-[#991B2E] ring-1 ring-[#E6DCE0]'
                        }`}
                      >
                        {open ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="mt-3 max-w-[500px] text-[14.5px] leading-[1.68] text-[#4A3F43]">
                            {item.body}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <DentaviaPillButton onClick={() => onOpenBooking('Specialist Consultation Enquiry')}>
                Appointment Enquiry
              </DentaviaPillButton>
              <Link
                to="/about"
                className="px-2 py-2 text-[13px] font-semibold text-[#4A3F43] transition-colors hover:text-[#991B2E]"
              >
                About Dr. Babu &amp; Clinic →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3.35] w-full overflow-hidden rounded-[22px] border border-[#EAE2E4] bg-[#F3EEF0]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentApproach.id}
                  src={currentApproach.image}
                  alt={currentApproach.caption}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171012]/65 via-[#171012]/15 to-transparent p-5">
                <span className="inline-block rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-[#171012]">
                  {currentApproach.caption}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Restrained Same-Day Urgent Flare-Up Bar */}
        <div className="mt-14 flex flex-col justify-between gap-5 rounded-[18px] border border-[#E8DADF] border-l-4 border-l-[#991B2E] bg-[#F9F6F7] px-6 py-5 md:flex-row md:items-center md:px-7">
          <div className="flex items-start gap-3.5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#991B2E]" />
            <div>
              <div className="text-[14.5px] font-semibold text-[#171012]">
                Priority Same-Day Care for Acute Asthma Flare-Ups or Sudden Allergic Hives
              </div>
              <p className="mt-0.5 text-[12.5px] leading-[1.55] text-[#574B4F]">
                Dedicated daily slots are reserved for urgent wheezing and acute skin reactions
                during clinic hours (Mon – Sat). For severe throat swelling or emergency distress,
                please visit the nearest hospital ER immediately.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking('Urgent Flare-Up / Priority Same-Day Slot')}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#991B2E] bg-white px-5 py-2.5 text-[12px] font-semibold text-[#991B2E] transition-colors hover:bg-[#991B2E] hover:text-white cursor-pointer"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>Request Priority Slot</span>
          </button>
        </div>
      </section>

      {/* =====================================================================
          DENTAVIA FEATURE: 3D ORBITAL FROSTED-GLASS SPECIALTIES CAROUSEL
      ===================================================================== */}
      <OrbitalSpecialtiesShowcase />

      {/* =====================================================================
          2. PROMOTIONAL HEALTH DRIVES & SCREENING BANNERS
      ===================================================================== */}
      <section
        id="promotions"
        className="border-y border-[#EAE2E4] bg-[#F8F6F7] py-18 md:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
                Clinic Health Drives &amp; Promotions
              </p>
              <h2 className="mt-2.5 text-[clamp(1.85rem,3.1vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#171012]">
                Preventive Screening Packages
              </h2>
            </div>

            {/* Clean Architectural Tab Switcher */}
            <div className="flex flex-wrap gap-1.5 rounded-full border border-[#E5DCE0] bg-white p-1">
              {PROMO_DRIVES.map((drive, idx) => (
                <button
                  key={drive.id}
                  type="button"
                  onClick={() => setActivePromoIdx(idx)}
                  className={`rounded-full px-4 py-2 text-[11.5px] font-medium transition-colors cursor-pointer ${
                    idx === activePromoIdx
                      ? 'bg-[#991B2E] text-white'
                      : 'text-[#574B4F] hover:text-[#171012]'
                  }`}
                >
                  {drive.tab}
                </button>
              ))}
            </div>
          </div>

          {/* Dignified Deep-Crimson Executive Banner */}
          <div className="mt-8 overflow-hidden rounded-[24px] bg-gradient-to-br from-[#6B0F1F] via-[#891529] to-[#9E1A30] p-7 text-white md:p-11">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPromo.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-8">
                  <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-white/95">
                    {currentPromo.badge}
                  </span>

                  <h3 className="mt-4 text-[clamp(1.6rem,2.8vw,2.35rem)] font-medium leading-[1.12] tracking-[-0.03em]">
                    {currentPromo.title}
                  </h3>

                  <p className="mt-3 max-w-[620px] text-[14px] leading-[1.65] text-white/82">
                    {currentPromo.subtitle}
                  </p>

                  <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
                    {currentPromo.highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 text-[12.5px] text-white/92"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/80" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-6 rounded-[18px] border border-white/20 bg-black/15 p-6 lg:col-span-4">
                  <div>
                    <div className="text-[30px] font-semibold leading-none tracking-[-0.03em]">
                      {currentPromo.statValue}
                    </div>
                    <p className="mt-1.5 text-[12.5px] text-white/80">{currentPromo.statLabel}</p>
                  </div>

                  <DentaviaPillButton
                    variant="white"
                    onClick={() => onOpenBooking(currentPromo.topic)}
                    className="w-full justify-between"
                  >
                    Enquire for Package
                  </DentaviaPillButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 2 Clean Companion Diagnostic Highlights */}
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {DIAGNOSTIC_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between gap-5 rounded-[20px] border border-[#E8E0E3] bg-white p-6 transition-colors hover:border-[#C9B3BA] sm:flex-row sm:items-center"
              >
                <div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.11em] text-[#991B2E]">
                    {item.tag}
                  </span>
                  <h3 className="mt-1.5 text-[17px] font-semibold tracking-[-0.02em] text-[#171012]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.58] text-[#574B4F]">
                    {item.description}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2 self-start sm:self-center">
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1 rounded-full border border-[#E2D6DA] bg-[#FAF8F9] px-4 py-2 text-[12px] font-semibold text-[#171012] transition-colors hover:border-[#991B2E] hover:text-[#991B2E]"
                  >
                    <span>Explore Lab</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. SERVICES OVERVIEW
      ===================================================================== */}
      <section
        id="services"
        className="mx-auto max-w-[1240px] px-5 py-18 sm:px-8 md:py-24"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[580px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
              Services Overview
            </p>
            <h2 className="mt-2.5 text-[clamp(1.95rem,3.4vw,2.95rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#171012]">
              Clinical expertise across{' '}
              <span className="font-editorial italic font-normal text-[#991B2E]">
                chest, skin, and allergy.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-full border border-[#E5DCE0] bg-[#F8F6F7] p-1">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[38px] rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#991B2E] text-white'
                    : 'text-[#4A3F43] hover:text-[#171012]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Patient-Friendly Quick Symptom Bar */}
        <div className="mt-7 flex flex-wrap items-center gap-2 rounded-2xl border border-[#EAE2E4] bg-[#FAF8F9] px-5 py-3.5">
          <span className="mr-1 text-[12px] font-semibold text-[#5C4F54]">
            Visiting for a specific symptom?
          </span>
          {COMMON_SYMPTOMS.map((sym) => (
            <button
              key={sym.label}
              type="button"
              onClick={() => {
                setActiveCategory(sym.category)
                onOpenBooking(sym.topic)
              }}
              className="rounded-full border border-[#E5DCE0] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#352B2E] transition-colors hover:border-[#991B2E] hover:text-[#991B2E] cursor-pointer"
            >
              {sym.label}
            </button>
          ))}
        </div>

        <div
          className={`mt-11 grid gap-6 ${
            filteredServices.length === 1 ? 'max-w-[760px]' : 'lg:grid-cols-3'
          }`}
        >
          {filteredServices.map((service) => {
            const Icon = service.icon
            return (
              <article
                key={service.code}
                className="flex flex-col justify-between rounded-[22px] border border-[#E8E0E3] bg-white p-7 transition-all hover:border-[#C9B0B8] hover:shadow-[0_18px_45px_-30px_rgba(23,16,18,0.2)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.09em] text-[#991B2E]">
                      <Icon className="h-4 w-4" />
                      {service.specialty}
                    </span>
                    <span className="text-[12px] font-medium text-[#A39499]">{service.code}</span>
                  </div>

                  <h3 className="mt-4 text-[20px] font-semibold leading-[1.24] tracking-[-0.025em] text-[#171012]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.64] text-[#4A3F43]">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#EFE9EB] pt-5">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] text-[#352B2E]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#991B2E]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-[#EFE9EB] pt-5">
                  <div className="mb-4 flex items-baseline justify-between">
                    <span className="text-[15px] font-semibold text-[#171012]">
                      {service.metric}
                    </span>
                    <span className="text-[11px] text-[#76686D]">{service.metricLabel}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenBooking(service.title)}
                      className="cardia-cta-btn flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-[12px] font-medium text-white cursor-pointer"
                    >
                      <span>Enquire</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1 rounded-full border border-[#E2D6DA] bg-white px-3.5 py-2.5 text-[12px] font-semibold text-[#171012] transition-colors hover:border-[#991B2E] hover:text-[#991B2E]"
                    >
                      <span>Details</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onSelectScene(service.sceneIndex)}
                      title="View in 3D Hero"
                      className="rounded-full border border-[#E2D6DA] bg-[#FAF8F9] px-3 py-2.5 text-[11.5px] font-medium text-[#4E4246] transition-colors hover:border-[#991B2E] hover:text-[#991B2E] cursor-pointer"
                    >
                      3D ↑
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* =====================================================================
          4. CLINICAL SUITES CAROUSEL (DENTAVIA HOVER-REVEAL + TERMINAL STAT)
      ===================================================================== */}
      <section id="suites" className="border-t border-[#EAE2E4] bg-[#F8F6F7] py-18 md:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-[540px]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
                In-House Facilities
              </p>
              <h2 className="mt-2.5 text-[clamp(1.85rem,3.2vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#171012]">
                Dedicated diagnostic &amp; care suites
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!canPrevSuite}
                onClick={() => suitesRef.current?.scrollBy({ left: -330, behavior: 'smooth' })}
                aria-label="Previous clinical suite"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2D6DA] bg-white text-[#171012] transition-colors hover:border-[#991B2E] hover:text-[#991B2E] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={!canNextSuite}
                onClick={() => suitesRef.current?.scrollBy({ left: 330, behavior: 'smooth' })}
                aria-label="Next clinical suite"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2D6DA] bg-white text-[#171012] transition-colors hover:border-[#991B2E] hover:text-[#991B2E] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={suitesRef}
            onScroll={updateSuiteButtons}
            className="mt-9 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3"
          >
            {CLINIC_SUITES.map((suite) => (
              <div
                key={suite.title}
                className="group relative h-[360px] w-[280px] shrink-0 snap-start overflow-hidden rounded-[22px] bg-[#ECE5E8] sm:w-[295px]"
              >
                <img
                  src={suite.image}
                  alt={suite.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#190B0E]/82 via-[#190B0E]/15 to-transparent transition-opacity duration-300 group-hover:opacity-0" />
                <div className="absolute inset-0 bg-[#5C0D1D] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <span className="absolute top-4 left-4 z-10 rounded-full bg-white/95 px-3 py-1 text-[10.5px] font-semibold text-[#171012] transition-colors duration-300 group-hover:bg-white/15 group-hover:text-white">
                  {suite.tag}
                </span>

                <div className="absolute inset-x-5 bottom-5 z-10 text-white">
                  <h3 className="text-[20px] font-semibold leading-[1.2] tracking-[-0.02em]">
                    {suite.title}
                  </h3>
                  <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-300 group-hover:mt-2.5 group-hover:grid-rows-[1fr] group-hover:opacity-100">
                    <div className="overflow-hidden">
                      <p className="text-[12.5px] leading-[1.55] text-white/82">{suite.detail}</p>
                      <button
                        type="button"
                        onClick={() => onOpenBooking(suite.topic)}
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-[#171012] transition-colors hover:bg-[#F7F1F3] cursor-pointer"
                      >
                        <span>Book Slot</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#991B2E]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Terminal Architectural Summary Card */}
            <div className="flex h-[360px] w-[280px] shrink-0 snap-start flex-col justify-between rounded-[22px] bg-[#24070D] p-7 text-white sm:w-[295px]">
              <span className="self-start rounded-full border border-white/20 px-3 py-1 text-[10.5px] font-medium text-white/85">
                All In One Centre
              </span>
              <div>
                <div className="flex items-baseline gap-1 text-[52px] font-semibold leading-none tracking-[-0.04em]">
                  <Activity className="mr-1 h-7 w-7 text-[#E6A5B0]" />
                  <span>40+</span>
                </div>
                <p className="mt-3 text-[13px] leading-[1.55] text-white/78">
                  Allergen panels &amp; computerized lung spirometry available directly in-clinic.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenBooking('Complete Diagnostic Lab Enquiry')}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-[12px] font-semibold text-[#171012] transition-colors hover:bg-[#F7F1F3] cursor-pointer"
                >
                  <span>Enquire Testing</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#991B2E]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5–9. LEAD PHYSICIAN & FEE GUIDE -> STICKY MASONRY CARE TEAM ->
               FIRST VISIT & CHECKLIST -> STACKING PATIENT STORY DECK ->
               HEALTH ADVICE ARTICLES -> INLINE ENQUIRY, HOURS & FAQ
      ===================================================================== */}
      <DoctorAndFeesSection onOpenBooking={onOpenBooking} />
      <MasonryCareTeamSection onOpenBooking={onOpenBooking} />
      <PatientCareAndReviewsSection onOpenBooking={onOpenBooking} />
      <StackingStoryDeck />
      <HealthAdviceGrid />
      <ClinicLocationAndEnquirySection onOpenBooking={onOpenBooking} />
    </div>
  )
}
