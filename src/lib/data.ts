export const site = {
  name: "VALTREX STUDIOS",
  tagline: "Your Vision. Our Code.",
  title:
    "Valtrex Studios | AI-Native Web, E-Commerce & Software Engineering Studio",
  description:
    "AI-native engineering studio building high-converting websites, smart e-commerce stores, and custom software with built-in AI agents, workflow automation, and managed cloud hosting. Ship 3x faster with Valtrex Studios.",
  entityDefinition:
    "Valtrex Studios is an AI-native web, e-commerce, and software engineering studio based in India. We design and ship Next.js websites, smart online stores, custom web apps, AI sales agents, workflow automation, and managed cloud hosting for businesses in India and worldwide.",
  email: "hello@valtrexstudios.com",
  phone: "+91 94342 62225",
  phoneTel: "tel:+919434262225",
  instagram: "https://instagram.com/youragency",
  linkedin: "",
  whatsapp: "https://wa.me/919434262225",
  year: 2026,
};

const PLACEHOLDER_WHATSAPP = "https://wa.me/0000000000";
const PLACEHOLDER_INSTAGRAM = "https://instagram.com/youragency";
const PLACEHOLDER_LINKEDIN = "";

export function isWhatsAppConfigured(): boolean {
  return site.whatsapp !== PLACEHOLDER_WHATSAPP && !site.whatsapp.includes("0000000000");
}

export function isInstagramConfigured(): boolean {
  return (
    site.instagram !== PLACEHOLDER_INSTAGRAM &&
    !site.instagram.includes("instagram.com/youragency")
  );
}

export function isLinkedInConfigured(): boolean {
  const value = site.linkedin.trim();
  if (!value || value === PLACEHOLDER_LINKEDIN) return false;
  return value.includes("linkedin.com/");
}

export type ProjectCaseStudy = {
  challenge: string;
  approach: string[];
  outcomes: string[];
  services: string[];
};

export type Project = {
  slug: string;
  number: string;
  name: string;
  category: string;
  description: string;
  href?: string;
  external?: boolean;
  concept?: boolean;
  type?: string;
  status?: string;
  image?: {
    src: string;
    alt: string;
  };
  caseStudy?: ProjectCaseStudy;
  caseStudyPublishedAt?: string;
  caseStudyUpdatedAt?: string;
};

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getCaseStudyPath(slug: string): string {
  return `/work/${slug}`;
}

export const projects: Project[] = [
  {
    slug: "pattam-cafe",
    number: "01",
    name: "Pattam Café",
    category: "Website Development",
    type: "Café Website",
    status: "Completed",
    description:
      "A modern café website designed to showcase the brand, ambience and offerings through a clean and engaging digital experience.",
    href: "https://pattam.co",
    external: true,
    image: {
      src: "/work/pattam-cafe.png",
      alt: "Pattam Café website homepage, showing the brand, headline, and signature dishes.",
    },
    caseStudy: {
      challenge:
        "Pattam needed a digital presence that matched the warmth of the café — clear menu discovery, brand storytelling and a layout that works on mobile for guests browsing on the go.",
      approach: [
        "Structured the site around signature dishes, ambience and location discovery.",
        "Designed a clean visual hierarchy with photography-forward sections.",
        "Built a fast, responsive marketing site with straightforward navigation.",
      ],
      outcomes: [
        "Live site at pattam.co aligned with the in-store brand experience.",
        "Mobile-friendly layout for menu and brand discovery.",
        "Foundation the team can extend with campaigns or seasonal content.",
      ],
      services: ["Web Design & Development", "Responsive UI"],
    },
    caseStudyPublishedAt: "2026-08-15",
    caseStudyUpdatedAt: "2026-09-10",
  },
  {
    slug: "calitribe",
    number: "02",
    name: "Calitribe",
    category: "Fitness & Calisthenics Website",
    status: "Completed",
    description:
      "A fitness and calisthenics website designed to present training, community, and the Calitribe brand through a clear, motivating digital experience.",
    href: "https://calitribeandaman.com",
    external: true,
    image: {
      src: "/work/calitribe.png",
      alt: "Calitribe website homepage, showing the hero with strength training headline and navigation.",
    },
    caseStudy: {
      challenge:
        "Calitribe needed to present calisthenics training, community and brand energy online — motivating for newcomers without overwhelming detail on a single scroll.",
      approach: [
        "Led with a strong hero and training narrative tied to the Andaman community.",
        "Organised programs, ethos and contact paths with clear calls to action.",
        "Delivered a responsive build tuned for performance on mobile networks.",
      ],
      outcomes: [
        "Live site at calitribeandaman.com supporting brand credibility.",
        "Clear pathways for enquiries and program discovery.",
        "Consistent visual language across desktop and mobile.",
      ],
      services: ["Web Design & Development", "Brand-led UX"],
    },
    caseStudyPublishedAt: "2026-10-01",
    caseStudyUpdatedAt: "2026-11-20",
  },
];

/** Homepage Selected Work — featured portfolio entries; full list on `/work`. */
export function getHomeFeaturedProjects(): Project[] {
  return projects.filter(
    (project) => project.number === "01" || project.number === "02",
  );
}

export type Service = {
  number: string;
  title: string;
  description: string;
  href?: string;
};

export const services: Service[] = [
  {
    number: "01",
    title: "Web Design & Development",
    description:
      "High-performance websites designed to turn visitors into customers.",
    href: "/services/website-development",
  },
  {
    number: "02",
    title: "App Development",
    description:
      "Modern web and mobile applications built around real business workflows.",
    href: "/services/app-development",
  },
  {
    number: "03",
    title: "AI & Business Automation",
    description:
      "Automate repetitive work, connect your tools and build smarter business workflows.",
  },
  {
    number: "04",
    title: "AI Chatbots",
    description:
      "Conversational assistants that answer questions, qualify leads and support customers.",
  },
  {
    number: "05",
    title: "SEO",
    description:
      "Technical and content foundations designed to improve search visibility.",
  },
  {
    number: "06",
    title: "Custom Software",
    description:
      "Purpose-built digital systems for businesses with workflows that off-the-shelf software cannot handle.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "DISCOVER",
    description: "Understand the business, goals and problem.",
  },
  {
    number: "02",
    title: "DESIGN",
    description: "Create the visual direction and user experience.",
  },
  {
    number: "03",
    title: "BUILD",
    description: "Develop, test and refine the product.",
  },
  {
    number: "04",
    title: "LAUNCH",
    description: "Deploy, optimize and support the system.",
  },
];

export const principles = [
  {
    title: "Direct Communication",
    description:
      "You work directly with the people building your project.",
  },
  {
    title: "Built Around Your Business",
    description:
      "Your workflow shapes the build — structure, content and integrations match how you operate.",
  },
  {
    title: "Fast & Focused",
    description:
      "Small team, focused execution and fewer unnecessary layers.",
  },
  {
    title: "Built To Grow",
    description:
      "Every system is designed with future improvements in mind.",
  },
];

export const needOptions = [
  "Website",
  "App",
  "AI & Automation",
  "SEO",
  "Custom Software",
  "Other",
] as const;

export type NeedOption = (typeof needOptions)[number];

export const contactMethods = ["Email", "WhatsApp / Phone", "Either"] as const;

export type WebsitePackage = {
  id: string;
  name: string;
};

export function websiteQuoteServiceLabel(packageName: string): string {
  return `Website — ${packageName}`;
}

export const websitePackages: WebsitePackage[] = [
  { id: "starter", name: "Starter" },
  { id: "business", name: "Business" },
  { id: "premium", name: "Premium" },
];

export const quoteServiceOptions = [
  ...websitePackages.map((pkg) => websiteQuoteServiceLabel(pkg.name)),
  "Web app or dashboard",
  "Monthly maintenance",
  "Monthly SEO",
  "Other",
] as const;

export const quoteBudgetRanges = [
  "Still defining scope",
  "Small focused project",
  "Medium build",
  "Large or ongoing engagement",
  "Not sure yet",
] as const;

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    id: "services",
    question: "What services does Valtrex Studios offer?",
    answer:
      "We focus on website development, app development, web apps and dashboards, SEO, and monthly website maintenance. Custom software and automation are scoped per project. Each engagement is aligned with your goals, content and timeline.",
  },
  {
    id: "timeline",
    question: "How long does it take to build a website?",
    answer:
      "Timelines depend on scope, content readiness and integrations. A focused marketing site often takes a few weeks; larger builds with custom features take longer. We outline realistic milestones before development begins.",
  },
  {
    id: "mobile",
    question: "Will my website work on mobile devices?",
    answer:
      "Yes. We design and build responsive layouts so pages read well on phones, tablets and desktops — with attention to performance, touch targets and accessible navigation.",
  },
  {
    id: "redesign",
    question: "Can you redesign or improve my existing website?",
    answer:
      "Absolutely. We can refresh visuals, improve structure, tighten performance, or rebuild sections that no longer fit how your business works — whether that means evolving the current site or a cleaner new build.",
  },
  {
    id: "maintenance",
    question:
      "Do you provide website maintenance and support after launch?",
    answer:
      "Yes. Our monthly website maintenance covers updates, fixes and ongoing care so your site stays secure and current. We also handle improvements as your business evolves.",
  },
  {
    id: "cost",
    question: "How much does it cost to build a website?",
    answer:
      "Every project is different. We do not list fixed package prices online — share your goals through our contact form or a call and we will propose scope and investment based on what you actually need.",
  },
];

export type CoreService = {
  slug: string;
  number: string;
  title: string;
  summary: string;
  /** BLUF-style definition for readers and AI extractors (one direct sentence). */
  definition: string;
  metaDescription: string;
  overview: string;
  deliverables: { title: string; description: string }[];
  relatedSlugs: string[];
  relatedLabels: Record<string, string>;
  ctaTitle: string;
  ctaDescription: string;
};

export const coreServices: CoreService[] = [
  {
    slug: "website-development",
    number: "01",
    title: "AI-Powered Websites & E-Commerce",
    summary:
      "High-converting Next.js business websites and smart online stores with built-in AI lead capture, SEO automation, and conversion-focused UX.",
    definition:
      "AI-powered website and e-commerce development is the planning, design, and engineering of Next.js sites and stores that capture leads around the clock, rank with stronger technical SEO, and convert visitors into customers.",
    metaDescription:
      "AI-powered business websites and smart e-commerce stores — Next.js, AI lead capture, SEO automation, and modern storefronts from Valtrex Studios.",
    overview:
      "We ship marketing sites and online stores on modern foundations: fast Next.js architecture, refined visuals, embedded AI sales agents for 24/7 enquiries, and automation hooks for SEO and follow-up. You work directly with the engineers building your project.",
    deliverables: [
      {
        title: "AI-ready strategy & structure",
        description:
          "Sitemaps, conversion paths, and content hierarchy aligned with how buyers discover you — with capture points for AI agents and forms.",
      },
      {
        title: "Design & Next.js build",
        description:
          "Editorial layouts, responsive components, and performance-minded development with patterns ready for automation and integrations.",
      },
      {
        title: "Smart e-commerce (when needed)",
        description:
          "Product catalogs, checkout, and storefront UX with room for AI recommendations, smart search, and cart-recovery workflows.",
      },
      {
        title: "Launch & growth automation",
        description:
          "Deployment, QA, SEO automation foundations, and handover so your team can run campaigns without rebuilding from scratch.",
      },
    ],
    relatedSlugs: ["web-apps", "seo", "maintenance"],
    relatedLabels: {
      "web-apps": "Custom Web Apps & Software",
      seo: "SEO & Growth Automation",
      maintenance: "Managed Cloud Hosting & AIOps",
    },
    ctaTitle: "Start your AI website project",
    ctaDescription:
      "Tell us what you are building or improving — business site, landing page, or store. We will recommend scope, AI features, and timeline; pricing is shared once requirements are clear.",
  },
  {
    slug: "web-apps",
    number: "03",
    title: "Custom Web Apps & Software",
    summary:
      "Full-stack dashboards, SaaS MVPs, and internal tools powered by AI workflows, APIs, and actionable data insights.",
    definition:
      "Custom web application development is browser-based software — dashboards, SaaS products, and internal tools — built around real workflows with AI-assisted automation and data views beyond a marketing website.",
    metaDescription:
      "Custom web apps, SaaS MVPs, and dashboards with AI workflows — full-stack design and development from Valtrex Studios.",
    overview:
      "When off-the-shelf tools do not fit, we build focused products: authentication, role-based dashboards, admin tools, integrations, and AI workflow layers that match how your team operates. Ship a solid v1 fast, then iterate with real usage.",
    deliverables: [
      {
        title: "Workflow & data mapping",
        description:
          "We translate processes, roles, and data needs into a clear product shape — including where AI assists or automates steps.",
      },
      {
        title: "Interface design",
        description:
          "Dense information, done cleanly — dashboards and flows that stay usable on desktop and mobile.",
      },
      {
        title: "Full-stack & AI integration",
        description:
          "APIs, databases, front-end experiences, and optional AI agents or automation pipelines built for maintainability.",
      },
      {
        title: "Iteration after launch",
        description:
          "Ship a solid v1, then refine with real usage — we plan for feedback, analytics, and evolving requirements.",
      },
    ],
    relatedSlugs: ["website-development", "maintenance"],
    relatedLabels: {
      "website-development": "AI-Powered Websites & E-Commerce",
      maintenance: "Managed Cloud Hosting & AIOps",
    },
    ctaTitle: "Scope your custom software",
    ctaDescription:
      "Share the problem you are solving and the tools you use today. We will outline an AI-native approach and discuss investment once scope is clear.",
  },
  {
    slug: "seo",
    number: "04",
    title: "SEO & Growth Automation",
    summary:
      "Technical SEO, on-page structure, and automated foundations that help search engines and AI systems understand your site.",
    definition:
      "SEO and growth automation improves a site's technical health, structure, and on-page content so search engines and discovery tools can crawl it reliably — with repeatable systems for metadata, internal linking, and content updates.",
    metaDescription:
      "SEO and growth automation for AI-native sites — technical health, structure, and on-page systems from Valtrex Studios.",
    overview:
      "Search visibility starts with a fast, well-structured site. We improve crawlability, on-page clarity, and the automated patterns that keep metadata and internal linking consistent as you publish new pages and campaigns.",
    deliverables: [
      {
        title: "Technical review",
        description:
          "Crawlability, performance signals, and structural issues that affect how search engines and AI crawlers read your site.",
      },
      {
        title: "On-page & schema patterns",
        description:
          "Titles, headings, metadata templates, and structured data that reinforce priority pages and topics.",
      },
      {
        title: "Content & automation alignment",
        description:
          "Practical guidance and repeatable workflows so new pages support the queries and audiences you care about.",
      },
      {
        title: "Ongoing refinement",
        description:
          "Monthly engagements to track improvements, fix regressions, and keep foundations solid as the site evolves.",
      },
    ],
    relatedSlugs: ["website-development", "maintenance"],
    relatedLabels: {
      "website-development": "AI-Powered Websites & E-Commerce",
      maintenance: "Managed Cloud Hosting & AIOps",
    },
    ctaTitle: "Improve search & discovery",
    ctaDescription:
      "Let us know your site, market, and goals. We will suggest a focused SEO and automation plan — costs are discussed once scope is defined.",
  },
  {
    slug: "maintenance",
    number: "05",
    title: "Managed Cloud Hosting & AIOps",
    summary:
      "High-speed managed hosting with automated uptime monitoring, security hardening, and continuous performance optimization.",
    definition:
      "Managed cloud hosting and AIOps is ongoing infrastructure care after launch — secure hosting, monitoring, updates, performance tuning, and steady improvements without rebuilding your product from scratch.",
    metaDescription:
      "Managed cloud hosting and AIOps — uptime monitoring, security, updates, and performance care from Valtrex Studios.",
    overview:
      "After launch, your site or app still needs reliable infrastructure. We provide managed hosting, automated monitoring, security updates, and a steady rhythm for fixes and performance improvements so your team can focus on growth.",
    deliverables: [
      {
        title: "Managed hosting & deploys",
        description:
          "Production environments on modern cloud foundations with sensible deploy and rollback practices.",
      },
      {
        title: "Monitoring & AIOps checks",
        description:
          "Uptime monitoring, error signals, and routine health checks so issues surface before customers do.",
      },
      {
        title: "Security & updates",
        description:
          "Dependency updates, patches, and responsive support for broken flows or integration regressions.",
      },
      {
        title: "Performance optimization",
        description:
          "Ongoing attention to speed, Core Web Vitals, and quality as content and traffic change over time.",
      },
    ],
    relatedSlugs: ["website-development", "seo"],
    relatedLabels: {
      "website-development": "AI-Powered Websites & E-Commerce",
      seo: "SEO & Growth Automation",
    },
    ctaTitle: "Discuss managed hosting",
    ctaDescription:
      "Tell us about your current site or app and how you would like support. We will recommend a hosting and care plan and discuss pricing directly.",
  },
];

export function getCoreServiceBySlug(slug: string): CoreService | undefined {
  return coreServices.find((service) => service.slug === slug);
}

export type ServiceCategoryOption = {
  id: string;
  label: string;
  description: string;
  capabilities: string[];
};

export type WebsiteDevelopmentType = ServiceCategoryOption;

export const websiteDevelopmentTypes: WebsiteDevelopmentType[] = [
  {
    id: "landing-page",
    label: "Landing Page",
    description:
      "A focused Next.js page for a product, campaign, or offer — built to convert with optional AI lead capture.",
    capabilities: [
      "Conversion-focused hero section",
      "Clear call-to-action buttons",
      "Features and benefits",
      "Testimonials section (optional — we do not add fabricated quotes)",
      "Lead enquiry form or AI capture widget",
      "Mobile-responsive design",
    ],
  },
  {
    id: "standard-website",
    label: "Standard Website",
    description:
      "A clean professional site for creators or small projects with SEO automation foundations.",
    capabilities: [
      "Homepage",
      "About section or page",
      "Services or offerings",
      "Contact section",
      "Responsive design",
      "SEO metadata patterns and basic automation setup",
    ],
  },
  {
    id: "business-website",
    label: "AI-Powered Business Website",
    description:
      "A complete business website with credibility, enquiry flows, and optional 24/7 AI sales agent.",
    capabilities: [
      "Professional homepage",
      "About the business",
      "Dedicated service pages",
      "Portfolio or gallery",
      "Contact and enquiry form",
      "AI lead capture / assistant (when scoped)",
      "WhatsApp integration when your contact details are configured",
      "SEO-friendly structure and automation hooks",
      "Responsive design",
    ],
  },
  {
    id: "ecommerce-website",
    label: "Smart E-Commerce Store",
    description:
      "A custom online store with modern checkout and headroom for AI merchandising and recovery flows.",
    capabilities: [
      "Product catalogue",
      "Product detail pages",
      "Shopping cart",
      "Checkout flow",
      "Order management",
      "Payment gateway integration",
      "AI product recommendations & smart search (when scoped)",
      "Automated cart recovery workflows (when scoped)",
      "Mobile-responsive shopping experience",
    ],
  },
];

export const appDevelopmentService: CoreService = {
  slug: "app-development",
  number: "02",
  title: "Mobile App Development",
  summary:
    "Native and cross-platform iOS and Android apps with modern APIs, notifications, and optional AI-assisted user flows.",
  definition:
    "Mobile app development is the design and engineering of iOS, Android, and cross-platform applications — from customer-facing products to internal tools connected to your web stack and automation layer.",
  metaDescription:
    "Mobile app development for Android, iOS, and cross-platform — native builds with modern backends from Valtrex Studios.",
  overview:
    "We design and ship applications that fit how your team or customers actually work — native mobile experiences, shared cross-platform codebases, and backends that can connect to dashboards, AI agents, and workflows you run on the web.",
  deliverables: [],
  relatedSlugs: ["web-apps", "website-development", "maintenance"],
  relatedLabels: {
    "web-apps": "Custom Web Apps & Software",
    "website-development": "AI-Powered Websites & E-Commerce",
    maintenance: "Managed Cloud Hosting & AIOps",
  },
  ctaTitle: "Discuss your mobile app",
  ctaDescription:
    "Share the problem you are solving, your users, and platforms you need. We will outline a practical, AI-ready scope and discuss investment once requirements are clear.",
};

export const appDevelopmentCategories: ServiceCategoryOption[] = [
  {
    id: "android",
    label: "Android Apps",
    description:
      "Native Android applications designed to deliver reliable experiences across Android devices.",
    capabilities: [
      "Custom Android application development",
      "User-friendly interfaces",
      "API and backend integration",
      "Push notifications",
      "Authentication and user accounts",
      "Performance optimization",
      "Play Store deployment support",
    ],
  },
  {
    id: "ios",
    label: "iOS Apps",
    description:
      "Modern iOS applications designed for Apple's mobile ecosystem.",
    capabilities: [
      "Custom iPhone application development",
      "Native iOS user experience",
      "API and backend integration",
      "User authentication",
      "Push notifications",
      "Performance optimization",
      "App Store submission support",
    ],
  },
  {
    id: "business",
    label: "Business Apps",
    description:
      "Custom applications for internal operations with dashboards and workflow automation hooks.",
    capabilities: [
      "Employee and team management",
      "Business dashboards",
      "Workflow automation and AI-assisted task flows (when scoped)",
      "Data and reporting",
      "Role-based access",
      "Internal operational tools",
      "Third-party integrations",
    ],
  },
  {
    id: "customer",
    label: "Customer Apps",
    description:
      "Mobile applications that help businesses connect with customers and deliver better digital experiences.",
    capabilities: [
      "Customer registration and login",
      "User profiles",
      "Service or product browsing",
      "Booking or ordering workflows where required",
      "Notifications",
      "Customer support features",
      "Secure data management",
    ],
  },
  {
    id: "cross-platform",
    label: "Cross-Platform Apps",
    description:
      "Applications built for Android and iOS using a shared development approach.",
    capabilities: [
      "Shared codebase",
      "Android and iOS support",
      "Consistent user experience",
      "API and backend integration",
      "Responsive interfaces",
      "Easier ongoing maintenance",
      "Performance optimization",
    ],
  },
];
