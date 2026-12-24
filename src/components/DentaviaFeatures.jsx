import { motion } from 'framer-motion'
import {
  ArrowRight,
  Clock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Wind,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CARE_TEAM_CARDS, HEALTH_ARTICLES } from '../data/clinicData'
import DentaviaPillButton from './DentaviaPillButton'

/* ============================================================================
 * 1. DENTAVIA 3D ORBITAL FROSTED-GLASS SPECIALTIES CAROUSEL (`steps/37`)
 *    Refined executive deep-crimson palette + architectural `SPECIALTIES` mark
 * ========================================================================== */
const ORBITAL_ITEMS = [
  {
    id: 'chest',
    slug: '/services/chest-pulmonology',
    title: 'Chest & Pulmonology',
    icon: Wind,
    description:
      'Objective evaluation and long-term control for asthma, chronic cough, COPD, and breathlessness with in-clinic Spirometry (PFT).',
    tags: ['Asthma Control', 'Spirometry (PFT)', 'Chronic Cough'],
  },
  {
    id: 'skin',
    slug: '/services/skin-dermatology',
    title: 'Skin & Dermatology',
    icon: Sparkles,
    description:
      'Steroid-sparing medical dermatology for eczema, chronic hives (urticaria), contact rashes, psoriasis, acne, and scalp care.',
    tags: ['Eczema Repair', 'Chronic Hives', 'Contact Rashes'],
  },
  {
    id: 'allergy',
    slug: '/services/allergy-immunology',
    title: 'Allergy & Immunology',
    icon: ShieldCheck,
    description:
      'Standardized 40+ allergen prick and patch testing paired with personalized environmental guidance and allergen immunotherapy.',
    tags: ['Skin Prick Panel', 'Patch Testing', 'Immunotherapy'],
  },
  {
    id: 'testing',
    slug: '/allergy-testing',
    title: 'In-House Diagnostic Lab',
    icon: Stethoscope,
    description:
      'Same-day computerized lung airflow curves, oxygen profiling, and pediatric-safe allergy testing directly inside our clinic.',
    tags: ['40+ Allergens', 'Same-Day PFT', 'All-Age Safe'],
  },
]

export function OrbitalSpecialtiesShowcase() {
  const [activeIdx, setActiveIdx] = useState(0)
  const total = ORBITAL_ITEMS.length

  const getOffset = (idx) => {
    let diff = idx - activeIdx
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  const ActiveIcon = ORBITAL_ITEMS[activeIdx].icon

  return (
    <section
      id="orbital-specialties"
      className="relative overflow-hidden bg-gradient-to-b from-[#5E0B1B] via-[#831226] to-[#6B0E1F] py-20 text-white md:py-26"
    >
      {/* Subtle architectural watermark ("SPECIALTIES") */}
      <div
        className="pointer-events-none absolute inset-x-0 top-10 flex justify-center overflow-hidden select-none md:top-8"
        aria-hidden="true"
      >
        <span className="whitespace-nowrap text-[clamp(4rem,15vw,13.5rem)] font-bold leading-none tracking-[-0.045em] text-white/[0.08]">
          SPECIALTIES
        </span>
      </div>

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Centered clinical glass emblem */}
        <div
          className="pointer-events-none mx-auto mb-5 flex h-22 w-22 items-center justify-center rounded-full border border-white/25 bg-white/10 shadow-[0_20px_50px_-14px_rgba(20,3,7,0.55)] backdrop-blur-md md:h-26 md:w-26"
          aria-hidden="true"
        >
          <div className="flex h-15 w-15 items-center justify-center rounded-full border border-white/25 bg-white/10">
            <ActiveIcon className="h-7 w-7 text-white/95" strokeWidth={1.6} />
          </div>
        </div>

        {/* 3D Perspective Orbiting Frosted Cards */}
        <div
          className="relative mx-auto flex h-[315px] w-full max-w-[1120px] items-center justify-center sm:h-[300px]"
          style={{ perspective: '1200px' }}
        >
          {ORBITAL_ITEMS.map((card, idx) => {
            const offset = getOffset(idx)
            const isFront = offset === 0
            const isLeft = offset === -1
            const isRight = offset === 1

            let x = '0%'
            let scale = 1
            let rotateY = 0
            let opacity = 1
            let zIndex = 30
            let blurPx = 0

            if (isLeft) {
              x = '-84%'
              scale = 0.78
              rotateY = 18
              opacity = 0.54
              zIndex = 20
              blurPx = 1
            } else if (isRight) {
              x = '84%'
              scale = 0.78
              rotateY = -18
              opacity = 0.54
              zIndex = 20
              blurPx = 1
            } else if (!isFront) {
              x = '0%'
              scale = 0.62
              rotateY = 0
              opacity = 0.14
              zIndex = 10
              blurPx = 3
            }

            return (
              <motion.div
                key={card.id}
                animate={{
                  x,
                  scale,
                  rotateY,
                  opacity,
                  filter: `blur(${blurPx}px)`,
                }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                style={{ zIndex }}
                onClick={() => {
                  if (!isFront) setActiveIdx(idx)
                }}
                className={`absolute w-[min(90vw,440px)] rounded-[24px] border border-white/22 bg-gradient-to-br from-white/18 via-white/10 to-white/5 p-6 shadow-[0_24px_60px_-22px_rgba(20,3,7,0.65)] backdrop-blur-xl sm:p-7 ${
                  isFront ? 'cursor-default' : 'cursor-pointer hover:opacity-80'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-[22px] font-medium tracking-[-0.025em] text-white sm:text-[25px]">
                    {card.title}
                  </h3>
                  {isFront ? (
                    <Link
                      to={card.slug}
                      aria-label={`Explore ${card.title}`}
                      className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white transition-all hover:bg-white hover:text-[#831226]"
                    >
                      <ArrowRight className="h-4 w-4 transition-transform duration-250 group-hover:-rotate-45" />
                    </Link>
                  ) : (
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/80">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  )}
                </div>

                <p className="mt-3 text-[14px] leading-[1.62] text-white/84">
                  {card.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/18 bg-white/10 px-3 py-1 text-[11.5px] font-medium text-white/95"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Interactive Pill-Dot Navigation (`— • • •`) */}
        <div className="mt-6 flex items-center justify-center gap-2.5">
          {ORBITAL_ITEMS.map((item, idx) => {
            const active = idx === activeIdx
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Focus ${item.title}`}
                onClick={() => setActiveIdx(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  active ? 'w-8 bg-white' : 'w-2 bg-white/35 hover:bg-white/65'
                }`}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ============================================================================
 * 2. DENTAVIA STICKY LEFT COLUMN + STAGGERED 2-COL MASONRY WITH FROSTED
 *    GLASS HOVER DRAWER (`steps/104` — "Meet our care team")
 * ========================================================================== */
export function MasonryCareTeamSection({ onOpenBooking }) {
  return (
    <section
      id="care-team"
      className="border-t border-[#EAE2E4] bg-[#F8F6F7] py-18 md:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Sticky Left Editorial Column */}
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
              Specialist Care Units
            </p>
            <h2 className="mt-2.5 text-[clamp(2rem,3.4vw,2.95rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#171012]">
              Meet our{' '}
              <span className="font-editorial italic font-normal text-[#991B2E]">
                clinical team &amp; suites.
              </span>
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.68] text-[#4A3F43]">
              Get to know the medical leadership and dedicated in-house diagnostic suites behind
              your chest, skin, and allergy care. Hover any card to explore details.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <DentaviaPillButton onClick={() => onOpenBooking('Specialist Consultation Enquiry')}>
                Appointment Enquiry
              </DentaviaPillButton>
              <Link
                to="/about"
                className="px-2 py-2 text-[13px] font-semibold text-[#4A3F43] transition-colors hover:text-[#991B2E]"
              >
                About Dr. Babu →
              </Link>
            </div>
          </div>

          {/* Right Staggered 2-Column Masonry Grid with Numbered Badges + Frosted Hover Drawers */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {CARE_TEAM_CARDS.map((card, idx) => (
              <div
                key={card.num}
                className={`group relative h-[410px] overflow-hidden rounded-[24px] border border-[#E8E0E3] bg-[#ECE5E8] ${
                  idx % 2 === 1 ? 'sm:mt-12' : ''
                }`}
              >
                <img
                  src={card.image}
                  alt={card.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Resting subtle bottom gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C060B]/75 via-[#1C060B]/10 to-transparent" />

                {/* Numbered `01`–`04` pill badge top-left */}
                <span className="absolute top-4 left-4 z-10 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#171012] shadow-xs">
                  {card.num}
                </span>

                {/* Resting Bottom Label (fades smoothly into inset frosted drawer on hover) */}
                <div className="absolute inset-x-4 bottom-4 z-10">
                  <div className="rounded-[18px] border border-white/25 bg-[#2A0710]/72 p-5 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-[#3A0915]/88">
                    <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{card.name}</h3>
                    <div className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-white/85">
                      <Stethoscope className="h-3.5 w-3.5 shrink-0 text-[#E6A5B0]" />
                      <span>{card.specialty}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 text-[12px] text-white/70">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E6A5B0]" />
                      <span>{card.location}</span>
                    </div>

                    {/* Smooth hover-expanding action row */}
                    <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-300 group-hover:mt-4 group-hover:grid-rows-[1fr] group-hover:opacity-100">
                      <div className="flex flex-wrap items-center gap-2 overflow-hidden">
                        <Link
                          to={card.to}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[12px] font-semibold text-[#171012] transition-colors hover:bg-[#F7F1F3]"
                        >
                          <span>View Details</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#991B2E]" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => onOpenBooking(card.topic)}
                          className="rounded-full border border-white/30 bg-white/10 px-3.5 py-2 text-[11.5px] font-medium text-white transition-colors hover:bg-white/20 cursor-pointer"
                        >
                          Enquire
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================================
 * 3. DENTAVIA STICKY SCROLL-STACKING TILTED PATIENT STORY DECK (`steps/129`)
 *    Executive deep-oxblood edition with refined visual balance (zero face mismatch)
 * ========================================================================== */
const STACKING_STORIES = [
  {
    initials: 'AR',
    name: 'Anitha R.',
    service: 'Pediatric Chest & Skin Allergy Care',
    outcome: 'Full-night wheeze-free rest within 4 weeks',
    metric: '4 Weeks',
    metricLabel: 'to sustained night-time relief',
    quote:
      'My son suffered from winter wheezing and recurring skin eczema every single year. Having Dr. Babu evaluate both his lungs and skin allergies together finally gave our whole family lasting peace of mind.',
  },
  {
    initials: 'SK',
    name: 'Suresh K.',
    service: 'Spirometry (PFT) & Dust Allergy Panel',
    outcome: 'Exact triggers identified in one visit',
    metric: '1 Visit',
    metricLabel: 'for spirometry + 40-allergen panel',
    quote:
      'Instead of rushing through generic prescriptions, Dr. Babu walked me through my spirometry airflow curve and allergy prick test step by step. Knowing my exact triggers completely changed how freely I breathe.',
  },
  {
    initials: 'MN',
    name: 'Meera N.',
    service: 'Chronic Urticaria (Hives) & Dermatology',
    outcome: 'Calm, steroid-sparing clear skin recovery',
    metric: 'Steroid-Free',
    metricLabel: 'long-term skin barrier remission',
    quote:
      'After two exhausting years of daily hives and temporary creams, Dr. Babu’s clinic pinpointed my contact allergy and restored my skin barrier gently and safely.',
  },
]

export function StackingStoryDeck() {
  return (
    <section id="reviews" className="bg-[#1D070C] py-20 text-white md:py-26">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E6A5B0]">
            Patient Stories
          </p>
          <h2 className="mt-2.5 text-[clamp(2rem,3.8vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.035em] text-white">
            Their breath.{' '}
            <span className="font-editorial italic font-normal text-[#F1BAC4]">Their stories.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[490px] text-[14.5px] text-white/70">
            Verified outcomes from patients who chose root-cause chest, skin, and allergy care.
          </p>
        </div>

        {/* Sticky Stacking Split Cards with Subtle Tilt-In */}
        <div className="mt-14 space-y-8">
          {STACKING_STORIES.map((story, idx) => (
            <motion.article
              key={story.name}
              initial={{ opacity: 0.92, rotate: idx % 2 === 0 ? -1 : 1, y: 20 }}
              whileInView={{ opacity: 1, rotate: 0, y: 0 }}
              viewport={{ once: false, amount: 0.45 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              style={{ top: `${86 + idx * 24}px`, zIndex: 10 + idx }}
              className="sticky grid overflow-hidden rounded-[26px] border border-[#EAE2E4]/20 bg-[#FAF8F9] text-[#171012] shadow-[0_28px_65px_-22px_rgba(0,0,0,0.62)] md:grid-cols-12"
            >
              {/* Left 38%: Dignified Deep-Crimson Clinical Outcome Panel */}
              <div className="flex flex-col justify-between bg-gradient-to-br from-[#6B0F1F] via-[#891529] to-[#991B2E] p-7 text-white md:col-span-5 md:p-9">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/15 text-[14px] font-semibold">
                    {story.initials}
                  </div>
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10.5px] font-medium">
                    Verified Patient
                  </span>
                </div>

                <div className="mt-10 md:mt-0">
                  <div className="text-[36px] font-semibold leading-none tracking-[-0.035em]">
                    {story.metric}
                  </div>
                  <div className="mt-1.5 text-[13px] text-white/82">{story.metricLabel}</div>
                  <div className="mt-4 border-t border-white/18 pt-4 text-[12px] font-medium text-[#F5C7D0]">
                    {story.outcome}
                  </div>
                </div>
              </div>

              {/* Right 62%: Editorial Quote Panel */}
              <div className="flex flex-col justify-between p-7 md:col-span-7 md:p-10">
                <div>
                  <span
                    className="font-editorial block text-[46px] leading-none text-[#991B2E]"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <p className="mt-1 text-[17px] leading-[1.62] tracking-[-0.01em] text-[#1D1215] md:text-[18.5px]">
                    {story.quote}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#E8E0E3] pt-5">
                  <div className="text-[15.5px] font-semibold text-[#171012]">{story.name}</div>
                  <div className="mt-1 text-[13px] text-[#574B4F]">
                    Department: <span className="font-medium text-[#991B2E]">{story.service}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================================
 * 4. DENTAVIA PATIENT ADVICE ARTICLES GRID ("Chest & Skin advice, made clear")
 *    3-col grid with top-right in-frame translucent pills + full reader links
 * ========================================================================== */
export function HealthAdviceGrid() {
  return (
    <section className="border-t border-[#EAE2E4] bg-white py-18 md:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
              Patient Education
            </p>
            <h2 className="mt-2.5 text-[clamp(1.9rem,3.3vw,2.85rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#171012]">
              Chest &amp; skin advice,{' '}
              <span className="font-editorial italic font-normal text-[#991B2E]">made clear.</span>
            </h2>
          </div>

          <Link
            to="/articles"
            className="inline-flex items-center gap-1.5 self-start text-[13px] font-semibold text-[#991B2E] hover:underline sm:self-auto"
          >
            <span>View all clinical guides</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {HEALTH_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              to={`/articles/${article.slug}`}
              className="group flex flex-col"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[22px] border border-[#E8E0E3] bg-[#F3EEF0]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Dentavia top-right translucent category pill pinned inside frame */}
                <span className="absolute top-3.5 right-3.5 rounded-full border border-white/40 bg-[#1C070C]/65 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                  {article.category}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2 text-[12px] text-[#6C5E63]">
                <span>{article.date}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3 text-[#991B2E]" />
                  {article.readTime}
                </span>
              </div>

              <h3 className="mt-2 text-[18.5px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#171012] transition-colors group-hover:text-[#991B2E]">
                {article.title}
              </h3>

              <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4A3F43]">{article.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
