import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CakeSlice,
  Clock,
  Heart,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  Send,
  Sparkles,
  Users,
  X,
} from 'lucide-react'

function InstagramIcon({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
function YouTubeIcon({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.11-2.13C19.55 3.57 12 3.57 12 3.57s-7.55 0-9.39.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .61 5.8 3 3 0 0 0 2.11 2.13c1.84.5 9.39.5 9.39.5s7.55 0 9.39-.5a3 3 0 0 0 2.11-2.13A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  )
}
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'

/* ---------------------------------- Types --------------------------------- */
type NavItem = { label: string; href: string }
type CakeCategory = {
  name: string
  description: string
  image: string
  tag: string
}
type ClassItem = {
  title: string
  description: string
  image: string
  level: string
  duration: string
  audience: string
}
type OrderForm = {
  name: string
  phone: string
  occasion: string
  date: string
  flavour: string
  servings: string
  budget: string
  notes: string
}
type OrderErrors = Partial<Record<keyof OrderForm, string>>
type RegForm = { name: string; phone: string; className: string; preferredDate: string; note: string }

/* --------------------------------- Consts --------------------------------- */
const BRAND = "Vidhu's Kitchen"
const PHONE_DISPLAY = '+91 63849 79899'
const WHATSAPP_NUMBER = '916384979899'
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`
const INSTAGRAM_URL = 'https://www.instagram.com/vidhus.kitchen/'
const YOUTUBE_URL = 'https://www.youtube.com/@vidhuskitchenvlogs'
const LOCATION = 'Madurai, Tamil Nadu'
const INSTAGRAM_FOLLOWERS = 132000

const NAV: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Cakes', href: '#cakes' },
  { label: 'Baking Classes', href: '#classes' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

const CAKE_CATEGORIES: CakeCategory[] = [
  {
    name: 'Birthday Cakes',
    description: 'Joyful centrepieces made to match the personality of the celebration.',
    image: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=900&q=80',
    tag: 'Celebration favourite',
  },
  {
    name: 'Wedding Cakes',
    description: 'Elegant tiers crafted with romance, detail and a graceful finish.',
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80',
    tag: 'Made to remember',
  },
  {
    name: 'Anniversary Cakes',
    description: 'Thoughtful designs that honour milestones, big and small.',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80',
    tag: 'Sweet milestones',
  },
  {
    name: 'Custom Theme Cakes',
    description: 'Your idea, brought to life with handcrafted detail and flavour.',
    image: 'https://images.unsplash.com/photo-1627834377411-8da5f4f09de8?auto=format&fit=crop&w=900&q=80',
    tag: 'Designed for you',
  },
  {
    name: 'Cupcakes',
    description: 'Pretty little treats, perfect for gifting, gatherings and dessert tables.',
    image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=900&q=80',
    tag: 'Bite-sized joy',
  },
  {
    name: 'Brownies & Desserts',
    description: 'Rich, comforting bakes for the moments that call for something indulgent.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80',
    tag: 'Indulgent treats',
  },
]

const CLASSES: ClassItem[] = [
  {
    title: 'Kids Baking Classes',
    description: 'A fun, hands-on introduction to baking where little chefs learn, create and taste their own treats.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
    level: 'For kids',
    duration: 'Duration shared on enquiry',
    audience: 'Young budding bakers',
  },
  {
    title: 'Beginner Baking Workshops',
    description: 'Build confidence from the basics — measuring, mixing, baking and finishing with care.',
    image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=80',
    level: 'Beginner friendly',
    duration: 'Duration shared on enquiry',
    audience: 'New to baking',
  },
  {
    title: 'Cake Decoration Classes',
    description: 'Learn piping, frosting and finishing techniques to turn a simple cake into a showpiece.',
    image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=900&q=80',
    level: 'Skill building',
    duration: 'Duration shared on enquiry',
    audience: 'Aspiring decorators',
  },
  {
    title: 'Advanced Baking Workshops',
    description: 'Refine your craft with layered flavours, textures and professional-style presentation.',
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80',
    level: 'Advanced',
    duration: 'Duration shared on enquiry',
    audience: 'Passionate home bakers',
  },
]

const GALLERY = [
  { src: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=900&q=80', alt: 'Handcrafted berry cake with elegant finish', tall: true },
  { src: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=900&q=80', alt: 'Frosted cupcakes in soft colours', tall: false },
  { src: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80', alt: 'Rich chocolate brownies', tall: false },
  { src: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80', alt: 'Layered celebration cake', tall: true },
  { src: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=80', alt: 'Freshly baked cupcakes', tall: false },
  { src: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=900&q=80', alt: 'Elegant wedding-style cake', tall: true },
]

const OCCASIONS = ['Birthday', 'Wedding', 'Anniversary', 'Baby shower', 'Engagement', 'Corporate event', 'Festive celebration', 'Other']
const FLAVOURS = ['Chocolate', 'Vanilla', 'Butterscotch', 'Red velvet', 'Black forest', 'Pineapple', 'Strawberry', 'Custom / not sure yet']
const BUDGETS = ['Under ₹1,000', '₹1,000 – ₹2,000', '₹2,000 – ₹3,500', '₹3,500 – ₹5,000', '₹5,000+', 'Prefer a recommendation']

const HERO_IMAGE = 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=1200&q=80'
const ABOUT_IMAGE = 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80'

/* --------------------------------- Helpers -------------------------------- */
function waLink(message: string) {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`
}

function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const headerOffset = 88
  const top = el.getBoundingClientRect().top + window.scrollY - headerOffset
  window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' })
}

function formatFollowers(n: number) {
  if (n >= 1000) {
    const k = n / 1000
    return `${Number.isInteger(k) ? k : k.toFixed(1)}K`
  }
  return String(n)
}

function buildOrderMessage(data: OrderForm) {
  const lines = [
    `Hi Vidhu's Kitchen! I'd like to enquire about a custom cake.`,
    '',
    `Name: ${data.name}`,
    `Mobile: ${data.phone}`,
    `Occasion: ${data.occasion}`,
    `Required date: ${data.date}`,
    `Flavour: ${data.flavour}`,
    `Servings: ${data.servings}`,
    `Budget: ${data.budget}`,
    `Design notes: ${data.notes || '—'}`,
    '',
    `Reference image: I'll share it in this chat (if I have one).`,
    '',
    `Please let me know the availability and quotation. Thank you!`,
  ]
  return lines.join('\n')
}

function buildClassMessage(data: RegForm) {
  return [
    `Hi Vidhu's Kitchen! I'd like to register / enquire about a baking class.`,
    '',
    `Name: ${data.name}`,
    `Mobile: ${data.phone}`,
    `Class: ${data.className}`,
    `Preferred date/time: ${data.preferredDate || 'Flexible / please suggest'}`,
    `Note: ${data.note || '—'}`,
    '',
    `Please share the next available batch details. Thank you!`,
  ].join('\n')
}/* ------------------------------- Motion/Reveal ----------------------------- */
function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? undefined : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}: {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
}) {
  const center = align === 'center'
  return (
    <div className={center ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}>
      <Reveal className={center ? 'flex justify-center' : ''}>
        <span className="section-label">{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2
          className={`section-heading mt-5 text-[2rem] sm:text-[2.6rem] lg:text-[3.25rem] ${light ? '!text-[#FBF6F1]' : ''}`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p
            className={`mt-5 text-[0.96rem] leading-[1.9] ${light ? 'text-[#E9DDD5]' : 'text-[#6A5A55]'} ${center ? 'mx-auto' : ''}`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}

/* ------------------------------ Counter ----------------------------------- */
function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setDisplay(value)
      return
    }
    let frame = 0
    const duration = 1800
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value, reduce])

  return (
    <span ref={ref}>
      {formatFollowers(display)}
      {suffix}
    </span>
  )
}

/* --------------------------------- Header --------------------------------- */
function Header({ onOrder }: { onOrder: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  const go = (href: string) => {
    setOpen(false)
    const id = href.replace('#', '')
    // allow menu close to paint before scrolling on mobile
    window.setTimeout(() => scrollToId(id), 50)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#FBF6F1]/95 backdrop-blur-md shadow-[0_2px_24px_rgba(61,42,36,0.06)]' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-[76px] items-center justify-between gap-6 lg:h-[88px]">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              go('#home')
            }}
            className="flex items-baseline gap-2 text-[#6B1F2B] no-underline"
            aria-label="Vidhu's Kitchen home"
          >
            <span className="font-serif text-[1.7rem] leading-none tracking-tight sm:text-[2rem]">Vidhu's</span>
            <span className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#A07A5A] sm:text-[0.68rem]">
              Kitchen
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                onClick={(e) => {
                  e.preventDefault()
                  go(item.href)
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <button
              type="button"
              className="btn-primary !px-6 !py-3"
              onClick={() => {
                go('#order')
                onOrder()
              }}
            >
              Order Now
            </button>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DCCFC2] text-[#6B1F2B] lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#E8DDD3] bg-[#FBF6F1] lg:hidden"
          >
            <nav className="mx-auto max-w-7xl px-5 py-4 sm:px-8" aria-label="Mobile">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={(e) => {
                    e.preventDefault()
                    go(item.href)
                  }}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-5 pb-2">
                <button
                  type="button"
                  className="btn-primary w-full justify-center"
                  onClick={() => {
                    go('#order')
                    onOrder()
                  }}
                >
                  Order Now
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

/* ---------------------------------- Hero ---------------------------------- */
function Hero({ onOrder }: { onOrder: () => void }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yImage = useTransform(scrollYProgress, [0, 1], [0, 90])
  const yDecor = useTransform(scrollYProgress, [0, 1], [0, -60])

  return (
    <section id="home" ref={ref} className="relative overflow-hidden bg-[#FBF6F1] pt-[112px] lg:pt-[132px]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#F2D7D9]/50 blur-3xl" />
        <div className="absolute top-1/3 -right-16 h-80 w-80 rounded-full bg-[#F3E5D3]/70 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-[#F9EEEE] blur-2xl" />
      </div>
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-2 lg:gap-10 lg:pb-24">
        <div className="relative z-10 max-w-xl pt-4 lg:pt-8">
          <Reveal><span className="section-label">Handcrafted in Madurai</span></Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-6 font-serif text-[2.75rem] leading-[1.06] tracking-[-0.02em] text-[#6B1F2B] sm:text-[3.5rem] lg:text-[4.35rem]">
              Baked with Passion.
              <span className="mt-1 block italic text-[#8A3A46]">Crafted for Your Celebrations.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-lg text-[1rem] leading-[1.95] text-[#6A5A55] sm:text-[1.06rem]">
              Discover handcrafted cakes and explore the joy of baking with Vidhu&apos;s Kitchen — where every creation is made with care, warmth, and a personal touch.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button type="button" className="btn-primary" onClick={onOrder}>Order Your Dream Cake <ArrowRight size={16} /></button>
              <button type="button" className="btn-outline" onClick={() => scrollToId('classes')}>Explore Baking Classes</button>
            </div>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#E6DAD0] pt-7">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {['#EBCFCF', '#E6D9C9', '#DCC7B8'].map((c, i) => (
                    <span key={i} className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FBF6F1] font-serif text-[0.7rem] text-[#6B1F2B]" style={{ backgroundColor: c }}>{['V','K','♥'][i]}</span>
                  ))}
                </div>
                <p className="text-[0.8rem] leading-snug text-[#6A5A55]">Loved by a growing community of<span className="block font-medium text-[#6B1F2B]">132K+ on Instagram</span></p>
              </div>
              <div className="hidden h-10 w-px bg-[#E2D6CA] sm:block" />
              <p className="font-serif text-[1.05rem] italic text-[#8A653E]">&ldquo;Every cake tells a story.&rdquo;</p>
            </div>
          </Reveal>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          <motion.div style={reduce ? undefined : { y: yImage }} className="relative z-10">
            <div className="hero-frame">
              <div className="relative overflow-hidden rounded-t-[280px] rounded-b-[24px] bg-[#EFE3D8] shadow-[0_24px_70px_rgba(61,42,36,0.13)]">
                <img src={HERO_IMAGE} alt="Handcrafted berry-topped celebration cake by Vidhu's Kitchen" className="aspect-[4/5] w-full object-cover" loading="eager" fetchPriority="high" decoding="async" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3D2A24]/20 via-transparent to-[#FBF6F1]/10" />
              </div>
            </div>
          </motion.div>

          <motion.div style={reduce ? undefined : { y: yDecor }} className="absolute -left-2 bottom-10 z-20 hidden rounded-sm bg-[#FFFDF9]/95 px-5 py-4 shadow-[0_12px_40px_rgba(61,42,36,0.10)] backdrop-blur sm:block lg:-left-8">
            <p className="font-serif text-[1.15rem] text-[#6B1F2B]">Made to order</p>
            <p className="mt-1 text-[0.72rem] tracking-wide text-[#7A6A63]">Personalised for your occasion</p>
          </motion.div>

          <motion.div aria-hidden="true" className="pointer-events-none absolute -right-2 top-10 z-20 hidden sm:block lg:-right-4" animate={reduce ? undefined : { y: [0, -10, 0], rotate: [0, 4, 0] }} transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
            <div className="rounded-full bg-[#F9EEEE] p-4 shadow-[0_10px_30px_rgba(107,31,43,0.10)]"><Heart className="h-6 w-6 text-[#C9898F]" fill="#EBCFCF" /></div>
          </motion.div>
          <motion.div aria-hidden="true" className="pointer-events-none absolute -left-6 top-24 z-0 hidden lg:block" animate={reduce ? undefined : { y: [0, 12, 0], rotate: [0, -6, 0] }} transition={reduce ? undefined : { duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}>
            <div className="rounded-full bg-[#FBF5EE] p-5 shadow-[0_10px_30px_rgba(200,155,106,0.16)]"><Sparkles className="h-7 w-7 text-[#C89B6A]" /></div>
          </motion.div>
          <motion.div aria-hidden="true" className="pointer-events-none absolute -bottom-4 right-10 z-20 hidden md:block" animate={reduce ? undefined : { y: [0, -8, 0], x: [0, 4, 0] }} transition={reduce ? undefined : { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}>
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#6B1F2B] shadow-[0_14px_30px_rgba(107,31,43,0.25)]"><CakeSlice className="h-7 w-7 text-[#F6E7D8]" /></div>
          </motion.div>
          <div aria-hidden="true" className="pointer-events-none absolute -top-2 right-10 hidden text-[#D8B9A0] lg:block">
            <svg width="90" height="90" viewBox="0 0 90 90" fill="currentColor">
              {Array.from({ length: 36 }).map((_, i) => (<circle key={i} cx={(i % 6) * 16 + 4} cy={Math.floor(i / 6) * 16 + 4} r="1.8" />))}
            </svg>
          </div>
        </div>
      </div>
      <div className="relative mx-auto max-w-7xl px-5 pb-8 sm:px-8">
        <div className="ornament"><span className="font-serif text-sm italic tracking-wide text-[#A8897A]">Madurai&apos;s homegrown cake studio</span></div>
      </div>
    </section>
  )
}
/* ------------------------------- Signature -------------------------------- */
function SignatureBar() {
  const items = [
    { icon: <CakeSlice className="h-5 w-5" />, title: 'Handcrafted', text: 'Every cake is made to order with personal care.' },
    { icon: <Heart className="h-5 w-5" />, title: 'Made with love', text: 'Baked fresh for the moments that matter most.' },
    { icon: <Sparkles className="h-5 w-5" />, title: 'Custom designs', text: 'From simple elegance to themed showstoppers.' },
  ]
  return (
    <div className="bg-[#FFFDF9] border-y border-[#EBE1D8]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-10 sm:px-8 md:grid-cols-3 md:gap-6 md:py-12">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.06} className="flex items-start gap-4">
            <div className="mt-0.5 flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[#F9EEEE] text-[#6B1F2B]">
              {it.icon}
            </div>
            <div>
              <p className="font-serif text-[1.15rem] text-[#6B1F2B]">{it.title}</p>
              <p className="mt-1 text-[0.82rem] leading-[1.75] text-[#6A5A55]">{it.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------ Cake Collection --------------------------- */
function CakeCollection({ onEnquire }: { onEnquire: (cakeName: string) => void }) {
  return (
    <section id="cakes" className="paper-texture bg-[#FBF6F1] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="The Cake Collection"
            title="A cake for every kind of celebration"
            description="From intimate birthdays to grand weddings, each cake is handcrafted to suit your taste, theme and story. Explore our signature offerings below — and if you have something unique in mind, we’d love to bring it to life."
          />
          <Reveal className="flex-shrink-0">
            <p className="max-w-xs text-[0.74rem] leading-[1.8] text-[#8A7D76] lg:text-right">
              <span className="font-medium text-[#8A653E]">A note:</span> categories shown are sample offerings. Final design, flavour &amp; pricing are confirmed personally over WhatsApp.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {CAKE_CATEGORIES.map((cake, i) => (
            <Reveal key={cake.name} delay={i * 0.06}>
              <article className="group">
                <div className="img-zoom relative overflow-hidden rounded-[4px] bg-[#EFE3D8]">
                  <img
                    src={cake.image}
                    alt={`${cake.name} by Vidhu's Kitchen`}
                    className="aspect-[4/5] w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3D2A24]/35 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute left-4 top-4 rounded-full bg-[#FFFDF9]/92 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[#6B1F2B] backdrop-blur-sm">
                    {cake.tag}
                  </span>
                </div>
                <div className="pt-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-[1.55rem] leading-tight text-[#6B1F2B]">{cake.name}</h3>
                  </div>
                  <p className="mt-2 text-[0.84rem] leading-[1.8] text-[#6A5A55]">{cake.description}</p>
                  <button
                    type="button"
                    className="btn-ghost mt-4"
                    onClick={() => onEnquire(cake.name)}
                  >
                    Enquire for this cake
                    <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
/* ------------------------------ Order Section ----------------------------- */
function OrderSection({
  prefillOccasion,
  onPrefillConsumed,
}: {
  prefillOccasion: string
  onPrefillConsumed: () => void
}) {
  const [form, setForm] = useState<OrderForm>({
    name: '',
    phone: '',
    occasion: '',
    date: '',
    flavour: '',
    servings: '',
    budget: '',
    notes: '',
  })
  const [errors, setErrors] = useState<OrderErrors>({})
  const [status, setStatus] = useState<'idle' | 'ready'>('idle')
  const [fileName, setFileName] = useState<string>('')

  const occasionFromCake = (name: string) => {
    const n = name.toLowerCase()
    if (n.includes('birthday')) return 'Birthday'
    if (n.includes('wedding')) return 'Wedding'
    if (n.includes('anniversary')) return 'Anniversary'
    if (n.includes('cupcake')) return 'Other'
    if (n.includes('brownie') || n.includes('dessert')) return 'Other'
    if (n.includes('custom') || n.includes('theme')) return 'Other'
    return ''
  }

  useEffect(() => {
    if (prefillOccasion) {
      const mapped = occasionFromCake(prefillOccasion)
      setForm((f) => ({
        ...f,
        occasion: mapped || f.occasion,
        notes: f.notes ? f.notes : `I am interested in: ${prefillOccasion}.`,
      }))
      onPrefillConsumed()
    }
  }, [prefillOccasion, onPrefillConsumed])

  const set = (k: keyof OrderForm, v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
    setStatus('idle')
  }

  const validate = () => {
    const e: OrderErrors = {}
    if (!form.name.trim()) e.name = 'Please enter your name.'
    if (!form.phone.trim()) e.phone = 'Please enter your mobile number.'
    else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/[\s+\-]/g, '').slice(-10))) e.phone = 'Please enter a valid 10-digit mobile number.'
    if (!form.occasion) e.occasion = 'Please select an occasion.'
    if (!form.date) e.date = 'Please choose the required date.'
    if (!form.flavour) e.flavour = 'Please pick a flavour (or choose “not sure yet”).'
    if (!form.servings.trim()) e.servings = 'Please tell us the number of servings.'
    return e
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return
    setStatus('ready')
    const url = waLink(buildOrderMessage(form))
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const minDate = new Date().toISOString().split('T')[0]

  return (
    <section id="order" className="bg-[#F5EDE4] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Custom Orders"
              title="Let’s design your dream cake"
              description="Share a few details and we’ll take it from there. Your enquiry will open in WhatsApp with everything neatly formatted — so you can send it in one tap."
            />
            <Reveal delay={0.12}>
              <div className="mt-10 space-y-6">
                {[
                  { icon: <MessageCircle className="h-5 w-5" />, title: 'Personal, not automated', text: 'Every order is discussed personally so the design, flavour and size feel just right.' },
                  { icon: <Calendar className="h-5 w-5" />, title: 'Plan ahead for the best result', text: 'For custom designs, reaching out a few days in advance helps us craft it beautifully.' },
                  { icon: <Sparkles className="h-5 w-5" />, title: 'Your idea, our craft', text: 'Have a reference photo or a theme in mind? Share it with us on WhatsApp after sending the enquiry.' },
                ].map((p) => (
                  <div key={p.title} className="flex gap-4">
                    <div className="mt-0.5 flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[#FBF6F1] text-[#6B1F2B] border border-[#E6D8CC]">
                      {p.icon}
                    </div>
                    <div>
                      <p className="font-serif text-[1.1rem] text-[#6B1F2B]">{p.title}</p>
                      <p className="mt-1 text-[0.82rem] leading-[1.75] text-[#6A5A55]">{p.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-10 rounded-md border border-[#E5D6C9] bg-[#FBF6F1] p-6">
                <p className="font-serif text-[1.15rem] text-[#6B1F2B]">Prefer a quick chat?</p>
                <p className="mt-2 text-[0.82rem] leading-[1.75] text-[#6A5A55]">Message us directly on WhatsApp and we’ll guide you through flavours, sizes and design ideas.</p>
                <a
                  href={waLink("Hi Vidhu's Kitchen! I'd like to enquire about a custom cake.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost mt-4"
                >
                  Chat on WhatsApp <ArrowUpRight size={15} />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <form onSubmit={handleSubmit} className="rounded-lg bg-[#FFFDF9] p-6 shadow-[0_8px_40px_rgba(61,42,36,0.06)] sm:p-8 lg:p-10 border border-[#EDE2D8]" noValidate>
                <div className="mb-8 flex items-start justify-between gap-4 border-b border-[#EBE0D6] pb-6">
                  <div>
                    <p className="font-serif text-[1.6rem] text-[#6B1F2B]">Cake enquiry form</p>
                    <p className="mt-1 text-[0.78rem] text-[#7A6D66]">Takes less than a minute. No payment required.</p>
                  </div>
                  <span className="badge-gold badge hidden sm:inline-flex">Free enquiry</span>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="order-name" className="field-label">Your name <span className="text-[#B86B6B]">*</span></label>
                    <input id="order-name" className={`input-field ${errors.name ? 'error' : ''}`} type="text" name="name" autoComplete="name" placeholder="e.g. Priya Sharma" value={form.name} onChange={(e) => set('name', e.target.value)} />
                    {errors.name && <p className="field-error" role="alert">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="order-phone" className="field-label">Mobile number <span className="text-[#B86B6B]">*</span></label>
                    <input id="order-phone" className={`input-field ${errors.phone ? 'error' : ''}`} type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="e.g. 98765 43210" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
                    {errors.phone && <p className="field-error" role="alert">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="order-occasion" className="field-label">Occasion <span className="text-[#B86B6B]">*</span></label>
                    <select id="order-occasion" className={`input-field ${errors.occasion ? 'error' : ''}`} value={form.occasion} onChange={(e) => set('occasion', e.target.value)}>
                      <option value="">Select an occasion</option>
                      {OCCASIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                    {errors.occasion && <p className="field-error" role="alert">{errors.occasion}</p>}
                  </div>
                  <div>
                    <label htmlFor="order-date" className="field-label">Required date <span className="text-[#B86B6B]">*</span></label>
                    <input id="order-date" className={`input-field ${errors.date ? 'error' : ''}`} type="date" name="date" min={minDate} value={form.date} onChange={(e) => set('date', e.target.value)} />
                    {errors.date && <p className="field-error" role="alert">{errors.date}</p>}
                  </div>
                  <div>
                    <label htmlFor="order-flavour" className="field-label">Preferred flavour <span className="text-[#B86B6B]">*</span></label>
                    <select id="order-flavour" className={`input-field ${errors.flavour ? 'error' : ''}`} value={form.flavour} onChange={(e) => set('flavour', e.target.value)}>
                      <option value="">Choose a flavour</option>
                      {FLAVOURS.map((f) => <option key={f} value={f}>{f}</option>)}
                    </select>
                    {errors.flavour && <p className="field-error" role="alert">{errors.flavour}</p>}
                  </div>
                  <div>
                    <label htmlFor="order-servings" className="field-label">Number of servings <span className="text-[#B86B6B]">*</span></label>
                    <input id="order-servings" className={`input-field ${errors.servings ? 'error' : ''}`} type="text" name="servings" placeholder="e.g. 1 kg / 15 people" value={form.servings} onChange={(e) => set('servings', e.target.value)} />
                    {errors.servings && <p className="field-error" role="alert">{errors.servings}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="order-budget" className="field-label">Approximate budget</label>
                    <select id="order-budget" className="input-field" value={form.budget} onChange={(e) => set('budget', e.target.value)}>
                      <option value="">Select a range (optional)</option>
                      {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="order-notes" className="field-label">Design requirements / message on cake</label>
                    <textarea id="order-notes" className="input-field" placeholder="Tell us about the theme, colours, message on the cake, or any special requests..." value={form.notes} onChange={(e) => set('notes', e.target.value)} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="order-ref" className="field-label">Reference image <span className="font-normal text-[#8A7D76]">(optional)</span></label>
                    <input
                      id="order-ref"
                      type="file"
                      accept="image/*"
                      className="block w-full text-[0.8rem] text-[#6A5A55] file:mr-4 file:rounded-full file:border file:border-[#DCCFC2] file:bg-[#FBF6F1] file:px-4 file:py-2.5 file:text-[0.78rem] file:font-medium file:text-[#6B1F2B] hover:file:bg-[#F2EAE2] file:cursor-pointer"
                      onChange={(e) => {
                        const f = e.target.files?.[0]
                        setFileName(f ? f.name : '')
                      }}
                    />
                    <p className="field-hint">
                      {fileName ? <span className="text-[#6B1F2B]">Selected: {fileName}. </span> : null}
                      WhatsApp opens with your details pre-filled — you can attach this reference image directly in the chat before sending.
                    </p>
                  </div>
                </div>

                {status === 'ready' && (
                  <div className="form-success mt-6" role="status">
                    <p className="font-medium">Your WhatsApp enquiry is ready!</p>
                    <p className="mt-1 text-[0.8rem]">A message draft has been opened in WhatsApp. Just attach your reference image (if any) and hit send.</p>
                  </div>
                )}

                <div className="mt-8 flex flex-col gap-4 border-t border-[#EBE0D6] pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[0.72rem] leading-[1.7] text-[#8A7D76] max-w-sm">
                    By sending, you’ll be redirected to WhatsApp to chat directly with Vidhu&apos;s Kitchen. No online payment is collected here.
                  </p>
                  <button type="submit" className="btn-primary justify-center">
                    Send enquiry on WhatsApp
                    <Send size={16} />
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
/* ------------------------------- Classes ---------------------------------- */
function ClassesSection({ onRegister }: { onRegister: (className: string) => void }) {
  return (
    <section id="classes" className="bg-[#FFFDF9] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Baking Classes"
            title="Learn the joy of baking, hands-on"
            description="Whether you're a curious beginner or a home baker ready to level up, Vidhu's Kitchen workshops are warm, practical and full of sweet takeaways. Join a session and bake something you're proud of."
          />
          <Reveal className="flex-shrink-0">
            <div className="inline-flex items-start gap-3 rounded-md border border-[#ECDDCB] bg-[#FBF7F2] px-5 py-4 max-w-xs">
              <Calendar className="mt-0.5 h-4 w-4 flex-none text-[#C89B6A]" />
              <p className="text-[0.74rem] leading-[1.75] text-[#7A6A5E]">
                <span className="font-medium text-[#6B1F2B]">New batches announced regularly.</span> Dates, fees and seats are shared on enquiry.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {CLASSES.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.07}>
              <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#EAE0D6] bg-[#FBF8F5] transition-shadow duration-300 hover:shadow-[0_16px_50px_rgba(61,42,36,0.07)]">
                <div className="img-zoom relative aspect-[16/10] overflow-hidden bg-[#EFE3D8]">
                  <img src={c.image} alt={c.title} className="h-full w-full object-cover" loading="lazy" decoding="async" />
                  <div className="absolute left-4 top-4">
                    <span className="rounded-full bg-[#FFFDF9]/94 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[#6B1F2B] backdrop-blur-sm">
                      {c.level}
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-serif text-[1.7rem] leading-tight text-[#6B1F2B]">{c.title}</h3>
                  <p className="mt-3 text-[0.86rem] leading-[1.85] text-[#6A5A55]">{c.description}</p>
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.74rem] text-[#7A6D66]">
                    <span className="inline-flex items-center gap-2"><Clock size={14} className="text-[#C89B6A]" />{c.duration}</span>
                    <span className="inline-flex items-center gap-2"><Users size={14} className="text-[#C89B6A]" />{c.audience}</span>
                  </div>
                  <div className="mt-5 rounded-md bg-[#F6F0EA] px-4 py-3 text-[0.74rem] leading-[1.7] text-[#7A6A5E]">
                    <span className="font-medium text-[#6B1F2B]">Schedule &amp; fee:</span> Shared personally on registration — so we can match you to the right batch.
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#EBE1D8] pt-5">
                    <p className="text-[0.7rem] uppercase tracking-[0.14em] text-[#A08F84]">Limited seats per batch</p>
                    <button type="button" className="btn-primary !px-5 !py-3" onClick={() => onRegister(c.title)}>
                      Register interest
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
/* --------------------------------- About ---------------------------------- */
function AboutSection() {
  return (
    <section id="about" className="bg-[#F5EDE4] py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative mx-auto max-w-[480px]">
                <div className="absolute -top-4 -left-4 h-full w-full rounded-t-[220px] rounded-b-[16px] border border-[#D9C7B5]" aria-hidden="true" />
                <div className="relative overflow-hidden rounded-t-[220px] rounded-b-[16px] bg-[#E8DDD2] shadow-[0_20px_60px_rgba(61,42,36,0.12)]">
                  <img
                    src={ABOUT_IMAGE}
                    alt="A warm baking workspace with handcrafted cakes and ingredients"
                    className="aspect-[4/5] w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3D2A24]/15 to-transparent" />
                </div>
                <div className="absolute -bottom-5 -right-3 sm:-right-6 rounded-md bg-[#6B1F2B] px-6 py-5 text-[#FBF6F1] shadow-[0_14px_36px_rgba(107,31,43,0.28)]">
                  <p className="font-serif text-[1.7rem] leading-none">Made</p>
                  <p className="mt-1 font-serif text-[1.1rem] italic text-[#E8D2B8]">with heart,</p>
                  <p className="mt-1 font-serif text-[1.1rem] italic text-[#E8D2B8]">from Madurai.</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mx-auto mt-10 max-w-[480px] text-center text-[0.72rem] leading-[1.7] text-[#8A7D76]">
                * Lifestyle baking photo shown for mood. Vidhu&apos;s own portrait can be placed here when provided.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Meet Vidhu"
              title="The heart behind the whisk"
              description=""
            />
            <Reveal delay={0.1}>
              <div className="mt-6 space-y-5 text-[0.96rem] leading-[1.95] text-[#5E504A]">
                <p>
                  Vidhu&apos;s Kitchen began with a simple love for baking and the joy of seeing people light up over something made just for them. What started as a passion in a home kitchen has grown into a warm, trusted name for handcrafted cakes in Madurai.
                </p>
                <p>
                  An engineering graduate turned cake artist, Vidhu brings the same patience and precision to her bakes as she does to her teaching. Every cake is thoughtfully designed, freshly baked, and finished by hand — because celebrations deserve something personal.
                </p>
                <p>
                  Beyond cakes, Vidhu loves sharing what she knows. Through her baking workshops, she helps beginners and enthusiasts discover the confidence to create beautiful bakes of their own.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-10 grid grid-cols-2 gap-6 border-y border-[#DDCEC0] py-8 sm:grid-cols-3">
                <div>
                  <p className="font-serif text-[2.2rem] leading-none text-[#6B1F2B]">
                    <Counter value={INSTAGRAM_FOLLOWERS} suffix="+" />
                  </p>
                  <p className="mt-2 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#7A6D66]">Instagram family</p>
                </div>
                <div>
                  <p className="font-serif text-[2.2rem] leading-none text-[#6B1F2B]">100%</p>
                  <p className="mt-2 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#7A6D66]">Handcrafted</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-serif text-[2.2rem] leading-none text-[#6B1F2B]">Madurai</p>
                  <p className="mt-2 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-[#7A6D66]">Homegrown with love</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-outline !px-6 !py-3">
                  <InstagramIcon size={16} />
                  Follow on Instagram
                </a>
                <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <YouTubeIcon size={16} className="text-[#6B1F2B]" />
                  Watch on YouTube
                  <ArrowUpRight size={14} />
                </a>
              </div>
              <p className="mt-5 text-[0.74rem] leading-[1.7] text-[#8A7D76]">
                Join the community on Instagram <span className="text-[#6B1F2B]">@vidhus.kitchen</span> and YouTube <span className="text-[#6B1F2B]">@vidhuskitchenvlogs</span> for bakes, behind-the-scenes and class moments.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
/* --------------------------------- Gallery -------------------------------- */
function GallerySection() {
  return (
    <section id="gallery" className="bg-[#FBF6F1] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="From the Kitchen"
            title="A glimpse of the sweet things we create"
            description="A little peek into our world of cakes, bakes and happy moments. For the latest creations, come say hello on Instagram."
          />
          <Reveal className="flex-shrink-0">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-outline !px-6 !py-3">
              <InstagramIcon size={16} />
              Follow @vidhus.kitchen
            </a>
          </Reveal>
        </div>

        <div className="masonry mt-14">
          {GALLERY.map((img, i) => (
            <Reveal key={img.src} delay={i * 0.04} className="masonry-item">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-[4px] bg-[#EFE3D8]"
                aria-label={`View ${img.alt} on Instagram`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${img.tall ? 'aspect-[4/5]' : 'aspect-[4/3.5]'}`}
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#3D2A24]/55 via-[#3D2A24]/0 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                  <div className="flex w-full items-center justify-between gap-3 p-5">
                    <span className="font-serif text-[1.05rem] italic text-[#FBF6F1]">See on Instagram</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF6F1]/20 text-white backdrop-blur-sm">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <p className="text-center text-[0.76rem] leading-[1.8] text-[#8A7D76]">
            Gallery images shown are representative bakery photography for this demo. Follow <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-[#6B1F2B] underline decoration-[#D9C7B5] underline-offset-4 hover:decoration-[#6B1F2B]">@vidhus.kitchen</a> for Vidhu&apos;s real creations.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------ How to Order ------------------------------ */
function HowToOrder() {
  const steps = [
    { num: '01', title: 'Explore the designs', text: 'Browse our cake collection or bring your own inspiration and theme.' , icon: <CakeSlice className="h-5 w-5" /> },
    { num: '02', title: 'Share your requirements', text: 'Tell us the occasion, date, flavour, servings and any design ideas you love.', icon: <MessageCircle className="h-5 w-5" /> },
    { num: '03', title: 'Confirm your quotation', text: 'We’ll discuss the details on WhatsApp and confirm availability and pricing.', icon: <Sparkles className="h-5 w-5" /> },
    { num: '04', title: 'Receive your custom cake', text: 'Your handcrafted cake is made fresh and ready for your celebration in Madurai.', icon: <Heart className="h-5 w-5" /> },
  ]
  return (
    <section className="bg-[#6B1F2B] py-20 sm:py-24 text-[#FBF6F1]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-4 text-[0.75rem] font-semibold uppercase tracking-[0.28em] text-[#E3C9A8]">
                <span className="inline-block h-px w-8 bg-[#E3C9A8]" />
                How to order
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-serif text-[2rem] leading-[1.12] tracking-[-0.01em] text-[#FBF6F1] sm:text-[2.8rem] lg:text-[3.2rem]">
                From idea to celebration, made simple
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-[0.95rem] leading-[1.9] text-[#EBDDD8]">
                Ordering a custom cake should feel easy and personal. Here’s how we make it happen.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.07}>
              <div className="relative h-full border-t border-[#8A4A54] pt-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-serif text-[2.4rem] leading-none text-[#D7AEB4]">{s.num}</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#7A2C38] text-[#F2DCD5]">
                    {s.icon}
                  </span>
                </div>
                <h3 className="mt-6 font-serif text-[1.45rem] leading-tight text-[#FBF6F1]">{s.title}</h3>
                <p className="mt-3 text-[0.84rem] leading-[1.85] text-[#E6D6D1]">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
/* ------------------------------ Testimonials ------------------------------ */
function Testimonials() {
  const notes = [
    { quote: "The kind of cake that becomes the highlight of the celebration — beautiful to look at and even better to taste.", name: 'A happy customer', context: 'Celebration cake order' },
    { quote: "The workshop felt so welcoming. I walked in nervous and walked out proud of what I baked.", name: 'A workshop participant', context: 'Baking class experience' },
    { quote: "You can tell every detail is made with care. It felt personal, not just another order.", name: 'A returning customer', context: 'Custom cake enquiry' },
  ]
  return (
    <section className="bg-[#FFFDF9] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Kind Words"
          title="Sweet moments, shared"
          description="A few notes that reflect the warmth Vidhu's Kitchen aims to bring to every order and class. (Sample testimonials for this demo layout.)"
          align="center"
        />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {notes.map((t, i) => (
            <Reveal key={t.name + i} delay={i * 0.07}>
              <div className="flex h-full flex-col rounded-lg border border-[#EBE1D8] bg-[#FBF8F5] p-7">
                <Quote className="h-7 w-7 text-[#D9BEBF]" />
                <p className="mt-5 flex-1 font-serif text-[1.15rem] leading-[1.8] text-[#5A403C]">“{t.quote}”</p>
                <div className="mt-6 border-t border-[#EBE1D8] pt-5">
                  <p className="text-[0.82rem] font-medium text-[#6B1F2B]">{t.name}</p>
                  <p className="mt-1 text-[0.7rem] uppercase tracking-[0.12em] text-[#8A7D76]">{t.context}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* --------------------------------- Contact -------------------------------- */
function ContactSection() {
  return (
    <section id="contact" className="bg-[#F5EDE4] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Get in touch"
              title="Let’s make something sweet together"
              description="Have a celebration coming up, or want to join a baking class? Reach out on WhatsApp for the quickest response. We’d love to hear what you’re planning."
            />
            <Reveal delay={0.12}>
              <div className="mt-10 space-y-6">
                <a href={waLink("Hi Vidhu's Kitchen! I have an enquiry.")} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 no-underline">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-[#6B1F2B] text-[#FBF6F1] transition-transform duration-300 group-hover:scale-105">
                    <Phone size={18} />
                  </span>
                  <div>
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#8A7D76]">WhatsApp / Call</p>
                    <p className="mt-1 font-serif text-[1.35rem] text-[#6B1F2B]">{PHONE_DISPLAY}</p>
                    <p className="mt-1 text-[0.76rem] text-[#7A6D66]">Tap to start a WhatsApp chat</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-[#FBF6F1] text-[#6B1F2B] border border-[#E6D8CC]">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#8A7D76]">Location</p>
                    <p className="mt-1 font-serif text-[1.35rem] text-[#6B1F2B]">{LOCATION}</p>
                    <p className="mt-1 text-[0.76rem] text-[#7A6D66]">Handcrafted with love in Madurai</p>
                  </div>
                </div>

                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 no-underline">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-[#FBF6F1] text-[#6B1F2B] border border-[#E6D8CC] transition-transform duration-300 group-hover:scale-105">
                    <InstagramIcon size={18} />
                  </span>
                  <div>
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#8A7D76]">Instagram</p>
                    <p className="mt-1 font-serif text-[1.35rem] text-[#6B1F2B]">@vidhus.kitchen</p>
                    <p className="mt-1 text-[0.76rem] text-[#7A6D66]">Follow for new cakes &amp; class updates</p>
                  </div>
                </a>

                <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 no-underline">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-[#FBF6F1] text-[#6B1F2B] border border-[#E6D8CC] transition-transform duration-300 group-hover:scale-105">
                    <YouTubeIcon size={18} />
                  </span>
                  <div>
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#8A7D76]">YouTube</p>
                    <p className="mt-1 font-serif text-[1.35rem] text-[#6B1F2B]">@vidhuskitchenvlogs</p>
                    <p className="mt-1 text-[0.76rem] text-[#7A6D66]">Baking vlogs, recipes &amp; behind the scenes</p>
                  </div>
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-lg border border-[#E6D8CC] bg-[#EFE5DB] min-h-[420px] h-full">
                <img
                  src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1400&q=80"
                  alt="A warm spread of freshly baked treats"
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3D2A24]/70 via-[#3D2A24]/20 to-[#3D2A24]/5" />
                <div className="relative flex h-full min-h-[420px] flex-col justify-end p-8 sm:p-10">
                  <p className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#F0DCCA]">Based in Madurai, Tamil Nadu</p>
                  <h3 className="mt-3 font-serif text-[2rem] leading-tight text-[#FBF6F1] sm:text-[2.6rem]">
                    Handcrafted cakes,
                    <span className="block italic text-[#F0DCCA]">delivered with warmth.</span>
                  </h3>
                  <p className="mt-4 max-w-md text-[0.86rem] leading-[1.85] text-[#F0E6DD]">
                    Every order is handled personally. Message us on WhatsApp to discuss your design, get a quote, and confirm availability.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href={waLink("Hi Vidhu's Kitchen! I'd like to place an order.")} target="_blank" rel="noopener noreferrer" className="btn-primary !bg-[#FBF6F1] !text-[#6B1F2B] !border-[#FBF6F1] hover:!bg-white">
                      <MessageCircle size={16} />
                      Order on WhatsApp
                    </a>
                    <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#F0DCCA]/60 px-6 py-3.5 text-[0.84rem] font-medium text-[#FBF6F1] no-underline transition-colors hover:bg-white/10">
                      <InstagramIcon size={16} />
                      See our work
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
/* --------------------------------- Footer --------------------------------- */
function Footer() {
  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    scrollToId(href.replace('#', ''))
  }
  return (
    <footer className="bg-[#3D1A1F] text-[#F0E6DD]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-[2.1rem] leading-none tracking-tight text-[#FBF6F1]">Vidhu's</span>
              <span className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-[#D4B896]">Kitchen</span>
            </div>
            <p className="mt-5 max-w-sm text-[0.86rem] leading-[1.9] text-[#DCCFC8]">
              Handcrafted cakes and warm baking classes, made with passion in Madurai. Every creation is baked to make your moments a little sweeter.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#7A5A5E] text-[#F0E6DD] transition-colors hover:bg-[#6B1F2B] hover:border-[#6B1F2B]">
                <InstagramIcon size={18} />
              </a>
              <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#7A5A5E] text-[#F0E6DD] transition-colors hover:bg-[#6B1F2B] hover:border-[#6B1F2B]">
                <YouTubeIcon size={18} />
              </a>
              <a href={waLink("Hi Vidhu's Kitchen!")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#7A5A5E] text-[#F0E6DD] transition-colors hover:bg-[#6B1F2B] hover:border-[#6B1F2B]">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#D4B896]">Explore</p>
            <ul className="mt-5 space-y-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} onClick={go(n.href)} className="text-[0.86rem] text-[#DCCFC8] no-underline transition-colors hover:text-[#FBF6F1]">{n.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#D4B896]">Contact</p>
            <ul className="mt-5 space-y-4 text-[0.86rem] text-[#DCCFC8]">
              <li className="flex items-start gap-3">
                <Phone size={15} className="mt-1 flex-none text-[#D4B896]" />
                <a href={waLink("Hi Vidhu's Kitchen!")} target="_blank" rel="noopener noreferrer" className="text-[#DCCFC8] no-underline hover:text-[#FBF6F1]">{PHONE_DISPLAY}</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-1 flex-none text-[#D4B896]" />
                <span>{LOCATION}</span>
              </li>
              <li className="flex items-start gap-3">
                <InstagramIcon size={15} className="mt-1 flex-none text-[#D4B896]" />
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-[#DCCFC8] no-underline hover:text-[#FBF6F1]">@vidhus.kitchen</a>
              </li>
              <li className="flex items-start gap-3">
                <YouTubeIcon size={15} className="mt-1 flex-none text-[#D4B896]" />
                <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="text-[#DCCFC8] no-underline hover:text-[#FBF6F1]">@vidhuskitchenvlogs</a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#D4B896]">A little note</p>
            <p className="mt-5 text-[0.86rem] leading-[1.9] text-[#DCCFC8]">
              Every cake is custom-made to order. For the freshest bakes and the best design experience, please place your enquiry a little in advance.
            </p>
            <a href={waLink("Hi Vidhu's Kitchen! I'd like to enquire about an order.")} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 !bg-[#C89B6A] !border-[#C89B6A] !text-[#3D1A1F] hover:!bg-[#D9AF82]">
              Order on WhatsApp
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#6A4A4E] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.74rem] text-[#CBBDB6]">&copy; {new Date().getFullYear()} {BRAND}. Handcrafted in Madurai, Tamil Nadu.</p>
          <p className="text-[0.72rem] text-[#BBA9A2]">Custom cakes &bull; Baking classes &bull; Made with love</p>
        </div>
      </div>
    </footer>
  )
}
/* --------------------------- Registration Modal --------------------------- */
function RegisterModal({
  open,
  className,
  onClose,
}: {
  open: boolean
  className: string
  onClose: () => void
}) {
  const reduce = useReducedMotion()
  const [form, setForm] = useState<RegForm>({ name: '', phone: '', className: '', preferredDate: '', note: '' })
  const [errors, setErrors] = useState<Partial<Record<keyof RegForm, string>>>({})
  const [submitted, setSubmitted] = useState<RegForm | null>(null)

  useEffect(() => {
    if (open) {
      setForm((f) => ({ ...f, className: className || f.className }))
      setSubmitted(null)
      setErrors({})
    }
  }, [open, className])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const set = (k: keyof RegForm, v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const validate = () => {
    const e: Partial<Record<keyof RegForm, string>> = {}
    if (!form.name.trim()) e.name = 'Please enter your name.'
    if (!form.phone.trim()) e.phone = 'Please enter your mobile number.'
    else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/[\s+\-]/g, '').slice(-10))) e.phone = 'Please enter a valid 10-digit mobile number.'
    if (!form.className) e.className = 'Please select a class.'
    return e
  }

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return
    setSubmitted({ ...form })
  }

  const sendToWhatsApp = () => {
    if (!submitted) return
    window.open(waLink(buildClassMessage(submitted)), '_blank', 'noopener,noreferrer')
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}
          aria-hidden={false}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Register interest for a baking class"
            className="modal-panel"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#EBE0D6] p-6 sm:p-8">
              <div>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#C89B6A]">Baking Classes</p>
                <h3 className="mt-2 font-serif text-[1.9rem] leading-tight text-[#6B1F2B]">Register your interest</h3>
                <p className="mt-2 text-[0.82rem] leading-[1.75] text-[#6A5A55]">Share your details and we’ll confirm the next available batch, schedule and fee on WhatsApp.</p>
              </div>
              <button type="button" onClick={onClose} aria-label="Close registration form" className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-[#E2D6CA] text-[#6B1F2B] hover:bg-[#F9F3EE]">
                <X size={18} />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {!submitted ? (
                <form onSubmit={submit} noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="reg-name" className="field-label">Your name <span className="text-[#B86B6B]">*</span></label>
                      <input id="reg-name" className={`input-field ${errors.name ? 'error' : ''}`} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Priya Sharma" autoComplete="name" />
                      {errors.name && <p className="field-error" role="alert">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="reg-phone" className="field-label">Mobile number <span className="text-[#B86B6B]">*</span></label>
                      <input id="reg-phone" className={`input-field ${errors.phone ? 'error' : ''}`} value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="e.g. 98765 43210" autoComplete="tel" inputMode="tel" />
                      {errors.phone && <p className="field-error" role="alert">{errors.phone}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="reg-class" className="field-label">Class you’re interested in <span className="text-[#B86B6B]">*</span></label>
                      <select id="reg-class" className={`input-field ${errors.className ? 'error' : ''}`} value={form.className} onChange={(e) => set('className', e.target.value)}>
                        <option value="">Select a class</option>
                        {CLASSES.map((c) => <option key={c.title} value={c.title}>{c.title}</option>)}
                        <option value="Not sure yet / please guide me">Not sure yet / please guide me</option>
                      </select>
                      {errors.className && <p className="field-error" role="alert">{errors.className}</p>}
                    </div>
                    <div>
                      <label htmlFor="reg-date" className="field-label">Preferred timing <span className="font-normal text-[#8A7D76]">(optional)</span></label>
                      <input id="reg-date" className="input-field" value={form.preferredDate} onChange={(e) => set('preferredDate', e.target.value)} placeholder="e.g. Weekend mornings" />
                    </div>
                    <div>
                      <label htmlFor="reg-note" className="field-label">Anything we should know? <span className="font-normal text-[#8A7D76]">(optional)</span></label>
                      <input id="reg-note" className="input-field" value={form.note} onChange={(e) => set('note', e.target.value)} placeholder="e.g. Beginner, looking for kids batch" />
                    </div>
                  </div>

                  <div className="mt-6 rounded-md bg-[#FBF7F2] border border-[#EFE3D6] px-4 py-3 text-[0.74rem] leading-[1.75] text-[#7A6A5E]">
                    <span className="font-medium text-[#6B1F2B]">Demo note:</span> This saves your interest locally for this demo only. No real booking or payment is made. You can send the details to WhatsApp in the next step to confirm with Vidhu.
                  </div>

                  <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
                    <button type="button" className="btn-outline justify-center" onClick={onClose}>Cancel</button>
                    <button type="submit" className="btn-primary justify-center">Save my interest <ArrowRight size={16} /></button>
                  </div>
                </form>
              ) : (
                <div>
                  <div className="form-success">
                    <p className="font-medium text-[1rem]">Interest saved (demo)</p>
                    <p className="mt-2">Thank you, {submitted.name.split(' ')[0]}! Your interest for <span className="font-medium">{submitted.className}</span> has been recorded locally in this demo. <span className="font-medium">No real booking or payment has been completed.</span></p>
                  </div>
                  <div className="mt-6 rounded-md border border-[#EBE0D6] bg-[#FBF8F5] p-5">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#8A7D76]">Your details</p>
                    <dl className="mt-4 space-y-2 text-[0.84rem]">
                      <div className="flex gap-3"><dt className="w-28 flex-none text-[#8A7D76]">Name</dt><dd className="text-[#3D2A24]">{submitted.name}</dd></div>
                      <div className="flex gap-3"><dt className="w-28 flex-none text-[#8A7D76]">Mobile</dt><dd className="text-[#3D2A24]">{submitted.phone}</dd></div>
                      <div className="flex gap-3"><dt className="w-28 flex-none text-[#8A7D76]">Class</dt><dd className="text-[#3D2A24]">{submitted.className}</dd></div>
                      {submitted.preferredDate && <div className="flex gap-3"><dt className="w-28 flex-none text-[#8A7D76]">Preferred time</dt><dd className="text-[#3D2A24]">{submitted.preferredDate}</dd></div>}
                    </dl>
                  </div>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[0.76rem] leading-[1.7] text-[#7A6D66] max-w-sm">Want to confirm availability? Send these details to Vidhu on WhatsApp.</p>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <button type="button" className="btn-outline justify-center" onClick={onClose}>Close</button>
                      <button type="button" className="btn-primary justify-center" onClick={sendToWhatsApp}>
                        Continue on WhatsApp <ArrowUpRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* --------------------------- Floating WhatsApp ---------------------------- */
function FloatingWhatsApp() {
  return (
    <a
      href={waLink("Hi Vidhu's Kitchen! I'd like to know more about your cakes and classes.")}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <span className="whatsapp-pulse" aria-hidden="true" />
      <MessageCircle size={26} fill="currentColor" strokeWidth={1.5} />
    </a>
  )
}
/* ----------------------------------- App ---------------------------------- */
export default function App() {
  const [orderPrefill, setOrderPrefill] = useState('')
  const [registerOpen, setRegisterOpen] = useState(false)
  const [registerClass, setRegisterClass] = useState('')

  const handleOrder = (cakeName?: string) => {
    if (cakeName) setOrderPrefill(cakeName)
    scrollToId('order')
  }

  const handleRegister = (className: string) => {
    setRegisterClass(className)
    setRegisterOpen(true)
  }

  return (
    <div className="min-h-screen bg-[#FBF6F1] text-[#3D2A24] font-sans">
      <Header onOrder={() => handleOrder()} />
      <main>
        <Hero onOrder={() => handleOrder()} />
        <SignatureBar />
        <CakeCollection onEnquire={(name) => handleOrder(name)} />
        <OrderSection prefillOccasion={orderPrefill} onPrefillConsumed={() => setOrderPrefill('')} />
        <ClassesSection onRegister={handleRegister} />
        <AboutSection />
        <GallerySection />
        <HowToOrder />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <RegisterModal open={registerOpen} className={registerClass} onClose={() => setRegisterOpen(false)} />
    </div>
  )
}