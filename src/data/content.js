import caseStudy1 from '../assets/case-study-1.jpg'
import caseStudy2 from '../assets/case-study-2.jpg'
import caseStudy3 from '../assets/case-study-3.jpg'
import heroCampaign from '../assets/hero-campaign.jpg'
import logo1 from '../assets/logo1.png'

export const marqueeItems = [
  'LOGO DESIGN',
  'WEBSITE DEVELOPMENT',
  'GRAPHIC DESIGN',
  '3D MOCKUPS DESIGN',
  'BRAND IDENTITY',
  'UI / UX SYSTEMS',
  'PACKAGING DESIGN',
  'MOTION GRAPHICS',
]

export const studioStats = [
  { value: '240+', label: 'Brand identities & logos shipped' },
  { value: '95+', label: 'Custom websites launched' },
  { value: '4.9★', label: 'Average client rating' },
]

export const services = [
  {
    id: 'logo',
    number: '01',
    title: 'Logo Design',
    tagline: 'Timeless brand marks built on geometric precision.',
    description:
      'From minimalist monograms to bold wordmarks and full identity kits, we craft logos that stay razor-sharp on a favicon, mobile app icon, or 40-foot billboard.',
    deliverables: [
      '3–4 distinct original concepts',
      'Wordmark, icon & responsive lockups',
      'Color palette & typography system',
      'Vector source files (SVG, AI, EPS, PDF)',
    ],
    timeline: '5–10 days',
    accent: '#F0C97D',
    metric: '100%',
    metricLabel: 'vector scalable & copyright-ready',
  },
  {
    id: 'web',
    number: '02',
    title: 'Website Development',
    tagline: 'Fast, responsive & 3D animated websites that convert.',
    description:
      'Modern React.js, Tailwind CSS, and interactive motion builds engineered for speed, visual storytelling, SEO clarity, and seamless mobile-to-desktop polish.',
    deliverables: [
      'Custom UI/UX & responsive design',
      'React.js / Tailwind / 3D motion build',
      'Contact forms, CMS & animations',
      'Performance & SEO optimization',
    ],
    timeline: '2–5 weeks',
    accent: '#D4A04A',
    metric: '98+',
    metricLabel: 'target Lighthouse performance score',
  },
  {
    id: 'graphic',
    number: '03',
    title: 'Graphic Design',
    tagline: 'Scroll-stopping visuals across digital and print.',
    description:
      'Cohesive social media creatives, pitch decks, posters, brochures, ad banners, and packaging graphics that make every customer touchpoint unmistakably yours.',
    deliverables: [
      'Social media & campaign kits',
      'Pitch decks & brand presentations',
      'Posters, flyers & print collateral',
      'Packaging & label art direction',
    ],
    timeline: '3–7 days',
    accent: '#E2B464',
    metric: '48h',
    metricLabel: 'first creative draft turnaround',
  },
  {
    id: 'mockups',
    number: '04',
    title: 'Mockups Design',
    tagline: 'Photorealistic 3D scenes that bring ideas to life.',
    description:
      'Studio-lit 3D packaging, apparel, stationery, signage, and device mockups crafted to showcase your products and win client approvals before manufacturing.',
    deliverables: [
      '3D product & packaging renders',
      'Stationery & brand card mockups',
      'Laptop, phone & web UI showcases',
      '4K print-ready & layered PSD files',
    ],
    timeline: '2–5 days',
    accent: '#F5D896',
    metric: '4K',
    metricLabel: 'photorealistic studio render output',
  },
]

export const showcaseProjects = [
  {
    id: 'solis-identity',
    title: 'Solis Atelier — Brand Identity',
    category: 'Logo Design',
    variant: 'logo',
    image:
      'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?auto=format&fit=crop&w=1200&q=85',
    year: '2026',
    description:
      'Complete logo system crafted for a boutique luxury fragrance label — primary geometric monogram, gold-foil print lockups, color tokens, and ready-to-use brand guidelines.',
    tags: ['Logo Mark', 'Brand Guidelines', 'Stationery Foil'],
  },
  {
    id: 'meridian-web',
    title: 'Meridian Studio — Web Experience',
    category: 'Website Development',
    variant: 'web',
    image:
      'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1200&q=85',
    year: '2026',
    description:
      'Responsive React.js & Tailwind CSS website engineered with smooth scroll choreography, interactive UI cards, fast Lighthouse performance, and lead-focused contact flows.',
    tags: ['React.js', 'Tailwind CSS', 'Motion UI'],
  },
  {
    id: 'casa-lumen-graphic',
    title: 'Casa Lumen — Campaign Graphics',
    category: 'Graphic Design',
    variant: 'graphic',
    image:
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=85',
    year: '2026',
    description:
      'Cohesive social launch pack, editorial posters, carousel templates, and print-ready brochure spreads designed to keep every digital and offline touchpoint consistent.',
    tags: ['Social Creatives', 'Print Posters', 'Brand Kit'],
  },
  {
    id: 'velora-mockup',
    title: 'Velora Botanicals — 3D Mockups',
    category: 'Mockups Design',
    variant: 'mockups',
    image: caseStudy1,
    year: '2026',
    description:
      'Photorealistic serum bottle & packaging mockups staged with natural studio lighting and crisp shadows — built for e-commerce listings, social ads, and investor decks.',
    tags: ['Product Mockups', '4K Render', 'Packaging'],
  },
]

export const processSteps = [
  {
    step: '01',
    duration: 'Day 1–2',
    title: 'Discovery & Visual Direction',
    description:
      'We align on your brand story, audience, references, and creative goals—building a focused moodboard before designing a single pixel.',
  },
  {
    step: '02',
    duration: 'Day 3–7',
    title: 'Concept & 3D Exploration',
    description:
      'Initial logo marks, UI wireframes, graphic compositions, or 3D mockup angles delivered in an interactive presentation deck.',
  },
  {
    step: '03',
    duration: 'Week 2–3',
    title: 'Craft, Motion & Polish',
    description:
      'We refine every curve, spacing token, lighting angle, and micro-interaction with clear revision rounds until the work feels iconic.',
  },
  {
    step: '04',
    duration: 'Handover',
    title: 'Source Files & Launch',
    description:
      'Receive organized master files (SVG, AI, PSD, Figma, or deployed React codebase) ready for web, print, and social rollout.',
  },
]

export const testimonials = [
  {
    quote:
      'Aurevia Creative completely elevated our visual presence. The logo mark and 3D packaging mockups made our launch look like a global luxury brand from day one.',
    author: 'Aarav Mehta',
    role: 'Founder, Velora Botanicals',
    service: 'Logo & 3D Mockups',
  },
  {
    quote:
      'Our new website feels alive. The 3D animations are silky smooth on mobile and desktop, and client inquiries jumped almost immediately after launch.',
    author: 'Elena Rostova',
    role: 'Creative Lead, Meridian Studio',
    service: 'Website Development',
  },
  {
    quote:
      'Fast communication, sharp taste, and zero fluff. Every poster, pitch deck, and social template they delivered felt cohesive and effortless to use.',
    author: 'Priya Nair',
    role: 'Brand Manager, Casa Lumen',
    service: 'Graphic Design',
  },
]

export const pricingPlans = [
  {
    name: 'Brand Identity Pack',
    subtitle: 'Ideal for startups and creators launching fresh.',
    price: '$490',
    turnaround: '7–10 days',
    featured: false,
    cta: 'Start Logo Pack',
    features: [
      'Custom Logo Design (3 concepts)',
      'Submark, icon & responsive lockups',
      'Color palette & font pairing guide',
      'Business card & letterhead mockup',
      'All vector & transparent files',
    ],
  },
  {
    name: 'Complete Studio Suite',
    subtitle: 'Logo + Website + Graphic & 3D Mockups together.',
    price: '$1,890',
    turnaround: '3–4 weeks',
    featured: true,
    cta: 'Book Complete Suite',
    features: [
      'Full Logo & Visual Identity System',
      'Custom React.js + Tailwind 3D Website',
      '10 Social & Marketing Graphic Creatives',
      '5 Photorealistic 3D Product/Brand Mockups',
      'Priority revisions & launch support',
    ],
  },
  {
    name: 'Mockup & Graphic Sprint',
    subtitle: 'High-impact visuals for campaigns and launches.',
    price: '$750',
    turnaround: '5–7 days',
    featured: false,
    cta: 'Book Design Sprint',
    features: [
      'Up to 8 bespoke graphic design assets',
      '6 custom 4K studio mockups',
      'Social media carousels & ad banners',
      'Print-ready PDF + editable source files',
      'Dedicated Slack/WhatsApp updates',
    ],
  },
]

export const faqs = [
  {
    q: 'Can I book just one service like Logo Design or Mockups?',
    a: 'Yes! You can hire Aurevia Creative Design Studio for a standalone Logo Design, Website Development, Graphic Design, or 3D Mockups project—or combine them into a cohesive brand package.',
  },
  {
    q: 'Do you build custom animated websites with React & Tailwind CSS?',
    a: 'Absolutely. Every website we develop is built with clean React.js, Tailwind CSS, responsive layouts, smooth Framer Motion choreography, and optional 3D WebGL scenes that stay fast on mobile.',
  },
  {
    q: 'What file formats will I receive?',
    a: 'For logos and graphics you get scalable SVG, AI/EPS, PDF, and high-res PNG/JPG. For mockups you get 4K renders plus editable layered source files. For websites you get the full clean source codebase ready to deploy.',
  },
  {
    q: 'How many revisions are included?',
    a: 'All packages include structured revision rounds at each milestone so we can fine-tune typography, colors, layouts, lighting, and motion until you are 100% confident in the final result.',
  },
]
