export const site = {
  name: "VALTREX STUDIOS",
  tagline: "Your Vision. Our Code.",
  title: "Valtrex Studios | Digital Products & Growth",
  description:
    "Valtrex Studios builds websites, mobile apps, web apps, SEO and maintenance for ambitious businesses. Talk directly to the team shipping your project.",
  entityDefinition:
    "Valtrex Studios is a digital product studio based in India that designs and ships websites, mobile apps, web apps, SEO and maintenance for businesses in India and worldwide.",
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
    title: "Web Design & Development",
    summary:
      "High-performance marketing and business websites with clear structure, refined visuals and room to grow.",
    definition:
      "Web design and development is the process of planning, designing and building websites that present a business clearly and turn visitors into enquiries or customers.",
    metaDescription:
      "Web design and development for ambitious brands — landing pages, business sites and e-commerce with responsive design from Valtrex Studios.",
    overview:
      "We design and develop websites that present your business clearly and convert attention into action. From structure and visual direction through launch, you work directly with the team shipping the work.",
    deliverables: [
      {
        title: "Strategy & structure",
        description:
          "Sitemaps, page goals and content hierarchy aligned with how customers actually discover and evaluate you.",
      },
      {
        title: "Design & build",
        description:
          "Editorial layouts, responsive components and performance-minded development on modern web foundations.",
      },
      {
        title: "Launch & handover",
        description:
          "Deployment, quality checks and a clear handover so your team knows how to manage the site going forward.",
      },
      {
        title: "Growth-ready foundation",
        description:
          "Clean markup and flexible patterns so you can add pages, campaigns or integrations without starting over.",
      },
    ],
    relatedSlugs: ["web-apps", "seo", "maintenance"],
    relatedLabels: {
      "web-apps": "Web Apps & Dashboards",
      seo: "SEO",
      maintenance: "Website Maintenance",
    },
    ctaTitle: "Discuss your website",
    ctaDescription:
      "Tell us what you are building or improving. We will recommend a practical scope and timeline — pricing is shared after we understand your requirements.",
  },
  {
    slug: "web-apps",
    number: "03",
    title: "Web Apps & Dashboards",
    summary:
      "Custom web applications and dashboards shaped around real workflows, data and daily operations.",
    definition:
      "A web application is browser-based software that handles authenticated workflows, data views and daily operations beyond a static marketing website.",
    metaDescription:
      "Web apps and dashboards matched to your workflows — design, development and iteration from Valtrex Studios.",
    overview:
      "When off-the-shelf tools do not fit, we build focused web apps and dashboards: authentication, data views, admin tools and integrations that match how your team works.",
    deliverables: [
      {
        title: "Workflow mapping",
        description:
          "We translate processes, roles and data needs into a clear product shape before writing production code.",
      },
      {
        title: "Interface design",
        description:
          "Dense information, done cleanly — dashboards and flows that stay usable on desktop and mobile.",
      },
      {
        title: "Full-stack development",
        description:
          "Reliable foundations, APIs and front-end experiences built for maintainability and iteration.",
      },
      {
        title: "Iteration after launch",
        description:
          "Ship a solid v1, then refine with real usage — we plan for feedback and evolving requirements.",
      },
    ],
    relatedSlugs: ["website-development", "maintenance"],
    relatedLabels: {
      "website-development": "Website Development",
      maintenance: "Website Maintenance",
    },
    ctaTitle: "Scope your web app",
    ctaDescription:
      "Share the problem you are solving and the tools you use today. We will outline an approach and discuss investment once scope is clear.",
  },
  {
    slug: "seo",
    number: "04",
    title: "SEO",
    summary:
      "Technical and on-page foundations that help search engines understand your site and users find what matters.",
    definition:
      "Search engine optimization (SEO) is the work of improving a site's technical health, structure and on-page content so search engines can crawl it and users can find relevant pages.",
    metaDescription:
      "SEO services for growing businesses — technical health, structure and content foundations from Valtrex Studios.",
    overview:
      "Search visibility starts with a site that is fast, well structured and easy to understand. We improve technical health, on-page clarity and the systems that support long-term content growth.",
    deliverables: [
      {
        title: "Technical review",
        description:
          "Crawlability, performance signals and structural issues that affect how search engines read your site.",
      },
      {
        title: "On-page structure",
        description:
          "Titles, headings, metadata patterns and internal linking that reinforce priority pages and topics.",
      },
      {
        title: "Content alignment",
        description:
          "Practical guidance so new pages and updates support the queries and audiences you care about.",
      },
      {
        title: "Ongoing refinement",
        description:
          "Monthly SEO engagements to track improvements, fix regressions and keep foundations solid as the site evolves.",
      },
    ],
    relatedSlugs: ["website-development", "maintenance"],
    relatedLabels: {
      "website-development": "Website Development",
      maintenance: "Website Maintenance",
    },
    ctaTitle: "Improve search visibility",
    ctaDescription:
      "Let us know your site, market and goals. We will suggest a focused SEO plan — costs are discussed once scope is defined.",
  },
  {
    slug: "maintenance",
    number: "05",
    title: "Website Maintenance",
    summary:
      "Monthly care for your live site — updates, fixes and steady improvements without rebuilding from scratch.",
    definition:
      "Website maintenance is ongoing care after launch—security updates, bug fixes, performance checks and steady improvements without a full rebuild.",
    metaDescription:
      "Monthly website maintenance and support — updates, fixes and dependable care from Valtrex Studios.",
    overview:
      "After launch, your site still needs attention. Our maintenance offering keeps dependencies current, resolves issues quickly and makes room for thoughtful improvements over time.",
    deliverables: [
      {
        title: "Updates & monitoring",
        description:
          "Routine updates and checks so your site stays secure, stable and aligned with the platforms it runs on.",
      },
      {
        title: "Bug fixes & tweaks",
        description:
          "Responsive support for layout issues, broken flows and small content or design adjustments.",
      },
      {
        title: "Performance care",
        description:
          "Ongoing attention to speed and quality so visitors get a consistent experience as content changes.",
      },
      {
        title: "Planned improvements",
        description:
          "A steady rhythm for refinements that do not warrant a full rebuild — new sections, integrations or UX polish.",
      },
    ],
    relatedSlugs: ["website-development", "seo"],
    relatedLabels: {
      "website-development": "Website Development",
      seo: "SEO",
    },
    ctaTitle: "Keep your site maintained",
    ctaDescription:
      "Tell us about your current site and how you would like support. We will recommend a maintenance rhythm and discuss pricing directly.",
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
      "A focused page for a product, service, campaign or offer, built to turn visitors into enquiries.",
    capabilities: [
      "Conversion-focused hero section",
      "Clear call-to-action buttons",
      "Features and benefits",
      "Testimonials section (optional — we do not add fabricated quotes)",
      "Lead enquiry form",
      "Mobile-responsive design",
    ],
  },
  {
    id: "standard-website",
    label: "Standard Website",
    description:
      "A clean and professional website for individuals, creators or small projects that need an online presence.",
    capabilities: [
      "Homepage",
      "About section or page",
      "Services or offerings",
      "Contact section",
      "Responsive design",
      "Basic SEO setup",
    ],
  },
  {
    id: "business-website",
    label: "Business Website",
    description:
      "A complete professional website that helps businesses showcase their services, build credibility and generate enquiries.",
    capabilities: [
      "Professional homepage",
      "About the business",
      "Dedicated service pages",
      "Portfolio or gallery",
      "Contact and enquiry form",
      "WhatsApp integration when your contact details are configured",
      "SEO-friendly structure",
      "Responsive design",
    ],
  },
  {
    id: "ecommerce-website",
    label: "E-commerce Website",
    description:
      "An online store where businesses can showcase products and sell directly to customers.",
    capabilities: [
      "Product catalogue",
      "Product detail pages",
      "Shopping cart",
      "Checkout flow",
      "Order management",
      "Payment gateway integration",
      "Mobile-responsive shopping experience",
    ],
  },
];

export const appDevelopmentService: CoreService = {
  slug: "app-development",
  number: "02",
  title: "App Development",
  summary:
    "Native, cross-platform and business applications built around real workflows and the people who use them every day.",
  definition:
    "App development is the design and engineering of mobile and cross-platform applications—from native iOS and Android builds to internal business and customer-facing apps.",
  metaDescription:
    "App development for Android, iOS, business and customer apps — native and cross-platform builds from Valtrex Studios.",
  overview:
    "We design and build applications that fit how your team or customers actually work — from native mobile apps to internal business tools and cross-platform products. You work directly with the people shipping the build.",
  deliverables: [],
  relatedSlugs: ["web-apps", "website-development", "maintenance"],
  relatedLabels: {
    "web-apps": "Web Apps & Dashboards",
    "website-development": "Web Design & Development",
    maintenance: "Website Maintenance",
  },
  ctaTitle: "Discuss your app",
  ctaDescription:
    "Share the problem you are solving, your users and any platforms you need to support. We will outline a practical scope and discuss investment once requirements are clear.",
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
      "Custom applications that help companies manage internal operations and business workflows.",
    capabilities: [
      "Employee and team management",
      "Business dashboards",
      "Workflow automation",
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
