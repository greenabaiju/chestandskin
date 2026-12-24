import { motion } from 'framer-motion'

/**
 * Translucent Frosted Glass Info Card with signature top-right semicircular notch detail
 * and blur-to-sharp entrance animation matching all 3 scenes of the reel.
 */
export default function GlassInfoCard({ title, body, className = '', delay = 0.16 }) {
  return (
    <motion.aside
      initial={{ opacity: 0, filter: 'blur(12px)', y: 12, scale: 0.98 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0, scale: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)', y: 8, scale: 0.98 }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`cardia-glass pointer-events-auto w-[230px] overflow-hidden rounded-[14px] p-4 md:w-[272px] md:p-5 ${className}`}
    >
      {/* Signature semicircular top-right notch detail visible on every glass card in the reel */}
      <svg
        width="26"
        height="13"
        viewBox="0 0 26 13"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-5 text-[#991B2E]/22"
      >
        <path
          d="M1 0C1 6.62742 6.37258 12 13 12C19.6274 12 25 6.62742 25 0"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <h2 className="pr-5 text-[14.5px] font-semibold leading-[1.24] tracking-[-0.02em] text-[#171012] md:text-[15.5px]">
        {title}
      </h2>
      <p className="mt-2 text-[12px] leading-[1.52] font-normal text-[#4A3F43] md:text-[12.5px]">
        {body}
      </p>
    </motion.aside>
  )
}
