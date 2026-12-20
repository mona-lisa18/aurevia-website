import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { faqs } from '../data/content'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="border-t border-[#E5E1D8] bg-[#F2EFE9]/55 py-24 lg:py-28">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A67527]">
            Questions
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#111114] sm:text-5xl">
            Frequently asked{' '}
            <span className="font-serif font-normal italic text-[#A67527]">
              details.
            </span>
          </h2>
        </div>

        <div className="mt-14 divide-y divide-[#E5E1D8] border-y border-[#E5E1D8]">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-base font-semibold text-[#111114] sm:text-lg">
                    {item.q}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5E1D8] bg-white text-[#111114]">
                    {isOpen ? (
                      <Minus className="h-4 w-4 text-[#A67527]" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-12 text-sm leading-relaxed text-[#5C5B63] sm:text-base">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
