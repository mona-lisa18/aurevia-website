import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Globe,
  Layers,
  PenTool,
  Sparkles,
} from 'lucide-react'
import { studioStats } from '../data/content'
import { StudioScene3D } from './StudioScene3D'
import { MagneticButton } from './MagneticButton'

const floatingBadges = [
  {
    label: 'Logo Design',
    sub: 'Vector & Identity',
    icon: PenTool,
    className: 'top-8 left-0 lg:-left-2',
    delay: 0.5,
  },
  {
    label: 'Web Development',
    sub: 'MERN Stack',
    icon: Globe,
    className: 'top-16 right-0 lg:right-2',
    delay: 0.65,
  },
  {
    label: 'Graphic Design',
    sub: 'Print & Social',
    icon: Layers,
    className: 'bottom-20 left-2 lg:-left-4',
    delay: 0.8,
  },
  {
    label: '3D Mockups',
    sub: '4K Studio Renders',
    icon: Box,
    className: 'bottom-10 right-2 lg:right-0',
    delay: 0.95,
  },
]

export function Hero() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 65])
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, -50])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden bg-[#09090B] text-white pt-32 pb-20 lg:pt-36 lg:pb-24 flex flex-col justify-center"
    >
      {/* Subtle grid + volumetric ambient lights */}
      <div className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-65" />
      <div className="pointer-events-none absolute -top-32 right-[12%] h-[540px] w-[540px] rounded-full bg-[#D4A04A]/16 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-[420px] w-[420px] rounded-full bg-[#A67527]/14 blur-[130px]" />

      <motion.div
        style={{ opacity: heroOpacity }}
        className="relative mx-auto w-full max-w-7xl px-6 lg:px-10"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Editorial copy */}
          <motion.div style={{ y: headlineY }} className="lg:col-span-6 z-10">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D4A04A]/35 bg-[#D4A04A]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F0C97D]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Aurevia Creative Design Studio
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08 }}
              className="text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl xl:text-[68px]"
            >
              Designing brands in{' '}
              <span className="font-serif font-normal italic gold-text-gradient">
                bold dimension.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg"
            >
              We craft iconic <strong className="text-white/90 font-semibold">logo design</strong>, interactive{' '}
              <strong className="text-white/90 font-semibold">website development</strong>, striking{' '}
              <strong className="text-white/90 font-semibold">graphic design</strong>, and photorealistic{' '}
              <strong className="text-white/90 font-semibold">3D mockups</strong> — built with motion and unmistakable polish.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.26 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F0C97D] via-[#D4A04A] to-[#C28B34] px-7 py-3.5 text-sm font-bold text-[#09090B] shadow-xl shadow-[#D4A04A]/20 transition-shadow hover:shadow-[#F0C97D]/40"
              >
                Start Your Design Project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>
              <MagneticButton
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[#F0C97D]/55 hover:bg-white/[0.08]"
              >
                Explore 3D Showcase
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </motion.div>

            {/* Studio stats strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8 max-w-lg"
            >
              {studioStats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-white/50">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Interactive Three.js 3D sculpture + floating glass service badges */}
          <motion.div
            style={{ y: sceneY }}
            className="relative lg:col-span-6 h-[400px] sm:h-[490px] lg:h-[580px] flex items-center justify-center"
          >
            {/* Glowing floor reflection halo */}
            <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#D4A04A]/20 blur-[90px]" />

            <StudioScene3D className="relative h-full w-full" />

            {/* Floating 3D glass discipline chips */}
            {floatingBadges.map(({ label, sub, icon: Icon, className, delay }, idx) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.8, y: 16 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, idx % 2 === 0 ? -9 : 9, 0],
                }}
                transition={{
                  opacity: { duration: 0.6, delay },
                  scale: { duration: 0.6, delay },
                  y: {
                    duration: 4.8 + idx * 0.6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay,
                  },
                }}
                className={`absolute hidden sm:flex items-center gap-3 rounded-2xl border border-white/14 bg-[#121218]/78 px-4 py-3 shadow-2xl shadow-black/50 backdrop-blur-xl ${className}`}
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#F0C97D]/25 to-[#D4A04A]/10 text-[#F0C97D]">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-white leading-tight">{label}</p>
                  <p className="text-[10px] text-white/50">{sub}</p>
                </div>
              </motion.div>
            ))}

            {/* Subtle interactive hint */}
            <div className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-[#0C0C10]/65 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white/45 backdrop-blur-md">
              Move cursor to orbit 3D
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
