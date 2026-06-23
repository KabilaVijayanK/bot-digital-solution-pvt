import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as Building2, X as Workflow, D as Database, _ as Zap, w as Palette, Q as TrendingUp, f as ChevronDown, x as Phone, M as Mail, V as Users, I as IdCard, P as Package, h as Cloud, B as Bot, C as ChartNoAxesColumn } from "../_libs/lucide-react.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
const FAQS = [
  {
    q: "What types of software does The Bot build?",
    a: "The Bot builds enterprise CRM, HRMS, ERP, inventory management, billing systems, workflow automation platforms, cloud applications, AI tools, data analytics dashboards, mobile applications, and SaaS platforms. We serve businesses of all sizes from startups to large enterprises and government organisations."
  },
  {
    q: "Which industries does The Bot serve?",
    a: "We serve manufacturing, education, healthcare and pharmacy, retail and e-commerce, logistics and transport, finance and trading, information technology, agriculture and commodity trading, government institutions, and startups across India."
  },
  {
    q: "How long does a software development project take?",
    a: "Project timelines depend on scope and complexity. A standard CRM or HRMS typically takes 8 to 12 weeks. Larger ERP or multi-module systems may take 16 to 24 weeks. We provide detailed timelines during our initial requirement analysis phase."
  },
  {
    q: "Does The Bot work with government organisations?",
    a: "Yes. We have successfully delivered digital systems for government-related projects including Sago Serve, an operational workflow management platform for Tamil Nadu government operations. We understand compliance requirements and government procurement processes."
  },
  {
    q: "What is the difference between CRM and ERP software?",
    a: "A CRM (Customer Relationship Management) system focuses on managing customer interactions, sales pipelines, and lead tracking. An ERP (Enterprise Resource Planning) integrates all business functions including finance, HR, inventory, and operations into one unified platform. Many enterprises use both together."
  },
  {
    q: "Do you provide training and post-launch support?",
    a: "Yes, all our projects include user training, go-live support, and a post-launch maintenance period. We offer ongoing support plans that include bug fixes, feature updates, performance monitoring, and dedicated technical assistance."
  },
  {
    q: "Can The Bot integrate with our existing software systems?",
    a: "Absolutely. We design all our systems with API-first architecture and can integrate with most existing business tools including accounting software, payment gateways, communication platforms, ERP systems, and third-party databases."
  },
  {
    q: "Where is The Bot located and do you work with clients outside Tamil Nadu?",
    a: "The Bot's head office is in Mumbai, Maharashtra, with offices in Tirunelveli, Tamil Nadu and Anna Nagar, Chennai. We serve clients across India and internationally. Our team works remotely with clients in all states and can visit client sites for requirement gathering and training."
  }
];
function FAQSection() {
  const [open, setOpen] = reactExports.useState(0);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a
      }
    }))
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-white py-20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "script",
      {
        type: "application/ld+json",
        dangerouslySetInnerHTML: { __html: JSON.stringify(faqSchema) }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4", children: "Frequently Asked Questions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-gray-500", children: [
          "Have more questions? Reach us at",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { className: "text-[#EC4899]", href: "mailto:sales@thebot.agency", children: "sales@thebot.agency" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[65%_35%] gap-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: FAQS.map((f, i) => {
          const isOpen = open === i;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-gray-100", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => setOpen(isOpen ? -1 : i),
                className: "w-full flex items-center justify-between text-left py-5 cursor-pointer",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gray-900 font-semibold text-base pr-4", children: f.q }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      animate: { rotate: isOpen ? 180 : 0 },
                      transition: { duration: 0.2 },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 20, className: "text-gray-500 shrink-0" })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { height: 0, opacity: 0 },
                animate: { height: "auto", opacity: 1 },
                exit: { height: 0, opacity: 0 },
                transition: { duration: 0.25 },
                className: "overflow-hidden",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500 text-sm leading-relaxed pb-5", children: f.a })
              }
            ) })
          ] }, f.q);
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#F5F3FF] rounded-2xl p-8 h-fit", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-2xl text-gray-900 mb-3", children: "Still have questions?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-600 mb-6", children: "Our team is available Monday to Saturday, 9am to 7pm IST. We typically respond within 2 hours." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-gray-700", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "tel:+919892969648", className: "flex items-center gap-3 hover:text-[#EC4899]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 16 }),
              " +91 98929 69648"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "mailto:sales@thebot.agency",
                className: "flex items-center gap-3 hover:text-[#EC4899]",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 16 }),
                  " sales@thebot.agency"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "/contact",
              className: "inline-block mt-6 bg-[#F472B6] hover:bg-[#EC4899] text-[#1E0A3C] rounded-full px-6 py-3 font-semibold transition",
              children: "Schedule a Free Discovery Call →"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
const SERVICES = [
  {
    icon: Users,
    title: "Enterprise CRM Software",
    desc: "Custom CRM platforms to manage your entire customer lifecycle — leads, sales, follow-ups, and reporting.",
    bullets: [
      "Lead & pipeline management",
      "Client communication tracking",
      "Custom reporting dashboards"
    ]
  },
  {
    icon: IdCard,
    title: "HRMS & Payroll Systems",
    desc: "Complete HR automation from onboarding, attendance, and leave management to payroll processing.",
    bullets: [
      "Automated payroll calculation",
      "Attendance & leave tracking",
      "Employee self-service portal"
    ]
  },
  {
    icon: Building2,
    title: "ERP Systems",
    desc: "Unify finance, operations, inventory, and HR into a single intelligent enterprise resource platform.",
    bullets: [
      "Multi-module integration",
      "Real-time business visibility",
      "Role-based access control"
    ]
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    desc: "Replace manual, repetitive processes with smart workflow systems that save time and reduce errors.",
    bullets: [
      "Approval workflow automation",
      "Digital forms & e-signatures",
      "Automated notifications"
    ]
  },
  {
    icon: Package,
    title: "Inventory Management",
    desc: "Real-time tracking of stock, vendors, and supply chains across all warehouses and locations.",
    bullets: ["Multi-location stock tracking", "Vendor & purchase management", "Low-stock alerts"]
  },
  {
    icon: Cloud,
    title: "Cloud Applications",
    desc: "Scalable, secure, cloud-hosted business applications that your team can access from anywhere.",
    bullets: ["Cloud-native architecture", "99.9% uptime SLA", "Auto-scaling infrastructure"]
  },
  {
    icon: Bot,
    title: "AI Business Automation",
    desc: "AI-powered tools to automate complex decisions, predict trends, and improve business outcomes.",
    bullets: ["Predictive analytics", "AI document processing", "Intelligent reporting"]
  },
  {
    icon: ChartNoAxesColumn,
    title: "Data Analytics & BI",
    desc: "Interactive dashboards and business intelligence tools to turn raw data into actionable insights.",
    bullets: ["Real-time KPI dashboards", "Custom report builder", "Data export & API access"]
  },
  {
    icon: Zap,
    title: "Digital Transformation",
    desc: "End-to-end modernisation of traditional business processes into streamlined digital operations.",
    bullets: ["Paperless office systems", "Process digitisation", "IoT-based monitoring"]
  }
];
const SERVICE_CATEGORIES = [
  {
    icon: Building2,
    title: "Enterprise Software Development",
    desc: "Custom-built software solutions designed to automate and optimise business operations for enterprises, manufacturers, institutions, and government bodies.",
    benefits: [
      "Increased operational efficiency",
      "Reduced manual work",
      "Centralised data management",
      "Better reporting & analytics",
      "Faster decision making"
    ],
    items: [
      "CRM Software",
      "HRMS Platforms",
      "ERP Systems",
      "Inventory Management",
      "Billing & Accounting Systems",
      "Vendor Management",
      "Employee Tracking",
      "Production Monitoring",
      "MIS Dashboards",
      "Mobile Applications",
      "SaaS Platforms"
    ]
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    desc: "Automate repetitive tasks and streamline business operations with intelligent workflow systems that eliminate bottlenecks and human error.",
    benefits: [
      "Saves time",
      "Reduces human errors",
      "Improves productivity",
      "Enhances accountability",
      "Speeds up operations"
    ],
    items: [
      "Approval Workflow Systems",
      "Task Automation",
      "Attendance Automation",
      "Document Management",
      "Complaint Management",
      "Process Tracking",
      "Internal Communication",
      "Automated Notifications",
      "Digital Forms & Approvals"
    ]
  },
  {
    icon: Database,
    title: "Technical Data Management",
    desc: "Centralised platforms for managing structured business and industrial data securely with real-time access and role-based controls.",
    benefits: [
      "Secure cloud storage",
      "Real-time visibility",
      "Role-based controls",
      "Reliable backups"
    ],
    items: [
      "Cloud Storage Systems",
      "Data Visualisation Dashboards",
      "Evidence & File Management",
      "Real-Time Reports",
      "Data Analytics",
      "Role-Based Access Control",
      "API Integrations",
      "Backup & Security"
    ]
  },
  {
    icon: Zap,
    title: "Digital Transformation Solutions",
    desc: "We help organisations modernise their traditional processes using advanced digital technologies, making businesses paperless, automated, and future-ready.",
    benefits: [
      "Go paperless",
      "Automate operations",
      "Modern, future-ready stack",
      "Better governance"
    ],
    items: [
      "Paperless Office Systems",
      "Industrial Automation Platforms",
      "Smart Reporting Systems",
      "Business Process Digitisation",
      "AI Integration",
      "Cloud Migration",
      "IoT-Based Monitoring",
      "Digital Governance"
    ]
  },
  {
    icon: Palette,
    title: "Branding Services",
    desc: "Build a strong, memorable, and professional brand identity that reflects your business values and attracts your ideal clients.",
    benefits: [
      "Memorable identity",
      "Consistent visual language",
      "Stronger trust",
      "Better positioning"
    ],
    items: [
      "Brand Strategy",
      "Logo & Visual Identity",
      "Website Branding",
      "Marketing Materials",
      "Business Cards",
      "Letterheads",
      "Packaging Design",
      "Brand Guidelines"
    ]
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing Services",
    desc: "Grow your online presence and generate quality leads with strategic digital marketing campaigns built around your business goals.",
    benefits: [
      "Quality lead generation",
      "Higher brand visibility",
      "Measurable ROI",
      "Owned audience growth"
    ],
    items: [
      "SEO",
      "Social Media Marketing",
      "Content Marketing",
      "Performance Marketing",
      "Email Marketing",
      "Local Business Marketing",
      "Analytics & Reporting"
    ]
  }
];
export {
  FAQSection as F,
  SERVICES as S,
  SERVICE_CATEGORIES as a
};
