import { useEffect, useMemo, useState } from 'react'
import { motion, useScroll, useReducedMotion, AnimatePresence } from 'motion/react'
import {
  ArrowRight, Baby, BadgeCheck, BookOpen, CalendarCheck, ChevronDown, Clock,
  GraduationCap, HeartHandshake, MapPin, Menu, MessageCircle,
  Navigation, Phone, ShieldCheck, Sparkles, Stethoscope, X, ZoomIn, AlertCircle,
} from 'lucide-react'
import data from './data/data.json'
import hero from './assets/hero.webp'
import heroMainDoctor from './assets/hero-main-doctor.webp'
import doctorsImg from './assets/doctors.webp'
import doctorShahImran from './assets/doctor-shah-imran.webp'
import doctorJannatul from './assets/doctor-jannatul.webp'
import doctorRubaya from './assets/doctor-rubaya.webp'
import reception from './assets/reception.webp'
import receptionLeft from './assets/reception-left.webp'
import receptionRight from './assets/reception-right.webp'
import detail from './assets/detail.webp'
import detailTop from './assets/detail-top.webp'
import detailBottom from './assets/detail-bottom.webp'
import heroLeft from './assets/hero-left.webp'
import heroRight from './assets/hero-right.webp'
import serviceRootCanal from './assets/service-root-canal.webp'
import serviceFilling from './assets/service-filling.webp'
import serviceGum from './assets/service-gum.webp'
import serviceCheckup from './assets/service-checkup.webp'
import serviceScaling from './assets/service-scaling.webp'
import serviceChildren from './assets/service-children.webp'
import serviceCosmetic from './assets/service-cosmetic.webp'
import serviceExtraction from './assets/service-extraction.webp'

const images = { hero, heroMainDoctor, doctors: doctorsImg, doctorShahImran, doctorJannatul, doctorRubaya, reception, receptionLeft, receptionRight, detail, detailTop, detailBottom, heroLeft, heroRight, serviceRootCanal, serviceFilling, serviceGum, serviceCheckup, serviceScaling, serviceChildren, serviceCosmetic, serviceExtraction }
const icons = { Baby, BadgeCheck, CalendarCheck, GraduationCap, HeartHandshake, MapPin, MessageCircle, ShieldCheck, Sparkles, Stethoscope }
const { clinic, doctors } = data
const wa = (text) => `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(text)}`
const waGeneral = wa(`Assalamu alaikum, ${clinic.name}. I would like to book a dental appointment. Please share the available chamber time.`)

function Molar({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="currentColor">
      <path d="M32 7c-4.2-3.2-10.5-4.4-15.6-1.2C9.6 10.1 8.2 19.4 11.4 28.6c1.9 5.5 2.9 11.8 4 18.2.8 4.9 6.8 5.1 8 .2 1.1-5.6 2.2-11.6 8.6-11.6s7.5 6 8.6 11.6c1.2 4.9 7.2 4.7 8-.2 1.1-6.4 2.1-12.7 4-18.2 3.2-9.2 1.8-18.5-5-22.8C42.5 2.6 36.2 3.8 32 7Z" />
    </svg>
  )
}
function FacebookIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5Z" />
    </svg>
  )
}
function Reveal({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion()
  return (
    <motion.div className={className} initial={reduce ? false : { y: 26 }} whileInView={{ y: 0 }}
      viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.6, delay, ease: 'easeOut' }}>
      {children}
    </motion.div>
  )
}
function SiteImg({ src, alt, className = '', imgClassName = 'object-cover', eager = false, width, height }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img src={src} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'}
        decoding={eager ? 'sync' : 'async'} className={`h-full w-full ${imgClassName}`} />
    </div>
  )
}
function SectionHead({ eyebrow, title, text, dark = false }) {
  return (
    <Reveal className="mx-auto mb-10 max-w-2xl text-center">
      <p className={`text-xs font-bold uppercase tracking-[0.22em] ${dark ? 'text-lime-300' : 'text-emerald-700'}`}>{eyebrow}</p>
      <h2 className={`mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl ${dark ? 'text-white' : 'text-forest-900'}`}>{title}</h2>
      {text && <p className={`mt-3 text-base leading-relaxed ${dark ? 'text-mint-100/85' : 'text-forest-900/70'}`}>{text}</p>}
    </Reveal>
  )
}
const btnPrimary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-700/25 transition hover:bg-forest-800 active:scale-[0.98]'
const btnWa = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#1da851] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-green-600/25 transition hover:bg-[#178a43] active:scale-[0.98]'
const btnGhost = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 border-forest-900/15 bg-white/80 px-6 py-3 text-sm font-bold text-forest-900 transition hover:border-emerald-700 hover:text-emerald-700 active:scale-[0.98]'

function useRoute() {
  const [hash, setHash] = useState(() => window.location.hash.replace(/^#/, '') || '/')
  useEffect(() => {
    const on = () => { setHash(window.location.hash.replace(/^#/, '') || '/'); window.scrollTo({ top: 0 }) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return hash
}
const go = (path) => { window.location.hash = path }
function goAnchor(id) {
  if ((window.location.hash.replace(/^#/, '') || '/') !== '/') {
    window.location.hash = '/'
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 150)
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
}

function Navbar({ route, onBook }) {
  const [open, setOpen] = useState(false)
  const links = [
    { label: 'Home', act: () => go('/') },
    { label: 'About', act: () => goAnchor('about') },
    { label: 'Services', act: () => go('/services') },
    { label: 'Doctors', act: () => go('/doctors') },
    { label: 'Gallery', act: () => go('/gallery') },
    { label: 'Blog', act: () => go('/blog') },
    { label: 'FAQ', act: () => goAnchor('faq') },
    { label: 'Contact', act: () => go('/contact') },
  ]
  return (
    <header className="sticky top-0 z-40 border-b border-mint-100 bg-cream-50/95 backdrop-blur-md">
      <div className="bg-forest-900 text-mint-100">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-2 text-center text-xs font-medium sm:justify-between sm:px-6">
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-lime-400" />{clinic.address}</span>
          <span className="hidden items-center gap-1.5 md:inline-flex"><Clock className="h-3.5 w-3.5 text-lime-400" />Everyday · 10:00 AM–2:00 PM &amp; 4:00–10:00 PM</span>
          <a href={clinic.phoneHref} className="inline-flex min-h-6 items-center gap-1.5 font-bold text-white hover:text-lime-300"><Phone className="h-3.5 w-3.5" />{clinic.phoneDisplay}</a>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button onClick={() => go('/')} className="flex min-h-11 items-center gap-3 text-left" aria-label="Dental Square home">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest-900 text-lime-400 shadow-md shadow-forest-900/30"><Molar className="h-6 w-6" /></span>
          <span className="leading-tight">
            <span className="block whitespace-nowrap font-display text-xl font-bold text-forest-900 sm:text-2xl">Dental Square</span>
            <span className="block whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700 sm:text-[11px]">{clinic.area}</span>
          </span>
        </button>
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {links.map((l) => (
            <button key={l.label} onClick={l.act}
              className={`min-h-11 rounded-lg px-3.5 text-sm font-semibold transition hover:bg-mint-100 hover:text-emerald-700 ${route === `/${l.label.toLowerCase()}` ? 'text-emerald-700' : 'text-forest-900/80'}`}>
              {l.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => onBook()} className={`${btnPrimary} !px-5 max-sm:!hidden`}><CalendarCheck className="h-4 w-4" />Book Appointment</button>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-xl border border-forest-900/15 bg-white text-forest-900 xl:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
            className="overflow-hidden border-t border-mint-100 bg-cream-50 xl:hidden" aria-label="Mobile">
            <div className="mx-auto grid max-w-[1280px] gap-1 px-4 py-3 sm:grid-cols-2">
              {links.map((l) => (
                <button key={l.label} onClick={() => { setOpen(false); l.act() }}
                  className="min-h-11 rounded-lg px-4 text-left text-[15px] font-semibold text-forest-900 hover:bg-mint-100">{l.label}</button>
              ))}
              <button onClick={() => { setOpen(false); onBook() }} className={`${btnPrimary} mt-2 sm:col-span-2`}><CalendarCheck className="h-4 w-4" />Book Appointment</button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

function SquareMotif({ className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <span className="absolute -left-10 top-10 h-40 w-40 rotate-12 rounded-[2.2rem] border-2 border-lime-400/25" />
      <span className="absolute left-[38%] top-6 h-16 w-16 -rotate-12 rounded-2xl border-2 border-white/15" />
      <span className="absolute right-[6%] top-14 h-24 w-24 rotate-6 rounded-[1.6rem] border-2 border-lime-400/30" />
      <span className="absolute bottom-10 left-[46%] h-20 w-20 rotate-45 rounded-2xl border-2 border-white/10" />
      <span className="absolute -right-8 bottom-24 h-36 w-36 -rotate-6 rounded-[2rem] border-2 border-white/10" />
      <span className="absolute left-[8%] bottom-8 h-12 w-12 rotate-12 rounded-xl bg-lime-400/15" />
    </div>
  )
}

function Hero({ onBook }) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#03231a_0%,#063f2e_42%,#0a6b4a_78%,#0e9468_100%)]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-lime-400/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-emerald-600/30 blur-3xl" />
      <SquareMotif />
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-8 px-4 pb-14 pt-6 sm:px-6 lg:grid-cols-[44%_56%] lg:gap-10 lg:py-16">
        <motion.div initial={{ scale: 0.98 }} animate={{ scale: 1 }} transition={{ duration: 0.7 }} className="order-1 lg:order-2">
          <div className="relative mx-auto max-w-[620px]">
            <span aria-hidden="true" className="absolute -left-3 -top-3 h-24 w-24 rotate-12 rounded-[1.8rem] border-[3px] border-lime-400/70 sm:-left-5 sm:-top-5" />
            <span aria-hidden="true" className="absolute -bottom-3 -right-3 h-28 w-28 -rotate-6 rounded-[2rem] border-[3px] border-white/25 sm:-bottom-5 sm:-right-5" />
            <div className="relative overflow-hidden rounded-t-[9rem] rounded-b-[2rem] bg-[radial-gradient(circle_at_50%_18%,#d3ef8f_0%,#7fc98a_34%,#0e9468_68%,#063f2e_100%)] shadow-2xl shadow-black/40 ring-4 ring-lime-400/60">
              <span aria-hidden="true" className="absolute left-6 top-16 h-16 w-16 rotate-12 rounded-2xl border-2 border-white/35" />
              <span aria-hidden="true" className="absolute right-7 top-28 h-10 w-10 -rotate-12 rounded-xl border-2 border-white/30" />
              <span aria-hidden="true" className="absolute bottom-24 left-5 h-9 w-9 rotate-45 rounded-lg bg-white/15" />
              <img src={images.heroMainDoctor} alt="Dr. Md. Shah Imran, main doctor at Dental Square, Uttara"
                width="796" height="1039" loading="eager" fetchPriority="high" decoding="sync"
                className="relative mx-auto h-[440px] w-full object-contain object-bottom drop-shadow-2xl sm:h-[560px] lg:h-[680px]" />
              <p className="absolute bottom-4 left-4 rounded-xl bg-forest-950/90 px-4 py-2.5 text-sm font-bold text-white shadow-lg backdrop-blur">
                Dr. Md. Shah Imran <span className="font-semibold text-lime-300">· Main Doctor</span>
              </p>
            </div>
          </div>
        </motion.div>
        <motion.div initial={{ y: 24 }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="order-2 flex flex-col justify-center lg:order-1">
          <p className="inline-flex w-fit items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-lime-300 ring-1 ring-white/20 backdrop-blur">
            <HeartHandshake className="h-4 w-4" /> Uttara Sector 10 · Everyday Appointments
          </p>
          <h1 className="mt-5 font-display text-[2.65rem] font-bold leading-[1.04] text-white sm:text-6xl xl:text-7xl">
            Your smile, <span className="text-lime-300">squared away</span> in Uttara.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-mint-100/90">
            Dental Square provides root canal, cavity and gum treatment on Ranavola Main Road, Sector #10 — led by main doctor Dr. Md. Shah Imran, with Dr. Jannatul Ferdous, BDS (DU) and Dr. Rubaya Chaklader, BDS (SSMCH).
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={() => onBook()} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-lime-400 px-6 py-3 text-sm font-bold text-forest-950 shadow-lg shadow-lime-400/30 transition hover:bg-lime-300 active:scale-[0.98]"><CalendarCheck className="h-4 w-4" />Book Appointment</button>
            <a href={waGeneral} target="_blank" rel="noreferrer" className={btnWa}><MessageCircle className="h-4 w-4" />WhatsApp Booking</a>
            <a href={clinic.phoneHref} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:border-lime-300 hover:text-lime-300 active:scale-[0.98]"><Phone className="h-4 w-4" />{clinic.phoneDisplay}</a>
          </div>
          <div className="mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { icon: Stethoscope, t: 'Dr. Md. Shah Imran', s: 'Main Doctor · Everyday 10 AM–2 PM & 4–10 PM' },
              { icon: GraduationCap, t: 'Dr. Jannatul Ferdous', s: 'BDS (DU) · Sun, Wed, Thu 5–8 PM' },
              { icon: GraduationCap, t: 'Dr. Rubaya Chaklader', s: 'BDS (SSMCH) · Fri, Sat 5–8 PM' },
              { icon: MapPin, t: 'Sector #10, Uttara', s: 'Ranavola Main Road, Dhaka-1230' },
            ].map((c) => (
              <div key={c.t} className="rounded-xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur">
                <c.icon className="h-5 w-5 text-lime-300" />
                <p className="mt-2 text-sm font-bold text-white">{c.t}</p>
                <p className="text-xs text-mint-100/80">{c.s}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="scroll-mt-32 bg-cream-50 py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">About the Clinic</p>
          <h2 className="mt-2 font-display text-4xl font-bold leading-tight text-forest-900 sm:text-5xl">Complete dental care in Uttara Sector 10</h2>
          <p className="mt-4 leading-relaxed text-forest-900/75">
            Dental Square is at Ranavola Main Road, Sector #10, Uttara, Dhaka-1230. Clinic posts mention all types of dental treatment, including root canal treatment and cavity/gum treatment.
          </p>
          <p className="mt-3 leading-relaxed text-forest-900/75">
            The team is led by main doctor Dr. Md. Shah Imran. Dr. Jannatul Ferdous sits on Sunday, Wednesday and Thursday evenings, and Dr. Rubaya Chaklader on Friday and Saturday evenings. {clinic.hoursNote}
          </p>
          <ul className="mt-6 space-y-3">
            {clinic.focus.map((f) => (
              <li key={f} className="flex items-center gap-3 font-semibold text-forest-900">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-mint-100 text-emerald-700"><BadgeCheck className="h-4 w-4" /></span>{f}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={waGeneral} target="_blank" rel="noreferrer" className={btnWa}><MessageCircle className="h-4 w-4" />Message on WhatsApp</a>
            <a href={clinic.facebook} target="_blank" rel="noreferrer" className={btnGhost}><FacebookIcon className="h-4 w-4" />Facebook Page</a>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <SiteImg src={images.reception} alt="Dental clinic reception area"
            className="h-80 w-full rounded-[1.6rem] shadow-xl shadow-forest-900/15 sm:h-[480px]" />
        </Reveal>
      </div>
    </section>
  )
}

function ServiceCards({ onBook, limit }) {
  const list = limit ? data.services.slice(0, limit) : data.services
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((s, i) => {
        const Icon = icons[s.icon] || Sparkles
        return (
          <Reveal key={s.id} delay={(i % 4) * 0.07} className="h-full">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] bg-white shadow-md shadow-forest-900/5 ring-1 ring-mint-100 transition hover:-translate-y-1 hover:shadow-xl hover:ring-lime-400/60">
              <span aria-hidden="true" className="absolute right-3 top-3 z-10 h-9 w-9 rotate-12 rounded-lg border-2 border-white/70" />
              <SiteImg src={images[s.image]} alt={s.imageAlt || s.name} width={1200} height={900} className="h-44 w-full shrink-0" imgClassName="object-cover transition duration-500 group-hover:scale-105" />
              <div className="relative flex flex-1 flex-col p-5 pt-0">
                <span className="-mt-6 grid h-12 w-12 place-items-center rounded-xl bg-forest-900 text-lime-400 shadow-lg shadow-forest-900/30 ring-4 ring-white"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-forest-900">{s.name}</h3>
                {!s.verified && <span className="mt-1.5 w-fit rounded-md bg-lime-300/60 px-2 py-0.5 text-[11px] font-bold text-forest-900">Demo · confirm availability</span>}
                <p className="mt-2 flex-1 text-sm leading-relaxed text-forest-900/70">{s.short}</p>
                <div className="mt-4 flex gap-2">
                  <button onClick={() => go(`/service/${s.id}`)} className="inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-lg border-2 border-mint-100 px-3 text-sm font-bold text-forest-900 transition hover:border-emerald-700 hover:text-emerald-700">Details</button>
                  <button onClick={() => onBook({ service: s.name })} className="inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-lg bg-emerald-700 px-3 text-sm font-bold text-white transition hover:bg-forest-800">Book</button>
                </div>
              </div>
            </article>
          </Reveal>
        )
      })}
    </div>
  )
}

function DoctorCards({ onBook, excludeId }) {
  const list = excludeId ? doctors.filter((d) => d.id !== excludeId) : doctors
  return (
    <div className={`mx-auto grid gap-6 sm:grid-cols-2 ${list.length > 2 ? 'max-w-6xl lg:grid-cols-3' : 'max-w-4xl'}`}>
      {list.map((d, i) => (
        <Reveal key={d.id} delay={i * 0.1} className="h-full">
          <article className={`relative flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-white shadow-md shadow-forest-900/5 ring-1 transition hover:-translate-y-1 hover:shadow-xl ${d.main ? 'ring-2 ring-lime-400' : 'ring-mint-100'}`}>
            <div className={`relative px-4 pt-4 ${d.main ? 'bg-[linear-gradient(160deg,#063f2e,#0e9468)]' : 'bg-[linear-gradient(160deg,#e6f4e4,#f2f8ec)]'}`}>
              <span aria-hidden="true" className={`absolute left-3 top-3 h-10 w-10 rotate-12 rounded-lg border-2 ${d.main ? 'border-lime-400/60' : 'border-emerald-700/25'}`} />
              <span aria-hidden="true" className={`absolute bottom-3 right-3 h-8 w-8 -rotate-6 rounded-md border-2 ${d.main ? 'border-white/30' : 'border-emerald-700/20'}`} />
              {d.main && <span className="absolute left-4 top-4 z-10 rounded-lg bg-lime-400 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-forest-950 shadow-lg">Main Doctor</span>}
              <SiteImg src={images[d.image]} alt={d.name} width={d.main ? 894 : 900} height={d.main ? 1286 : 1100}
                className={`h-96 w-full rounded-t-[5rem] rounded-b-xl ${d.main ? 'bg-[radial-gradient(circle_at_50%_15%,#d3ef8f_0%,#7fc98a_45%,#0a6b4a_100%)]' : 'bg-mint-100'}`}
                imgClassName={d.main ? 'object-contain object-bottom' : 'object-cover object-top'} />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-2xl font-bold leading-tight text-forest-900">{d.name}</h3>
              <p className="mt-1 font-semibold text-emerald-700">{d.role}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {d.credentials
                  ? <span className="inline-flex items-center gap-1.5 rounded-lg bg-forest-900 px-2.5 py-1.5 text-xs font-bold text-lime-300"><GraduationCap className="h-3.5 w-3.5" />{d.credentials}</span>
                  : <span className="inline-flex items-center gap-1.5 rounded-lg bg-lime-300/70 px-2.5 py-1.5 text-xs font-bold text-forest-900"><BadgeCheck className="h-3.5 w-3.5" />Main Doctor</span>}
              </div>
              <p className="mt-3 inline-flex items-start gap-2 rounded-xl bg-mint-50 px-3 py-2.5 text-sm font-semibold text-forest-900 ring-1 ring-mint-100">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <span>{d.schedule}{d.main && <span className="block text-xs font-medium text-forest-900/65">Confirm chamber time on WhatsApp</span>}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {d.focusAreas.map((f) => <span key={f} className="rounded-md bg-mint-100 px-2.5 py-1 text-xs font-bold text-forest-900">{f}</span>)}
              </div>
              <div className="mt-auto pt-5">
                <div className="flex gap-2">
                  <button onClick={() => go(`/doctor/${d.id}`)} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border-2 border-mint-100 px-3 text-sm font-bold text-forest-900 transition hover:border-emerald-700 hover:text-emerald-700">Learn More</button>
                  <button onClick={() => onBook({ doctor: d.name })} className="inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-lg bg-emerald-700 px-3 text-sm font-bold text-white transition hover:bg-forest-800"><CalendarCheck className="h-4 w-4" />Book</button>
                </div>
                {d.facebook && (
                  <a href={d.facebook} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border-2 border-mint-100 px-3 text-sm font-bold text-forest-900 transition hover:border-emerald-700 hover:text-emerald-700"><FacebookIcon className="h-4 w-4" />Main Doctor on Facebook</a>
                )}
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  )
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const EVENING_SLOTS = ['5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM']
const EVERYDAY_SLOTS = ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM']

function BookingForm({ preselect }) {
  const [form, setForm] = useState({ name: '', phone: '', service: '', doctor: '', date: '', time: '', message: '' })
  const [errors, setErrors] = useState({})
  const [preview, setPreview] = useState('')
  useEffect(() => {
    if (preselect) setForm((f) => ({ ...f, service: preselect.service || f.service, doctor: preselect.doctor || f.doctor }))
  }, [preselect])
  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); setPreview('') }
  const doctor = doctors.find((d) => d.name === form.doctor)
  const chosenDay = form.date ? new Date(`${form.date}T12:00:00`).getDay() : null
  const dayMismatch = doctor && chosenDay !== null && !doctor.days.includes(chosenDay)
  const timeSlots = doctor?.main ? EVERYDAY_SLOTS : EVENING_SLOTS
  const nowLocal = new Date(); const today = `${nowLocal.getFullYear()}-${String(nowLocal.getMonth() + 1).padStart(2, '0')}-${String(nowLocal.getDate()).padStart(2, '0')}`

  function validate() {
    const e = {}
    if (form.name.trim().length < 2) e.name = 'Please enter the patient name.'
    const phone = form.phone.replace(/[\s-]/g, '')
    if (!/^(?:\+8801|8801|01)[3-9]\d{8}$/.test(phone)) e.phone = 'Enter a valid Bangladeshi mobile number, e.g. 01712345678.'
    if (!form.service) e.service = 'Please select a service.'
    if (!form.doctor) e.doctor = 'Please select a doctor.'
    if (!form.date) e.date = 'Please select a date.'
    else if (form.date < today) e.date = 'Please select today or a future date.'
    if (!form.time) e.time = 'Please select a time.'
    setErrors(e)
    return Object.keys(e).length === 0
  }
  function buildMessage() {
    const dateText = form.date ? new Date(`${form.date}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : ''
    const lines = [
      `Assalamu alaikum, ${clinic.name}. I would like to book a dental appointment.`,
      '', `Patient Name: ${form.name.trim()}`, `Phone: ${form.phone.trim()}`,
      `Service: ${form.service}`, `Preferred Doctor: ${form.doctor}`,
      `Preferred Date: ${dateText}`, `Preferred Time: ${form.time}`,
    ]
    if (form.message.trim()) lines.push(`Message: ${form.message.trim()}`)
    if (dayMismatch) lines.push('', `Note: ${DAY_NAMES[chosenDay]} is outside ${doctor.name}'s listed chamber days (${doctor.schedule}). Please suggest the nearest available day.`)
    lines.push('', 'Please confirm my appointment. Thank you.')
    return lines.join('\n')
  }
  const inputCls = 'min-h-11 w-full rounded-lg border-2 border-mint-100 bg-white px-4 py-2.5 text-[15px] text-forest-900 outline-none transition focus:border-emerald-700'
  const labelCls = 'mb-1.5 block text-sm font-bold text-forest-900'
  const err = (k) => errors[k] && <p className="mt-1 text-sm font-semibold text-red-600">{errors[k]}</p>
  return (
    <div className="rounded-2xl bg-white p-6 shadow-xl shadow-forest-900/10 ring-1 ring-mint-100 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label className={labelCls} htmlFor="bk-name">Patient Name *</label>
          <input id="bk-name" className={inputCls} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Your full name" autoComplete="name" />{err('name')}</div>
        <div><label className={labelCls} htmlFor="bk-phone">Phone Number *</label>
          <input id="bk-phone" className={inputCls} value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" autoComplete="tel" />{err('phone')}</div>
        <div><label className={labelCls} htmlFor="bk-service">Select Dental Service *</label>
          <select id="bk-service" className={inputCls} value={form.service} onChange={(e) => set('service', e.target.value)}>
            <option value="">Choose a service</option>
            {data.services.map((s) => <option key={s.id} value={s.name}>{s.name}{s.verified ? '' : ' (confirm availability)'}</option>)}
          </select>{err('service')}</div>
        <div><label className={labelCls} htmlFor="bk-doctor">Preferred Doctor *</label>
          <select id="bk-doctor" className={inputCls} value={form.doctor} onChange={(e) => { const nd = doctors.find((x) => x.name === e.target.value); setForm((f) => ({ ...f, doctor: e.target.value, time: (nd?.main ? EVERYDAY_SLOTS : EVENING_SLOTS).includes(f.time) ? f.time : '' })); setPreview('') }}>
            <option value="">Choose a doctor</option>
            {doctors.map((d) => <option key={d.id} value={d.name}>{d.name} — {d.schedule}</option>)}
          </select>{err('doctor')}</div>
        <div><label className={labelCls} htmlFor="bk-date">Preferred Appointment Date *</label>
          <input id="bk-date" type="date" min={today} className={inputCls} value={form.date} onChange={(e) => set('date', e.target.value)} />{err('date')}</div>
        <div><label className={labelCls} htmlFor="bk-time">Preferred Appointment Time *</label>
          <select id="bk-time" className={inputCls} value={form.time} onChange={(e) => set('time', e.target.value)}>
            <option value="">Choose a time</option>
            {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>{err('time')}</div>
        <div className="sm:col-span-2"><label className={labelCls} htmlFor="bk-msg">Additional Message</label>
          <textarea id="bk-msg" rows={3} className={inputCls} value={form.message} onChange={(e) => set('message', e.target.value)} placeholder="Briefly describe your dental problem (optional)" /></div>
      </div>
      {dayMismatch && (
        <div className="mt-5 flex items-start gap-3 rounded-xl bg-lime-300/40 p-4 text-sm font-semibold text-forest-900" role="alert">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          <p>{DAY_NAMES[chosenDay]} is outside {doctor.name}&rsquo;s listed chamber days ({doctor.schedule}). You can still send the request — the clinic will suggest the nearest available day on WhatsApp.</p>
        </div>
      )}
      {doctor && !dayMismatch && form.date && (
        <p className="mt-5 rounded-xl bg-mint-100 p-4 text-sm font-semibold text-forest-900">{DAY_NAMES[chosenDay]} matches {doctor.name}&rsquo;s listed chamber days ({doctor.schedule}). The clinic will confirm your serial on WhatsApp.</p>
      )}
      {!preview ? (
        <button onClick={() => { if (validate()) setPreview(buildMessage()) }} className={`${btnPrimary} mt-6 w-full sm:w-auto`}>
          <CalendarCheck className="h-4 w-4" />Preview Appointment Request
        </button>
      ) : (
        <div className="mt-6">
          <p className="text-sm font-bold text-forest-900">Preview — this message will open in WhatsApp:</p>
          <pre className="mt-2 whitespace-pre-wrap rounded-xl bg-mint-50 p-4 font-sans text-sm leading-relaxed text-forest-900 ring-1 ring-mint-100">{preview}</pre>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={wa(preview)} target="_blank" rel="noreferrer" className={btnWa}><MessageCircle className="h-4 w-4" />Send on WhatsApp</a>
            <button onClick={() => setPreview('')} className={btnGhost}>Edit Details</button>
          </div>
        </div>
      )}
      <p className="mt-4 text-xs text-forest-900/60">You will see a preview first. The clinic confirms your appointment time on WhatsApp at {clinic.phoneDisplay}.</p>
    </div>
  )
}

function MapBlock() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-mint-100">
      <iframe title="Dental Square location map — Ranavola Main Road, Sector #10, Uttara"
        src={clinic.mapEmbed} className="h-80 w-full border-0 sm:h-96" loading="lazy"
        referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <p className="inline-flex items-start gap-2 font-semibold text-forest-900"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />{clinic.address}</p>
        <div className="flex flex-wrap gap-2">
          <a href={clinic.mapDirections} target="_blank" rel="noreferrer" className={btnPrimary}><Navigation className="h-4 w-4" />Get Directions</a>
          <a href={clinic.mapOpen} target="_blank" rel="noreferrer" className={btnGhost}>Open in Google Maps</a>
        </div>
      </div>
      <p className="px-5 pb-5 text-xs text-forest-900/60">Map uses the clinic address — exact pin to be confirmed with the clinic. Please confirm the spot on WhatsApp before visiting.</p>
    </div>
  )
}

function ContactCards() {
  const cards = [
    { icon: MapPin, title: 'Clinic Address', lines: [clinic.address], href: clinic.mapDirections, cta: 'Get Directions' },
    { icon: MessageCircle, title: 'WhatsApp Booking', lines: [clinic.phoneDisplay, `Also: ${clinic.secondWhatsappDisplay}`], href: waGeneral, cta: 'Chat on WhatsApp' },
    { icon: Phone, title: 'Call the Clinic', lines: [clinic.phoneDisplay, `Dr. Jannatul: ${clinic.doctorPhoneDisplay}`], href: clinic.phoneHref, cta: 'Call Now' },
    { icon: Clock, title: 'Chamber Days', lines: doctors.map((d) => `${d.name}: ${d.schedule}`), href: waGeneral, cta: 'Confirm on WhatsApp' },
  ]
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c, i) => (
        <Reveal key={c.title} delay={i * 0.07}>
          <div className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-md shadow-forest-900/5 ring-1 ring-mint-100">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-mint-100 text-emerald-700"><c.icon className="h-5 w-5" /></span>
            <h3 className="mt-3 font-display text-lg font-bold text-forest-900">{c.title}</h3>
            <div className="mt-2 flex-1 space-y-1">{c.lines.map((l) => <p key={l} className="text-sm leading-relaxed text-forest-900/70">{l}</p>)}</div>
            <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-bold text-emerald-700 hover:text-forest-800">{c.cta}<ArrowRight className="h-4 w-4" /></a>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {data.faqs.map((f, i) => (
        <div key={f.q} className="overflow-hidden rounded-xl bg-white ring-1 ring-mint-100">
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}
            className="flex min-h-11 w-full items-center justify-between gap-3 px-5 py-4 text-left font-bold text-forest-900">
            {f.q}<ChevronDown className={`h-5 w-5 shrink-0 text-emerald-700 transition ${open === i ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                <p className="px-5 pb-5 leading-relaxed text-forest-900/75">{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

function GalleryGrid({ limit, onOpen }) {
  const list = limit ? data.gallery.slice(0, limit) : data.gallery
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {list.map((g, i) => (
        <Reveal key={g.caption} delay={(i % 4) * 0.06}>
          <button onClick={() => onOpen(i)} className="group block w-full text-left" aria-label={`View ${g.caption} larger`}>
            <span className="relative block overflow-hidden rounded-2xl">
              <img src={images[g.image]} alt={g.caption} loading="lazy" className="h-44 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-56" />
              <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-lg bg-white/85 text-forest-900 opacity-0 transition group-hover:opacity-100"><ZoomIn className="h-4 w-4" /></span>
            </span>
            <span className="mt-2 block text-sm font-bold text-forest-900">{g.caption}</span>
          </button>
        </Reveal>
      ))}
    </div>
  )
}

function BlogCards({ limit }) {
  const list = limit ? data.blog.slice(0, limit) : data.blog
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((b, i) => (
        <Reveal key={b.id} delay={i * 0.07}>
          <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md shadow-forest-900/5 ring-1 ring-mint-100 transition hover:-translate-y-1 hover:shadow-xl">
            <SiteImg src={images[b.image]} alt={b.title} className="h-44 w-full" />
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">{b.category} · Demo article</p>
              <h3 className="mt-2 font-display text-xl font-bold leading-snug text-forest-900">{b.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-forest-900/70">{b.excerpt}</p>
              <button onClick={() => go(`/blog/${b.id}`)} className="mt-4 inline-flex min-h-11 items-center gap-1 self-start text-sm font-bold text-emerald-700 hover:text-forest-800">
                <BookOpen className="h-4 w-4" />Read Article<ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  )
}

function HomePage({ onBook, preselect, openLightbox }) {
  return (
    <>
      <Hero onBook={onBook} />
      <About />
      <section className="bg-mint-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead eyebrow="Our Services" title="Dental services at Dental Square"
            text="Root canal, cavity and gum treatment are mentioned in clinic posts. Other services are demo items — please confirm availability on WhatsApp." />
          <ServiceCards onBook={onBook} limit={8} />
          <div className="mt-10 text-center">
            <button onClick={() => go('/services')} className={btnGhost}>View All Services<ArrowRight className="h-4 w-4" /></button>
          </div>
        </div>
      </section>
      <section className="bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead eyebrow="Meet Our Doctors" title="Three doctors, led by our main doctor"
            text="Main doctor Dr. Md. Shah Imran, with Dr. Jannatul Ferdous and Dr. Rubaya Chaklader. Chamber days are from clinic posts — please confirm on WhatsApp." />
          <DoctorCards onBook={onBook} />
        </div>
      </section>
      <section className="tile-bg bg-forest-900 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead dark eyebrow="Why Choose Us" title="Why patients choose Dental Square" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.whyChoose.map((w, i) => {
              const Icon = icons[w.icon] || BadgeCheck
              return (
                <Reveal key={w.title} delay={i * 0.07}>
                  <div className="h-full rounded-2xl bg-white/8 p-6 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/12">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-lime-400 text-forest-900"><Icon className="h-5 w-5" /></span>
                    <h3 className="mt-3 font-display text-lg font-bold text-white">{w.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mint-100/85">{w.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>
      <section className="bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <SiteImg src={images.detail} alt="Modern dental equipment" className="h-80 w-full rounded-[1.6rem] shadow-xl shadow-forest-900/15 sm:h-[460px]" />
          </Reveal>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">Dental Technology</p>
            <h2 className="mt-2 font-display text-4xl font-bold leading-tight text-forest-900 sm:text-5xl">Clean, careful, modern dentistry</h2>
            <div className="mt-8 space-y-4">
              {data.technology.map((t) => {
                const Icon = icons[t.icon] || Sparkles
                return (
                  <Reveal key={t.title}>
                    <div className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-mint-100">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mint-100 text-emerald-700"><Icon className="h-5 w-5" /></span>
                      <div><h3 className="font-display text-lg font-bold text-forest-900">{t.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-forest-900/70">{t.text}</p></div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-mint-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead eyebrow="Patient Experience" title="A calm visit, step by step"
            text="No ratings or reviews are shown on this concept site. Here is what a visit looks like, and how to reach the clinic directly." />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { icon: MessageCircle, t: '1. Book on WhatsApp', s: `Message ${clinic.phoneDisplay} with your name, problem and preferred doctor. The clinic confirms your serial and chamber time.` },
              { icon: Stethoscope, t: '2. Examination First', s: 'The doctor examines your teeth and gums and explains the treatment options clearly before starting.' },
              { icon: HeartHandshake, t: '3. Clear Aftercare', s: 'After treatment you get simple guidance for healing, food and daily cleaning at home.' },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 0.07}>
                <div className="h-full rounded-2xl bg-white p-6 ring-1 ring-mint-100">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-mint-100 text-emerald-700"><c.icon className="h-5 w-5" /></span>
                  <h3 className="mt-3 font-display text-lg font-bold text-forest-900">{c.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest-900/70">{c.s}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={clinic.facebook} target="_blank" rel="noreferrer" className={btnGhost}><FacebookIcon className="h-4 w-4" />See Clinic on Facebook</a>
            <a href={doctors[0].facebook} target="_blank" rel="noreferrer" className={btnGhost}><FacebookIcon className="h-4 w-4" />Main Doctor on Facebook</a>
            <a href={clinic.mapOpen} target="_blank" rel="noreferrer" className={btnGhost}><MapPin className="h-4 w-4" />Find Us on Google Maps</a>
          </div>
        </div>
      </section>
      <section id="appointment" className="scroll-mt-32 bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead eyebrow="Book Your Appointment" title="Book your chamber visit"
            text="Fill in the form and send it to the clinic on WhatsApp. Appointment hours everyday 10:00 AM–2:00 PM & 4:00–10:00 PM, with listed evening chambers on doctor days." />
          <div className="mx-auto max-w-3xl"><BookingForm preselect={preselect} /></div>
        </div>
      </section>
      <section className="bg-mint-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead eyebrow="Gallery" title="Inside the clinic concept"
            text="Clinic concept visuals — real clinic photos will replace them after clinic confirmation." />
          <GalleryGrid limit={8} onOpen={openLightbox} />
          <div className="mt-10 text-center"><button onClick={() => go('/gallery')} className={btnGhost}>View Full Gallery<ArrowRight className="h-4 w-4" /></button></div>
        </div>
      </section>
      <section id="faq" className="scroll-mt-32 bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead eyebrow="FAQ" title="Frequently asked questions" />
          <Faq />
        </div>
      </section>
      <section className="bg-mint-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead eyebrow="Our Blog" title="Dental health tips & articles" text="Demo articles for this concept website." />
          <BlogCards limit={3} />
          <div className="mt-10 text-center"><button onClick={() => go('/blog')} className={btnGhost}>View All Blog<ArrowRight className="h-4 w-4" /></button></div>
        </div>
      </section>
      <section className="bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <SectionHead eyebrow="Our Location" title="Visit our clinic" text={clinic.address} />
          <ContactCards />
          <div className="mt-8"><MapBlock /></div>
        </div>
      </section>
    </>
  )
}

function PageShell({ eyebrow, title, text, children }) {
  return (
    <section className="bg-cream-50 py-14 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <SectionHead eyebrow={eyebrow} title={title} text={text} />
        {children}
      </div>
    </section>
  )
}

function Footer({ onBook }) {
  return (
    <footer className="tile-bg bg-forest-950 text-mint-100">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-lime-400 text-forest-900"><Molar className="h-6 w-6" /></span>
            <span className="font-display text-2xl font-bold text-white">Dental Square</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-mint-100/80">{clinic.tagline}. Root canal, cavity and gum treatment with WhatsApp booking.</p>
          <a href={clinic.facebook} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white/10 px-4 text-sm font-bold text-white transition hover:bg-white/20">
            <FacebookIcon className="h-4 w-4" />Facebook Page</a>
        </div>
        <nav aria-label="Footer">
          <h3 className="font-display text-lg font-bold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-1">
            {[['Home', () => go('/')], ['Services', () => go('/services')], ['Doctors', () => go('/doctors')], ['Gallery', () => go('/gallery')], ['Blog', () => go('/blog')], ['Contact', () => go('/contact')]].map(([label, act]) => (
              <li key={label}><button onClick={act} className="min-h-11 text-sm font-semibold text-mint-100/85 transition hover:text-lime-300">{label}</button></li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="font-display text-lg font-bold text-white">Our Doctors</h3>
          <ul className="mt-4 space-y-3">
            {doctors.map((d) => (
              <li key={d.id}>
                <button onClick={() => go(`/doctor/${d.id}`)} className="text-left">
                  <span className="block text-sm font-bold text-white hover:text-lime-300">{d.name}</span>
                  <span className="block text-xs text-mint-100/75">{d.credentials ? `${d.credentials} · ` : `${d.role} · `}{d.schedule}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-mint-100/85">
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" />{clinic.address}</li>
            <li><a href={clinic.phoneHref} className="inline-flex min-h-11 items-center gap-2 font-bold text-white hover:text-lime-300"><Phone className="h-4 w-4 text-lime-400" />{clinic.phoneDisplay}</a></li>
            <li className="flex gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" />Everyday 10:00 AM–2:00 PM &amp; 4:00–10:00 PM</li>
          </ul>
          <button onClick={() => onBook()} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-lime-400 px-5 py-3 text-sm font-bold text-forest-900 transition hover:bg-lime-300">
            <CalendarCheck className="h-4 w-4" />Book Appointment</button>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-5 pr-24 text-xs text-mint-100/70 sm:px-6 sm:pr-24">
          <span>© {new Date().getFullYear()} Dental Square, Uttara Sector 10, Dhaka.</span>
          <span>Demo Concept — concept website, please confirm details with the clinic.</span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const route = useRoute()
  const [preselect, setPreselect] = useState(null)
  const [lightbox, setLightbox] = useState(-1)
  const { scrollYProgress } = useScroll()
  const reduce = useReducedMotion()
  const onBook = (sel) => {
    if (sel) setPreselect({ ...sel, at: Date.now() })
    if ((window.location.hash.replace(/^#/, '') || '/') !== '/') {
      window.location.hash = '/'
      setTimeout(() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' }), 180)
    } else {
      document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })
    }
  }
  const serviceMatch = route.match(/^\/service\/(.+)$/)
  const doctorMatch = route.match(/^\/doctor\/(.+)$/)
  const blogMatch = route.match(/^\/blog\/(.+)$/)
  const service = serviceMatch && data.services.find((s) => s.id === serviceMatch[1])
  const doctor = doctorMatch && doctors.find((d) => d.id === doctorMatch[1])
  const post = blogMatch && data.blog.find((b) => b.id === blogMatch[1])
  const gallery = useMemo(() => data.gallery, [])
  useEffect(() => {
    if (lightbox < 0) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(-1)
      if (e.key === 'ArrowRight') setLightbox((lightbox + 1) % gallery.length)
      if (e.key === 'ArrowLeft') setLightbox((lightbox - 1 + gallery.length) % gallery.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox, gallery.length])

  let page
  if (route === '/services') {
    page = <PageShell eyebrow="Our Services" title="Dental services" text="Root canal, cavity and gum treatment from clinic posts. Demo items need clinic confirmation."><ServiceCards onBook={onBook} /></PageShell>
  } else if (service) {
    page = (
      <PageShell eyebrow="Service Details" title={service.name} text={service.short}>
        <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-2">
          <SiteImg src={images[service.image]} alt={service.imageAlt || service.name} width={1200} height={900} className="h-80 w-full rounded-t-[4rem] rounded-b-[1.6rem] shadow-xl ring-4 ring-lime-400/50 sm:h-[440px]" />
          <div>
            {!service.verified && <span className="rounded-md bg-lime-300/60 px-2.5 py-1 text-xs font-bold text-forest-900">Demo · confirm availability</span>}
            {service.body.map((p) => <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-forest-900/80">{p}</p>)}
            <div className="mt-7 flex flex-wrap gap-3">
              <button onClick={() => onBook({ service: service.name })} className={btnPrimary}><CalendarCheck className="h-4 w-4" />Book This Service</button>
              <a href={wa(`Assalamu alaikum, ${clinic.name}. I would like to book ${service.name}. Please share the available chamber time.`)} target="_blank" rel="noreferrer" className={btnWa}><MessageCircle className="h-4 w-4" />WhatsApp</a>
            </div>
          </div>
        </div>
      </PageShell>
    )
  } else if (route === '/doctors') {
    page = <PageShell eyebrow="Meet Our Doctors" title="Our doctors" text="Led by main doctor Dr. Md. Shah Imran. Chamber days are from clinic posts — please confirm on WhatsApp."><DoctorCards onBook={onBook} /></PageShell>
  } else if (doctor) {
    page = (
      <PageShell eyebrow="Doctor Profile" title={doctor.name} text={doctor.credentials ? `${doctor.credentials} · ${doctor.role}` : doctor.role}>
        <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-2">
          <SiteImg src={images[doctor.image]} alt={doctor.name} width={doctor.main ? 894 : 900} height={doctor.main ? 1286 : 1100} className={`h-[520px] w-full rounded-[1.6rem] shadow-xl ${doctor.main ? 'bg-[radial-gradient(circle_at_50%_15%,#d3ef8f_0%,#7fc98a_45%,#0a6b4a_100%)]' : ''}`} imgClassName={doctor.main ? 'object-contain object-bottom' : 'object-cover object-top'} />
          <div>
            <p className="inline-flex items-start gap-2 font-bold text-forest-900"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />{doctor.schedule}</p>
            <p className="mt-1 text-sm text-forest-900/65">{doctor.scheduleNote}</p>
            <p className="mt-4 leading-relaxed text-forest-900/80">{doctor.bio}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {doctor.focusAreas.map((f) => <span key={f} className="rounded-md bg-mint-100 px-2.5 py-1 text-xs font-bold text-forest-900">{f}</span>)}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <button onClick={() => onBook({ doctor: doctor.name })} className={btnPrimary}><CalendarCheck className="h-4 w-4" />Book with {doctor.name}</button>
              <a href={wa(`Assalamu alaikum, ${clinic.name}. I would like to book an appointment with ${doctor.name}. Please share the available chamber time.`)} target="_blank" rel="noreferrer" className={btnWa}><MessageCircle className="h-4 w-4" />WhatsApp</a>
              {doctor.facebook && <a href={doctor.facebook} target="_blank" rel="noreferrer" className={btnGhost}><FacebookIcon className="h-4 w-4" />Facebook Profile</a>}
            </div>
          </div>
        </div>
        <h3 className="mx-auto mt-16 max-w-4xl font-display text-3xl font-bold text-forest-900">Our other doctors</h3>
        <div className="mt-6"><DoctorCards onBook={onBook} excludeId={doctor.id} /></div>
      </PageShell>
    )
  } else if (route === '/gallery') {
    page = <PageShell eyebrow="Gallery" title="Clinic gallery concept" text="Clinic concept visuals — real clinic photos will replace them after clinic confirmation."><GalleryGrid onOpen={setLightbox} /></PageShell>
  } else if (route === '/blog') {
    page = <PageShell eyebrow="Our Blog" title="Dental health tips" text="Demo articles for this concept website."><BlogCards /></PageShell>
  } else if (post) {
    page = (
      <PageShell eyebrow={post.category} title={post.title} text="Demo article">
        <div className="mx-auto max-w-3xl">
          <SiteImg src={images[post.image]} alt={post.title} className="h-72 w-full rounded-[1.6rem] shadow-xl sm:h-96" />
          {post.body.map((p) => <p key={p.slice(0, 24)} className="mt-5 leading-relaxed text-forest-900/80">{p}</p>)}
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => onBook()} className={btnPrimary}><CalendarCheck className="h-4 w-4" />Book Appointment</button>
            <button onClick={() => go('/blog')} className={btnGhost}>All Articles</button>
          </div>
        </div>
      </PageShell>
    )
  } else if (route === '/appointment') {
    page = <PageShell eyebrow="Book Your Appointment" title="Book your chamber visit" text="Appointment hours everyday 10:00 AM–2:00 PM & 4:00–10:00 PM, with listed evening chambers on doctor days."><div className="mx-auto max-w-3xl"><BookingForm preselect={preselect} /></div></PageShell>
  } else if (route === '/contact') {
    page = (
      <PageShell eyebrow="Contact" title="Contact Dental Square" text={clinic.address}>
        <ContactCards />
        <div className="mt-8"><MapBlock /></div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={clinic.facebook} target="_blank" rel="noreferrer" className={btnGhost}><FacebookIcon className="h-4 w-4" />Facebook Page</a>
          <a href={doctors[0].facebook} target="_blank" rel="noreferrer" className={btnGhost}><FacebookIcon className="h-4 w-4" />Main Doctor on Facebook</a>
          <a href={clinic.secondWhatsappHref} target="_blank" rel="noreferrer" className={btnGhost}><MessageCircle className="h-4 w-4" />Second WhatsApp {clinic.secondWhatsappDisplay}</a>
        </div>
      </PageShell>
    )
  } else if (route === '/' || route === '') {
    page = <HomePage onBook={onBook} preselect={preselect} openLightbox={setLightbox} />
  } else {
    page = (
      <PageShell eyebrow="Page Not Found" title="This page could not be found" text="The link may be old or mistyped. You can go back home or book an appointment on WhatsApp.">
        <div className="flex flex-wrap justify-center gap-3">
          <button onClick={() => go('/')} className={btnPrimary}>Go to Home</button>
          <a href={waGeneral} target="_blank" rel="noreferrer" className={btnWa}><MessageCircle className="h-4 w-4" />WhatsApp Booking</a>
        </div>
      </PageShell>
    )
  }

  return (
    <div className="min-h-screen bg-cream-50">
      {!reduce && <motion.div className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-lime-400" style={{ scaleX: scrollYProgress }} />}
      <Navbar route={route} onBook={onBook} />
      <main>{page}</main>
      <Footer onBook={onBook} />
      <a href={waGeneral} target="_blank" rel="noreferrer" aria-label="Book on WhatsApp"
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 grid h-12 w-12 place-items-center rounded-2xl bg-[#1da851] sm:h-14 sm:w-14 text-white shadow-2xl shadow-green-700/40 transition hover:scale-105 active:scale-95">
        <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" />
      </a>
      <AnimatePresence>
        {lightbox >= 0 && gallery[lightbox] && (
          <motion.div initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-forest-950/90 p-4" role="dialog" aria-modal="true"
            aria-label={gallery[lightbox].caption} onClick={() => setLightbox(-1)}>
            <figure className="max-w-4xl" onClick={(e) => e.stopPropagation()}>
              <img src={images[gallery[lightbox].image]} alt={gallery[lightbox].caption} className="max-h-[78vh] w-full rounded-2xl object-contain" />
              <figcaption className="mt-3 flex items-center justify-between gap-3 text-white">
                <span className="font-bold">{gallery[lightbox].caption}</span>
                <span className="flex gap-2">
                  <button aria-label="Previous image" className="min-h-11 rounded-lg bg-white/15 px-4 font-bold hover:bg-white/25"
                    onClick={() => setLightbox((lightbox - 1 + gallery.length) % gallery.length)}>Prev</button>
                  <button aria-label="Next image" className="min-h-11 rounded-lg bg-white/15 px-4 font-bold hover:bg-white/25"
                    onClick={() => setLightbox((lightbox + 1) % gallery.length)}>Next</button>
                  <button aria-label="Close" className="grid h-11 w-11 place-items-center rounded-lg bg-white/15 hover:bg-white/25" onClick={() => setLightbox(-1)}><X className="h-5 w-5" /></button>
                </span>
              </figcaption>
            </figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
