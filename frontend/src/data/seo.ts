import { POSTS } from "./blog";
import { PROJECTS } from "./portfolio";
import { NAV_SERVICES, NAV_INDUSTRIES, OFFICES } from "./site";

export const SITE_URL = "https://thebot.agency";

export const SEO = {
  title: "The Bot — Enterprise Software & Digital Transformation",
  description:
    "The Bot builds enterprise CRM, HRMS, ERP, workflow automation, cloud applications, and digital transformation solutions for businesses, industries, and government organisations across India.",
  siteName: "The Bot",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  email: "sales@thebot.agency",
  phone: "+91 98929 69648",
  twitterHandle: "@thebotagency",
  address: "Tirunelveli, Tamil Nadu, India",
};

// BreadcrumbList schema generator
export const getBreadcrumbSchema = (breadcrumbs: Array<{ name: string; url: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: breadcrumbs.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SEO.siteName,
  alternateName: "The Bot Agency",
  url: SEO.url,
  logo: SEO.logo,
  email: SEO.email,
  telephone: SEO.phone,
  sameAs: [
    "https://www.linkedin.com/company/the-bot-agency-india/",
    "https://www.instagram.com/thebot.agency/",
    "https://www.facebook.com/profile.php?id=61573600355011",
    "https://www.youtube.com/@TheBotAgency"
  ],
  foundingDate: "2019",
  description:
    "The Bot builds enterprise software, automation platforms, and AI-first solutions for businesses, industries, and government organisations across India.",
  potentialAction: [
    {
      "@type": "CommunicateAction",
      name: "Talk to Our Team",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SEO.url}/contact`
      }
    }
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SEO.siteName,
  url: SEO.url,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SEO.url}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SEO.siteName,
  url: SEO.url,
  logo: SEO.logo,
  telephone: SEO.phone,
  email: SEO.email,
  areaServed: "India",
  address: OFFICES.map((office) => ({
    "@type": "PostalAddress",
    addressLocality: office.city,
    addressRegion: office.state,
    addressCountry: "IN",
  })),
  openingHours: "Mo-Sa 09:00-19:00",
};

// add broader service areas for Local SEO (Chennai, Bangalore, Coimbatore)
localBusinessSchema.serviceArea = ["Chennai", "Bangalore", "Coimbatore", "India"];

const serviceItemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Digital Services",
  itemListElement: NAV_SERVICES.flatMap((col) => col.links).map((service, index) => ({
    "@type": "Service",
    position: index + 1,
    name: service,
  })),
};

const industryItemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Industries Served",
  itemListElement: NAV_INDUSTRIES.flat().map((industry, index) => ({
    "@type": "Thing",
    position: index + 1,
    name: industry,
  })),
};

const softwareApplicationsSchema = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Bot HRMS",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    creator: {
      "@type": "Organization",
      name: SEO.siteName,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Bot CRM",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    creator: {
      "@type": "Organization",
      name: SEO.siteName,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Bot ERP",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    creator: {
      "@type": "Organization",
      name: SEO.siteName,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Bot Inventory Management",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    creator: {
      "@type": "Organization",
      name: SEO.siteName,
    },
  },
];

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: `About ${SEO.siteName}`,
  url: `${SEO.url}/about`,
  description:
    "The Bot provides software development, automation, CRM, HRMS, ERP, AI solutions, branding, and digital marketing services.",
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contact ${SEO.siteName}`,
  url: `${SEO.url}/contact`,
  telephone: SEO.phone,
  email: SEO.email,
};

const defaultSchemaScripts = [
  organizationSchema,
  websiteSchema,
  localBusinessSchema,
];

type HeadPayload = {
  meta: Array<Record<string, string | unknown>>;
  links: Array<Record<string, string>>;
};

const buildSchemaPayload = (path: string) => {
  if (path === "/") {
    return [serviceItemListSchema, industryItemListSchema, ...softwareApplicationsSchema];
  }
  if (path === "/services") {
    return [serviceItemListSchema, ...softwareApplicationsSchema];
  }
  if (path === "/about") {
    return [aboutPageSchema];
  }
  if (path === "/contact") {
    return [contactPageSchema];
  }
  return [];
};

export const getRootHead = () => {
  const rootHead = buildHeadPayload({
    path: "/",
    title: SEO.title,
    description: SEO.description,
  });

  return {
    meta: [
      ...rootHead.meta,
      { "script:ld+json": defaultSchemaScripts },
    ],
    links: rootHead.links,
  };
};


export const SEO_KEYWORDS = [
  "enterprise software development",
  "custom software development",
  "enterprise application development",
  "digital transformation services",
  "digital transformation consultancy",
  "workflow automation solutions",
  "business process automation",
  "AI business automation",
  "AI powered business solutions",
  "artificial intelligence solutions",
  "machine learning solutions",
  "CRM software development",
  "custom CRM solutions",
  "HRMS payroll automation",
  "employee management software",
  "ERP software provider",
  "custom ERP development",
  "cloud application development",
  "cloud native applications",
  "SaaS application development",
  "software as a service solutions",
  "web application development",
  "mobile application development",
  "enterprise mobility solutions",
  "data analytics and BI",
  "business intelligence solutions",
  "dashboard development services",
  "real time analytics platform",
  "manufacturing software solutions",
  "government workflow systems",
  "inventory management software",
  "warehouse management system",
  "document management system",
  "enterprise resource planning",
  "custom enterprise applications",
  "enterprise IT services",
  "software consulting services",
  "technology consulting services",
  "enterprise automation platform",
  "workflow management software",
  "digital workflow solutions",
  "API integration services",
  "system integration services",
  "legacy application modernization",
  "enterprise modernization services",
  "microservices architecture",
  "scalable software solutions",
  "business management software",
  "enterprise digital solutions",
  "B2B software solutions",
  "end to end software development",
  "secure software development",
  "enterprise cloud solutions",
];
export const SEO_SHORT_KEYWORDS = [
  "enterprise software",
  "custom software",
  "software development",
  "enterprise applications",
  "digital transformation",
  "workflow automation",
  "business automation",
  "CRM software",
  "ERP systems",
  "HRMS payroll",
  "AI automation",
  "AI solutions",
  "machine learning",
  "cloud applications",
  "cloud solutions",
  "SaaS development",
  "web applications",
  "mobile apps",
  "data analytics",
  "business intelligence",
  "BI solutions",
  "dashboard development",
  "system integration",
  "API integration",
  "document management",
  "inventory management",
  "workflow management",
  "enterprise mobility",
  "manufacturing software",
  "government software",
  "enterprise IT",
  "IT consulting",
  "technology consulting",
  "digital solutions",
  "B2B software",
  "enterprise cloud",
  "software consulting",
  "automation platform",
  "business software",
  "enterprise solutions",
];

export const SEO_LONG_TAIL_KEYWORDS = [
  "enterprise software development services for growing businesses",
  "custom software solutions for enterprise operations",
  "AI powered business automation and workflow management",
  "digital transformation solutions for modern enterprises",
  "enterprise workflow automation for business process optimization",
  "custom CRM and ERP software development services",
  "cloud native application development for enterprises",
  "SaaS product development for scalable business solutions",
  "business intelligence and data analytics solutions",
  "enterprise resource planning software implementation",
  "inventory and warehouse management software solutions",
  "document management and process automation systems",
  "enterprise mobile application development services",
  "API integration and enterprise system connectivity solutions",
  "legacy application modernization and cloud migration",
  "enterprise cloud solutions for digital transformation",
  "custom business management software development",
  "workflow automation solutions for operational efficiency",
  "AI driven analytics and business intelligence platforms",
  "secure enterprise software development services",
  "enterprise application development and modernization",
  "end to end software product development services",
  "custom SaaS platform development for businesses",
  "enterprise technology consulting and automation services",
  "business process automation with artificial intelligence",
  "cloud based enterprise software solutions",
  "scalable software architecture for enterprise applications",
  "digital workflow management and automation platforms",
  "enterprise data management and reporting solutions",
  "B2B software development for enterprise organizations",
];
export const SEO_LOCATION_KEYWORDS = [
  "software development company in Chennai",
  "software development company in Bangalore",
  "custom software development services in Chennai",
  "custom software development services in Bangalore",
  "enterprise software development company in Chennai",
  "enterprise software development company in Bangalore",
  "AI automation solutions in Chennai",
  "AI automation solutions in Bangalore",
  "CRM software development company in Chennai",
  "CRM software development company in Bangalore",
  "ERP software development company in Chennai",
  "ERP software development company in Bangalore",
  "digital transformation services in Chennai",
  "digital transformation services in Bangalore",
  "cloud application development company in Chennai",
  "cloud application development company in Bangalore",
  "SaaS development company in Chennai",
  "SaaS development company in Bangalore",
  "business process automation company in Chennai",
  "business process automation company in Bangalore",
  "enterprise IT services in Chennai",
  "enterprise IT services in Bangalore",
  "technology consulting company in Chennai",
  "technology consulting company in Bangalore",
  "mobile app development company in Chennai",
  "mobile app development company in Bangalore",
  "web application development company in Chennai",
  "web application development company in Bangalore",
  "business intelligence solutions in Chennai",
  "business intelligence solutions in Bangalore",
];
export type PageSEO = {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
};

export const SEO_PAGES: PageSEO[] = [
  {
    path: "/",
    title:
      "AI Automation & Digital Transformation Company | The Bot — Chennai, Bangalore, India",
    description:
      "AI automation and enterprise software company in Chennai & Bangalore. The Bot delivers CRM, ERP, HRMS, and workflow automation — Book a free consultation to accelerate digital transformation.",
  },
  {
    path: "/services",
    title:
      "Enterprise Software & Digital Transformation Services | The Bot — Chennai & Bangalore",
    description:
      "End-to-end software, AI automation, CRM and ERP development to modernise enterprise operations. Request a free discovery call with our experts.",
  },
  {
    path: "/industries",
    title: "Industry-Focused Enterprise Solutions | The Bot — Manufacturing, Healthcare, Retail",
    description:
      "Industry-specific enterprise software, automation and AI solutions for manufacturing, healthcare, retail, logistics and government. Talk to our sector specialists.",
  },
  {
    path: "/contact",
    title: "Talk to Our Team — Contact The Bot | Enterprise Software & Digital Transformation",
    description:
      "Talk to our enterprise software and AI automation experts in Chennai and Bangalore. Book a free consultation or schedule a discovery call today.",
  },
  {
    path: "/blog",
    title: "Industry Insights & Business Automation Guides | The Bot",
    description:
      "Read thought leadership, strategy guides, and business transformation articles from The Bot's expert technology team.",
  },
  {
    path: "/about",
    title: "About The Bot — Enterprise Software & Digital Transformation Experts",
    description:
      "Learn how The Bot delivers enterprise software, AI automation and digital transformation — staffed by cross-functional teams delivering measurable business outcomes.",
  },
  {
    path: "/portfolio",
    title: "Enterprise Software Portfolio | The Bot — Case Studies & Outcomes",
    description:
      "Explore case studies of CRM, ERP and automation projects delivering measurable ROI. See our enterprise work across industries and government.",
  },
  {
    path: "/projects",
    title: "Enterprise Project Success Stories | The Bot",
    description:
      "Explore case studies and project stories of enterprise software, automation, cloud, and digital transformation solutions delivered by The Bot.",
  },
  {
    path: "/learning",
    title: "Learning Centre | The Bot — Training, Internships, Digital Skills",
    description:
      "Discover The Bot's training, live projects, internships, and digital marketing courses built for aspiring technology professionals.",
  },
];

const buildHeadPayload = ({ title, description, path, keywords, image }: PageSEO): HeadPayload => {
  const url = `${SITE_URL}${path}`;
  const pageKeywords = keywords ?? SEO_KEYWORDS;

  return {
    meta: [
      { title },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "description", content: description },
      { name: "keywords", content: pageKeywords.join(", ") },
      { name: "robots", content: "index, follow" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SEO.siteName },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image ?? SEO.logo },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image ?? SEO.logo },
      { name: "twitter:site", content: SEO.twitterHandle },
      { name: "twitter:creator", content: SEO.twitterHandle },
    ],
    links: [{ rel: "canonical", href: url }],
  };
};

export const getPageHead = (path: string): HeadPayload => {
  const page = SEO_PAGES.find((entry) => entry.path === path);
  const baseHead = buildHeadPayload(page ?? SEO_PAGES[0]);
  const schemaMeta = buildSchemaPayload(path).map((schema) => ({
    "script:ld+json": schema,
  }));

  return {
    meta: [...baseHead.meta, ...schemaMeta],
    links: baseHead.links,
  };
};

const resolveImageUrl = (image?: string) => {
  if (!image) return SEO.logo;
  return image.startsWith("http") ? image : `${SITE_URL}${image}`;
};

export const getBlogPostHead = (slug?: string) => {
  const post = POSTS.find((item) => item.slug === slug);
  if (!post) {
    return getPageHead("/blog");
  }

  return buildHeadPayload({
    path: `/blog/${slug}`,
    title: `${post.title} | The Bot Blog`,
    description: post.excerpt,
    keywords: [
      ...new Set([
        post.category,
        ...post.tags,
        "enterprise blog",
        "digital transformation insights",
        "workflow automation article",
      ]),
    ],
    image: resolveImageUrl(post.image),
  });
};

export const getPortfolioHead = (slug?: string) => {
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) {
    return getPageHead("/portfolio");
  }

  return buildHeadPayload({
    path: `/portfolio/${slug}`,
    title: `${project.name} | Portfolio | The Bot`,
    description: project.description,
    keywords: [
      ...new Set([
        project.category ?? "portfolio",
        project.name,
        "enterprise portfolio",
        "software case study",
      ]),
    ],
    image: resolveImageUrl(project.images[0]),
  });
};
