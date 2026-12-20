import { marqueeItems } from '../data/content'

export function ClientMarquee() {
  const repeated = [...marqueeItems, ...marqueeItems]

  return (
    <section
      aria-label="Creative studio disciplines"
      className="border-y border-white/10 bg-[#0E0E13] py-6 overflow-hidden"
    >
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0E0E13] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0E0E13] to-transparent" />
        <div className="marquee-track items-center gap-12 pr-12">
          {repeated.map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-12 whitespace-nowrap">
              <span className="text-xs font-bold tracking-[0.26em] text-white/60 transition-colors hover:text-[#F0C97D] sm:text-sm">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#D4A04A]/80" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
