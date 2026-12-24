import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import DentaviaPillButton from '../components/DentaviaPillButton'
import SubpageHero from '../components/SubpageHero'
import { getArticleBySlug, HEALTH_ARTICLES } from '../data/clinicData'

export default function ArticleDetailPage({ onOpenBooking }) {
  const { slug } = useParams()
  const article = getArticleBySlug(slug)

  if (!article) {
    return <Navigate to="/articles" replace />
  }

  const related = HEALTH_ARTICLES.filter((a) => a.slug !== article.slug)

  return (
    <div className="bg-white text-[#171012]">
      <SubpageHero
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Articles', to: '/articles' },
          { label: article.category },
        ]}
        eyebrow={`${article.category} · ${article.date} · ${article.readTime}`}
        title={article.title}
        subtitle={article.excerpt}
      />

      <article className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Main Reading Column */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-[22px] border border-[#E8E0E3] bg-[#F3EEF0]">
              <img
                src={article.image}
                alt={article.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            {/* Key Clinical Takeaways Box */}
            <div className="mt-8 rounded-[20px] border border-[#E8E0E3] bg-[#FAF8F9] p-6 md:p-7">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#991B2E]">
                Key Clinical Takeaways
              </div>
              <ul className="mt-4 space-y-3">
                {article.takeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-[#2E2427]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#991B2E]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Article Body Sections */}
            <div className="mt-10 space-y-8">
              {article.sections.map((sec) => (
                <section key={sec.heading}>
                  <h2 className="text-[22px] font-semibold tracking-[-0.025em] text-[#171012]">
                    {sec.heading}
                  </h2>
                  <p className="mt-3 text-[15.5px] leading-[1.78] text-[#4A3F43]">{sec.body}</p>
                </section>
              ))}
            </div>

            <div className="mt-10 border-t border-[#EAE2E4] pt-6">
              <Link
                to="/articles"
                className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#991B2E] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to all clinical guides</span>
              </Link>
            </div>
          </div>

          {/* Sticky Sidebar CTA */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
            <div className="rounded-[22px] bg-[#22060C] p-7 text-white">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#E6A5B0]">
                Need Personal Evaluation?
              </p>
              <h3 className="mt-2.5 text-[21px] font-semibold leading-[1.2] tracking-[-0.02em]">
                Consult Dr. Babu for targeted diagnosis
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-white/75">
                Experiencing these symptoms? Schedule an in-clinic evaluation, spirometry, or
                allergy panel directly with our care desk.
              </p>
              <div className="mt-6">
                <DentaviaPillButton
                  variant="white"
                  onClick={() => onOpenBooking(`Consultation Enquiry: ${article.category}`)}
                  className="w-full justify-between"
                >
                  Appointment Enquiry
                </DentaviaPillButton>
              </div>
              <Link
                to={`/services/${article.relatedServiceSlug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#E6A5B0] hover:text-white"
              >
                <span>Explore {article.category} department</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="rounded-[22px] border border-[#E8E0E3] bg-[#FAF8F9] p-6">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6C5E63]">
                More Guides
              </div>
              <div className="mt-4 space-y-4">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/articles/${item.slug}`}
                    className="group block border-b border-[#EAE2E4] pb-4 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center gap-1.5 text-[11.5px] text-[#6C5E63]">
                      <Clock className="h-3 w-3 text-[#991B2E]" />
                      <span>{item.readTime}</span>
                    </div>
                    <div className="mt-1 text-[14.5px] font-semibold leading-[1.35] text-[#171012] transition-colors group-hover:text-[#991B2E]">
                      {item.title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </article>
    </div>
  )
}
