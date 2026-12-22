export interface ProjectItem {
  slug: string;
  client: string;
  title: string;
  categories: string;
  year: string;
  image: string;
  alt: string;
  layout: 'wide' | 'narrow' | 'full';
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  result: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  caption: string;
  description: string;
  longDescription: string;
  tags: string[];
  price: string;
  image: string;
  alt: string;
  deliverables: string[];
  timeline: string;
  idealFor: string;
  ctaLabel: string;
}

export interface ProcessStep {
  id: number;
  title: string;
  body: string;
  duration: string;
  colors: string[];
  accentSpot: string;
  variant: 'orb' | 'waves' | 'diagonal' | 'grid' | 'rays';
}

export interface TestimonialItem {
  id: number;
  heading: string;
  quote: string;
  name: string;
  role: string;
  image: string;
}

export interface RecognitionItem {
  project: string;
  recognition: string;
  category: string;
  year: string;
  slug?: string;
}

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export interface BlogItem {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
}

export const NAV_LINKS = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Studio', to: '/studio' },
  { label: 'Blogs', to: '/blogs' },
];

export const MARQUEE_BRANDS: { name: string }[] = [
  { name: 'halden' },
  { name: 'NORRA/LABS' },
  { name: 'Pulse' },
  { name: 'ORBIT RECORDS' },
  { name: 'ember' },
  { name: 'FIELDNOTE' },
  { name: 'Kiln&Co' },
  { name: 'VELA' },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'ember-a-brand-that-glows',
    client: 'Ember Energy',
    title: 'Ember - A brand that glows',
    categories: 'Identity, Motion',
    year: '2026',
    image: '/images/YzHMRPeTPF888EdRDBsmrm5WfI.png',
    alt: 'Ember - a brand that glows',
    layout: 'wide',
    summary:
      'A kinetic visual identity and motion system for a next-generation clean energy provider turning invisible grid power into something warm and human.',
    challenge:
      'Energy companies either hide behind cold industrial blues or lean on tired green-leaf clichés. Ember needed a brand that felt alive, warm, and unmistakably modern from its first Series A announcement.',
    approach:
      'We built the identity around thermal motion — light trails, long-exposure colour fields, and a disciplined monochrome typographic spine that lets energy pulse through every frame without sacrificing clarity.',
    deliverables: ['Brand Positioning', 'Visual Identity', 'Motion System', 'Launch Toolkit'],
    result:
      'Ember launched to 3.4× their inbound waitlist target and won an honourable mention in Type Review for the motion-led headline system.',
  },
  {
    slug: 'sit-down-revolution',
    client: 'Halden Furniture',
    title: 'Sit-down revolution',
    categories: 'Strategy, Packaging',
    year: '2026',
    image: '/images/9f01floGXlUaoAMH13xgrx94Zk.png',
    alt: 'Sit-down revolution',
    layout: 'narrow',
    summary:
      'Repositioning a Scandinavian-inspired furniture studio with tactile packaging, warm sunlit art direction, and a sharp direct-to-consumer launch story.',
    challenge:
      'Halden had extraordinary craft but looked indistinguishable from dozens of minimalist European furniture brands online. Their unboxing experience failed to reflect the care inside the crate.',
    approach:
      'We stripped away sterile white studio shots and introduced bold sunlit architectural backdrops, custom die-cut care packaging, and a calm, confident verbal tone.',
    deliverables: ['Brand Strategy', 'Art Direction', 'Packaging System', 'Brand Guidelines'],
    result:
      'Shortlisted at Design Annual 2026 and lifted direct-to-consumer average order value by 28% in the first quarter post-rebrand.',
  },
  {
    slug: 'analog-reissued',
    client: 'Orbit Records',
    title: 'Analog, reissued',
    categories: 'Identity, Product',
    year: '2025',
    image: '/images/rL8ynNHB8Gky168aERB2dw6vDw.png',
    alt: 'Analog, reissued',
    layout: 'narrow',
    summary:
      'An independent label relaunching classic records on vinyl, paired with hardware-inspired product language and tactile collector editions.',
    challenge:
      'Orbit wanted to appeal equally to obsessive crate-diggers and younger listeners buying their first physical album without leaning into tired retro nostalgia.',
    approach:
      'We designed a modular identity drawn from the geometry of the spinning disc, tactile speckled surfaces, and industrial monospace numbering across every sleeve, insert, and digital drop.',
    deliverables: ['Identity System', 'Product Packaging', 'Drop Microsite', 'Motion Stings'],
    result:
      'First three limited-edition pressings sold out in under four hours and earned a Motion Index feature.',
  },
  {
    slug: 'fluid-systems-for-fintech',
    client: 'Pulse Finance',
    title: 'Fluid systems for fintech',
    categories: 'Brand System, Web',
    year: '2025',
    image: '/images/D72AieMUE2d0OQ15rl4YleGb9E.jpg',
    alt: 'Fluid systems for fintech',
    layout: 'wide',
    summary:
      'A fintech built for freelancers needed to feel trustworthy without feeling like a bank. We delivered a fluid brand system and a transparent product website.',
    challenge:
      'Independent workers distrust bloated financial dashboards. Pulse needed a physical card, visual system, and marketing site that explained cashflow with warmth and zero jargon.',
    approach:
      'We paired translucent amber physical card design with razor-sharp grotesque typography and subtle interactive motion across every product explainer.',
    deliverables: ['Brand Strategy', 'Card & Visual System', 'Web Design & Build', 'CMS Architecture'],
    result:
      'Featured in Brand Journal as a 2025 case study and doubled organic sign-up conversion rate within six weeks of launch.',
  },
  {
    slug: 'chrome-character',
    client: 'Norra Labs',
    title: 'Chrome & character',
    categories: 'Art Direction, 3D, Web',
    year: '2025',
    image: '/images/yUhrSDrqgiqK9WbgJ4EVuBq3Mk.png',
    alt: 'Chrome & character',
    layout: 'full',
    summary:
      'A materials research lab wanted its work to look as advanced as it is. We art-directed a 3D world of chrome and refracted light, plus an editorial web flagship.',
    challenge:
      'Deep-tech materials research often gets trapped in dense PDFs. Norra Labs needed a flagship digital presence capable of winning enterprise R&D partners at first glance.',
    approach:
      'We collaborated closely with their scientists to craft prismatic 3D renders reflecting real molecular refraction properties, anchored by calm, high-contrast editorial typography.',
    deliverables: ['Art Direction', '3D Visual World', 'Identity Refresh', 'Interactive Website'],
    result:
      'Named Site of the Month by Web Review 2025 and drove a 4× increase in enterprise pilot inquiries.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'brand-strategy',
    number: '01',
    title: 'Brand Strategy',
    caption: '01 — Brand Strategy',
    description:
      'Positioning, naming direction and a brand platform your whole team can repeat in one breath.',
    longDescription:
      'Every strong mark starts with a clear point of view. We run workshops with your team, talk to your customers and audit the market honestly, then distil everything into one sharp direction you can own.',
    tags: ['Research', 'Positioning', 'Naming', 'Platform'],
    price: 'From $4,000',
    image: '/images/UxnGdEUG8AetSbSZnyFmrBpbA4.png',
    alt: 'Brand strategy packaging presentation',
    deliverables: [
      'Orientation workshops',
      'Customer and market research',
      'Positioning and brand idea',
      'Naming direction',
      'Messaging and tone of voice',
      'Brand platform document',
    ],
    timeline: '2–4 weeks',
    idealFor: 'New ventures, rebrands, mergers',
    ctaLabel: 'Start with strategy',
  },
  {
    id: 'visual-identity',
    number: '02',
    title: 'Visual Identity',
    caption: '02 — Visual Identity',
    description:
      'Logo, type, colour and image language, built as a living system your team can actually use.',
    longDescription:
      'We turn the strategy into a visual system that works everywhere, from a favicon to a billboard. Two bold routes, one chosen and pushed hard, then delivered as a toolkit rather than a PDF nobody opens.',
    tags: ['Logo', 'Typography', 'Colour', 'Guidelines', 'Toolkit'],
    price: 'From $6,500',
    image: '/images/dKdiMr5cvea84qY7CfEsn8LXt0o.png',
    alt: 'Visual identity packaging close-up',
    deliverables: [
      'Logo and mark system',
      'Typography and colour palette',
      'Art direction and imagery',
      'Iconography and graphic devices',
      'Brand guidelines',
      'Ready-to-use templates',
    ],
    timeline: '4–6 weeks',
    idealFor: 'Launches, repositioning, growing teams',
    ctaLabel: 'Book visual identity',
  },
  {
    id: 'web-design-dev',
    number: '03',
    title: 'Web Design & Dev',
    caption: '03 — Web Design & Dev',
    description:
      'Award-ready Framer sites with motion baked in, plus a tidy CMS your team edits after launch.',
    longDescription:
      'We design and build fast, accessible websites in Framer. Every page is made from reusable components and styles, so your team can publish updates confidently long after we hand over.',
    tags: ['UX', 'UI', 'Framer', 'CMS', 'SEO'],
    price: 'From $8,000',
    image: '/images/wp4bohpiYbPLHswhZv2Zu2wCI.webp',
    alt: 'Web design interface showcase',
    deliverables: [
      'UX strategy and sitemap',
      'Wireframes and UI design',
      'Framer build and interactions',
      'CMS setup and content structure',
      'SEO and performance basics',
      'Handover training',
    ],
    timeline: '4–8 weeks',
    idealFor: 'Launches, redesigns, campaign sites',
    ctaLabel: 'Plan your website',
  },
  {
    id: 'motion-systems',
    number: '04',
    title: 'Motion Systems',
    caption: '04 — Motion Systems',
    description:
      'Motion principles, launch films and social kits that make the brand feel alive on every screen.',
    longDescription:
      'Motion is often the first thing people notice. We define how your brand moves in plain rules, then build the films, templates and UI specs that keep every screen consistent.',
    tags: ['Motion Identity', 'Launch Film', 'Social Kit'],
    price: 'From $5,000',
    image: '/images/vh9j6NvicXH3gUxLGGMnUAgJEA.png',
    alt: 'Motion systems kinetic trails visual',
    deliverables: [
      'Motion principles',
      'Animated logo',
      'Launch film',
      'Social and ad templates',
      'UI motion specs',
      'After Effects and Framer file libraries',
    ],
    timeline: '3–6 weeks',
    idealFor: 'Product launches, campaigns, app brands',
    ctaLabel: 'Bring it to life',
  },
];

export const STUDIO_STATS = [
  { value: 12, suffix: '+', label: 'Years of practice' },
  { value: 140, suffix: '+', label: 'Brands launched' },
  { value: 86, suffix: '%', label: 'Return clients' },
];

export const FOUNDER_DATA = {
  name: 'Léa Marchetti',
  role: 'Founder & Creative Director',
  locationHeading: 'Based in Lisbon, Portugal',
  availability: 'Available for new work — Q1 2027',
  bio: "We're a senior team of strategists, designers and motion directors. No handoffs, no juniors hidden behind a pitch deck — the people you meet are the people who do the work.",
  image: '/images/kRNPBVSC0t5bEu7xwcPgNBTjnc.png',
  backNote: `Hi there,\n\nNice to meet you ♡\n\nI'm the founder of Kontra. We’re a brand design agency helping ambitious businesses build brands that stand out and mean something. We turn complex ideas into clear positioning, distinctive identities, and cohesive brand experiences.`,
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 1,
    title: '1. Discover',
    body: 'Workshops, interviews and an honest audit. We map the market and find the tension your brand can own.',
    duration: '1 — 2 weeks',
    colors: ['#e8431a', '#ff6a33', '#ffb089', '#ffeadc'],
    accentSpot: '#ff8a5c',
    variant: 'orb',
  },
  {
    id: 2,
    title: '2. Research & Strategy',
    body: 'Positioning, naming direction and a brand platform distilled into one idea the team can repeat.',
    duration: '2 — 3 weeks',
    colors: ['#ff4d1d', '#ff7a45', '#5a1206'],
    accentSpot: '#ff6a33',
    variant: 'waves',
  },
  {
    id: 3,
    title: '3. Design',
    body: 'Two bold routes, one chosen and pushed hard: logo, type, colour, motion and the system that binds them.',
    duration: '3 — 6 weeks',
    colors: ['#0b0b0b', '#5a1206', '#ff4d1d', '#1e0601'],
    accentSpot: '#ff4d1d',
    variant: 'diagonal',
  },
  {
    id: 4,
    title: '4. Build & Test',
    body: 'We craft the site and assets, then test everything on real screens, real shelves and real people.',
    duration: '6 — 7 weeks',
    colors: ['#f4efe8', '#ff4d1d', '#1e0601'],
    accentSpot: '#ff6e42',
    variant: 'grid',
  },
  {
    id: 5,
    title: '5. Launch & Support',
    body: 'Guidelines, toolkit and launch assets, plus support so the brand keeps growing after day one.',
    duration: '8 weeks +',
    colors: ['#0b0b0b', '#1e0601', '#5a1206', '#ff4d1d', '#ff7a45', '#ffc8a8'],
    accentSpot: '#ff9666',
    variant: 'rays',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    heading: 'Quiet confidence in every decision.',
    quote:
      'We arrived unsure of what we needed and left with a direction that felt obvious in hindsight. Nothing was rushed, and nothing was wasted.',
    name: 'Ines Albarran',
    role: 'Founder, Halden',
    image: '/images/WYoTdGehiK1yzz5sHcTNyfTFG2A.png',
  },
  {
    id: 2,
    heading: 'The craft shows in the small things.',
    quote:
      'Spacing, timing, the way a page settles as it loads — the details nobody asks for are the ones our visitors keep mentioning.',
    name: 'Tobias Wrenfield',
    role: 'Creative Director, Orbit Records',
    image: '/images/xVPss1WAkUEKs6FhZ2cDhPJrNvs.png',
  },
  {
    id: 3,
    heading: 'Clarity where we had only noise.',
    quote:
      'They took a tangle of half-formed ideas and shaped it into something our whole team could rally behind within a single week.',
    name: 'Nadia Okonkwo-Reyes',
    role: 'CEO, Pulse Finance',
    image: '/images/PLzew0TRV86JIRuPEmJBUrdYho.png',
  },
  {
    id: 4,
    heading: 'A launch we are still proud of.',
    quote:
      'Months later the result still feels fresh. It was a rare project where the plan, the people and the outcome all lined up.',
    name: 'Rafael Montclair',
    role: 'Marketing Lead, Ember Energy',
    image: '/images/faEZYHCP0C1oUbO5qWfr15dz4Xc.png',
  },
  {
    id: 5,
    heading: 'Patient, sharp and genuinely kind.',
    quote:
      'Feedback was welcomed rather than tolerated. Each round came back better than we asked for, and always right on time.',
    name: 'Yuki Halvorsen',
    role: 'Head of Brand, Norra Labs',
    image: '/images/WWopDckzIx0csUZJkok01p8P9BI.png',
  },
];

export const RECOGNITION: RecognitionItem[] = [
  {
    project: 'Halden rebrand',
    recognition: 'Design Annual - Shortlist',
    category: 'Identity',
    year: '2026',
    slug: 'sit-down-revolution',
  },
  {
    project: 'Orbit Records',
    recognition: 'Motion Index - Feature',
    category: 'Motion',
    year: '2025',
    slug: 'analog-reissued',
  },
  {
    project: 'Pulse Finance',
    recognition: 'Brand Journal - Case study',
    category: 'Brand system',
    year: '2025',
    slug: 'fluid-systems-for-fintech',
  },
  {
    project: 'Norra Labs',
    recognition: 'Web Review - Site of the month',
    category: 'Web',
    year: '2025',
    slug: 'chrome-character',
  },
  {
    project: 'Ember Energy',
    recognition: 'Type Review - Honourable mention',
    category: 'Typography',
    year: '2024',
    slug: 'ember-a-brand-that-glows',
  },
];

export const FAQS: FaqItem[] = [
  {
    number: '01',
    question: 'What services does Kontra provide?',
    answer:
      'Brand strategy, visual identity, web design and development in Framer, and motion systems. Hire us for one discipline or the full journey.',
  },
  {
    number: '02',
    question: 'How long does a brand identity take?',
    answer:
      'Most identity projects run six to eight weeks from kick-off to final toolkit. Strategy-only sprints take two to three weeks.',
  },
  {
    number: '03',
    question: 'What does a project cost?',
    answer:
      'Identity projects start from $6,500. After a short intro call we send a fixed quote with clear deliverables, so there are no surprise invoices.',
  },
  {
    number: '04',
    question: 'Do you work with early-stage startups?',
    answer:
      'Yes. Our lean Launch package for pre-seed and seed teams covers naming support, a core identity and launch assets.',
  },
  {
    number: '05',
    question: 'Can we edit the website ourselves?',
    answer:
      'Absolutely. We build in Framer with a tidy CMS, so your team can update pages, projects and articles without touching code.',
  },
];

export const BLOGS: BlogItem[] = [
  {
    slug: 'why-your-logo-is-the-least-interesting-part-of-your-brand',
    title: 'Why your logo is the least interesting part of your brand',
    category: 'Essay',
    date: 'Oct 2026',
    readTime: '3 min',
    image: '/images/ePuIceyuXYBa6VqKngiCQbbuXA.jpg',
    excerpt:
      'A logo is a signature, not a personality. The parts of a brand people actually remember live somewhere else.',
    content: [
      'When founders think about a rebrand, the first question is almost always about the mark. Should it be sharper? Simpler? Geometric?',
      'Yet ask someone to recall a brand they genuinely admire and they rarely sketch its logo first. They remember the warmth of a colour palette, the rhythm of a headline, the way a button settles under the cursor, and the unmistakable voice in every sentence.',
      'At our studio, we deliberately leave the logo until last. First we map the tension you own, build the typographic hierarchy, define the motion rules, and test the visual language across real product screens. Once the system speaks for itself, the signature becomes obvious.',
    ],
  },
  {
    slug: 'two-routes-one-winner-how-we-present-identity-concepts',
    title: 'Two routes, one winner: how we present identity concepts',
    category: 'Process',
    date: 'Sep 2026',
    readTime: '2 min',
    image: '/images/pdpxFZpxMLPEWPD9bIyR6ezm3A.jpg',
    excerpt:
      'Why we show clients exactly two directions, and what happens after they pick one.',
    content: [
      'Presenting five directions sounds generous, but it usually produces diluted decisions. Teams try to stitch the typography from route A onto the colour from route D.',
      'Two sharply differentiated, fully committed routes force an honest strategic conversation. Both solve the brief — one pushes familiarity, the other claims new territory.',
      'After the choice, we never compromise by averaging them together. We double down on the winner until every corner of the system carries the same conviction.',
    ],
  },
  {
    slug: 'brands-that-move-writing-motion-principles-your-team-will-use',
    title: 'Brands that move: writing motion principles your team will use',
    category: 'Motion',
    date: 'Aug 2026',
    readTime: '2 min',
    image: '/images/S3wVPqkXEyvxFE18J5LsRlYWMRY.jpg',
    excerpt:
      'Motion guidelines often sit unread in a PDF. Here is how we write rules teams actually follow.',
    content: [
      'Start with behaviour, not millisecond tables. Is your brand crisp like a mechanical camera shutter, or buoyant like warm air rising?',
      'When designers and engineers share a physical metaphor, every easing curve and stagger falls naturally into place — even on boring settings screens and error states.',
      'Always test motion rules on the least glamorous screens first. If it still feels refined on a table filter or FAQ drawer, it will sing on the hero.',
    ],
  },
  {
    slug: 'the-case-for-a-smaller-colour-palette',
    title: 'The case for a smaller colour palette',
    category: 'Design',
    date: 'Jul 2026',
    readTime: '2 min',
    image: '/images/YoXOoVe9VR1VDQsGsgNyszYFUA.jpg',
    excerpt:
      'Fewer colours make a stronger brand. A short case for doing more with less.',
    content: [
      'Scarcity creates meaning. When a brand uses twelve accent hues, nothing feels intentional and every call-to-action fights for the same oxygen.',
      'A tight neutral foundation paired with one disciplined signature accent turns every period, badge, and interactive highlight into an instant ownership cue.',
    ],
  },
  {
    slug: 'what-we-learned-shipping-140-brands',
    title: 'What we learned shipping 140 brands',
    category: 'Studio',
    date: 'Jun 2026',
    readTime: '2 min',
    image: '/images/CQie5qA3MSI5z3YjSNJweTS4.jpg',
    excerpt:
      'Notes from a decade of launches: what still surprises us and what we stopped doing.',
    content: [
      'Small senior teams ship dramatically better work than sprawling agency layers. When the people in the discovery workshop are the same people setting the kerning, nothing gets lost in translation.',
      'Launch day is never the finish line. The strongest identities earn trust through consistent restraint six months, two years, and ten product releases later.',
    ],
  },
  {
    slug: 'framer-for-brand-teams-a-practical-handover-guide',
    title: 'Framer for brand teams: a practical handover guide',
    category: 'Web',
    date: 'May 2026',
    readTime: '2 min',
    image: '/images/BERVc107zbek6HKRfH9TI3QEk.jpg',
    excerpt:
      'How we hand a Framer site over so the client’s team can edit it with confidence.',
    content: [
      'Build for editing from day one. Clean component props, clear CMS field descriptions, and real copy prevent brittle layouts after handover.',
      'We record short focused walkthroughs alongside a lightweight rulebook so marketing teams can ship campaign pages in minutes without breaking spacing or typography.',
    ],
  },
];

export const FOOTER_INDEX = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Studio', to: '/studio' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'Contact', to: '/contact' },
];

export const FOOTER_LEGAL = [
  { label: 'Privacy Policy', to: '/legal#privacy' },
  { label: 'Terms', to: '/legal#terms' },
  { label: 'Cookies', to: '/legal#cookies' },
];

export const FOOTER_SOCIALS = [
  { label: 'YouTube', href: 'https://www.youtube.com' },
  { label: 'Instagram', href: 'https://www.instagram.com' },
  { label: 'X', href: 'https://x.com' },
];
