import {
  MapPin,
  Lightbulb,
  Building,
  ScrollText,
  TrendingUp,
  ShieldCheck,
  Users,
  Landmark,
  Briefcase,
  Building2,
  HeartHandshake,
  FileText,
  Megaphone,
  Search,
  Newspaper,
  BookUser,
  LineChart,
  Scaling,
  Target,
  Activity,
  Gavel,
  Database,
  SearchCode,
  Presentation,
  DraftingCompass,
  DollarSign,
  Package,
  Code,
  Smartphone,
  Combine,
  Ticket,
  Palette,
  type LucideIcon,
} from 'lucide-react';

export type Service = {
  icon: string;
  title: string;
  description: string;
};

export const navLinks = [
  { name: 'Services', href: '/#services' },
  { name: 'Process', href: '/#process' },
  { name: 'Blog', href: '/blog' },
  { name: 'About', href: '/#about' },
  { name: 'Pricing', href: '/#pricing' },
];

export const heroSlides = [
  {
    id: "hero-1",
    headline: "Strategic Insight for Modern Business",
    description: "We blend operational expertise and compliance-driven execution to build, scale, and optimize your business.",
    imageHint: "modern office"
  },
  {
    id: "hero-2",
    headline: "Data-Driven Growth Strategies",
    description: "Unlock your potential with custom KPIs, analytics dashboards, and strategies engineered for sustainable success.",
    imageHint: "data visualization"
  },
  {
    id: "hero-3",
    headline: "Your Partner in Compliance and Operations",
    description: "From business setup to marketing compliance, we provide the framework for you to operate with confidence.",
    imageHint: "team working"
  },
  {
    id: "hero-4",
    headline: "Code the Future of Your Business",
    description: "Leverage our expertise in custom software and app development to build the tools you need to succeed.",
    imageHint: "code screen"
  },
  {
    id: "hero-5",
    headline: "Innovative Workplaces, Optimized Operations",
    description: "We design and implement modern office solutions that foster collaboration and boost productivity.",
    imageHint: "tech office"
  },
  {
    id: "hero-6",
    headline: "Chart Your Course to Success",
    description: "Our business intelligence solutions turn complex data into clear, actionable insights for growth.",
    imageHint: "business chart"
  },
  {
    id: "hero-7",
    headline: "Collaborate, Innovate, Dominate",
    description: "We facilitate dynamic team collaboration to solve complex problems and drive innovation.",
    imageHint: "team collaboration"
  },
  {
    id: "hero-8",
    headline: "The Architecture of Technology",
    description: "From clean code to robust infrastructure, we build the technical foundation for your digital ambitions.",
    imageHint: "programming code"
  },
  {
    id: "hero-9",
    headline: "Analytics That Drive Action",
    description: "Transform your data into a strategic asset with our advanced analytics and dashboarding services.",
    imageHint: "data analytics"
  },
  {
    id: "hero-10",
    headline: "Secure, Scalable Infrastructure",
    description: "Power your business with reliable and high-performance server and cloud infrastructure.",
    imageHint: "server room"
  },
  {
    id: "hero-11",
    headline: "From Whiteboard to Reality",
    description: "Our strategic planning sessions help you map out your vision and turn it into an executable plan.",
    imageHint: "strategy session"
  },
  {
    id: "hero-12",
    headline: "Navigating the Financial Landscape",
    description: "Gain a competitive edge with our expert financial analysis and market insights.",
    imageHint: "financial graph"
  },
  {
    id: "hero-13",
    headline: "Designed for Productivity",
    description: "Creating efficient and inspiring workspaces that empower your team to do their best work.",
    imageHint: "office workspace"
  }
];

export const services: Service[] = [
  {
    icon: 'MapPin',
    title: 'Location & Build-Out',
    description:
      'We support site selection, zoning strategy, and build-out planning to ensure your physical space meets regulatory requirements while supporting efficient operations.',
  },
  {
    icon: 'Lightbulb',
    title: 'Product Strategy & Vendor Sourcing',
    description:
      'We shape product strategy, pricing, and market positioning while sourcing vetted vendors and partners aligned with your quality standards, timelines, and financial goals.',
  },
  {
    icon: 'Building',
    title: 'Business Setup & Operations',
    description:
      'From entity formation to SOP development, we establish operational frameworks that promote consistency, scalability, and compliance from day one.',
  },
  {
    icon: 'ScrollText',
    title: 'Licensing & Compliance',
    description:
      'We guide licensing strategy and application support while building compliant marketing and branding systems that differentiate your business without regulatory risk.',
  },
   {
    icon: 'Gavel',
    title: 'Compliance & Paralegal Services',
    description: 'Integrated paralegal services provide a critical layer of support that goes far beyond administrative tasks, from corporate governance to contract management.',
  },
  {
    icon: 'TrendingUp',
    title: 'Turnaround & Growth',
    description:
      'For businesses facing challenges or preparing to scale, we identify gaps, stabilize operations, and implement growth strategies rooted in data and accountability.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Financial & Risk Management',
    description:
      'We assist with budgeting, forecasting, cash-flow planning, and risk mitigation to protect your business and support sustainable decision-making.',
  },
  {
    icon: 'Users',
    title: 'Staffing & Training',
    description:
      'We design organizational structures, hiring strategies, and training programs that build capable teams aligned with operational excellence and compliance standards.',
  },
  {
    icon: 'Landmark',
    title: 'Tax and Tax Preparations',
    description:
      'We provide essential advertising, marketing execution, and performance tracking to support visibility, engagement, and measurable growth, along with tax preparation.',
  },
  {
    icon: 'Package',
    title: 'Bundled Packages',
    description: 'We provide bundled packages to support your business at every stage.'
  }
];

export const processStages = [
  {
    title: '1. Discovery & Planning',
    subtitle: 'Analysis, Strategy, Foundations',
    description:
      'We begin by thoroughly analyzing your business, market, and objectives. This stage is about building a strong strategic foundation for everything that follows.',
  },
  {
    title: '2. Design & Development',
    subtitle: 'Crafting, Design, Development',
    description:
      'Leveraging insights from the discovery phase, we design and develop custom solutions, from operational frameworks and product strategies to branding and digital platforms.',
  },
  {
    title: '3. Implementation & Optimization',
    subtitle: 'Execution, Launch, Optimization',
    description:
      'We oversee the execution and launch of the strategies we’ve developed. Post-launch, we continuously monitor performance and optimize for growth and efficiency.',
  },
];

export const testimonials = [
  {
    id: 'testimonial-1',
    name: 'Alex Johnson',
    company: 'Innovate Inc.',
    quote:
      'Paysousa’s team transformed our operations. Their insights into product strategy and vendor sourcing were game-changers for our bottom line. Truly a partner in growth.',
    imageId: 'testimonial-1',
  },
  {
    id: 'testimonial-2',
    name: 'Samantha Lee',
    company: 'NextGen Solutions',
    quote:
      'The compliance and licensing process was daunting, but Paysousa navigated it with incredible expertise and speed. Their turnaround time is unmatched. Highly recommend!',
    imageId: 'testimonial-2',
  },
  {
    id: 'testimonial-3',
    name: 'Michael Chen',
    company: 'Growth Ventures',
    quote:
      'We were facing significant operational challenges. The turnaround strategy developed by Paysousa not only stabilized our business but set us on a path to unprecedented growth.',
    imageId: 'testimonial-3',
  },
];

export const blaqueMasque = {
  title: 'The "Blaque Masque" Methodology',
  description:
    "At the heart of Paysousa is our proprietary 'Blaque Masque' methodology. It's an integrated approach that combines 'black mapping'—a deep, investigative analysis of market and operational landscapes—with proven theoretical frameworks and data-driven engineering principles. This allows us to uncover hidden opportunities, anticipate challenges, and architect robust strategies that are both innovative and practical. We don't just solve problems; we engineer sustainable success.",
};

export const paralegalServices = [
  {
    icon: Briefcase,
    title: 'Business Law',
    description: 'Support for entity formation, corporate governance, and day-to-day business legal needs.',
  },
  {
    icon: Building2,
    title: 'Corporate Law',
    description: 'Assistance with mergers, acquisitions, and ensuring corporate compliance at every level.',
  },
  {
    icon: HeartHandshake,
    title: 'Family Law',
    description: 'Providing discreet and professional paralegal support for family law matters.',
  },
  {
    icon: FileText,
    title: 'Contracts',
    description: 'Drafting, reviewing, and managing contracts to protect your business interests.',
  },
];

export const marketingServices = [
    {
        icon: Megaphone,
        title: "Advertising Campaigns",
        description: "End-to-end management of paid advertising campaigns to drive targeted traffic and conversions."
    },
    {
        icon: Search,
        title: "SEO Strategy & Execution",
        description: "Implementing on-page, off-page, and technical SEO to improve organic search rankings and visibility."
    },
    {
        icon: Newspaper,
        title: "Social Media Management",
        description: "Content creation, scheduling, and community management for platforms like Sprout Social."
    },
    {
        icon: BookUser,
        title: "Content Marketing",
        description: "Paralegal-supported content creation (blogs, whitepapers) ensuring compliance and accuracy."
    }
]

export const marketingAndAnalysis = [
      {
        icon: LineChart,
        title: "Market Analysis",
        description: "In-depth market research, competitive analysis, and trend forecasting to inform strategy.",
      },
      {
        icon: Scaling,
        title: "Business Forecasting",
        description: "Utilizing data models to project future sales, revenue, and market trends for proactive planning.",
      },
      {
        icon: Target,
        title: "Audience Segmentation",
        description: "Defining your target audience through demographic, psychographic, and behavioral analysis.",
      },
      {
        icon: Activity,
        title: "Performance Analytics",
        description: "Tracking campaign performance with tools like GA4, monitoring KPIs, and preparing monthly reports."
      },
    ];

export const legalResearchServices = [
    {
        icon: Gavel,
        title: "Case Law Research",
        description: "In-depth research of legal precedents and case law to support litigation and strategic legal arguments."
    },
    {
        icon: Database,
        title: "Oppositional Research",
        description: "Ethical and thorough investigation into opposing parties, including litigation history and business practices."
    },
    {
        icon: SearchCode,
        title: "Statutory & Regulatory Research",
        description: "Comprehensive analysis of statutes, regulations, and administrative codes at all levels of government."
    },
    {
        icon: Presentation,
        title: "Legal Investigations",
        description: "Conducting factual investigations, witness interviews, and evidence gathering for civil and corporate cases."
    }
];

export const businessAndLegalConsulting = [
  {
      icon: DraftingCompass,
      title: "Business Planning",
      description: "Developing comprehensive business plans that integrate market analysis, financial projections, and operational strategy."
  },
  {
      icon: Landmark,
      title: "Legal Compliance Strategy",
      description: "Advising on regulatory compliance, risk management, and corporate governance to ensure legal soundness."
  },
  {
      icon: DollarSign,
      title: "Financial Modeling",
      description: "Creating detailed financial models for fundraising, budgeting, and strategic planning initiatives."
  },
  {
      icon: ShieldCheck,
      title: "Risk Assessment",
      description: "Identifying and mitigating legal and operational risks to protect your business's assets and reputation."
  }
];

export const pricingTiers = [
    { 
        service: 'Location & Build-Out Consulting', 
        price: 'Starts at $5,000',
        icon: MapPin,
        description: 'We support site selection, zoning strategy, and build-out planning to ensure your physical space meets regulatory requirements while supporting efficient operations.'
    },
    { 
        service: 'Product Strategy & Vendor Sourcing', 
        price: 'Starts at $4,500',
        icon: Lightbulb,
        description: 'We shape product strategy, pricing, and market positioning while sourcing vetted vendors and partners aligned with your quality standards, timelines, and financial goals.'
    },
    { 
        service: 'Business Setup & Operations', 
        price: 'Starts at $6,000',
        icon: Building,
        description: 'From entity formation to SOP development, we establish operational frameworks that promote consistency, scalability, and compliance from day one.'
    },
    { 
        service: 'Licensing, Marketing & Branding', 
        price: 'Starts at $7,000',
        icon: ScrollText,
        description: 'We guide licensing strategy and application support while building compliant marketing and branding systems that differentiate your business without regulatory risk.'
    },
    { 
        service: 'Compliance & Paralegal Services', 
        price: 'Retainers from $1,500/mo',
        icon: Gavel,
        description: 'Integrated paralegal services provide a critical layer of support that goes far beyond administrative tasks, from corporate governance to contract management.'
    },
    { 
        service: 'Turnaround & Growth Consulting', 
        price: 'Custom Quote',
        icon: TrendingUp,
        description: 'For businesses facing challenges or preparing to scale, we identify gaps, stabilize operations, and implement growth strategies rooted in data and accountability.'
    },
    { 
        service: 'Financial, Risk Management & Tax', 
        price: 'Starts at $5,500',
        icon: ShieldCheck,
        description: 'We assist with budgeting, forecasting, cash-flow planning, and risk mitigation to protect your business and support sustainable decision-making.'
    },
    { 
        service: 'Staffing & Training', 
        price: 'Starts at $4,000',
        icon: Users,
        description: 'We design organizational structures, hiring strategies, and training programs that build capable teams aligned with operational excellence and compliance standards.'
    },
    { 
        service: 'Marketing, Advertising & Performance Analytics', 
        price: 'Retainers from $2,500/mo',
        icon: LineChart,
        description: 'We provide essential advertising, marketing execution, and performance tracking to support visibility, engagement, and measurable growth.'
    },
    { 
        service: 'Bundled Packages', 
        price: 'Discounted Rates Available',
        icon: Package,
        description: 'Integrate multiple consulting services into a cohesive strategy to create synergistic effects, drive efficiency, and deliver a greater return on investment.'
    },
];

export const whiteLabelServices = [
  {
    icon: Megaphone,
    title: 'Marketing',
    description: 'A comprehensive suite of marketing services including SEO, content marketing, advertising campaigns, and social media management, all under your brand.'
  },
  {
    icon: Palette,
    title: 'Front End Web Design',
    description: 'Stunning, responsive, and user-friendly website designs crafted by our expert team, delivered as a white-label service for your clients.'
  },
  {
    icon: Code,
    title: 'Backend Web Design',
    description: 'Robust and scalable backend solutions, including database management, server-side logic, and API development, fully brandable for your agency.'
  },
  {
    icon: Smartphone,
    title: 'Front and Back App Design',
    description: 'Complete mobile app design and development for iOS and Android, from UI/UX to backend infrastructure, ready to be deployed under your company’s name.'
  },
  {
    icon: Combine,
    title: 'Integration',
    description: 'Seamless integration of third-party services, APIs, and platforms into your clients\' existing systems, handled discreetly by our expert team.'
  },
  {
    icon: Ticket,
    title: 'Loyalty/Discount Engineering',
    description: 'Design and implementation of sophisticated loyalty programs, discount systems, and customer retention strategies that you can offer as your own.'
  }
];

export const accessibility = {
    title: "Accessibility Statement",
    content: "Paysousa is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards. The Web Content Accessibility Guidelines (WCAG) defines requirements for designers and developers to improve accessibility for people with disabilities. We are working towards conforming to WCAG 2.1 level AA. While we strive to adhere to the accepted guidelines and standards for accessibility and usability, it is not always possible to do so in all areas of the website. We are aware that some third-party content may not be fully compliant. For any assistance or to report an issue, please contact us at info@paysousa.com."
}
