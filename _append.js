const fs = require('fs');
const more = `
/* ---------------------------------- Hero ---------------------------------- */
function Hero({ onOrder }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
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
`;
fs.appendFileSync('src/App.tsx', more, 'utf8');
console.log('ok');
