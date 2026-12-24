import { ArrowRight, Clock } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import SubpageHero from '../components/SubpageHero'
import { HEALTH_ARTICLES } from '../data/clinicData'

const CATEGORIES = ['All', 'Chest & Asthma', 'Allergy Testing', 'Skin & Dermatology']

export default function ArticlesPage({ onOpenBooking }) {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filtered =
    selectedCategory === 'All'
      ? HEALTH_ARTICLES
      : HEALTH_ARTICLES.filter((a) => a.category === selectedCategory)

  return (
    <div className="bg-white text-[#171012]">
      <SubpageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Patient Advice & Guides' }]}
        eyebrow="Patient Education"
        title="Chest, skin & allergy advice,"
        italicAccent="made clear."
        subtitle="Plain-language clinical guides written by Dr. Babu's clinic to help patients recognize triggers early, prepare for painless testing, and breathe comfortably."
        ctaLabel="Appointment Enquiry"
        onCtaClick={() => onOpenBooking('Consultation Enquiry from Patient Articles')}
      />

      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 md:py-22">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[40px] rounded-full border px-4 py-2 text-[12.5px] font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'border-[#991B2E] bg-[#991B2E] text-white'
                  : 'border-[#E5DCE0] bg-[#FAF8F9] text-[#4A3F43] hover:border-[#991B2E] hover:text-[#991B2E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 3-Column Editorial Article Grid */}
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              to={`/articles/${article.slug}`}
              className="group flex flex-col justify-between rounded-[22px] border border-[#E8E0E3] bg-white p-4 transition-all hover:border-[#C9B0B8] hover:shadow-[0_18px_45px_-30px_rgba(23,16,18,0.2)]"
            >
              <div>
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[16px] bg-[#F3EEF0]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 rounded-full border border-white/35 bg-[#1C070C]/68 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                    {article.category}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 px-2 text-[12px] text-[#6C5E63]">
                  <span>{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 text-[#991B2E]" />
                    {article.readTime}
                  </span>
                </div>

                <h2 className="mt-2 px-2 text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#171012] transition-colors group-hover:text-[#991B2E]">
                  {article.title}
                </h2>
                <p className="mt-2 px-2 text-[13.5px] leading-[1.6] text-[#4A3F43]">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-1.5 px-2 pb-1 text-[13px] font-semibold text-[#991B2E]">
                <span>Read clinical guide</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
