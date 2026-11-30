import { Button, Card, Eyebrow, Footer, Section, WhatsAppIcon } from './components/ui.jsx'
import { motion } from 'motion/react'
import HeroVideo from './components/HeroVideo.jsx'
import { tools } from './tools.js'
import { SPRING_ENTER } from './springs.js'
import SampleCertificate from './components/SampleCertificate.jsx'
import {
  PRICE,
  PRICE_USD,
  SIGNUP_HREF,
  features,
  sessions,
  schedule,
  requirements,
  faqs,
  CONTACT,
} from './content.js'

// Sizes like text-h2, p-card and px-gutter are fluid: they scale with screen width (see index.css).

function Header() {
  return (
    // Pinned to the top. Its height (h-16 / sm:h-20) is matched by scroll-padding in index.css
    // and by the mini video player's top offset in HeroVideo.jsx; change all three together.
    <header className="sticky top-0 z-40 border-b border-line/60 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-gutter sm:h-20">
        <a href="#" className="whitespace-nowrap font-display text-[clamp(1rem,0.9rem+0.5vw,1.25rem)] font-bold text-fg no-underline inline-flex items-center gap-2">
          <img src="/logo.png" alt="" width="32" height="32" className="size-8 rounded-lg sm:size-9" />
          XantSpace <span className="font-medium text-subtle max-sm:hidden">/ Build With AI</span>
        </a>
        <Button href={SIGNUP_HREF} size="sm" className="shrink-0">
          Pay {PRICE}
        </Button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <Section className="flex flex-wrap items-center gap-8 !pt-6 sm:gap-12 sm:!pt-16">
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-5 sm:gap-6">
        <Eyebrow>Paid class. 100 seats.</Eyebrow>
        <h1 className="m-0 text-display font-bold leading-[1.05]">This is not a free class.</h1>
        <p className="m-0 max-w-[560px] text-lead text-muted">
          No free webinar that turns into a sales pitch at the end. In 1 week you build a real
          shortlet booking app with AI. Listings, bookings, Paystack payments and dashboards. Live
          on the internet with your own link.
        </p>
        <p className="m-0 text-large">If you're serious, pay and join. If you're not, no wahala.</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href={SIGNUP_HREF} shine>Secure my seat: {PRICE}</Button>
          <Button href="#build" variant="outline">
            See what you'll build
          </Button>
        </div>
      </div>

      <HeroVideo />
    </Section>
  )
}

function WhatYoullBuild() {
  return (
    <Section id="build">
      <h2 className="mb-3 text-h2">What you'll build</h2>
      <p className="mb-6 max-w-[680px] text-large text-muted sm:mb-8">
        A full shortlet booking system. The kind of app you can sell to a shortlet or apartment
        owner when the class ends.
      </p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3 sm:gap-4">
        {features.map((f) => (
          <Card key={f.title} className="p-card-sm">
            <h3 className="mb-2 text-xl">{f.title}</h3>
            <p className="m-0 text-muted">{f.body}</p>
          </Card>
        ))}
      </div>
      <div className="mt-6 flex sm:mt-8">
        <Button href="#/bonus" variant="outline" className="max-sm:w-full gap-2">
          <span className="text-accent">+</span> Add a bonus: see the design lessons →
        </Button>
      </div>
    </Section>
  )
}

// On phones (no hover), each tool card glows on its own random rhythm.
// Picked once per page load so the timing stays steady while scrolling.
const glow = tools.map(() => ({ dur: (6 + Math.random() * 5).toFixed(2), delay: (Math.random() * 8).toFixed(2) }))

function Tools() {
  return (
    <Section>
      <h2 className="mb-3 text-h2">Tools you'll use</h2>
      <p className="mb-6 max-w-[680px] text-large text-muted sm:mb-8">
        The same tools real developers use every day. You'll set each one up and use it in class.
      </p>
      <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-4 sm:gap-4">
        {tools.map((t, i) => (
          <motion.li
            key={t.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ ...SPRING_ENTER, delay: i * 0.04 }}
            style={{ '--brand': t.color, '--glow-dur': `${glow[i].dur}s`, '--glow-delay': `${glow[i].delay}s` }}
            className="tool-glow flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3.5 transition-[border-color,box-shadow] duration-300 hover:border-[var(--brand)] hover:shadow-[0_8px_30px_-12px_var(--brand)]"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink">
              <svg viewBox="0 0 24 24" className="size-6" fill={t.color} aria-hidden="true">
                <path d={t.path} />
              </svg>
            </span>
            <span className="font-medium">{t.name}</span>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}

function Sessions() {
  return (
    <Section>
      <h2 className="mb-6 text-h2 sm:mb-8">5 live sessions. 1 week.</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-x-4">
        {sessions.map((s, i) => (
          <div key={s.title} className="flex gap-3 border-t border-line py-4 sm:gap-4 sm:py-5">
            <div className="min-w-9 font-display text-h3 font-bold leading-none text-accent">
              {String(i + 1).padStart(2, '0')}
            </div>
            <div>
              <h3 className="mb-1 text-large">{s.title}</h3>
              <p className="m-0 text-muted">{s.body}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-subtle">{schedule}</p>
    </Section>
  )
}

function NeedsAndTeacher() {
  return (
    <Section className="flex flex-wrap gap-4 sm:gap-6">
      <Card className="min-w-0 flex-[1_1_360px] p-card">
        <h2 className="mb-4 text-h3">What you need</h2>
        <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-muted">
          {requirements.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Card>
      <Card className="min-w-0 flex-[1_1_360px] p-card">
        <img
          src="/image1.png"
          alt="Pleasant Johnson at a desk with a laptop"
          width="515"
          height="515"
          loading="lazy"
          className="mb-5 aspect-[4/3] w-full rounded-xl object-cover object-[50%_25%]"
        />
        <h2 className="mb-4 text-h3">Learn from someone who's done it</h2>
        <p className="mb-3 text-muted">
          I'm <strong className="text-fg">Pleasant Johnson</strong>, a self-taught full-stack developer from
          Abia State. Nobody handed me this. I taught myself, then used AI to build{' '}
          <strong className="text-fg">websites, web apps and management systems</strong> for real
          clients.{' '}
          <strong className="text-fg">And what you'll build in this class is no different.</strong>{' '}
          Not a tutorial project. Not a demo. Real software for a real business.
        </p>
        <p className="mb-3 text-muted">
          I also teach coding to my students, so I know how to make this click, even if you've
          never written a single line of code.
        </p>
        <p className="m-0 text-muted">
          No slides. No theory you'll forget by Monday. You watch me build it live, then you build
          it yourself, right there with me. By session 5, you're not just a student.{' '}
          <strong className="text-fg">You're someone with an app to sell.</strong>
        </p>
        <Button href="#/students" variant="outline" className="mt-6 max-sm:w-full">
          Hear from our students →
        </Button>
      </Card>
    </Section>
  )
}

function Certificate() {
  return (
    <Section id="certificate">
      <Card className="flex flex-wrap items-center gap-8 overflow-hidden p-card sm:gap-12">
        <div className="flex min-w-0 flex-[1_1_320px] flex-col items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="9" r="6" />
              <path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
            </svg>
          </div>
          <h2 className="m-0 text-h2">Get certified</h2>
          <p className="m-0 text-large text-muted">
            Finish the class and build your app to get a XantSpace certificate. Proof you can
            build real software with AI, ready to share with clients and on LinkedIn.
          </p>
          <Button href={SIGNUP_HREF} shine className="mt-2 max-sm:w-full">
            Get certified
          </Button>
        </div>
        <div className="min-w-0 flex-[1_1_420px] py-2">
          <SampleCertificate />
        </div>
      </Card>
    </Section>
  )
}

function Pay() {
  return (
    <Section id="pay">
      <div className="flex flex-col items-center gap-4 rounded-3xl border-2 border-accent bg-surface px-card py-[clamp(2rem,7vw,3rem)] text-center">
        <Eyebrow>Course price</Eyebrow>
        <div className="flex flex-col items-center gap-2">
          <div className="font-display text-price font-bold leading-none">{PRICE}</div>
          <div className="text-sm font-medium tracking-wide text-subtle">{PRICE_USD}</div>
        </div>
        <p className="m-0 max-w-[560px] text-large text-muted">
          100 seats. When they're gone, registration closes.
        </p>
        <Button href={SIGNUP_HREF} size="lg" shine>
          SECURE MY SEAT!!
        </Button>
      </div>
    </Section>
  )
}

function Faq() {
  return (
    <Section narrow className="!pb-[clamp(3.5rem,10vw,6rem)]">
      <h2 className="mb-5 text-h2 sm:mb-6">Questions</h2>
      <div className="flex flex-col border-b border-line">
        {faqs.map((f) => (
          <div key={f.q} className="border-t border-line py-4 sm:py-5">
            <h3 className="mb-1.5 text-large">{f.q}</h3>
            <p className="m-0 text-muted">{f.a}</p>
          </div>
        ))}
      </div>

      <Card className="mt-8 flex flex-wrap items-center justify-between gap-4 p-card-sm sm:mt-10">
        <div className="min-w-0 flex-[1_1_260px]">
          <h3 className="mb-1 text-large">Still have questions?</h3>
          <p className="m-0 text-muted">
            Chat with us on WhatsApp or email{' '}
            <a href={`mailto:${CONTACT.email}`} className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent">
              {CONTACT.email}
            </a>
            .
          </p>
        </div>
        <Button href={CONTACT.whatsappUrl} variant="outline" className="wa-btn max-sm:w-full">
          <WhatsAppIcon /> Chat on WhatsApp
        </Button>
      </Card>
    </Section>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhatYoullBuild />
        <Tools />
        <Sessions />
        <NeedsAndTeacher />
        <Certificate />
        <Pay />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
