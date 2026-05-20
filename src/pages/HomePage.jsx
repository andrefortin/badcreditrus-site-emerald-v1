import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform, useInView } from 'framer-motion'
import { useRef, useState, useCallback } from 'react'
import { Phone, Envelope, CaretRight, X, List, CheckCircle, ShieldCheck, Clock, ChartLine, Scales, FileText, CreditCard, MagnifyingGlass, User, ArrowRight } from '@phosphor-icons/react'

// ─── Scroll reveal wrapper ───────────────────────────────────────────────
function Reveal({ children, delay = 0, className = '', direction = 'up' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const dirMap = { up: { y: 40 }, down: { y: -40 }, left: { x: -40 }, right: { x: 40 } }
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...dirMap[direction], filter: 'blur(4px)' }}
      animate={inView ? { opacity: 1, x: 0, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.7, delay, ease: [0.32, 0.72, 0, 1] }}
    >
      {children}
    </motion.div>
  )
}

// ─── Stagger children wrapper ────────────────────────────────────────────
function StaggerContainer({ children, className = '', staggerBy = 0.1 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      variants={{ show: { transition: { staggerChildren: staggerBy } } }}
    >
      {children}
    </motion.div>
  )
}

function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 30, filter: 'blur(3px)' },
        show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.32, 0.72, 0, 1] } },
      }}
    >
      {children}
    </motion.div>
  )
}

// ─── Magnetic button ─────────────────────────────────────────────────────
function MagneticButton({ children, href, variant = 'primary', className = '', icon: Icon }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 150, damping: 15 })
  const springY = useSpring(y, { stiffness: 150, damping: 15 })
  const tx = useTransform(springX, [-0.5, 0.5], [-6, 6])
  const ty = useTransform(springY, [-0.5, 0.5], [-6, 6])

  const handleMouse = useCallback((e) => {
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }, [x, y])

  const handleLeave = useCallback(() => { x.set(0); y.set(0) }, [x, y])

  const base = "relative inline-flex items-center gap-3 rounded-full font-semibold transition-colors duration-300 overflow-hidden group cursor-pointer select-none"
  const variants = {
    primary: 'bg-emerald-prime text-white px-7 py-4 text-base shadow-[0_0_40px_rgba(5,150,105,0.15)] hover:shadow-[0_0_60px_rgba(5,150,105,0.25)]',
    outline: 'border border-hairline-strong text-cream px-6 py-3.5 text-sm hover:border-emerald-prime/40 hover:bg-surface-raised',
  }

  const iconCircle = Icon ? (
    <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/15 group-hover:bg-white/20 transition-colors duration-300 group-hover:translate-x-0.5 group-active:scale-95">
      <Icon weight="bold" size={15} />
    </span>
  ) : null

  const content = (
    <motion.a
      ref={ref}
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      style={{ x: tx, y: ty }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.97 }}
    >
      <span className="relative z-10">{children}</span>
      {iconCircle}
    </motion.a>
  )

  return content
}

// ─── Animated counter ────────────────────────────────────────────────────
function CountUp({ end, suffix = '', duration = 2, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v))

  useEffect(() => {
    if (!inView) return
    const controls = (() => {
      let raf
      const start = performance.now()
      const step = (now) => {
        const elapsed = (now - start) / 1000
        const progress = Math.min(elapsed / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        count.set(eased * end)
        if (progress < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
      return () => cancelAnimationFrame(raf)
    })()
    return controls
  }, [inView, end, duration, count])

  return (
    <span ref={ref} className={className}>
      <motion.span>{rounded}</motion.span>{suffix}
    </span>
  )
}

// ─── Pulse dot ───────────────────────────────────────────────────────────
function PulseDot({ className = '' }) {
  return (
    <span className={`relative flex h-2.5 w-2.5 ${className}`}>
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-glow opacity-40" />
      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-glow" />
    </span>
  )
}

// ─── Contact form with webhook ───────────────────────────────────────────
const WEBHOOK_URL = 'https://webhook.site/3c224010-49b9-49b6-94d5-73638a89b7f8'

function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | submitting | success | error

  const handleChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      await fetch(WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submittedAt: new Date().toISOString(),
          source: 'badcreditrus.com contact form',
          name: values.name,
          email: values.email,
          phone: values.phone,
          message: values.message,
        }),
      })

      // no-cors mode: response is opaque, treat as success
      setStatus('success')
      setValues({ name: '', email: '', phone: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-8 sm:p-10 flex flex-col items-center text-center gap-4"
      >
        <div className="flex items-center justify-center w-14 h-14 rounded-full bg-emerald-subtle/30">
          <CheckCircle weight="fill" size={28} className="text-emerald-glow" />
        </div>
        <div>
          <h3 className="text-xl font-bold tracking-tight text-cream mb-2">Evaluation request submitted</h3>
          <p className="text-sm text-cream-muted leading-relaxed max-w-sm">
            We received your information and will reach out within 1–2 business days to begin your private credit evaluation.
          </p>
        </div>
        <button
          onClick={() => setStatus('idle')}
          className="text-sm text-emerald-glow hover:text-emerald-prime transition-colors duration-300 mt-1"
        >
          Submit another request
        </button>
      </motion.div>
    )
  }

  return (
    <form className="flex flex-col gap-5 p-6 sm:p-8" onSubmit={handleSubmit}>
      <div>
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-hairline bg-surface-raised/50 text-sage text-xs font-medium tracking-[0.15em] uppercase mb-4">
          Private intake
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tighter leading-[1.08] text-cream">
          Request your private evaluation.
        </h2>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="form-name" className="text-sm font-medium text-cream">Full name</label>
        <input
          id="form-name"
          name="name"
          type="text"
          required
          value={values.name}
          onChange={handleChange}
          placeholder="Your full name"
          className="w-full rounded-xl border border-hairline-strong bg-surface px-4 py-3 text-cream placeholder:text-sage/50 text-sm outline-none transition-all duration-300 focus:border-emerald-prime/50 focus:ring-2 focus:ring-emerald-prime/10"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="form-email" className="text-sm font-medium text-cream">Email address</label>
        <input
          id="form-email"
          name="email"
          type="email"
          required
          value={values.email}
          onChange={handleChange}
          placeholder="name@example.com"
          className="w-full rounded-xl border border-hairline-strong bg-surface px-4 py-3 text-cream placeholder:text-sage/50 text-sm outline-none transition-all duration-300 focus:border-emerald-prime/50 focus:ring-2 focus:ring-emerald-prime/10"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="form-phone" className="text-sm font-medium text-cream">Phone number</label>
        <input
          id="form-phone"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={handleChange}
          placeholder="+1 (312) 847-1928"
          className="w-full rounded-xl border border-hairline-strong bg-surface px-4 py-3 text-cream placeholder:text-sage/50 text-sm outline-none transition-all duration-300 focus:border-emerald-prime/50 focus:ring-2 focus:ring-emerald-prime/10"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="form-message" className="text-sm font-medium text-cream">What would you like reviewed?</label>
        <textarea
          id="form-message"
          name="message"
          rows={4}
          required
          value={values.message}
          onChange={handleChange}
          placeholder="Tell us about the collections, charge-offs, late payments, inquiries, or other issues you want evaluated."
          className="w-full rounded-xl border border-hairline-strong bg-surface px-4 py-3 text-cream placeholder:text-sage/50 text-sm outline-none resize-none transition-all duration-300 focus:border-emerald-prime/50 focus:ring-2 focus:ring-emerald-prime/10"
        />
      </div>

      <p className="text-xs text-sage leading-relaxed">
        Submitting this form requests a private evaluation. It does not guarantee a score increase or a deletion outcome.
      </p>

      {status === 'error' && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-red-400"
        >
          Something went wrong. Please try again or email support@badcreditrus.com directly.
        </motion.p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="relative self-start inline-flex items-center gap-3 rounded-full font-semibold bg-emerald-prime text-white px-7 py-4 text-base shadow-[0_0_40px_rgba(5,150,105,0.15)] hover:shadow-[0_0_60px_rgba(5,150,105,0.25)] transition-all duration-300 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed group cursor-pointer"
      >
        {status === 'submitting' ? (
          <>
            <span className="relative z-10">Submitting...</span>
            <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/15">
              <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </span>
          </>
        ) : (
          <>
            <span className="relative z-10">Request my private evaluation</span>
            <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/15 group-hover:bg-white/20 transition-colors duration-300 group-hover:translate-x-0.5 group-active:scale-95">
              <ArrowRight weight="bold" size={15} />
            </span>
          </>
        )}
      </button>
    </form>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
export default function HomePage() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash)
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100)
    }
  }, [location.hash])

  return (
    <main>
      {/* ═══════════════════════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════════════════════ */}
      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 lg:gap-16 items-start">

            {/* Left: copy */}
            <div className="flex flex-col gap-6 sm:gap-8">
              <Reveal>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-subtle/50 bg-emerald-subtle/10 text-emerald-glow text-xs font-medium tracking-[0.15em] uppercase">
                  <PulseDot /> Trusted credit repair
                </span>
              </Reveal>

              <Reveal delay={0.1}>
                <h1 className="text-[2.5rem] sm:text-5xl lg:text-6xl font-extrabold tracking-tighter leading-[1.05] text-cream">
                  Fix your credit.<br />
                  <span className="text-emerald-glow">Get results.</span>
                </h1>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="text-base sm:text-lg text-cream-muted max-w-[540px] leading-relaxed">
                  Get a private credit evaluation. Confirm all items on your credit report, both positive and negative, that belong to you or do not belong to you. Pricing packages verify based on number of items that need to be addressed.
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <MagneticButton href="#contact" icon={ArrowRight}>
                    Start your private evaluation
                  </MagneticButton>
                  <MagneticButton href="#process" variant="outline">
                    See how it works
                  </MagneticButton>
                </div>
              </Reveal>

              <Reveal delay={0.4}>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream-muted pt-2">
                  {['Credit Repair Bundle Available', 'Monthly Subscription Available', 'Private support'].map((badge) => (
                    <li key={badge} className="flex items-center gap-1.5">
                      <CheckCircle weight="fill" size={16} className="text-emerald-prime shrink-0" />
                      {badge}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {/* Right: double-image metrics card */}
            <Reveal delay={0.15} direction="left">
              <div className="rounded-[2rem] border border-hairline bg-surface/80 backdrop-blur-sm overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
                {/* main image */}
                <div className="relative h-52 sm:h-60 overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/7821915/pexels-photo-7821915.jpeg?auto=compress&cs=tinysrgb&w=900"
                    alt="Professional financial consultation in a modern office"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
                    <span className="text-xs font-semibold tracking-[0.15em] uppercase text-emerald-glow">Private consultation</span>
                  </div>
                </div>
                {/* secondary image strip */}
                <div className="flex gap-0.5 h-24 sm:h-28">
                  <div className="flex-1 relative overflow-hidden">
                    <img
                      src="https://images.pexels.com/photos/6898851/pexels-photo-6898851.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Client reviewing financial documents"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-surface/40" />
                  </div>
                  <div className="flex-1 relative overflow-hidden">
                    <img
                      src="https://images.pexels.com/photos/7578876/pexels-photo-7578876.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Hopeful client planning future finances"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-surface/40" />
                  </div>
                </div>
                {/* metrics */}
                <div className="p-5 sm:p-6 flex flex-col gap-4">
                  {[
                    { label: 'Clients seeing early movement', value: 30, suffix: '–45 days', note: 'Bureau response timing varies by file' },
                    { label: 'Average items challenged per file', value: 12, suffix: '+', note: 'Collections, inquiries, late payments, charge-offs' },
                  ].map((metric) => (
                    <div key={metric.label} className="flex flex-col gap-1">
                      <div className="flex items-baseline gap-1.5">
                        <CountUp end={metric.value} suffix={metric.suffix} className="text-2xl font-bold tracking-tight text-cream" />
                      </div>
                      <span className="text-xs text-cream-muted uppercase tracking-[0.1em] font-medium">{metric.label}</span>
                      <span className="text-xs text-sage">{metric.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          TRUST STRIP
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-12 px-4 border-y border-hairline">
        <div className="max-w-6xl mx-auto">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
            {[
              { icon: ShieldCheck, label: 'FCRA Compliant' },
              { icon: Clock, label: '30–45 Day Milestones' },
              { icon: ChartLine, label: 'Serious Credit Goals' },
            ].map(({ icon: Icon, label }) => (
              <StaggerItem key={label} className="flex flex-col items-center gap-2.5">
                <Icon weight="fill" size={24} className="text-emerald-prime" />
                <span className="text-sm font-medium text-cream-muted">{label}</span>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          VISUAL STORY
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 px-4">
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-12 sm:mb-16 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-hairline bg-surface-raised/50 text-sage text-xs font-medium tracking-[0.15em] uppercase mb-4">
              The experience
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tighter leading-[1.08] text-cream">
              A process that feels measured, private, and built for real outcomes.
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {[
              {
                image: 'https://images.pexels.com/photos/6898851/pexels-photo-6898851.jpeg?auto=compress&cs=tinysrgb&w=800',
                kicker: 'Private intake',
                title: 'Confidential from the first conversation',
                text: 'Every evaluation begins with a secure, one-on-one discussion about your credit goals. No pressure, no judgment — just clarity about what can be challenged.',
              },
              {
                image: 'https://images.pexels.com/photos/7821703/pexels-photo-7821703.jpeg?auto=compress&cs=tinysrgb&w=800',
                kicker: 'Guided support',
                title: 'Documents, timelines, and progress kept in focus',
                text: 'We walk you through exactly what to gather, what gets challenged, and when to expect updates. No vague promises — just organized follow-through.',
              },
              {
                image: 'https://images.pexels.com/photos/7578876/pexels-photo-7578876.jpeg?auto=compress&cs=tinysrgb&w=800',
                kicker: 'Future-ready',
                title: 'Preparing for the moment that matters most',
                text: 'Whether you are positioning for a mortgage, auto loan, rental approval, or business financing — a cleaner report changes what is possible.',
              },
            ].map((panel) => (
              <StaggerItem key={panel.title}>
                <div className="group relative rounded-[1.75rem] border border-hairline bg-surface/60 overflow-hidden transition-all duration-500 hover:border-emerald-subtle/40 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
                  <div className="relative h-52 sm:h-60 overflow-hidden">
                    <img
                      src={panel.image}
                      alt={panel.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/10 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="text-xs font-semibold tracking-[0.12em] uppercase text-emerald-glow">{panel.kicker}</span>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-bold tracking-tight text-cream mb-2">{panel.title}</h3>
                    <p className="text-sm text-sage leading-relaxed">{panel.text}</p>
                  </div>
                  <div className="absolute inset-0 rounded-[1.75rem] bg-gradient-to-br from-emerald-prime/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          PROCESS
          ═══════════════════════════════════════════════════════════ */}
      <section id="process" className="py-20 sm:py-28 px-4">
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-12 sm:mb-16 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-hairline bg-surface-raised/50 text-sage text-xs font-medium tracking-[0.15em] uppercase mb-4">
              How it works
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tighter leading-[1.08] text-cream">
              Three steps. Zero risk.
            </h2>
            <p className="text-cream-muted text-base sm:text-lg mt-4 max-w-lg">
              A simple process with no upfront costs. You stay in control of every item challenged.
            </p>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
            {[
              {
                step: '01',
                icon: MagnifyingGlass,
                image: 'https://images.pexels.com/photos/7821703/pexels-photo-7821703.jpeg?auto=compress&cs=tinysrgb&w=600',
                title: 'Private evaluation',
                text: 'Share the negative items you want reviewed. We walk you through the documents needed to begin — no commitment, no payment.',
              },
              {
                step: '02',
                icon: FileText,
                image: 'https://images.pexels.com/photos/7129718/pexels-photo-7129718.jpeg?auto=compress&cs=tinysrgb&w=600',
                title: 'You approve what moves forward',
                text: 'You stay in full control. Decide which collections, inquiries, charge-offs, or late payments get challenged.',
              },
              {
                step: '03',
                icon: CreditCard,
                image: 'https://images.pexels.com/photos/4968630/pexels-photo-4968630.jpeg?auto=compress&cs=tinysrgb&w=600',
                title: 'Pay for results',
                text: 'No setup fee. Monthly plans available. Start fixing your credit report now.',
              },
            ].map(({ step, icon: Icon, image, title, text }) => (
              <StaggerItem key={step}>
                <div className="group relative rounded-[1.75rem] border border-hairline bg-surface/60 backdrop-blur-sm overflow-hidden h-full transition-all duration-500 hover:border-emerald-subtle/50 hover:bg-surface-raised/80 hover:shadow-[0_16px_48px_rgba(0,0,0,0.25)]">
                  <div className="relative h-40 sm:h-48 overflow-hidden">
                    <img
                      src={image}
                      alt={title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-canvas/80 backdrop-blur-sm border border-hairline text-emerald-glow font-bold text-sm tracking-tighter">
                        {step}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Icon weight="fill" size={20} className="text-emerald-prime/70 group-hover:text-emerald-glow transition-colors duration-500" />
                      <h3 className="text-lg sm:text-xl font-bold tracking-tight text-cream">{title}</h3>
                    </div>
                    <p className="text-sm sm:text-base text-sage leading-relaxed">{text}</p>
                  </div>
                  <div className="absolute inset-0 rounded-[1.75rem] bg-gradient-to-br from-emerald-prime/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          COVERAGE
          ═══════════════════════════════════════════════════════════ */}
      <section id="coverage" className="py-20 sm:py-28 px-4 bg-surface/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-20 items-center">
            <Reveal>
              <div className="rounded-[2rem] border border-hairline bg-surface/60 overflow-hidden shadow-[0_16px_48px_rgba(0,0,0,0.2)]">
                <div className="relative h-72 sm:h-80 overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Financial documents and reports under review"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-surface/20 to-transparent" />
                </div>
                <div className="p-5 sm:p-6">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-hairline bg-surface-raised/50 text-sage text-xs font-medium tracking-[0.15em] uppercase mb-3">
                    Coverage
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tighter leading-[1.1] text-cream">
                    What we review on your report
                  </h2>
                  <p className="text-cream-muted text-sm mt-2">
                    We target the reporting issues that most often block approvals, raise rates, or delay major financial decisions.
                  </p>
                </div>
              </div>
            </Reveal>

            <StaggerContainer className="flex flex-col gap-3">
              {[
                { icon: FileText, title: 'Collection accounts & medical collections' },
                { icon: CreditCard, title: 'Charge-offs, repossessions & duplicate reporting' },
                { icon: Scales, title: 'Late payments, judgments & tax liens' },
                { icon: MagnifyingGlass, title: 'Hard inquiries & mixed-file inaccuracies' },
              ].map(({ icon: Icon, title }) => (
                <StaggerItem key={title}>
                  <div className="group flex items-center gap-4 rounded-2xl border border-hairline bg-surface/60 px-5 py-4 sm:px-6 sm:py-5 transition-all duration-400 hover:border-emerald-subtle/40 hover:bg-surface-raised/60 cursor-default">
                    <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-subtle/20 text-emerald-prime shrink-0 group-hover:bg-emerald-subtle/40 group-hover:text-emerald-glow transition-all duration-400">
                      <Icon weight="fill" size={20} />
                    </span>
                    <span className="text-sm sm:text-base font-medium text-cream group-hover:text-cream transition-colors duration-400">{title}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          STATEMENT
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 px-4">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="relative rounded-[2.5rem] border border-hairline-strong bg-surface/60 backdrop-blur-sm p-8 sm:p-12 lg:p-16 text-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-emerald-prime/5 to-transparent pointer-events-none" />
              <div className="relative z-10 flex flex-col items-center gap-5">
                <ShieldCheck weight="fill" size={40} className="text-emerald-prime" />
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tighter leading-[1.12] text-cream max-w-2xl">
                  All inaccurate, outdated, duplicated, or unverifiable information can be challenged.
                </h2>
                <p className="text-cream-muted text-sm sm:text-base max-w-xl leading-relaxed">
                  That clarity protects expectations, keeps the process honest, and gives you a credible path forward while major credit goals are on the line.
                </p>
                <span className="text-xs text-sage tracking-[0.12em] uppercase font-medium mt-2">FCRA-aligned process</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          TESTIMONIALS
          ═══════════════════════════════════════════════════════════ */}
      <section id="results" className="py-20 sm:py-28 px-4 bg-surface/30">
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-12 sm:mb-16 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-hairline bg-surface-raised/50 text-sage text-xs font-medium tracking-[0.15em] uppercase mb-4">
              Client perspective
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tighter leading-[1.08] text-cream">
              People remember how supported they felt.
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {[
              {
                name: 'Monique L., Tampa',
                image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200',
                quote: 'I came in overwhelmed and left feeling like I finally had a plan. Everything was explained clearly and the communication felt professional the whole way through.',
              },
              {
                name: 'Jared P., Dallas',
                image: 'https://images.pexels.com/photos/5384445/pexels-photo-5384445.jpeg?auto=compress&cs=tinysrgb&w=200',
                quote: 'What stood out most was how organized the process felt. I understood what was being reviewed, what I approved, and when I would hear back.',
              },
            ].map(({ name, image, quote }) => (
              <StaggerItem key={name}>
                <div className="group rounded-[1.75rem] border border-hairline bg-surface/60 p-6 sm:p-8 transition-all duration-500 hover:border-emerald-subtle/40 hover:bg-surface-raised/60">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-emerald-prime text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-cream text-base sm:text-lg leading-relaxed mb-5 italic">"{quote}"</p>
                  <div className="flex items-center gap-3">
                    <img
                      src={image}
                      alt={name}
                      className="w-10 h-10 rounded-full object-cover border-2 border-emerald-subtle/30"
                      loading="lazy"
                    />
                    <span className="text-sm font-semibold text-cream">{name}</span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          STRONG CTA
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 px-4">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="relative rounded-[2.5rem] bg-gradient-to-br from-emerald-subtle/40 via-surface to-surface border border-emerald-subtle/30 p-8 sm:p-12 lg:p-16 text-center overflow-hidden">
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-emerald-prime/20 rounded-full blur-[100px] pointer-events-none" />
              <div className="relative z-10 flex flex-col items-center gap-5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-subtle/50 bg-emerald-subtle/20 text-emerald-glow text-xs font-medium tracking-[0.12em] uppercase">
                  <PulseDot /> Limited availability
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tighter leading-[1.1] text-cream max-w-xl">
                  Ready to see what's holding your credit back?
                </h2>
                <p className="text-cream-muted text-sm sm:text-base max-w-lg leading-relaxed">
                  Start with a private evaluation. No obligation.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <MagneticButton href="#contact" icon={ArrowRight}>
                    Get your private evaluation
                  </MagneticButton>
                </div>
                <p className="text-xs text-sage">Takes less than 2 minutes to begin</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CONTACT + FAQ
          ═══════════════════════════════════════════════════════════ */}
      <section id="contact" className="py-20 sm:py-28 px-4 bg-surface/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20">
            {/* Form with image */}
            <Reveal>
              <div className="rounded-[2rem] border border-hairline bg-surface/60 overflow-hidden">
                <div className="relative h-44 sm:h-52 overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Professional handshake agreement"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-xs font-semibold tracking-[0.12em] uppercase text-emerald-glow">Start today</span>
                  </div>
                </div>
                <ContactForm />
              </div>
            </Reveal>

            {/* FAQ */}
            <div id="faq">
              <Reveal className="mb-8">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-hairline bg-surface-raised/50 text-sage text-xs font-medium tracking-[0.15em] uppercase mb-4">
                  FAQ
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tighter text-cream">
                  Questions people ask before they begin.
                </h2>
              </Reveal>

              <StaggerContainer className="flex flex-col gap-3">
                {[
                  {
                    q: 'How does credit repair begin?',
                    a: 'It starts with reviewing your file for inaccurate, misleading, outdated, duplicated, or unverifiable information and identifying the items you want challenged.',
                  },
                  {
                    q: 'Can you obtain my credit reports for me?',
                    a: 'No. You generally need to obtain your own reports. We will explain exactly what documents to gather for the evaluation.',
                  },
                  {
                    q: 'How long does the process take?',
                    a: 'Some clients see early movement in 30 to 45 days, but every file depends on bureau response timing, documentation, and the number of items involved.',
                  },
                  {
                    q: 'Do you guarantee a score increase?',
                    a: 'No. No one can promise a specific score increase or guaranteed deletion. Results depend on the details of your file and supporting documentation.',
                  },
                ].map(({ q, a }) => (
                  <StaggerItem key={q}>
                    <details className="group rounded-2xl border border-hairline bg-surface/60 overflow-hidden transition-all duration-400 hover:border-hairline-strong">
                      <summary className="flex items-center justify-between gap-3 px-5 py-4 sm:px-6 sm:py-5 cursor-pointer list-none select-none">
                        <span className="text-sm sm:text-base font-medium text-cream pr-6">{q}</span>
                        <span className="shrink-0 text-sage group-open:rotate-45 transition-transform duration-300 text-lg leading-none">+</span>
                      </summary>
                      <div className="px-5 pb-4 sm:px-6 sm:pb-5 text-sm text-cream-muted leading-relaxed">
                        <p>{a}</p>
                      </div>
                    </details>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              <Reveal delay={0.3} className="mt-6 flex items-center gap-3 rounded-2xl border border-hairline bg-surface/60 px-5 py-4">
                <Envelope weight="fill" size={20} className="text-emerald-prime shrink-0" />
                <div>
                  <span className="text-xs text-sage">Email support</span>
                  <p className="text-sm font-semibold text-cream">support@badcreditrus.com</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
