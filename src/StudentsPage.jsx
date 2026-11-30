import { motion } from 'motion/react'
import { PageShell } from './SignupPage.jsx'
import { Button, Eyebrow } from './components/ui.jsx'
import { PRICE, PRICE_USD, SIGNUP_HREF, testimonials } from './content.js'
import { SPRING_ENTER } from './springs.js'

const AVATAR_COLORS = ['#C6F432', '#61DAFB', '#3ECF8E', '#FDBA74']

function initials(name) {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
}

function Flag({ code, className = 'h-2.5' }) {
  return (
    <img
      src={`/flags/${code}.svg`}
      alt=""
      className={`aspect-[4/3] rounded-[2px] object-cover shadow-[0_0_0_1px_rgb(255_255_255/0.15)] ${className}`}
    />
  )
}

// Each country once, in the order students appear
const countries = [...new Map(testimonials.map((t) => [t.flag, t.country])).entries()]

function TestimonialCard({ item, index }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ ...SPRING_ENTER, delay: (index % 2) * 0.08 }}
      className="m-0 flex flex-col gap-5 rounded-2xl border border-line bg-surface p-card"
    >
      <svg width="34" height="34" viewBox="0 0 24 24" fill="var(--color-accent)" aria-hidden="true">
        <path d="M9.6 6C6.5 7.3 4.5 10 4.5 13.4V18h6v-6H7.2c.2-2 1.4-3.5 3.3-4.3L9.6 6Zm9 0c-3.1 1.3-5.1 4-5.1 7.4V18h6v-6h-3.3c.2-2 1.4-3.5 3.3-4.3L18.6 6Z" />
      </svg>
      <blockquote className="m-0 flex-1 text-large leading-relaxed text-fg">{item.quote}</blockquote>
      <figcaption className="flex items-center gap-3 border-t border-line pt-4">
        <span
          className="flex size-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold text-ink"
          style={{ background: AVATAR_COLORS[index % AVATAR_COLORS.length] }}
          aria-hidden="true"
        >
          {initials(item.name)}
        </span>
        <span className="flex flex-col">
          <span className="font-semibold">{item.name}</span>
          <span className="inline-flex items-center gap-1.5 text-sm text-subtle">
            <Flag code={item.flag} />
            {item.country}
          </span>
        </span>
      </figcaption>
    </motion.figure>
  )
}

export default function StudentsPage() {
  return (
    <PageShell>
      <div className="w-full max-w-[1100px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING_ENTER}
          className="mb-8 flex max-w-[720px] flex-col gap-4 sm:mb-12"
        >
          <Eyebrow>Hear from our students</Eyebrow>
          <h1 className="m-0 text-display font-bold leading-[1.05]">In their own words.</h1>
          <p className="m-0 text-lead text-muted">
            People who learned with XantSpace, on what it was really like.
          </p>
          <ul className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
            {countries.map(([code, country]) => (
              <li
                key={code}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium"
              >
                <Flag code={code} className="h-3" />
                {country}
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-3 sm:gap-4">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} item={t} index={i} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 rounded-3xl border-2 border-accent bg-surface px-card py-[clamp(2rem,7vw,3rem)] text-center sm:mt-14">
          <h2 className="m-0 text-h2">Your turn next</h2>
          <p className="m-0 max-w-[520px] text-large text-muted">
            Build a real app with AI in 1 week. {PRICE} ({PRICE_USD}), 100 seats.
          </p>
          <Button href={SIGNUP_HREF} size="lg" shine>
            SECURE MY SEAT!!
          </Button>
        </div>
      </div>
    </PageShell>
  )
}
