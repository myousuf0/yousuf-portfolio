// ============================================================
// EVERYTHING YOU MAY WANT TO EDIT IS IN THIS FILE.
// Text, projects, links, phone numbers and images.
// ============================================================

export type Tone = 'lime' | 'indigo' | 'sky' | 'pink' | 'orange' | 'yellow' | 'navy' | 'white' | 'hay'

export const site = {
  name: 'Muhammad Yousuf Siddiqui',
  brand: 'YOUSUF',
  title: 'Muhammad Yousuf Siddiqui | Full-Stack Developer & Founder of The HAY Solutions',
  description:
    'Muhammad Yousuf Siddiqui is a full-stack web developer in Karachi and the founder of The HAY Solutions. Websites, online stores and custom portals for clients worldwide.',
  email: 'Myswork14@gmail.com',
  phone: { label: '+92 316 2623424', href: 'tel:+923162623424' },
  location: 'Karachi, working worldwide',
  github: 'https://github.com/myousuf0',
  linkedin: 'https://www.linkedin.com/in/yousuf-fullstack-architect',
  instagram: 'https://www.instagram.com/m_yousuff_',
  // Contact form messages go to this Formspree form
  formspree: 'https://formspree.io/f/mzegweow',
  // Your photo, in public/images (portrait-520.webp is the small version for phones)
  portrait: 'images/portrait.webp',
}

export const agency = {
  name: 'The HAY Solutions',
  url: 'https://thehaysolutions.com',
  domain: 'thehaysolutions.com',
  email: 'info@thehaysolutions.com',
  phone: '+92 339 1262342',
  whatsapp: 'https://wa.me/923391262342',
  text: 'Alongside my development work, I run a digital agency. These are the five things we do for clients.',
  services: ['Web development', 'AI services', 'Branding', 'SEO', 'Digital marketing'],
}

export const nav = [
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Experience', to: '/#experience' },
]

export const filters = ['All', 'Client Work', 'My Products', 'WordPress', 'E-commerce', 'Apps', 'Tools'] as const
export type Filter = (typeof filters)[number]

export type Project = {
  slug: string
  name: string
  category: string
  description: string
  tech: string[]
  color: Tone
  group: 'client' | 'own'
  tags: Filter[]
  image?: string // file name in public/images, without .webp
  tall?: boolean // name-tall.webp shows the whole page and scrolls inside the window
  film?: string // film in public/films, plays instead of the picture
  phone?: string // small phone next to the window: a picture in public/images
  phoneFilm?: string
  cover?: 'pipeline' | 'calendar' // drawn cover when there is no live site
  status?: string
  live?: string
  code?: string
  extra?: { label: string; url: string }
}

export const projects: Project[] = [
  {
    slug: 'the-hay-solutions', name: 'The HAY Solutions', category: 'Digital Agency',
    description: 'The website of the agency I founded. I designed it, wrote the code and run it.',
    tech: ['Founder', 'React', 'WebGL', 'Cloudflare'], color: 'hay', group: 'client', tags: ['Client Work'],
    image: 'the-hay-solutions', film: 'hay.mp4', phone: 'the-hay-solutions-phone', phoneFilm: 'hay-phone.mp4', live: 'https://thehaysolutions.com',
  },
  {
    slug: 'circles-education', name: 'Circles Education', category: 'Education Platform',
    description: 'A learning platform for families, educators and schools.',
    tech: ['Next.js', 'TypeScript', 'Tailwind'], color: 'lime', group: 'client', tags: ['Client Work', 'Apps'],
    image: 'circles-education', tall: true, status: 'In development', live: 'https://circleseducation.com/landing',
  },
  {
    slug: 'kireva-perfumes', name: 'Kireva Perfumes', category: 'Luxury E-commerce',
    description: 'An online perfume store based in Dubai, in English and Arabic.',
    tech: ['Shopify', 'Liquid'], color: 'indigo', group: 'client', tags: ['Client Work', 'E-commerce'],
    image: 'kireva-perfumes', tall: true, live: 'https://kirevaperfumes.com',
  },
  {
    slug: 'auryn-travel', name: 'Auryn Travel', category: 'Mobile App',
    description: 'A travel log app that turns trips into a personal world map.',
    tech: ['React Native', 'iOS'], color: 'pink', group: 'client', tags: ['Client Work', 'Apps'],
    image: 'auryn-travel', tall: true, phone: 'auryn-travel-phone', live: 'https://auryn.travel',
    extra: { label: 'App Store', url: 'https://apps.apple.com/us/app/auryn-travel/id6763603305' },
  },
  {
    slug: 'nitrobuilder', name: 'NitroBuilder', category: 'WordPress Plugin',
    description: 'A drag and drop page builder with 225+ widgets and a full-screen live editor.',
    tech: ['PHP', 'JavaScript'], color: 'orange', group: 'own', tags: ['My Products', 'WordPress', 'Tools'],
    image: 'nitrobuilder', tall: true, live: 'https://nitrobuilder.myswork14.workers.dev', code: 'https://github.com/myousuf0/nitrobuilder',
  },
  {
    slug: 'voicesong-ai', name: 'VoiceSong AI', category: 'AI Audio Tool',
    description: 'Converts the voice in a song, entirely on your own computer.',
    tech: ['Python', 'React'], color: 'yellow', group: 'own', tags: ['My Products', 'Tools'],
    image: 'voicesong-ai', tall: true, live: 'https://voicesong-ai.myswork14.workers.dev', code: 'https://github.com/myousuf0/voicesong-ai',
  },
  {
    slug: 'leadfinder', name: 'LeadFinder', category: 'Command-line Tool',
    description: 'Finds a phone number and website for newly registered companies.',
    tech: ['Node.js'], color: 'indigo', group: 'own', tags: ['My Products', 'Tools'],
    image: 'leadfinder', tall: true, live: 'https://lead-finder.myswork14.workers.dev', code: 'https://github.com/myousuf0/lead-finder',
  },
  {
    slug: 'asset-grabber', name: 'Asset Grabber', category: 'Chrome Extension',
    description: 'Downloads the files on a web page as one zip.',
    tech: ['JavaScript', 'Manifest V3'], color: 'lime', group: 'own', tags: ['My Products', 'Tools'],
    image: 'asset-grabber', tall: true, live: 'https://asset-grabber.myswork14.workers.dev', code: 'https://github.com/myousuf0/asset-grabber',
  },
  {
    slug: 'lead-intelligence-platform', name: 'Lead Intelligence Platform', category: 'Web App',
    description: 'Finds local businesses, audits their websites and tracks leads in a CRM.',
    tech: ['Next.js', 'TypeScript', 'Supabase'], color: 'pink', group: 'own', tags: ['My Products', 'Apps'],
    cover: 'pipeline', code: 'https://github.com/myousuf0/lead-platform',
  },
  {
    slug: 'hr-portal', name: 'HR Portal', category: 'Business System',
    description: 'Leave, attendance and payroll with role-based access.',
    tech: ['PHP', 'MySQL'], color: 'sky', group: 'own', tags: ['My Products', 'Apps'],
    cover: 'calendar', code: 'https://github.com/myousuf0/hr-portal',
  },
]

export const moreProjects = [
  { name: 'NexaCommerce', type: 'E-commerce', tech: 'Next.js, Stripe' },
  { name: 'HealthBridge', type: 'Web App', tech: 'React, Node.js' },
  { name: 'EduVault', type: 'Learning Platform', tech: 'Next.js, AWS' },
  { name: 'Stride App', type: 'Mobile App', tech: 'React Native, Firebase' },
  { name: 'UrbanPulse', type: 'Branding', tech: 'Figma' },
  { name: 'GreenLeaf', type: 'Branding and Packaging', tech: '' },
  { name: 'FintechFlow', type: 'Marketing', tech: 'SEO, Google Ads' },
  { name: 'LuxuryStay', type: 'Marketing', tech: 'Meta Ads, Email' },
]

export const stats = [
  { value: 4, suffix: '+', label: 'Years of experience' },
  { value: 95, suffix: '+', label: 'Lighthouse on flagship builds' },
  { value: 12000, suffix: '+', label: 'SKUs in one store' },
  { value: 60, suffix: '%', label: 'Faster API responses' },
]

export type Service = {
  title: string; text: string; color: Tone; shape: 'asterisk' | 'burst' | 'flower' | 'star' | 'scallop' | 'cross'
  art: 'code' | 'shop' | 'dashboard' | 'shapes' | 'server' | 'speed'
  photo?: string // put a photo in public/images and write 'images/my-photo.webp' to replace the drawing
  points: string[]; related: string[]
}
export const services: Service[] = [
  { title: 'WordPress Development', text: 'Custom themes and plugins built around how your business works.', color: 'lime', shape: 'asterisk', art: 'code', points: ['Custom themes', 'Custom plugins', 'PHP and MySQL'], related: ['nitrobuilder'] },
  { title: 'E-commerce', text: 'WooCommerce and Shopify stores with smooth, reliable checkout.', color: 'pink', shape: 'burst', art: 'shop', points: ['WooCommerce stores', 'Shopify stores', 'Smooth checkout'], related: ['kireva-perfumes'] },
  { title: 'Portals & Web Apps', text: 'Client portals, dashboards and role-based systems in React and Node.js.', color: 'navy', shape: 'flower', art: 'dashboard', points: ['Client portals', 'Dashboards', 'Role-based access'], related: ['hr-portal', 'lead-intelligence-platform'] },
  { title: 'Motion & WebGL', text: 'Three.js and GSAP experiences that stay fast.', color: 'sky', shape: 'star', art: 'shapes', points: ['Three.js scenes', 'GSAP animation', 'Built to stay fast'], related: [] },
  { title: 'APIs & Integrations', text: 'Secure REST APIs, payments and third-party connections.', color: 'orange', shape: 'scallop', art: 'server', points: ['REST APIs', 'Payments', 'Third-party connections'], related: [] },
  { title: 'Speed & Security', text: 'Caching, query tuning and protection for AI features.', color: 'yellow', shape: 'cross', art: 'speed', points: ['Caching', 'Query tuning', 'Protection for AI features'], related: [] },
]

export const steps = [
  { title: 'Plan', text: 'You tell me what you need. We agree on the pages, the features and what comes first.', color: 'lime' as Tone },
  { title: 'Design', text: 'You see the layout and style before the build starts, so changes stay easy.', color: 'pink' as Tone },
  { title: 'Build', text: 'I write the code and test it on phone, tablet and desktop as it grows.', color: 'sky' as Tone },
  { title: 'Launch', text: 'The site goes live and I show your team how to use it.', color: 'yellow' as Tone },
]

export const skills = ['WordPress', 'PHP', 'React', 'Next.js', 'Node.js', 'WooCommerce', 'Shopify', 'Three.js', 'GSAP', 'MySQL', 'AWS']

export const experience = [
  { dates: 'Oct 2026 – Present', role: 'Senior Web Developer', company: 'Technest Media', text: 'WordPress sites, PHP applications and full-stack portals.' },
  { dates: 'Aug 2022 – Present', role: 'Founder', company: 'The HAY Solutions', text: 'Web and e-commerce projects for international clients.' },
  { dates: 'Oct 2025 – Oct 2026', role: 'Senior Web Developer', company: 'WeblinX Technologies', text: 'WebGL builds, faster APIs and AI security.' },
  { dates: 'Feb 2024 – Jul 2025', role: 'Web Developer', company: 'TechClone (Pvt) Ltd.', text: 'Custom WordPress themes and in-house plugins.' },
]
export const certificate = 'AWS Certified Cloud Practitioner — July 2024'

export const about = {
  short: "I've spent 4+ years building production websites, portals and APIs. Running my own agency taught me to care about what happens after launch: speed, sales and how easily your team can use what I build.",
  long: [
    "I'm Muhammad Yousuf Siddiqui, a full-stack web developer based in Karachi. I build fast websites, online stores and custom portals for clients worldwide.",
    'My work covers both ends of a project: WordPress and WooCommerce on one side, React, Next.js and Node.js on the other. I also build and publish my own tools, from a WordPress page builder to a Chrome extension.',
  ],
}

export const projectTypes = ['Website', 'Online store', 'Portal or web app', 'WordPress plugin', 'Speed or security', 'Something else']
