import { ArrowRight } from 'lucide-react'

/**
 * Refined Pill CTA Button with subtle inset circular arrow badge
 */
export default function DentaviaPillButton({
  children,
  onClick,
  variant = 'crimson',
  className = '',
  type = 'button',
}) {
  const styles = {
    crimson: {
      btn: 'cardia-cta-btn text-white',
      circle: 'bg-white text-[#8F1528]',
    },
    white: {
      btn: 'bg-white text-[#171012] shadow-[0_8px_22px_-10px_rgba(23,16,18,0.28)] hover:bg-[#FAF6F7]',
      circle: 'bg-[#991B2E] text-white',
    },
    outline: {
      btn: 'border border-[#E2D6DA] bg-white text-[#171012] hover:border-[#991B2E] hover:text-[#991B2E]',
      circle: 'bg-[#F8F3F5] text-[#991B2E] group-hover:bg-[#991B2E] group-hover:text-white',
    },
  }

  const s = styles[variant] || styles.crimson

  return (
    <button
      type={type}
      onClick={onClick}
      className={`group inline-flex items-center gap-3 rounded-full py-1.5 pr-1.5 pl-5 text-[12.5px] font-semibold tracking-[-0.01em] transition-all active:scale-[0.985] cursor-pointer ${s.btn} ${className}`}
    >
      <span>{children}</span>
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-250 ${s.circle}`}
      >
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-250 group-hover:-rotate-45"
          strokeWidth={2.1}
        />
      </span>
    </button>
  )
}
