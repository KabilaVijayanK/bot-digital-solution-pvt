// Internal Linking Strategy for SEO Optimization
// This file defines recommended internal links by page/component with keyword-rich anchor text

export const INTERNAL_LINKING_STRATEGY = {
  homepage: {
    section: "Hero Section & Features",
    links: [
      {
        context: "After hero intro, link to services",
        anchor: "AI Automation Solutions",
        target: "/services",
        placement: "hero CTA or services grid intro",
      },
      {
        context: "In features/services grid",
        anchor: "Digital Transformation Services",
        target: "/services",
        placement: "services grid items",
      },
      {
        context: "In industries section",
        anchor: "View All Industries",
        target: "/industries",
        placement: "industries section header",
      },
      {
        context: "In blog section",
        anchor: "Read Enterprise Software Insights",
        target: "/blog",
        placement: "blog grid header",
      },
      {
        context: "In case studies",
        anchor: "View All Case Studies",
        target: "/portfolio",
        placement: "portfolio showcase header",
      },
    ],
  },

  services: {
    section: "Services Page",
    links: [
      {
        context: "In service category descriptions",
        anchor: "Related Industries",
        target: "/industries",
        placement: "after each service description",
      },
      {
        context: "In service solutions list",
        anchor: "See Case Studies",
        target: "/portfolio",
        placement: "case study references",
      },
      {
        context: "Related services cross-linking",
        anchor: "CRM Development",
        target: "/services#crm",
        placement: "related services section",
      },
    ],
  },

  industries: {
    section: "Industries Page",
    links: [
      {
        context: "In industry descriptions",
        anchor: "Enterprise Software Solutions",
        target: "/services",
        placement: "industry challenges & solutions",
      },
      {
        context: "Industry case studies",
        anchor: "See Success Stories",
        target: "/portfolio",
        placement: "industry outcomes section",
      },
      {
        context: "Related industries",
        anchor: "Manufacturing Automation",
        target: "/industries#manufacturing",
        placement: "related industries",
      },
    ],
  },

  blog: {
    section: "Blog Posts",
    links: [
      {
        context: "SEO-focused articles linking to services",
        anchor: "AI Automation Platform",
        target: "/services",
        placement: "article body natural context",
      },
      {
        context: "Case studies mention in articles",
        anchor: "Proven Implementation",
        target: "/portfolio",
        placement: "success metrics section",
      },
      {
        context: "Related blog posts",
        anchor: "Read: Digital Transformation Best Practices",
        target: "/blog/digital-transformation-checklist",
        placement: "related posts sidebar",
      },
      {
        context: "Call-to-action at article end",
        anchor: "Get Free Consultation",
        target: "/contact",
        placement: "article footer CTA",
      },
    ],
  },

  portfolio: {
    section: "Portfolio & Case Studies",
    links: [
      {
        context: "In project descriptions",
        anchor: "Our AI Automation Services",
        target: "/services",
        placement: "services used section",
      },
      {
        context: "In industry-specific projects",
        anchor: "View Manufacturing Solutions",
        target: "/industries#manufacturing",
        placement: "industry context",
      },
      {
        context: "Related projects",
        anchor: "Similar Success Stories",
        target: "/portfolio",
        placement: "related case studies",
      },
      {
        context: "Project outcome CTAs",
        anchor: "Start Your Project",
        target: "/contact",
        placement: "project footer",
      },
    ],
  },

  contact: {
    section: "Contact Page",
    links: [
      {
        context: "Solution links before form",
        anchor: "Explore Our Services",
        target: "/services",
        placement: "form context section",
      },
      {
        context: "Social proof section",
        anchor: "View Our Projects",
        target: "/portfolio",
        placement: "testimonials & proof section",
      },
      {
        context: "FAQ or case studies",
        anchor: "Success Stories",
        target: "/portfolio",
        placement: "form confidence section",
      },
    ],
  },

  // Component-specific linking recommendations
  components: {
    BannerImageSection: {
      context: "Large banner sections on category pages",
      links: [
        {
          text: "Explore Digital Transformation",
          href: "/services#digital-transformation",
        },
        {
          text: "See AI Automation in Action",
          href: "/portfolio",
        },
      ],
    },

    ServicesGrid: {
      context: "Service category showcase",
      links: [
        {
          text: "CRM & Sales Automation",
          href: "/services#crm",
        },
        {
          text: "Enterprise Resource Planning",
          href: "/services#erp",
        },
        {
          text: "Workflow & Process Automation",
          href: "/services#automation",
        },
      ],
    },

    BlogGrid: {
      context: "Blog post listing",
      links: [
        {
          text: "SEO Best Practices",
          href: "/blog/create-content-that-ranks-for-competitive-keywords",
        },
        {
          text: "Digital Transformation Guide",
          href: "/blog/advanced-seo-checklists-website-launch-projects",
        },
      ],
    },

    IndustriesGrid: {
      context: "Industries showcase",
      links: [
        {
          text: "Manufacturing Software",
          href: "/industries#manufacturing",
        },
        {
          text: "Healthcare Solutions",
          href: "/industries#healthcare",
        },
        {
          text: "Retail Systems",
          href: "/industries#retail",
        },
      ],
    },
  },

  keywords_for_anchors: {
    services: [
      "CRM Development",
      "ERP Solutions",
      "AI Automation Platform",
      "Digital Transformation",
      "Custom Software Development",
      "Workflow Automation",
      "Cloud Applications",
    ],
    industries: [
      "Manufacturing Software",
      "Healthcare Solutions",
      "Retail Management Systems",
      "Logistics Automation",
      "Government Workflow Systems",
      "Finance Software",
      "Education Technology",
    ],
    cta: [
      "Get Free Consultation",
      "Schedule Discovery Call",
      "Start Your Project",
      "Talk to Our Team",
      "Request Demo",
      "Learn More",
    ],
  },
};
