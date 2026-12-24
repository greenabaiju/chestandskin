import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFoundPage({ onOpenBooking }) {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-[760px] flex-col items-center justify-center px-5 py-24 text-center">
      <span className="rounded-full bg-[#F8F3F5] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#991B2E]">
        404 · Page Not Found
      </span>
      <h1 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#171012]">
        We couldn&apos;t find that{' '}
        <span className="font-editorial italic font-normal text-[#991B2E]">clinic page.</span>
      </h1>
      <p className="mt-3 max-w-[460px] text-[15px] leading-[1.68] text-[#4A3F43]">
        Return to our Home Page, explore our Chest, Skin &amp; Allergy Services, or send a direct
        appointment enquiry.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="cardia-cta-btn inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-[13px] font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        <button
          type="button"
          onClick={() => onOpenBooking('Appointment Enquiry')}
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#E2D6DA] bg-white px-6 py-2.5 text-[13px] font-semibold text-[#171012] transition-colors hover:border-[#991B2E] hover:text-[#991B2E] cursor-pointer"
        >
          Appointment Enquiry
        </button>
      </div>
    </section>
  )
}
