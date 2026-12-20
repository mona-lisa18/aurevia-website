import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { LogoMark } from './LogoMark'

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="border-t border-white/10 bg-[#070709] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <LogoMark className="h-10 w-10" />
              <div>
                <span className="block text-lg font-bold tracking-tight leading-tight">
                  Aurevia{' '}
                  <span className="font-serif font-normal italic text-[#F0C97D]">
                    Creative
                  </span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/45">
                  Design Studio
                </span>
              </div>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              Logo design, interactive website development, graphic design, and
              photorealistic 3D mockups crafted for bold modern brands.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">
                Services
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li>
                  <a href="#services" className="hover:text-[#F0C97D]">
                    Logo Design
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#F0C97D]">
                    Website Dev
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#F0C97D]">
                    Graphic Design
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#F0C97D]">
                    Mockups Design
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">
                Studio
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li>
                  <a href="#work" className="hover:text-[#F0C97D]">
                    Showcase
                  </a>
                </li>
                <li>
                  <a href="#playground" className="hover:text-[#F0C97D]">
                    3D Mockup
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-[#F0C97D]">
                    Process
                  </a>
                </li>
                <li>
                  <a href="#studio" className="hover:text-[#F0C97D]">
                    Why Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">
                Social
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#F0C97D]"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com/Aurevia"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#F0C97D]"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="https://youtube.com/Aurevia"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#F0C97D]"
                  >
                    Youtube
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#F0C97D]"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">
              Studio Updates
            </h4>
            <p className="mt-3 text-sm text-white/60">
              Get fresh 3D mockup drops, branding breakdowns, and studio
              availability alerts.
            </p>
            {subscribed ? (
              <p className="mt-4 rounded-xl border border-[#D4A04A]/35 bg-[#D4A04A]/10 px-4 py-3 text-sm text-[#F0C97D]">
                Subscribed! You’ll hear from Aurevia Creative soon.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@brand.com"
                  aria-label="Email address for studio updates"
                  className="flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/35 outline-none focus:border-[#F0C97D]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#F0C97D] to-[#D4A04A] text-[#09090B]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Aurevia Creative Design Studio. All rights reserved.
          </p>
          <p className="text-white/35">Logo • Website • Graphic • 3D Mockups</p>
        </div>
      </div>
    </footer>
  )
}
