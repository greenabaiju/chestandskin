import { ChevronRight } from 'lucide-react'
import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import DentaviaPillButton from './DentaviaPillButton'

/**
 * Clean Editorial Subpage Hero Banner shared across /about, /services, /allergy-testing, /contact.
 */
export default function SubpageHero({
  breadcrumbs = [],
  eyebrow,
  title,
  italicAccent,
  subtitle,
  ctaLabel,
  onCtaClick,
  secondaryLink,
}) {
  return (
    <section className="border-b border-[#EAE2E4] bg-[#F8F6F7] pt-10 pb-14 md:pt-14 md:pb-18">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Breadcrumb trail */}
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-[12.5px] text-[#6C5E63]">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1
              return (
                <Fragment key={crumb.label}>
                  {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#A5969B]" aria-hidden="true" />}
                  {isLast || !crumb.to ? (
                    <span className="font-medium text-[#171012]" aria-current={isLast ? 'page' : undefined}>
                      {crumb.label}
                    </span>
                  ) : (
                    <Link to={crumb.to} className="transition-colors hover:text-[#991B2E]">
                      {crumb.label}
                    </Link>
                  )}
                </Fragment>
              )
            })}
          </nav>
        )}

        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div className="max-w-[760px]">
            {eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B2E]">
                {eyebrow}
              </p>
            )}
            <h1 className="mt-3 text-[clamp(2.15rem,4vw,3.45rem)] font-medium leading-[1.06] tracking-[-0.035em] text-[#171012]">
              {title}{' '}
              {italicAccent && (
                <span className="font-editorial italic font-normal text-[#991B2E]">
                  {italicAccent}
                </span>
              )}
            </h1>
            {subtitle && (
              <p className="mt-4 max-w-[650px] text-[15.5px] leading-[1.7] text-[#4A3F43]">
                {subtitle}
              </p>
            )}
          </div>

          {(ctaLabel || secondaryLink) && (
            <div className="flex flex-wrap items-center gap-3">
              {ctaLabel && onCtaClick && (
                <DentaviaPillButton onClick={onCtaClick}>{ctaLabel}</DentaviaPillButton>
              )}
              {secondaryLink && (
                <Link
                  to={secondaryLink.to}
                  className="inline-flex min-h-[42px] items-center rounded-full border border-[#E2D6DA] bg-white px-5 py-2 text-[13px] font-semibold text-[#171012] transition-colors hover:border-[#991B2E] hover:text-[#991B2E]"
                >
                  {secondaryLink.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
