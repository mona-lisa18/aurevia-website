import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import { MagneticButton } from './MagneticButton'

const serviceOptions = [
  'Logo Design',
  'Website Development',
  'Graphic Design',
  'Mockups Design',
  'Complete Studio Bundle',
]

export function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    brand: '',
    service: serviceOptions[4],
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) return
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#09090B] pt-14 pb-24 text-white lg:pt-16 lg:pb-32"
    >
      <div className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-[440px] w-[440px] rounded-full bg-[#D4A04A]/16 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F0C97D]">
              Let’s Create Together
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Have a brand idea? Let’s make it{' '}
              <span className="font-serif font-normal italic gold-text-gradient">
                unforgettable.
              </span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/62">
              Share what you need — logo design, a custom 3D website, graphic
              creatives, or photorealistic mockups. Our studio responds within 24
              hours with timeline and pricing.
            </p>

            <div className="mt-10 space-y-4 border-t border-white/10 pt-8 text-sm">
              <div className="flex items-center gap-3.5 text-white/80">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#F0C97D]">
                  <Mail className="h-4 w-4" />
                </span>
                aureviacreative7@gmail.com
              </div>
              {/* <div className="flex items-center gap-3.5 text-white/80">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#F0C97D]">
                  <Phone className="h-4 w-4" />
                </span>
                +91 9172716680
              </div> */}
              <div className="flex items-center gap-3.5 text-white/80">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#F0C97D]">
                  <MapPin className="h-4 w-4" />
                </span>
                India • Serving Brands Worldwide
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/12 bg-[#121218]/90 p-7 backdrop-blur-2xl shadow-2xl shadow-black/50 sm:p-10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center py-12 text-center"
                  >
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                      <CheckCircle2 className="h-7 w-7" />
                    </span>
                    <h3 className="mt-6 text-2xl font-bold text-white">
                      Brief Received, {form.name}!
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-white/65">
                      Thanks for reaching out about{' '}
                      <span className="font-semibold text-[#F0C97D]">
                        {form.service}
                      </span>{' '}
                      for <span className="text-white">{form.brand || 'your brand'}</span>.
                      We’ll reply to <span className="text-[#F0C97D]">{form.email}</span>{' '}
                      shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setForm({
                          name: '',
                          email: '',
                          brand: '',
                          service: serviceOptions[4],
                          message: '',
                        })
                      }}
                      className="mt-8 rounded-full border border-white/20 px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#F0C97D] hover:text-[#F0C97D]"
                    >
                      Send Another Request
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/60"
                        >
                          Your Name *
                        </label>
                        <input
                          id="name"
                          required
                          type="text"
                          placeholder="Rohan Sharma"
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                          className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#F0C97D]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/60"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          required
                          type="email"
                          placeholder="you@brand.com"
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#F0C97D]"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="brand"
                          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/60"
                        >
                          Brand / Company Name
                        </label>
                        <input
                          id="brand"
                          type="text"
                          placeholder="Aurevia Studio"
                          value={form.brand}
                          onChange={(e) =>
                            setForm({ ...form, brand: e.target.value })
                          }
                          className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#F0C97D]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="service"
                          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/60"
                        >
                          Service Needed
                        </label>
                        <select
                          id="service"
                          value={form.service}
                          onChange={(e) =>
                            setForm({ ...form, service: e.target.value })
                          }
                          className="w-full rounded-xl border border-white/12 bg-[#1A1A22] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#F0C97D]"
                        >
                          {serviceOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/60"
                      >
                        Project Details & Timeline
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        placeholder="Tell us about your logo vision, website goals, graphics, or mockups needed..."
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#F0C97D]"
                      />
                    </div>

                    <MagneticButton
                      type="submit"
                      strength={0.12}
                      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F0C97D] via-[#D4A04A] to-[#C28B34] px-7 py-3.5 text-sm font-bold text-[#09090B] shadow-lg shadow-[#D4A04A]/20 transition-shadow hover:shadow-[#F0C97D]/35"
                    >
                      Send Project Brief
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </MagneticButton>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
