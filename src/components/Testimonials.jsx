import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { testimonials } from '../data/content'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const active = testimonials[index]

  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
  const next = () => setIndex((i) => (i + 1) % testimonials.length)

  return (
    <section className="border-y border-[#E5E1D8] bg-[#F2EFE9]/70 py-24 text-[#111114] lg:py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <p className="text-center text-xs font-bold uppercase tracking-[0.22em] text-[#A67527]">
          Client Words
        </p>

        <div className="mt-10 rounded-3xl border border-[#E5E1D8] bg-white p-8 shadow-sm sm:p-14">
          <div className="flex items-center justify-between">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F2EFE9] text-[#A67527]">
              <Quote className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-[#C8943E]/15 px-4 py-1.5 text-xs font-bold text-[#A67527]">
              {active.service}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
            >
              <blockquote className="mt-8 font-serif text-2xl leading-snug text-[#111114] sm:text-4xl sm:leading-snug">
                “{active.quote}”
              </blockquote>

              <div className="mt-10 flex flex-col gap-6 border-t border-[#E5E1D8] pt-7 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-base font-bold text-[#111114]">
                    {active.author}
                  </p>
                  <p className="text-sm text-[#5C5B63]">{active.role}</p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous testimonial"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E1D8] text-[#111114] transition-colors hover:border-[#111114] hover:bg-[#111114] hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <span className="min-w-[3rem] text-center text-xs font-semibold text-[#5C5B63]">
                    0{index + 1} / 0{testimonials.length}
                  </span>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next testimonial"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E1D8] text-[#111114] transition-colors hover:border-[#111114] hover:bg-[#111114] hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
