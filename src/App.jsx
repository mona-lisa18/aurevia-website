import { MotionConfig } from 'framer-motion'
import { ScrollProgressBar } from './components/ScrollProgressBar'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ClientMarquee } from './components/ClientMarquee'
import { Services } from './components/Services'
import { CaseStudies } from './components/CaseStudies'
import { StudioPlayground3D } from './components/StudioPlayground3D'
import { Process } from './components/Process'
import { Testimonials } from './components/Testimonials'
import { StudioMotionShowcase } from './components/StudioMotionShowcase'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090B] text-white">
        <ScrollProgressBar />
        <Navbar />
        <main>
          <Hero />
          <ClientMarquee />
          <Services />
          <CaseStudies />
          <StudioPlayground3D />
          <Process />
          <Testimonials />
          <StudioMotionShowcase />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
