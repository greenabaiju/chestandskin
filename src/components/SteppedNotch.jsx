import { motion } from 'framer-motion'

/**
 * Exact concave quarter-circle SVG corner fillet (#FFFFFF)
 * Seamlessly welds each stepped white tier to the white viewport frame and sibling tiers.
 */
function ConcaveFillet({ size = 20, flipX = false, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={flipX ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d="M0 0L0 20L20 20A20 20 0 0 1 0 0Z" fill="#FFFFFF" />
    </svg>
  )
}

/**
 * Signature 3-tier Stepped Inverted-Radius Cutout ("Liquid Notch")
 * - side="left"  -> Bottom-left flush cutout (Scenes 1 & 3)
 * - side="right" -> Horizontally mirrored bottom-right flush cutout (Scene 2)
 */
export default function SteppedNotch({
  side = 'left',
  badge,
  sublabel,
  titleLine1,
  titleLine2,
  ctaLabel,
  onCtaClick,
}) {
  const isRight = side === 'right'
  const slideOffset = isRight ? 42 : -42

  return (
    <motion.div
      initial={{ opacity: 0, x: slideOffset, y: 26 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, x: slideOffset * 0.7, y: 20 }}
      transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-auto absolute bottom-0 z-30 flex max-w-full flex-col ${
        isRight ? 'right-0 items-end' : 'left-0 items-start'
      }`}
    >
      {/* TIER 1: Top specialty badge tab (strictly narrower than Tier 2 at all breakpoints) */}
      <div
        className={`relative flex items-center gap-2.5 bg-white pt-2.5 pb-2 sm:pt-3 sm:pb-2.5 md:pt-3.5 md:pb-3 ${
          isRight
            ? 'flex-row-reverse rounded-tl-[18px] pl-4 pr-4 sm:rounded-tl-[20px] sm:pl-5 sm:pr-5 md:pl-6 md:pr-7'
            : 'rounded-tr-[18px] pl-4 pr-4 sm:rounded-tr-[20px] sm:pl-5 sm:pr-5 md:pl-7 md:pr-6'
        }`}
      >
        {/* Top wall-to-tab concave fillet */}
        <ConcaveFillet
          size={20}
          flipX={isRight}
          className={`absolute bottom-full -mb-[0.5px] ${
            isRight ? 'right-0' : 'left-0'
          }`}
        />

        {/* Tab-to-headline-tier concave fillet */}
        <ConcaveFillet
          size={20}
          flipX={isRight}
          className={`absolute bottom-0 -mb-[0.5px] ${
            isRight ? 'right-full -mr-[0.5px]' : 'left-full -ml-[0.5px]'
          }`}
        />

        <span className="whitespace-nowrap rounded-full border border-[#E6DCE0] bg-[#FAF7F8] px-3 py-1 text-[10.5px] font-semibold tracking-[-0.01em] text-[#991B2E] md:px-3.5 md:text-[11.5px]">
          {badge}
        </span>
        <span className="hidden whitespace-nowrap text-[11px] font-normal tracking-[-0.01em] text-[#6E6065] lg:inline md:text-[11.5px]">
          {sublabel}
        </span>
      </div>

      {/* TIER 2 + TIER 3 ROW: Stacked cleanly inside Tier 2 on phones; side-by-side 3-tier step on sm+ */}
      <div
        className={`relative flex max-w-full items-end ${
          isRight ? 'sm:flex-row-reverse' : 'sm:flex-row'
        }`}
      >
        {/* TIER 2: Giant tight-tracked 2-line display headline */}
        <div
          className={`relative bg-white pt-1.5 pb-4 sm:pt-2 sm:pb-5 md:pb-6 lg:min-w-[380px] ${
            isRight
              ? 'rounded-tl-[20px] pl-5 pr-4 text-right sm:rounded-tl-[22px] sm:pl-6 sm:pr-5 md:pl-9 md:pr-7'
              : 'rounded-tr-[20px] pl-4 pr-5 text-left sm:rounded-tr-[22px] sm:pl-5 sm:pr-6 md:pl-7 md:pr-9'
          }`}
        >
          {/* Mobile outer bottom concave fillet (when Tier 3 is inline inside Tier 2) */}
          <ConcaveFillet
            size={20}
            flipX={isRight}
            className={`absolute bottom-0 -mb-[0.5px] sm:hidden ${
              isRight ? 'right-full -mr-[0.5px]' : 'left-full -ml-[0.5px]'
            }`}
          />

          <h1 className="text-[clamp(1.85rem,4.15vw,3.85rem)] font-medium leading-[0.98] tracking-[-0.042em] text-[#14090C]">
            <span className="block">{titleLine1}</span>
            <span className="block">{titleLine2}</span>
          </h1>

          {/* Compact inline CTA on < sm phones so notch never overflows horizontally */}
          <div className={`mt-3.5 flex sm:hidden ${isRight ? 'justify-end' : 'justify-start'}`}>
            <button
              type="button"
              onClick={onCtaClick}
              className="cardia-cta-btn group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-4 py-2 text-[11.5px] font-medium tracking-[-0.01em] text-white cursor-pointer"
            >
              <span>{ctaLabel}</span>
              <svg
                width="6"
                height="7"
                viewBox="0 0 6 7"
                fill="none"
                className="text-white/95 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                <path d="M0.75 0.75L5.25 3.5L0.75 6.25V0.75Z" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>

        {/* TIER 3: Extended bottom pill CTA step (sm+ viewports) */}
        <div
          className={`relative hidden bg-white pt-3 pb-4 sm:block md:pt-3.5 md:pb-5 ${
            isRight
              ? 'rounded-tl-[20px] pl-4 pr-3 md:pl-5 md:pr-4'
              : 'rounded-tr-[20px] pl-3 pr-4 md:pl-4 md:pr-5'
          }`}
        >
          {/* Concave fillet where Tier 2 vertical wall meets Tier 3 top edge */}
          <ConcaveFillet
            size={20}
            flipX={isRight}
            className={`absolute bottom-full -mb-[0.5px] ${
              isRight ? 'right-0 -mr-[0.5px]' : 'left-0 -ml-[0.5px]'
            }`}
          />

          {/* Outer bottom concave fillet merging seamlessly into the white bottom border */}
          <ConcaveFillet
            size={20}
            flipX={isRight}
            className={`absolute bottom-0 -mb-[0.5px] ${
              isRight ? 'right-full -mr-[0.5px]' : 'left-full -ml-[0.5px]'
            }`}
          />

          <button
            type="button"
            onClick={onCtaClick}
            className="cardia-cta-btn group flex items-center gap-3 whitespace-nowrap rounded-full px-4 py-2.5 text-[11.5px] font-medium tracking-[-0.01em] text-white md:px-5 md:py-2.5 md:text-[12.5px] cursor-pointer"
          >
            <span>{ctaLabel}</span>
            <svg
              width="6"
              height="7"
              viewBox="0 0 6 7"
              fill="none"
              className="text-white/95 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              <path d="M0.75 0.75L5.25 3.5L0.75 6.25V0.75Z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  )
}
