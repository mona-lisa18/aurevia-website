import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { showcaseProjects } from '../data/content'
import { DepthLayer, TiltCard3D } from './TiltCard3D'

const categories = [
  'All',
  'Logo Design',
  'Website Development',
  'Graphic Design',
  'Mockups Design',
]

function ProjectBadgeOverlay({ variant }) {
  if (variant === 'logo') {
    return (
      <div className="pointer-events-none absolute bottom-4 right-4">
        <div className="rounded-full border border-[#F0C97D]/45 bg-[#0C0C10]/85 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#F0C97D] backdrop-blur-xl">
          3D Gold Foil • Vector
        </div>
      </div>
    )
  }

  if (variant === 'web') {
    return (
      <div className="pointer-events-none absolute bottom-4 right-4 hidden sm:block">
        <div className="rounded-xl border border-white/15 bg-[#0D0D12]/88 px-3.5 py-2.5 backdrop-blur-xl shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-300/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            <span className="ml-2 text-[9px] font-semibold text-white/50">
              Lighthouse 99
            </span>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'graphic') {
    return (
      <div className="pointer-events-none absolute bottom-4 left-4">
        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#0C0C10]/80 px-3 py-1.5 backdrop-blur-xl">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F0C97D]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D9C7B0]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#1C1C22] border border-white/25" />
          <span className="ml-1 text-[9px] font-semibold uppercase tracking-wider text-white/75">
            CMYK + Digital
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="pointer-events-none absolute bottom-4 right-4">
      <div className="rounded-full border border-[#F0C97D]/45 bg-[#0C0C10]/85 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#F0C97D] backdrop-blur-xl">
        4K 3D Render
      </div>
    </div>
  )
}

export function CaseStudies() {
  const [filter, setFilter] = useState('All')

  const filtered =
    filter === 'All'
      ? showcaseProjects
      : showcaseProjects.filter((item) => item.category === filter)

  return (
    <section
      id="work"
      className="relative border-t border-white/10 bg-[#0D0D12] py-24 text-white lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F0C97D]">
              Selected Showcase
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Crafted work across{' '}
              <span className="font-serif font-normal italic gold-text-gradient">
                every medium.
              </span>
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 sm:rounded-full"
            role="tablist"
            aria-label="Filter showcase projects"
          >
            {categories.map((cat) => {
              const active = filter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    active ? 'text-[#09090B]' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="showcase-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F0C97D] to-[#D4A04A]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              )
            })}
          </div>
        </div>

        <motion.div
          layout
          className={`mt-14 grid gap-8 ${
            filtered.length === 1 ? 'max-w-2xl' : 'md:grid-cols-2'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
              >
                <TiltCard3D
                  maxTilt={7}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#14141B] shadow-2xl shadow-black/40"
                >
                  <div className="relative aspect-[16/11] overflow-hidden bg-[#09090B]">
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.category}`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/75 via-transparent to-[#09090B]/25" />

                    <DepthLayer z={32} className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="rounded-full border border-white/20 bg-[#09090B]/75 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F0C97D] backdrop-blur-md">
                        {project.category}
                      </span>
                      <span className="rounded-full bg-[#09090B]/65 px-2.5 py-1 text-[10px] font-semibold text-white/70 backdrop-blur-md">
                        {project.year}
                      </span>
                    </DepthLayer>

                    <ProjectBadgeOverlay variant={project.variant} />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <DepthLayer z={26}>
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-2xl font-bold tracking-tight text-white">
                          {project.title}
                        </h3>
                        <a
                          href="#contact"
                          aria-label={`Request a project like ${project.title}`}
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-all group-hover:border-[#D4A04A] group-hover:bg-[#D4A04A] group-hover:text-[#09090B]"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-white/60">
                        {project.description}
                      </p>
                    </DepthLayer>

                    <DepthLayer
                      z={18}
                      className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5"
                    >
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/[0.05] px-3 py-1 text-[11px] font-medium text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </DepthLayer>
                  </div>
                </TiltCard3D>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
