import { motion } from 'framer-motion'
import { ArrowUpRight, Box, Check, Globe, Layers, PenTool } from 'lucide-react'
import { services } from '../data/content'
import { DepthLayer, TiltCard3D } from './TiltCard3D'

const iconMap = {
  logo: PenTool,
  web: Globe,
  graphic: Layers,
  mockups: Box,
}

export function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#09090B] py-24 text-white lg:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#D4A04A]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F0C97D]">
              Our 4 Core Disciplines
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Built for brands that refuse to{' '}
              <span className="font-serif font-normal italic gold-text-gradient">
                blend in.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/55">
            Hover across every card to experience the tactile 3D depth system we
            bring to your identity, website, graphics, and mockups.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {services.map((service, idx) => {
            const Icon = iconMap[service.id] || PenTool
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 28, rotateX: 8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="h-full"
              >
                <TiltCard3D
                  maxTilt={8}
                  className="group flex flex-col justify-between rounded-3xl border border-white/12 bg-gradient-to-br from-[#16161F] via-[#111117] to-[#0D0D12] p-8 sm:p-10 shadow-2xl shadow-black/40"
                >
                  <div>
                    <DepthLayer
                      z={42}
                      className="flex items-start justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F0C97D]/30 bg-gradient-to-br from-[#F0C97D]/20 to-[#D4A04A]/5 text-[#F0C97D] shadow-lg shadow-[#D4A04A]/15 transition-transform duration-300 group-hover:scale-110">
                          <Icon className="h-6 w-6" />
                        </span>
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F0C97D]/85">
                            Service {service.number}
                          </span>
                          <p className="mt-0.5 text-xs text-white/45">
                            Typical delivery: {service.timeline}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-bold text-[#F0C97D]">
                        {service.metric}
                      </span>
                    </DepthLayer>

                    <DepthLayer z={30} className="mt-7">
                      <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 font-serif text-lg italic text-[#F0C97D]/90">
                        {service.tagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-white/62">
                        {service.description}
                      </p>
                    </DepthLayer>

                    <DepthLayer z={20} className="mt-7">
                      <ul className="grid gap-2.5 sm:grid-cols-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 text-xs font-medium text-white/80"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#F0C97D]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </DepthLayer>
                  </div>

                  <DepthLayer
                    z={34}
                    className="mt-8 flex items-center justify-between border-t border-white/10 pt-5"
                  >
                    <span className="text-[11px] text-white/45">
                      {service.metricLabel}
                    </span>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] px-4 py-2 text-xs font-bold text-white transition-all hover:bg-[#D4A04A] hover:text-[#09090B]"
                    >
                      Order {service.title.split(' ')[0]}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </DepthLayer>
                </TiltCard3D>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
