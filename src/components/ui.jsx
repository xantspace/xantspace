import { motion } from 'motion/react'
import { SPRING_POP, pressable } from '../springs.js'
import { CONTACT } from '../content.js'

export function Spinner() {
  return (
    <svg className="size-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

/** Green circle + tick that springs in and draws itself */
export function SuccessCheck() {
  return (
    <motion.svg
      width="72"
      height="72"
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      initial={{ scale: 0, rotate: -45 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ ...SPRING_POP, delay: 0.1 }}
    >
      <circle className="check-circle" cx="28" cy="28" r="24" stroke="var(--color-accent)" strokeWidth="2.5" />
      <path className="check-mark" d="M18 29l7 7 13-15" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </motion.svg>
  )
}

const sizes = {
  sm: 'min-h-11 px-4 py-2.5 text-[15px] sm:px-5 sm:py-3 sm:text-base rounded-[10px]',
  md: 'min-h-12 px-5 py-3.5 text-base sm:px-7 sm:py-4 sm:text-lg rounded-xl',
  // Full width on phones so the label never squeezes onto two lines
  lg: 'mt-2 w-full sm:w-auto min-h-12 px-6 py-4 text-lg sm:px-9 sm:text-xl rounded-xl',
}

const variants = {
  primary: 'bg-accent text-ink font-semibold hover:bg-accent-hover',
  outline: 'border border-line-strong text-fg font-medium hover:border-subtle',
}

// `shine` sweeps a light streak across the button every few seconds.
export function Button({ href, variant = 'primary', size = 'md', shine = false, className = '', children }) {
  return (
    <motion.a
      href={href}
      {...pressable}
      className={`relative inline-flex items-center justify-center overflow-hidden no-underline transition-colors ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {shine && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 shine-streak" />
      )}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </motion.a>
  )
}

export function Section({ id, narrow = false, className = '', children }) {
  return (
    <section
      id={id}
      className={`mx-auto px-gutter py-section ${narrow ? 'max-w-[860px]' : 'max-w-[1200px]'} ${className}`}
    >
      {children}
    </section>
  )
}

export function Eyebrow({ children }) {
  return (
    <div className="text-sm font-semibold uppercase tracking-[0.08em] text-accent">{children}</div>
  )
}

export function Card({ className = '', children }) {
  return (
    <div className={`rounded-2xl border border-line bg-surface ${className}`}>{children}</div>
  )
}

export function WhatsAppIcon({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`text-[#25D366] ${className}`} aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="flex flex-col items-center gap-2 border-t border-line px-gutter py-8 text-center text-sm text-subtle">
      <p className="m-0 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <span>Enquiries:</span>
        <a href={CONTACT.whatsappUrl} className="inline-flex min-h-11 items-center gap-1.5 text-fg no-underline hover:text-accent">
          <WhatsAppIcon className="size-4" /> WhatsApp
        </a>
        <a href={`mailto:${CONTACT.email}`} className="inline-flex min-h-11 items-center text-fg no-underline hover:text-accent">
          {CONTACT.email}
        </a>
      </p>
      <p className="m-0">Build With AI by XantSpace.</p>
    </footer>
  )
}
