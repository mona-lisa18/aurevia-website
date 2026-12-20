import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { pricingPlans } from '../data/content'
import { DepthLayer, TiltCard3D } from './TiltCard3D'

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#FAF9F6] py-24 text-[#111114] lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#A67527]">
            Studio Packages
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Simple, transparent{' '}
            <span className="font-serif font-normal italic text-[#A67527]">
              design packages.
            </span>
          </h2>
          <p className="mt-4 text-base text-[#5C5B63]">
            Book a standalone service or bundle your entire brand identity,
            website, graphics, and 3D mockups together.
          </p>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {pricingPlans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="h-full"
            >
              <TiltCard3D
                maxTilt={6}
                glareColor={
                  plan.featured
                    ? 'rgba(240, 201, 125, 0.22)'
                    : 'rgba(200, 148, 62, 0.12)'
                }
                className={`flex h-full flex-col justify-between rounded-3xl p-8 sm:p-9 ${
                  plan.featured
                    ? 'border border-[#D4A04A]/65 bg-gradient-to-br from-[#16161E] via-[#0F0F14] to-[#09090B] text-white shadow-2xl shadow-[#09090B]/25 lg:-translate-y-2'
                    : 'border border-[#E5E1D8] bg-white text-[#111114] shadow-sm'
                }`}
              >
                <div>
                  <DepthLayer z={28}>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-bold tracking-tight">
                        {plan.name}
                      </h3>
                      {plan.featured && (
                        <span className="rounded-full bg-gradient-to-r from-[#F0C97D] to-[#D4A04A] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#09090B]">
                          Best Value
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        plan.featured ? 'text-white/65' : 'text-[#5C5B63]'
                      }`}
                    >
                      {plan.subtitle}
                    </p>
                  </DepthLayer>

                  <DepthLayer
                    z={34}
                    className="mt-7 flex items-baseline justify-between border-b border-current/10 pb-7"
                  >
                    <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                      {plan.price}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                        plan.featured
                          ? 'bg-white/10 text-[#F0C97D]'
                          : 'bg-[#F2EFE9] text-[#5C5B63]'
                      }`}
                    >
                      {plan.turnaround}
                    </span>
                  </DepthLayer>

                  <DepthLayer z={20}>
                    <ul className="mt-7 space-y-3.5">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-3 text-sm leading-snug"
                        >
                          <span
                            className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              plan.featured
                                ? 'bg-[#D4A04A]/20 text-[#F0C97D]'
                                : 'bg-[#F2EFE9] text-[#A67527]'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span
                            className={
                              plan.featured ? 'text-white/85' : 'text-[#111114]/85'
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </DepthLayer>
                </div>

                <DepthLayer z={28}>
                  <a
                    href="#contact"
                    className={`group mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all ${
                      plan.featured
                        ? 'bg-gradient-to-r from-[#F0C97D] to-[#D4A04A] text-[#09090B] hover:opacity-95'
                        : 'bg-[#111114] text-white hover:bg-[#D4A04A] hover:text-[#09090B]'
                    }`}
                  >
                    {plan.cta}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </DepthLayer>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
