import { motion } from 'framer-motion'
import { processSteps } from '../data/content'

export function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#FAF9F6] py-24 text-[#111114] lg:py-32"
    >
      <div className="light-grid-pattern pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#A67527]">
              Studio Workflow
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              From blank canvas to{' '}
              <span className="font-serif font-normal italic text-[#A67527]">
                iconic launch.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#5C5B63]">
            Clear milestones, fast feedback loops, and pixel-perfect source files
            handed over cleanly at every stage.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 26, rotateX: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="flex flex-col justify-between rounded-3xl border border-[#E5E1D8] bg-white p-7 shadow-sm transition-shadow hover:shadow-xl hover:shadow-[#111114]/8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-4xl italic text-[#C8943E]">
                    {item.step}
                  </span>
                  <span className="rounded-full bg-[#F2EFE9] px-3 py-1 text-[11px] font-semibold text-[#5C5B63]">
                    {item.duration}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold tracking-tight text-[#111114]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5B63]">
                  {item.description}
                </p>
              </div>
              <div className="mt-8 h-1 w-full overflow-hidden rounded-full bg-[#EFECE5]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(idx + 1) * 25}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 + idx * 0.1 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#A67527] to-[#E2B464]"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
