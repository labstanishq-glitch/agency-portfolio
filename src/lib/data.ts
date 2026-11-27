export const site = {
  name: "VALTREX STUDIOS",
  title: "Valtrex Studios | Digital Products & Growth",
  description:
    "Valtrex Studios builds websites, apps, AI automation and custom digital systems that help ambitious businesses grow. Design, development and growth with one focused team.",
  instagram: "https://instagram.com/youragency",
  whatsapp: "https://wa.me/0000000000",
  year: 2026,
};

export type Project = {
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
};

export const projects: Project[] = [
  {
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
  },
  {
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
};

export const services: Service[] = [
  {
    number: "01",
    title: "Web Design & Development",
    description:
      "High-performance websites designed to turn visitors into customers.",
  },
  {
    number: "02",
    title: "App Development",
    description:
      "Modern web and mobile applications built around real business workflows.",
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
      "We don't force your workflow into a generic template.",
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
