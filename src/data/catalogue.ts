export type CurrencyCode = 'INR' | 'USD';

export type CatalogueCategory =
  | 'websites'
  | 'branding'
  | 'packages'
  | 'addons'
  | 'monthly';

export type FilterTab =
  | 'all'
  | 'websites'
  | 'marketing'
  | 'social'
  | 'branding'
  | 'seo'
  | 'portfolio'
  | 'packages'
  | 'addons'
  | 'monthly'
  | 'international';

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  description: string;
  url: string;
  isConcept: boolean;
  label: string;
  screenshotUrl?: string;
  plateNote?: string;
  plateTheme: 'emerald' | 'ivory' | 'charcoal' | 'parchment';
  monogram: string;
}

export interface CatalogueItem {
  id: string;
  name: string;
  category: CatalogueCategory;
  priceINR: number;
  priceUSD?: number;
  isStartingPrice?: boolean;
  billingCycle: 'one-time' | 'monthly';
  allowQuantity?: boolean;
  delivery?: string;
  revisions?: string;
  summary: string;
  features: string[];
  featured?: boolean;
  /** Optional subtitle shown for combined packages or scope note */
  note?: string;
}

export interface InternationalRateRow {
  service: string;
  priceUSD: number;
  linkedItemId?: string;
}

export interface TermSection {
  id: string;
  index: string;
  title: string;
  points: string[];
}

export const BRAND_ASSETS = {
  horizontalLockup:
    '/assets/aistudio/file_00000000ef00820b9a7a666afd518189_8d2e155b.png',
  monogramIcon:
    '/assets/aistudio/file_000000000c6482128f9e6c634364ef64_651ea8ff.png',
  fullEmblem:
    '/assets/aistudio/file_000000002d98820bae43c8f6a8075ee4_e4f03d63.png',
} as const;

export const STUDIO_MEDIA = {
  founderPortrait:
    '/assets/aistudio/file_00000000986481fa8ed9b736b4ae51c0_b8fd72a5.png',
  monogramGif: '/assets/aistudio/1798887262095_d0692c39.gif',
  webShowcaseVideo:
    '/assets/aistudio/gemini_generated_video_fae12835_9cdd996e.mp4',
  webShowcasePoster: '/assets/posters/web-showcase-poster.jpg',
  marketingDashboardVideo:
    '/assets/aistudio/gemini_generated_video_390eb1c5_62910a54.mp4',
  marketingDashboardPoster: '/assets/posters/marketing-dashboard-poster.jpg',
} as const;

export const STUDIO_INFO = {
  name: 'Digital Growth Studio',
  monogram: 'DGS',
  tagline: 'Your Vision. Our Digital Expertise.',
  subtitle: 'Professional Digital Solutions. Transparent Pricing.',
  promise: 'Professional design. Transparent pricing. Practical digital solutions.',
  founder: {
    name: 'Nisha Kahar',
    role: 'Founder | Web Designer & Digital Marketer',
    bio: 'An emerging digital professional building practical digital experiences and helping businesses establish a stronger online presence.',
  },
  location: 'Gadarwara, Madhya Pradesh, India',
  email: 'nishakahar490@gmail.com',
  phoneDisplay: '+91 84352 27285',
  phoneHref: 'tel:+918435227285',
  whatsappDisplay: '+91 81094 32207',
  whatsappDigits: '918109432207',
  whatsappUrl: 'https://wa.me/918109432207',
  linkedinUrl: 'https://www.linkedin.com/in/nisha-kahar-3910a12b0/',
  audiences: [
    'Small Businesses',
    'Startups',
    'Boutiques',
    'Restaurants',
    'Salons',
    'Independent Professionals',
  ],
  approach: [
    {
      step: '01',
      title: 'Understand the Business',
      description:
        'We listen closely to your goals, customers, and local or international market before proposing a scope.',
    },
    {
      step: '02',
      title: 'Create the Right Solution',
      description:
        'Clean design, responsive development, and consistent branding tailored to practical business outcomes.',
    },
    {
      step: '03',
      title: 'Deliver Within Agreed Scope',
      description:
        'Every project carries a written quotation, clear milestones, defined revision rounds, and 15-day post-launch bug-fix support.',
    },
  ],
} as const;

export const CATALOGUE_ITEMS: CatalogueItem[] = [
  // 1. Website Design & Development
  {
    id: 'web-landing-page',
    name: 'Landing Page',
    category: 'websites',
    priceINR: 6999,
    priceUSD: 149,
    billingCycle: 'one-time',
    delivery: '5–7 working days',
    revisions: 'Two revision rounds',
    summary: 'A focused single-page website built to introduce your business and convert enquiries.',
    features: [
      'One custom-designed responsive page',
      'Business introduction and service information',
      'Contact and WhatsApp buttons',
      'Basic on-page SEO',
      'Two revision rounds',
      'Estimated delivery: 5–7 working days',
    ],
  },
  {
    id: 'web-business-website',
    name: 'Business Website',
    category: 'websites',
    priceINR: 12999,
    priceUSD: 349,
    billingCycle: 'one-time',
    delivery: '10–15 working days',
    revisions: 'Two revision rounds',
    featured: true,
    summary: 'A complete multi-page website giving your business credibility across every device.',
    features: [
      'Up to five pages',
      'Custom design and development',
      'Mobile, tablet and desktop responsiveness',
      'Contact form and WhatsApp integration',
      'Basic on-page SEO',
      'Two revision rounds',
      'Estimated delivery: 10–15 working days',
    ],
  },
  {
    id: 'web-growth-website',
    name: 'Business Growth Website',
    category: 'websites',
    priceINR: 22999,
    priceUSD: 599,
    billingCycle: 'one-time',
    delivery: '15–25 working days',
    revisions: 'Three revision rounds',
    summary: 'An expanded digital presence with catalogue or blog capability and analytics setup.',
    features: [
      'Up to ten pages',
      'Custom layouts and website sections',
      'Basic blog or catalogue setup',
      'Contact and enquiry integration',
      'Basic SEO and analytics setup',
      'Three revision rounds',
      'Estimated delivery: 15–25 working days',
    ],
  },

  // 2. Branding & Identity Design
  {
    id: 'brand-logo-design',
    name: 'Logo Design',
    category: 'branding',
    priceINR: 2499,
    priceUSD: 79,
    billingCycle: 'one-time',
    summary: 'Original custom logo mark tailored to your brand personality and industry.',
    features: ['Primary custom logo design', 'Delivered in standard digital formats'],
  },
  {
    id: 'brand-logo-refinement',
    name: 'Logo Refinement',
    category: 'branding',
    priceINR: 1499,
    billingCycle: 'one-time',
    summary: 'Sharpen, balance, and modernize an existing logo without losing recognition.',
    features: ['Clean vector/digital refinement', 'Improved spacing and legibility'],
  },
  {
    id: 'brand-basic-identity',
    name: 'Basic Brand Identity',
    category: 'branding',
    priceINR: 5999,
    priceUSD: 149,
    billingCycle: 'one-time',
    summary: 'Foundational visual identity system covering logo, palette, and typography.',
    features: ['Logo system and colour palette', 'Coordinated typography direction'],
  },
  {
    id: 'brand-complete-identity',
    name: 'Complete Brand Identity',
    category: 'branding',
    priceINR: 9999,
    priceUSD: 249,
    billingCycle: 'one-time',
    featured: true,
    summary: 'Comprehensive visual identity built for consistent presence online and offline.',
    features: ['Complete logo variations & identity kit', 'Structured colour & typography system'],
  },
  {
    id: 'brand-guidelines',
    name: 'Brand Guidelines Document',
    category: 'branding',
    priceINR: 2499,
    billingCycle: 'one-time',
    summary: 'A practical reference guide so every team member applies your brand consistently.',
    features: ['Logo usage and spacing rules', 'Colour and font reference document'],
  },

  // 3. Website + Branding Packages
  {
    id: 'pkg-essentials',
    name: 'Brand & Website Essentials',
    category: 'packages',
    priceINR: 17999,
    priceUSD: 499,
    billingCycle: 'one-time',
    revisions: 'Two revision rounds',
    summary: 'Essential brand identity paired with a responsive five-page business website.',
    features: [
      'Basic brand identity',
      'Up to five-page website',
      'Responsive development',
      'WhatsApp and contact integration',
      'Basic SEO',
      'Two revision rounds',
    ],
  },
  {
    id: 'pkg-complete-identity',
    name: 'Complete Business Identity',
    category: 'packages',
    priceINR: 22999,
    billingCycle: 'one-time',
    revisions: 'Two revision rounds',
    featured: true,
    summary: 'Full brand system, guidelines document, and custom five-page website built together.',
    features: [
      'Complete brand identity',
      'Up to five-page custom website',
      'Brand guidelines',
      'Basic SEO and analytics',
      'Contact and enquiry integration',
      'Two revision rounds',
    ],
  },
  {
    id: 'pkg-digital-launch',
    name: 'Digital Brand Launch',
    category: 'packages',
    priceINR: 32999,
    billingCycle: 'one-time',
    revisions: 'Three revision rounds',
    summary: 'Complete ten-page digital launch with catalogue or blog and social media templates.',
    features: [
      'Complete brand identity',
      'Up to ten-page website',
      'Basic catalogue or blog setup',
      'Basic SEO and analytics',
      'Five social media post templates',
      'Three revision rounds',
    ],
  },

  // 4. Additional Services
  {
    id: 'addon-extra-page',
    name: 'Additional website page',
    category: 'addons',
    priceINR: 1500,
    isStartingPrice: true,
    billingCycle: 'one-time',
    allowQuantity: true,
    summary: 'Expand an existing or new website package with extra designed pages.',
    features: ['Custom layout matching your site system', 'Responsive mobile, tablet & desktop build'],
  },
  {
    id: 'addon-social-post',
    name: 'Social media post design',
    category: 'addons',
    priceINR: 299,
    isStartingPrice: true,
    billingCycle: 'one-time',
    allowQuantity: true,
    summary: 'On-brand promotional or informational post creative ready to publish.',
    features: ['Tailored to your brand colours & fonts', 'Formatted for social channels'],
  },
  {
    id: 'addon-basic-seo',
    name: 'Basic SEO setup',
    category: 'addons',
    priceINR: 1999,
    isStartingPrice: true,
    billingCycle: 'one-time',
    summary: 'Foundational on-page search setup including meta tags and page structure.',
    features: ['Title & meta description optimization', 'Clean heading and indexing structure'],
  },
  {
    id: 'addon-website-redesign',
    name: 'Website redesign',
    category: 'addons',
    priceINR: 3999,
    isStartingPrice: true,
    billingCycle: 'one-time',
    summary: 'Refresh layout, hierarchy, and visual polish on an existing site.',
    features: ['Modern visual & layout refresh', 'Custom requirements quoted individually'],
  },
  {
    id: 'addon-logo-refinement',
    name: 'Logo refinement',
    category: 'addons',
    priceINR: 1499,
    isStartingPrice: true,
    billingCycle: 'one-time',
    summary: 'Targeted typographic, balance, and clarity refinements for an existing mark.',
    features: ['Refined proportions and polish', 'Clean export-ready files'],
  },

  // 5. Monthly Support
  {
    id: 'monthly-website-care',
    name: 'Website Care',
    category: 'monthly',
    priceINR: 999,
    isStartingPrice: true,
    billingCycle: 'monthly',
    summary: 'Reliable upkeep to keep your published website current and functioning smoothly.',
    features: [
      'Basic website checks',
      'Limited content updates',
      'Maintenance support within agreed scope',
    ],
  },
  {
    id: 'monthly-digital-presence',
    name: 'Digital Presence Support',
    category: 'monthly',
    priceINR: 3999,
    isStartingPrice: true,
    billingCycle: 'monthly',
    featured: true,
    summary: 'Ongoing monthly content planning, social creatives, and website care together.',
    features: [
      'Monthly content calendar',
      'Agreed social media designs',
      'Basic website updates',
      'Monthly activity report',
    ],
  },
];

export const INTERNATIONAL_RATES: InternationalRateRow[] = [
  { service: 'Landing page', priceUSD: 149, linkedItemId: 'web-landing-page' },
  { service: 'Up to five-page website', priceUSD: 349, linkedItemId: 'web-business-website' },
  { service: 'Up to ten-page website', priceUSD: 599, linkedItemId: 'web-growth-website' },
  { service: 'Logo design', priceUSD: 79, linkedItemId: 'brand-logo-design' },
  { service: 'Basic brand identity', priceUSD: 149, linkedItemId: 'brand-basic-identity' },
  { service: 'Complete brand identity', priceUSD: 249, linkedItemId: 'brand-complete-identity' },
  {
    service: 'Website + basic brand identity',
    priceUSD: 499,
    linkedItemId: 'pkg-essentials',
  },
];

export const PAYMENT_MILESTONES = [
  {
    percent: 50,
    label: 'Advance',
    description: 'Before commencement',
  },
  {
    percent: 30,
    label: 'Milestone',
    description: 'At the agreed milestone',
  },
  {
    percent: 20,
    label: 'Final Handover',
    description: 'Before final handover',
  },
] as const;

export const TERMS_AND_CONDITIONS: TermSection[] = [
  {
    id: 'scope-quotations',
    index: '01',
    title: 'Scope and quotations',
    points: [
      'Prices are in INR.',
      'Every project receives a written quotation.',
      'Custom requirements are quoted separately.',
      'Applicable taxes are additional where required.',
    ],
  },
  {
    id: 'payments',
    index: '02',
    title: 'Payments',
    points: [
      '50% advance before commencement.',
      '30% at the agreed milestone.',
      '20% before final handover.',
    ],
  },
  {
    id: 'revisions',
    index: '03',
    title: 'Revisions',
    points: [
      'Revision rounds are limited to the package allowance.',
      'Feedback should be provided as one consolidated list.',
      'New features and major scope changes incur additional charges.',
    ],
  },
  {
    id: 'client-responsibilities',
    index: '04',
    title: 'Client responsibilities',
    points: [
      'Supply accurate content and authorised images.',
      'Review designs and provide feedback on time.',
      'Purchase or approve third-party services where required.',
    ],
  },
  {
    id: 'exclusions',
    index: '05',
    title: 'Exclusions',
    points: [
      'Domain, hosting, paid plugins, subscriptions, advertising budgets, professional photography and advanced integrations are excluded unless specifically included in the quotation.',
    ],
  },
  {
    id: 'delivery-support',
    index: '06',
    title: 'Delivery and support',
    points: [
      'Timelines begin after payment and receipt of required materials.',
      'A 15-day post-launch bug-fix period is included for issues related to the delivered work.',
      'New features, content changes and ongoing maintenance are not included in that period.',
    ],
  },
  {
    id: 'ownership',
    index: '07',
    title: 'Ownership',
    points: [
      'Agreed final deliverables and applicable usage rights transfer after full payment.',
      'Third-party assets and software remain subject to their licences.',
    ],
  },
];

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: 'aara-atelier',
    index: '01',
    name: 'Aara Atelier',
    category: 'Fashion Boutique Website Concept',
    description:
      'An elegant fashion boutique website concept showcasing collections, product presentation and brand identity.',
    url: 'https://aara-atelier.n30419180.workers.dev/',
    isConcept: true,
    label: 'Concept Project',
    screenshotUrl: '/assets/projects/aara-atelier.png',
    plateNote: 'Concept project by Digital Growth Studio',
    plateTheme: 'emerald',
    monogram: 'AA',
  },
  {
    id: 'the-courtyard-kitchen',
    index: '02',
    name: 'The Courtyard Kitchen',
    category: 'Restaurant Website Concept',
    description:
      'A contemporary restaurant website concept featuring menu presentation, restaurant information and customer enquiries.',
    url: 'https://courtyard-kitchen.n30419180.workers.dev/',
    isConcept: true,
    label: 'Concept Project',
    screenshotUrl: '/assets/projects/courtyard-kitchen.png',
    plateNote: 'Concept project by Digital Growth Studio',
    plateTheme: 'charcoal',
    monogram: 'CK',
  },
  {
    id: 'glow-and-grace',
    index: '03',
    name: 'Glow & Grace Beauty Studio',
    category: 'Beauty & Salon Website Concept',
    description:
      'A beauty studio website concept showcasing salon services, pricing information and appointment enquiries.',
    url: 'https://glow-grace-beauty-studio.n30419180.workers.dev/',
    isConcept: true,
    label: 'Concept Project',
    screenshotUrl: '/assets/projects/glow-grace.png',
    plateNote: 'Concept project by Digital Growth Studio',
    plateTheme: 'ivory',
    monogram: 'GG',
  },
  {
    id: 'nisha-personal-portfolio',
    index: '04',
    name: "Nisha's Personal Portfolio",
    category: "Founder's Personal Portfolio",
    description:
      'The personal portfolio of founder Nisha Kahar showcasing web design projects, creative capabilities and digital marketing interests.',
    url: 'https://nisha-personal-portfolio.n30419180.workers.dev/',
    isConcept: false,
    label: "Founder's Portfolio",
    screenshotUrl: '/assets/projects/nisha-portfolio.png',
    plateNote: "Founder's personal portfolio",
    plateTheme: 'parchment',
    monogram: 'NK',
  },
];

export const BUSINESS_TYPES = [
  'Small Business',
  'Startup',
  'Boutique / Retail',
  'Restaurant / Café',
  'Salon / Wellness',
  'Independent Professional',
  'International Client',
  'Other',
] as const;
