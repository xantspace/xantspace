import { motion } from 'motion/react'
import { SPRING_ENTER } from '../springs.js'

// A sample of the certificate students get. Sizes use container units (cqw), so
// everything scales with the certificate's own width, from phones to desktop.
export default function SampleCertificate() {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 30, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: -2 }}
      whileHover={{ rotate: 0, scale: 1.02 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={SPRING_ENTER}
      className="@container m-0 w-full"
      aria-label="Sample certificate of completion"
    >
      <div className="relative aspect-[1.414/1] overflow-hidden rounded-[1.5cqw] bg-[#FBFBF6] p-[2.2cqw] text-ink shadow-[0_30px_80px_-30px_rgb(198_244_50/0.45)]">
        {/* Double border frame */}
        <div className="relative flex h-full flex-col items-center justify-between rounded-[0.8cqw] border-[0.5cqw] border-ink px-[5cqw] py-[3.5cqw] text-center">
          <div className="pointer-events-none absolute inset-[1cqw] rounded-[0.4cqw] border-[0.25cqw] border-[#9DC21F]" />

          {/* Corner accents */}
          <span className="absolute left-[2.2cqw] top-[2.2cqw] size-[5cqw] border-l-[0.6cqw] border-t-[0.6cqw] border-[#9DC21F]" />
          <span className="absolute right-[2.2cqw] top-[2.2cqw] size-[5cqw] border-r-[0.6cqw] border-t-[0.6cqw] border-[#9DC21F]" />
          <span className="absolute bottom-[2.2cqw] left-[2.2cqw] size-[5cqw] border-b-[0.6cqw] border-l-[0.6cqw] border-[#9DC21F]" />
          <span className="absolute bottom-[2.2cqw] right-[2.2cqw] size-[5cqw] border-b-[0.6cqw] border-r-[0.6cqw] border-[#9DC21F]" />

          {/* Certificate ID tag */}
          <div className="absolute right-[8.5cqw] top-[3.4cqw] flex flex-col items-end gap-[0.2cqw] text-right">
            <span className="text-[1.15cqw] font-semibold uppercase tracking-[0.2em] text-[#55585F]">
              Certificate ID
            </span>
            <span className="rounded-[0.5cqw] border-[0.15cqw] border-ink/30 bg-ink/[0.04] px-[0.9cqw] py-[0.3cqw] font-mono text-[1.45cqw] font-semibold tracking-[0.08em]">
              XS-BWA26001
            </span>
          </div>

          {/* Header */}
          <div className="flex flex-col items-center gap-[0.8cqw]">
            <div className="flex items-center gap-[1.2cqw]">
              <img src="/logo.png" alt="" className="size-[5.5cqw] rounded-[1cqw]" />
              <span className="font-display text-[3.4cqw] font-bold tracking-tight">XantSpace</span>
            </div>
            <div className="font-display text-[5.4cqw] font-bold uppercase leading-none tracking-[0.06em]">
              Certificate
            </div>
            <div className="text-[1.9cqw] font-semibold uppercase tracking-[0.35em] text-[#5B6B12]">
              of completion
            </div>
          </div>

          {/* Body */}
          <div className="flex w-full flex-col items-center gap-[0.9cqw]">
            <div className="text-[1.8cqw] text-[#55585F]">This certifies that</div>
            <div className="font-[Great_Vibes] text-[7cqw] leading-[1.05]">Your Name Here</div>
            <div className="h-[0.2cqw] w-[55%] bg-ink/25" />
            <p className="m-0 max-w-[80%] text-[1.75cqw] leading-[1.5] text-[#3A3D45]">
              has successfully completed the <strong className="text-ink">Build With AI</strong>{' '}
              professional training programme and demonstrated practical competence in AI-assisted
              full-stack web development, including interface design, database architecture,
              secure payment integration and production deployment.
            </p>
          </div>

          {/* Footer: date, seal, signature */}
          <div className="flex w-full items-end justify-between">
            <div className="flex w-[28%] flex-col items-center gap-[0.6cqw]">
              <div className="text-[1.9cqw] font-semibold">11 December 2026</div>
              <div className="h-[0.2cqw] w-full bg-ink/40" />
              <div className="text-[1.5cqw] uppercase tracking-[0.15em] text-[#55585F]">Date</div>
            </div>

            {/* Seal */}
            <div className="relative flex size-[12cqw] items-center justify-center rounded-full bg-ink text-[#C6F432] shadow-[0_0_0_0.6cqw_#C6F432,0_0_0_1cqw_#0E0F12]">
              <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true">
                <defs>
                  <path id="seal-ring" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" />
                </defs>
                <text fill="currentColor" fontSize="9.5" fontWeight="700" letterSpacing="2.4">
                  <textPath href="#seal-ring">BUILD WITH AI • VERIFIED •</textPath>
                </text>
              </svg>
              <svg viewBox="0 0 24 24" className="size-[4.5cqw]" fill="currentColor" aria-hidden="true">
                <path d="M12 2l2.9 6.6L22 9.3l-5.4 4.8 1.6 7L12 17.4 5.8 21.1l1.6-7L2 9.3l7.1-.7z" />
              </svg>
            </div>

            <div className="flex w-[28%] flex-col items-center gap-[0.6cqw]">
              <div className="font-[Great_Vibes] text-[3.6cqw] leading-none">Pleasant Johnson</div>
              <div className="h-[0.2cqw] w-full bg-ink/40" />
              <div className="text-[1.5cqw] uppercase tracking-[0.15em] text-[#55585F]">Instructor</div>
            </div>
          </div>
        </div>

        {/* Watermark */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span className="-rotate-[18deg] font-display text-[16cqw] font-bold tracking-[0.1em] text-ink/[0.06]">
            SAMPLE
          </span>
        </div>
      </div>
    </motion.figure>
  )
}
