import { motion } from 'framer-motion'

/**
 * Editorial Calm Portrait Video Preview Card (Scene 1 top-left & Scene 2 top-right)
 * Subtle breathing Ken Burns motion + atmospheric left blend + dark play button badge.
 */
export default function VideoPreviewCard({
  imageSrc,
  imageAlt,
  captionLine1,
  captionLine2,
  align = 'left',
  onPlay,
  className = '',
}) {
  const isRight = align === 'right'

  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(10px)', y: 10 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      exit={{ opacity: 0, filter: 'blur(8px)', y: -8 }}
      transition={{ duration: 0.54, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-auto flex flex-col ${
        isRight ? 'items-end text-right' : 'items-start text-left'
      } ${className}`}
    >
      <button
        type="button"
        onClick={onPlay}
        aria-label={`Play patient story: ${captionLine1} ${captionLine2}`}
        className="group relative w-[152px] overflow-hidden rounded-[14px] shadow-[0_14px_30px_-14px_rgba(120,14,36,0.24)] ring-1 ring-white/75 transition-transform duration-300 hover:scale-[1.02] sm:w-[188px] md:w-[224px] cursor-pointer"
      >
        <div className="preview-vignette-left aspect-[16/10.5] w-full overflow-hidden bg-[#EFE4E7]">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="animate-preview-breathe h-full w-full object-cover object-center transition-all duration-500 group-hover:brightness-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-[#9E122B]/[0.05] mix-blend-multiply" />
        </div>

        {/* Circular play badge matching executive medical crimson */}
        <span
          className={`absolute top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#171012]/88 text-white shadow-md backdrop-blur-sm transition-all duration-200 group-hover:scale-110 group-hover:bg-[#991B2E] ${
            isRight ? 'right-2.5' : 'left-2.5'
          }`}
        >
          <svg
            width="8"
            height="9"
            viewBox="0 0 8 9"
            fill="none"
            className="ml-0.5"
            aria-hidden="true"
          >
            <path d="M1 0.8L7.2 4.5L1 8.2V0.8Z" fill="currentColor" />
          </svg>
        </span>
      </button>

      <p className="mt-2 text-[11px] font-medium leading-[1.35] tracking-[-0.01em] text-[#3B2E32] md:text-[12px]">
        <span className="block">{captionLine1}</span>
        <span className="block font-semibold text-[#171012]">{captionLine2}</span>
      </p>
    </motion.div>
  )
}
