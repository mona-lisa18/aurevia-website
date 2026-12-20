import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Box, Globe, Layers, PenTool, Sparkles, Zap, ShieldCheck, Clock } from 'lucide-react'
import { LogoMark } from './LogoMark'
import { DepthLayer, TiltCard3D } from './TiltCard3D'

const orbitNodes = [
  { label: 'Logo Design', icon: PenTool, angle: 0 },
  { label: 'Web Dev', icon: Globe, angle: 90 },
  { label: 'Graphic Design', icon: Layers, angle: 180 },
  { label: '3D Mockups', icon: Box, angle: 270 },
]

const pillars = [
  {
    icon: PenTool,
    title: 'Original Brand Craft',
    description:
      'No recycled templates or generic stock marks — every logo, layout, and visual system is sketched and built fresh for your brand.',
  },
  {
    icon: Zap,
    title: 'Design That Converts',
    description:
      'Clean hierarchy, bold typography, and smooth interactions engineered to turn casual visitors into paying clients.',
  },
  {
    icon: Clock,
    title: 'Clear & Fast Delivery',
    description:
      'Direct studio communication with rapid first drafts, transparent milestones, and zero agency runaround.',
  },
  {
    icon: ShieldCheck,
    title: '100% File Ownership',
    description:
      'You receive every organized master file — vector logos, PSD mockups, print PDFs, and full React source code.',
  },
]

export function StudioMotionShowcase() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const orbScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1.04, 0.96])

  return (
    <section
      id="studio"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#09090B] pt-20 pb-12 text-white lg:pt-28 lg:pb-14"
    >
      <div className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4A04A]/14 blur-[150px]" />

      {/* Top architectural divider accent */}
      <div className="relative mx-auto mb-16 flex max-w-5xl items-center gap-5 px-6 lg:px-10">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4A04A]/45 to-[#F0C97D]/70" />
        <span className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#F0C97D]/85">
          <span className="h-1.5 w-1.5 rotate-45 bg-[#F0C97D]" />
          Built For Modern Brands
          <span className="h-1.5 w-1.5 rotate-45 bg-[#F0C97D]" />
        </span>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D4A04A]/45 to-[#F0C97D]/70" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Kinetic Orbiting Logo Emblem Stage */}
          <motion.div
            style={{ scale: orbScale }}
            className="relative flex h-[360px] items-center justify-center sm:h-[430px] lg:col-span-6"
          >
            {/* Outer pulsing ring */}
            <motion.div
              animate={{ scale: [1, 1.08, 1], opacity: [0.22, 0.45, 0.22] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute h-[300px] w-[300px] rounded-full border border-[#F0C97D]/25 sm:h-[360px] sm:w-[360px]"
            />

            {/* Dashed rotating precision ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              className="absolute h-[265px] w-[265px] rounded-full border border-dashed border-[#D4A04A]/45 sm:h-[320px] sm:w-[320px]"
            />

            {/* Counter-rotating sleek solid arc ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="absolute h-[195px] w-[195px] rounded-full border border-white/12 border-t-[#F0C97D]/80 sm:h-[235px] sm:w-[235px]"
            />

            {/* Orbiting discipline chips */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="relative h-[265px] w-[265px] sm:h-[320px] sm:w-[320px]"
            >
              {orbitNodes.map(({ label, icon: Icon, angle }) => {
                const rad = (angle * Math.PI) / 180
                const radius = 50 // % from center
                const left = 50 + Math.cos(rad) * radius
                const top = 50 + Math.sin(rad) * radius
                return (
                  <div
                    key={label}
                    style={{ left: `${left}%`, top: `${top}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                      className="flex items-center gap-2 rounded-full border border-white/15 bg-[#121218]/92 px-3 py-1.5 shadow-xl shadow-black/50 backdrop-blur-xl whitespace-nowrap"
                    >
                      <Icon className="h-3.5 w-3.5 text-[#F0C97D]" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-white/90 sm:text-[11px]">
                        {label}
                      </span>
                    </motion.div>
                  </div>
                )
              })}
            </motion.div>

            {/* Centerpiece real AV Logo Emblem with breathing float */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute flex flex-col items-center"
            >
              <div className="relative rounded-3xl p-2 bg-gradient-to-br from-[#F0C97D]/30 via-[#D4A04A]/10 to-transparent ring-1 ring-[#F0C97D]/35 backdrop-blur-md">
                <LogoMark
                  variant="editorial"
                  className="h-24 w-24 rounded-2xl sm:h-28 sm:w-28"
                />
              </div>
              <span className="mt-3 rounded-full border border-[#F0C97D]/30 bg-[#0C0C10]/85 px-3 py-0.5 text-[9px] font-bold uppercase tracking-[0.26em] text-[#F0C97D]">
                Aurevia Engine
              </span>
            </motion.div>
          </motion.div>

          {/* Editorial copy + 3D principle cards */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A04A]/35 bg-[#D4A04A]/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F0C97D]">
                <Sparkles className="h-3.5 w-3.5" />
                Why Aurevia Creative
              </div>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">
                One studio for your{' '}
                <span className="font-serif font-normal italic gold-text-gradient">
                  entire visual identity.
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/62">
                Most businesses juggle separate freelancers for logos, websites,
                social graphics, and product mockups. At Aurevia Creative, all
                four work together seamlessly so your brand looks sharp,
                consistent, and unmistakably premium everywhere.
              </p>
            </motion.div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {pillars.map(({ icon: Icon, title, description }, idx) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <TiltCard3D
                    maxTilt={8}
                    className="h-full rounded-2xl border border-white/10 bg-[#121218]/85 p-5 backdrop-blur-xl"
                  >
                    <DepthLayer z={26}>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F0C97D]/20 to-[#D4A04A]/5 text-[#F0C97D]">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <h3 className="mt-4 text-base font-bold text-white">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/58">
                        {description}
                      </p>
                    </DepthLayer>
                  </TiltCard3D>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-14 max-w-7xl px-6 lg:mt-16 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#D4A04A]/30 bg-gradient-to-r from-[#14141B] via-[#1B1712] to-[#14141B] px-7 py-6 backdrop-blur-xl shadow-2xl shadow-black/40 sm:flex-row sm:px-10"
        >
          <motion.span
            aria-hidden="true"
            animate={{ x: ['-120%', '220%'] }}
            transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#F0C97D]/12 to-transparent skew-x-[-20deg]"
          />

          <div className="relative text-center sm:text-left">
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#F0C97D]">
              Logo • Website • Graphic • 3D Mockups
            </p>
            <p className="mt-1 font-serif text-2xl italic text-white sm:text-3xl">
              Your next standout project starts with one conversation.
            </p>
          </div>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="relative inline-flex shrink-0 items-center gap-2 rounded-full border border-[#F0C97D]/50 bg-[#D4A04A]/18 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F0C97D] transition-colors hover:bg-[#D4A04A] hover:text-[#09090B]"
          >
            Start Brief
            <motion.span
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            >
              ↓
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
