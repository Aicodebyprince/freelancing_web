export const MAILTO_CALL =
  'mailto:hello@webturnerai.tech?subject=Book%20a%20Strategy%20Call%20-%20WebTurner%20AI'
export const WHATSAPP =
  'https://wa.me/919321542484?text=Hi%20WebTurner%20AI!%20I%27d%20like%20to%20chat%20about%20a%20project.'

export const SOCIALS = {
  linkedin: 'https://linkedin.com/company/webturnerai',
  instagram: 'https://instagram.com/webturnerai',
  github: 'https://github.com/Aicodebyprince',
}

export const BRANDS = ['contra', 'opptics', 'cluely', 'terac', 'timefun', 'bags']

/* ------------------------------------------------------------------ */
/*  Navigation (route-aware: home uses page routes like the original)   */
/* ------------------------------------------------------------------ */
export const NAV_ITEMS = [
  { label: 'Home', to: '/', icon: 'home' },
  { label: 'Projects', to: '/projects/mobile-apps', icon: 'projects' },
  { label: 'Playground', to: '/playground', icon: 'playground' },
  { label: 'Pricing', to: '/pricing', icon: 'pricing' },
  { label: 'Career', to: '#', icon: 'career', soon: true },
]

export const SERVICES = [
  { icon: 'apps.svg', label: 'Mobile App', href: '/projects/mobile-apps' },
  { icon: 'web.svg', label: 'Web App', href: '/projects/web-apps' },
  { icon: 'website.svg', label: 'Website', href: '/projects/websites' },
  { icon: 'branding.svg', label: 'Branding', href: '/projects/branding' },
  { icon: 'logo.svg', label: 'Logo', href: '/projects/branding' },
  { icon: 'dev.svg', label: 'Development', href: '/projects/mobile-apps' },
  { icon: 'pitch.svg', label: 'Pitch Decks', href: '/projects/mobile-apps' },
  { icon: 'app-shots.svg', label: 'App Shots', href: '/projects/app-store-screenshots' },
]

export const SHOWCASE = [
  { alt: 'anything', src: 'assets/projects/anything/1024.avif' },
  { alt: 'slack', src: 'assets/projects/slack/1024.avif' },
  { alt: 'orion', src: 'assets/projects/orion/1024.avif' },
  { alt: 'health', src: 'assets/projects/health/1024.png' },
  { alt: 'crm', src: 'assets/projects/crm/1024.png' },
]

export const PRICING_TABS = ['Landing Page', 'Branding', 'Product Animation (2D/3D)', 'Mobile App Design']

export const PLAN_BY_TAB = {
  'Landing Page': { name: 'Landing Page', tagline: 'Landing Page Design', delivery: '15-20 Days', price: 5149 },
  'Branding': { name: 'Branding', tagline: 'Branding Design', delivery: '10-15 Days', price: 2899 },
  'Product Animation (2D/3D)': { name: 'Product Animation', tagline: '2D/3D Animation', delivery: '10-15 Days', price: 1799 },
  'Mobile App Design': { name: 'Mobile App', tagline: 'Mobile App Design', delivery: '20-30 Days', price: 5999 },
}
export const PLAN_DEV_ADDON = 2799

export const PLAN_FEATURES = [
  'Custom Wireframe/Layout',
  'Desktop, Tablet, Mobile Responsive',
  'Figma File',
  'No Limit to revisions',
  'Updates every 48 hours',
]

export const RETAINER_FEATURES = [
  'Desktop, Tablet, Mobile Responsive',
  'Figma File',
  'No Limit to revisions',
  'Updates every 48 hours',
  'Includes all the services',
  'Landing Page',
  'Logo',
  'Mobile Apps',
  'Web Apps',
  'Product Design',
  'Social Media Graphics',
  'Animation Video 2D/3D',
]

export const TESTIMONIALS = [
  { name: 'Roy Lee', role: 'Founder of Cluely', avatar: 'assets/users/roy.png', logo: 'assets/users/cluely.png', quote: 'WebTurner AI replaced hours of manual work with a system that just runs. The quality and speed exceeded our expectations.' },
  { name: 'Harsh', role: 'Outreachify Founder', avatar: 'assets/users/harsh.jpg', logo: 'assets/users/outreachify.png', quote: 'Clear communication and on-time delivery. They understood the problem before we finished explaining it.' },
  { name: 'Hunter', role: 'Founder of Profitable', avatar: 'assets/users/hunter.png', logo: 'assets/users/profitable.png', quote: 'From website to internal tools, everything felt like one team with a single vision. Highly recommended.' },
  { name: 'Greg V', role: 'COO of Numbers', avatar: 'assets/users/greg.jpg', logo: 'assets/users/numbers.png', quote: 'The automations they built save our team hours every week. A true business partner, not just a vendor.' },
]

export const TEAM = [
  { name: 'Ajibola', role: 'Motion Designer', img: 'assets/team/ajibola.png' },
  { name: 'Farhan', role: 'Product Designer', img: 'assets/team/farhan.png' },
  { name: 'Hossein Fathi', role: 'Web/Mobile App Designer', img: 'assets/team/hossein.png' },
  { name: 'Rehan Ahmed', role: 'Web/Mobile App Designer', img: 'assets/team/rehman.png' },
  { name: 'Ishan Zaad', role: 'Web Designer', img: 'assets/team/ishan.png' },
]

export const WT_SERVICES = [
  { emoji: '🌐', tint: '#EAF6F4', title: 'Website Development', desc: 'High-converting websites and landing pages that build trust and generate leads.', tag: 'More Visibility. More Leads.' },
  { emoji: '🔄', tint: '#F5EFE6', title: 'Website Redesign', desc: 'Modern UI/UX and performance upgrades that improve conversions and experience.', tag: 'Better Experience. Higher Conversions.' },
  { emoji: '🛠️', tint: '#EAF6F4', title: 'Internal Tools', desc: 'Custom tools for workflow management, approvals, operations, and tracking.', tag: 'Save Time. Improve Efficiency.' },
  { emoji: '🔐', tint: '#F0EDF9', title: 'Client Portals', desc: 'Secure portals for dashboards, documents, progress tracking, and communication.', tag: 'Happier Clients. Better Collaboration.' },
  { emoji: '🤖', tint: '#EAF6F4', title: 'AI Automation', desc: 'AI automations, reporting systems, and intelligent workflows that cut repetitive work.', tag: 'Automate. Scale. Grow.' },
  { emoji: '⚡', tint: '#F5EFE6', title: 'Fast Delivery', desc: 'SEO-optimized, lead-focused systems shipped on schedule, without compromise.', tag: 'On-Time. Every Time.' },
]

export const WT_FAQ = [
  { q: 'How much does a project cost?', a: 'Every project is different. Pricing depends on the scope, complexity, and features required. After understanding your business needs, we provide a clear proposal with transparent pricing and no hidden costs.' },
  { q: 'How long does development take?', a: 'Most projects take between 2–8 weeks depending on requirements. Simple websites can be completed faster, while custom dashboards, portals, and automation systems may require additional development time.' },
  { q: 'Do you provide support after launch?', a: 'Yes. We provide post-launch support, bug fixes, improvements, and guidance to ensure your system continues running smoothly as your business grows.' },
  { q: 'Will my solution be custom-built or template-based?', a: "Every solution is custom-built around your workflows and business requirements. We don't force your business into generic templates or one-size-fits-all systems." },
  { q: 'Why choose WebTurner AI instead of a traditional agency?', a: "Most agencies focus on building websites. We focus on solving operational problems. Whether it's a website, dashboard, client portal, or automation system, our goal is to help your business save time, improve visibility, and scale efficiently." },
]

/* ------------------------------------------------------------------ */
/*  Projects pages                                                     */
/* ------------------------------------------------------------------ */
export const PROJECT_CATEGORIES = [
  { slug: 'mobile-apps', label: 'Mobile Apps' },
  { slug: 'web-apps', label: 'Web Apps' },
  { slug: 'websites', label: 'Websites' },
  { slug: 'branding', label: 'Branding' },
  { slug: 'app-store-screenshots', label: 'App Store Screenshots' },
]

/* Websites */
export const WORK_WEBSITES = [
  { src: 'assets/work/websites/project1/2360.avif', alt: 'Website project 1' },
  { src: 'assets/work/websites/project2/2324.avif', alt: 'Website project 2' },
  { src: 'assets/work/websites/project6/2360.avif', alt: 'Website project 6' },
  { src: 'assets/work/websites/project8/4096.avif', alt: 'Website project 8' },
  { src: 'assets/work/websites/project9/1100.avif', alt: 'Website project 9' },
  { src: 'assets/work/websites/project10/1770.avif', alt: 'Website project 10' },
  { src: 'assets/work/websites/project12/2360.avif', alt: 'Website project 12' },
  { src: 'assets/work/websites/project13/2360.avif', alt: 'Website project 13' },
  { src: 'assets/work/websites/project14/2360.avif', alt: 'Website project 14' },
  { src: 'assets/work/websites/project15/2360.avif', alt: 'Website project 15' },
  { src: 'assets/work/websites/project16/2360.avif', alt: 'Website project 16' },
  { src: 'assets/work/websites/project17/2360.avif', alt: 'Website project 17' },
  { src: 'assets/work/websites/project18/2360.avif', alt: 'Website project 18' },
  { src: 'assets/work/websites/project19/2360.avif', alt: 'Website project 19' },
  { src: 'assets/work/websites/project20/2360.avif', alt: 'Website project 20' },
  { src: 'assets/work/websites/project21/2360.avif', alt: 'Website project 21' },
  { src: 'assets/work/websites/project22/2360.avif', alt: 'Website project 22' },
  { src: 'assets/work/websites/project23/2360.avif', alt: 'Website project 23' },
  { src: 'assets/work/websites/project24/2360.avif', alt: 'Website project 24' },
  { src: 'assets/work/websites/project25/2360.avif', alt: 'Website project 25' },
  { src: 'assets/work/websites/project26/2360.avif', alt: 'Website project 26' },
  { src: 'assets/work/websites/project27/2360.avif', alt: 'Website project 27' },
  { src: 'assets/work/websites/project28/2360.avif', alt: 'Website project 28' },
  { src: 'assets/work/websites/project29/2360.avif', alt: 'Website project 29' },
]

export const WORK_MOBILE_APPS = Array.from({ length: 26 }, (_, i) => ({
  src: `assets/work/mobile-apps/project${i + 1}/1024.avif`,
  alt: `Mobile app project ${i + 1}`,
}))

export const WORK_WEB_APPS = Array.from({ length: 12 }, (_, i) => ({
  src: `assets/work/web-apps/project${i + 1}/1024.avif`,
  alt: `Web app project ${i + 1}`,
}))

export const WORK_BRANDING = Array.from({ length: 9 }, (_, i) => ({
  src: `assets/work/branding/project${i + 1}/3416.avif`,
  alt: `Branding project ${i + 1}`,
}))

export const APP_STORE_APPS = [
  { name: 'Halo AI: Photo & Video Editor App', tagline: 'AI Photos, Videos and Pranks', project: 1 },
  { name: 'ReminderOS', tagline: 'Smart Reminders App', project: 2 },
  { name: 'Sermon Scribe: Bible Notetaker', tagline: 'Record, Transcribe, Summarize', project: 3 },
  { name: 'Zulachat', tagline: 'The Future of Influencer Networking', project: 4 },
  { name: 'Mealy', tagline: 'AI Meal Planner', project: 6 },
]

/* ------------------------------------------------------------------ */
/*  Playground — scattered polaroid collage (from the original site)    */
/* ------------------------------------------------------------------ */
export const PLAYGROUND_ROWS = [
  [509, 606, 577, 577, 433],
  [350, 556, 514, 514, 649, 356],
  [374, 438, 437, 587, 603, 435],
  [674, 556, 388, 431, 519, 681],
  [613, 546, 470, 539, 504],
  [637, 453, 350, 613, 531],
]
export const PLAYGROUND_OFFSETS = [0, 320, 180, 450, 90, 280]
export const PLAYGROUND_IMG_W = 542
export const PLAYGROUND_GAP = 80
