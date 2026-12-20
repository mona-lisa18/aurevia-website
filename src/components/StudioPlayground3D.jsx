import { useState } from 'react'
import { motion } from 'framer-motion'
import { RotateCw, Sparkles } from 'lucide-react'
import { LogoMark } from './LogoMark'
import { DepthLayer, TiltCard3D } from './TiltCard3D'

const finishes = [
  {
    id: 'obsidian',
    label: 'Obsidian & Gold',
    cardClass:
      'from-[#1B1B24] via-[#101015] to-[#08080B] border-[#F0C97D]/45 text-white',
    badgeClass: 'bg-[#D4A04A]/20 text-[#F0C97D] border-[#F0C97D]/40',
    accentText: 'text-[#F0C97D]',
    mutedText: 'text-white/55',
    glare: 'rgba(240, 201, 125, 0.28)',
    swatch: 'bg-[#14141A] ring-[#D4A04A]',
  },
  {
    id: 'ivory',
    label: 'Ivory Cotton',
    cardClass:
      'from-[#FFFFFF] via-[#F6F2E9] to-[#EAE3D5] border-[#C8943E]/40 text-[#111114]',
    badgeClass: 'bg-[#111114] text-[#F0C97D] border-[#111114]',
    accentText: 'text-[#A67527]',
    mutedText: 'text-[#5C5B63]',
    glare: 'rgba(255, 255, 255, 0.55)',
    swatch: 'bg-[#F5F1E8] ring-[#A67527]',
  },
  {
    id: 'bronze',
    label: 'Burnished Bronze',
    cardClass:
      'from-[#3E2C15] via-[#261A0C] to-[#140E07] border-[#F5D896]/55 text-white',
    badgeClass: 'bg-[#F5D896]/20 text-[#F5D896] border-[#F5D896]/40',
    accentText: 'text-[#F5D896]',
    mutedText: 'text-white/65',
    glare: 'rgba(245, 216, 150, 0.3)',
    swatch: 'bg-[#4E3619] ring-[#F5D896]',
  },
]

export function StudioPlayground3D() {
  const [finishId, setFinishId] = useState('obsidian')
  const [flipped, setFlipped] = useState(false)
  const [brandName, setBrandName] = useState('Aurevia')

  const active = finishes.find((f) => f.id === finishId) || finishes[0]
  const displayName = brandName.trim() || 'Your Brand'

  return (
    <section
      id="playground"
      className="relative overflow-hidden border-t border-white/10 bg-[#09090B] py-24 text-white lg:py-32"
    >
      <div className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute right-0 top-1/2 h-[440px] w-[440px] -translate-y-1/2 rounded-full bg-[#D4A04A]/14 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Controls */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A04A]/35 bg-[#D4A04A]/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F0C97D]">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive 3D Mockup Lab
            </div>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Preview your brand in{' '}
              <span className="font-serif font-normal italic gold-text-gradient">
                live 3D.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/60">
              Type your business name, pick a paper & foil finish, tilt the card
              in 3D space, and flip it to inspect both sides — just a taste of our
              custom mockup & identity craft.
            </p>

            <div className="mt-8 space-y-6 rounded-3xl border border-white/10 bg-[#121218]/80 p-6 backdrop-blur-xl">
              <div>
                <label
                  htmlFor="brand-preview-name"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/60"
                >
                  Your Brand Name
                </label>
                <input
                  id="brand-preview-name"
                  type="text"
                  maxLength={22}
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="Enter your brand name..."
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white placeholder-white/30 outline-none transition-colors focus:border-[#F0C97D]"
                />
              </div>

              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/60">
                  Material Finish
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {finishes.map((f) => {
                    const selected = f.id === active.id
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFinishId(f.id)}
                        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                          selected
                            ? 'border-[#F0C97D] bg-[#D4A04A]/15 text-[#F0C97D]'
                            : 'border-white/12 bg-white/[0.03] text-white/70 hover:text-white'
                        }`}
                      >
                        <span
                          className={`h-3 w-3 rounded-full ring-1 ${f.swatch}`}
                        />
                        {f.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setFlipped((v) => !v)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F0C97D] to-[#D4A04A] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#09090B] transition-opacity hover:opacity-95"
              >
                <RotateCw className="h-4 w-4" />
                Flip 3D Card ({flipped ? 'Show Front' : 'Show Back'})
              </button>
            </div>
          </div>

          {/* 3D Flippable Business Card Stage */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center">
            <div className="w-full max-w-[540px] perspective-1200">
              <TiltCard3D maxTilt={15} glareColor={active.glare} scale={1.03}>
                <motion.div
                  animate={{ rotateY: flipped ? 180 : 0 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                  className="relative aspect-[1.72/1] w-full preserve-3d cursor-pointer"
                  onClick={() => setFlipped((v) => !v)}
                >
                  {/* FRONT */}
                  <div
                    className={`absolute inset-0 flex flex-col justify-between rounded-3xl border bg-gradient-to-br p-7 sm:p-10 shadow-2xl shadow-black/60 backface-hidden ${active.cardClass}`}
                  >
                    <DepthLayer z={34} className="flex items-start justify-between">
                      <LogoMark className="h-12 w-12" />
                      <span
                        className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${active.badgeClass}`}
                      >
                        Foil Edition
                      </span>
                    </DepthLayer>

                    <DepthLayer z={46} className="mt-auto">
                      <p className={`text-[10px] font-bold uppercase tracking-[0.28em] ${active.accentText}`}>
                        Creative Design Studio
                      </p>
                      <h3 className="mt-1.5 text-3xl font-extrabold tracking-tight sm:text-5xl truncate">
                        {displayName}
                      </h3>
                      <p className={`mt-2 text-xs ${active.mutedText}`}>
                        Logo Design • Website Dev • Graphic Design • Mockups
                      </p>
                    </DepthLayer>
                  </div>

                  {/* BACK */}
                  <div
                    style={{ transform: 'rotateY(180deg)' }}
                    className={`absolute inset-0 flex flex-col items-center justify-center rounded-3xl border bg-gradient-to-br p-8 text-center shadow-2xl shadow-black/60 backface-hidden ${active.cardClass}`}
                  >
                    <DepthLayer z={40} className="flex flex-col items-center">
                      <LogoMark variant="editorial" className="h-16 w-16 rounded-2xl" />
                      <p className={`mt-5 text-2xl font-serif italic sm:text-3xl ${active.accentText}`}>
                        {displayName}
                      </p>
                      <div className="my-4 h-px w-20 bg-current opacity-20" />
                      <p className={`text-xs font-medium tracking-wide ${active.mutedText}`}>
                        hello@{displayName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'studio'}.com
                      </p>
                      <p className={`mt-1 text-[11px] uppercase tracking-[0.22em] opacity-60`}>
                        Crafted by Aurevia Creative
                      </p>
                    </DepthLayer>
                  </div>
                </motion.div>
              </TiltCard3D>
            </div>

            <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-white/40">
              Hover to tilt • Click card to flip in 3D
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
