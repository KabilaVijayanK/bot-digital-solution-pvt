import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { b as createRouter, a as createRootRouteWithContext, d as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, c as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { T as Toaster$1 } from "../_libs/sonner.mjs";
import { f as ChevronDown, t as Menu, Y as X, q as Linkedin, o as Instagram, F as Facebook, Z as Youtube, r as MapPin, x as Phone, M as Mail, G as Globe, u as MessageCircle } from "../_libs/lucide-react.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const appCss = "/assets/styles--m_qWbT_.css";
function useScrolled(threshold = 60) {
  const [scrolled, setScrolled] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}
const SITE = {
  phone: "+91 98929 69648",
  whatsapp: "919892969648",
  email: "sales@thebot.agency",
  website: "thebot.agency"
};
const NAV_SERVICES = [
  {
    heading: "Enterprise Software",
    links: [
      "CRM Software",
      "HRMS & Payroll",
      "ERP Systems",
      "Inventory Management",
      "Billing & Accounting",
      "Vendor Management",
      "Production Monitoring",
      "MIS Dashboards",
      "Mobile Applications"
    ]
  },
  {
    heading: "Automation & Cloud",
    links: [
      "Workflow Automation",
      "Task Automation",
      "Attendance Automation",
      "Document Management",
      "Cloud Applications",
      "AI Business Tools",
      "IoT Monitoring",
      "Digital Transformation",
      "Data Analytics"
    ]
  },
  {
    heading: "Branding & Marketing",
    links: [
      "Brand Strategy",
      "Logo & Visual Identity",
      "Website Branding",
      "Marketing Materials",
      "SEO Services",
      "Social Media Marketing",
      "Content Marketing",
      "Performance Marketing",
      "Email Marketing"
    ]
  }
];
const NAV_INDUSTRIES = [
  [
    "Education",
    "Manufacturing",
    "Healthcare & Pharmacy",
    "Retail & E-Commerce",
    "Logistics & Transport"
  ],
  [
    "Finance & Trading",
    "Information Technology",
    "Agriculture & Commodity",
    "Government",
    "Startups & SMEs"
  ]
];
const NAV_COMPANY = [
  "About The Bot",
  "Our Team",
  "Learning Centre",
  "Consultancy",
  "Careers"
];
const OFFICES = [
  {
    flag: "🇮🇳",
    city: "Tirunelveli",
    state: "Tamil Nadu",
    desc: "Regional office serving South India operations and government projects",
    primary: true
  },
  {
    flag: "🇮🇳",
    city: "Anna Nagar",
    state: "Chennai",
    desc: "Metro office serving enterprise clients in Chennai and surrounding districts",
    primary: false
  }
];
const CLIENTS = [
  "NS Power Corp",
  "Danesh Industries",
  "Pars Industries Works",
  "Vamtech",
  "Vtech",
  "Digimax",
  "Global Softwares",
  "Vivegan",
  "OJK Jobs",
  "Nagarathar Matchify",
  "Sago Serve"
];
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const TOP_LINKS = [
  { label: "Who We Are", key: "company", to: "/about" },
  { label: "Services", key: "services", to: "/services" },
  { label: "Technologies", key: "tech", to: "/services" },
  { label: "Industries", key: "industries", to: "/industries" },
  { label: "Blogs", key: "blog", to: "/blog" },
  { label: "Design", key: "portfolio", to: "/portfolio" }
];
function MegaPanel({ open, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: -8 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -8 },
      transition: { duration: 0.18 },
      className: "absolute left-0 right-0 top-full bg-[#1E0A3C] shadow-2xl border-t border-white/10 z-40",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 lg:px-12 py-10", children })
    }
  ) });
}
function Navbar() {
  const scrolled = useScrolled(60);
  const [open, setOpen] = reactExports.useState(null);
  const [mobile, setMobile] = reactExports.useState(false);
  const [expandedMobileSection, setExpandedMobileSection] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (mobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobile]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "header",
    {
      className: cn(
        "fixed top-0 left-0 right-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 transition-all",
        scrolled ? "shadow-md" : "shadow-sm"
      ),
      onMouseLeave: () => setOpen(null),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-18 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/logo.png", alt: "The Bot logo", className: "h-28 w-auto" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "The Bot" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden lg:flex items-center gap-8", children: TOP_LINKS.map((l) => {
            const hasDropdown = ["services", "industries", "company"].includes(l.key);
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                onMouseEnter: () => setOpen(hasDropdown ? l.key : null),
                className: "relative",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: l.to,
                    className: "flex items-center gap-1 text-gray-700 hover:text-[#7C3AED] font-medium text-sm transition",
                    children: [
                      l.label,
                      hasDropdown && /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14 })
                    ]
                  }
                )
              },
              l.key
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/contact",
                className: "hidden md:inline-flex bg-[#F472B6] hover:bg-[#EC4899] text-[#1E0A3C] font-semibold px-6 py-2.5 rounded-full text-sm transition",
                children: "Talk to Our Team"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                className: "lg:hidden p-2 text-[#1E0A3C]",
                onClick: () => setMobile(true),
                "aria-label": "Open menu",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { size: 26 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(MegaPanel, { open: open === "services", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-10", children: NAV_SERVICES.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[#F472B6] font-semibold text-xs uppercase tracking-[0.18em] mb-4", children: col.heading }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: col.links.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/services",
              className: "text-white/75 hover:text-[#F472B6] text-sm leading-7 transition",
              children: link
            }
          ) }, link)) })
        ] }, col.heading)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(MegaPanel, { open: open === "industries", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-10", children: NAV_INDUSTRIES.map((col, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: col.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/industries",
            className: "text-white/80 hover:text-[#F472B6] text-sm leading-8 transition",
            children: link
          }
        ) }, link)) }, i)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(MegaPanel, { open: open === "company", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: NAV_COMPANY.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/about",
            className: "text-white/80 hover:text-[#F472B6] text-sm leading-8 transition",
            children: link
          }
        ) }, link)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: mobile && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "fixed inset-0 bg-black/40 z-40 lg:hidden",
              onClick: () => setMobile(false)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { x: "100%" },
              animate: { x: 0 },
              exit: { x: "100%" },
              transition: { type: "spring", damping: 20, stiffness: 300 },
              className: "fixed top-0 right-0 h-screen w-full max-w-xs z-50 bg-[#1E0A3C] overflow-hidden flex flex-col lg:hidden",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-6 py-6 border-b border-white/20 flex-shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-white", children: "Menu" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      onClick: () => setMobile(false),
                      className: "p-1 hover:bg-white/10 rounded-lg transition",
                      "aria-label": "Close menu",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 28, className: "text-white" })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto px-6 py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "space-y-1", children: [
                  [
                    { label: "Home", to: "/", id: "home" },
                    { label: "Who We Are", to: "/about", id: "about" },
                    { label: "Portfolio", to: "/portfolio", id: "portfolio" },
                    { label: "Learning Centre", to: "/learning", id: "learning" },
                    { label: "Blog", to: "/blog", id: "blog" }
                  ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: item.to,
                      onClick: () => setMobile(false),
                      className: "block w-full text-left px-4 py-4 text-white text-base font-medium rounded-lg hover:bg-[#F472B6]/20 hover:text-[#F472B6] transition-all duration-200",
                      children: item.label
                    },
                    item.id
                  )),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      onClick: () => {
                        const newState = expandedMobileSection === "services" ? null : "services";
                        setExpandedMobileSection(newState);
                      },
                      className: "w-full text-left px-4 py-4 text-white text-base font-medium rounded-lg hover:bg-[#F472B6]/20 hover:text-[#F472B6] transition-all duration-200 flex items-center justify-between",
                      children: [
                        "Services",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.div,
                          {
                            animate: { rotate: expandedMobileSection === "services" ? 180 : 0 },
                            transition: { duration: 0.2 },
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 18 })
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: expandedMobileSection === "services" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { opacity: 0, height: 0 },
                      animate: { opacity: 1, height: "auto" },
                      exit: { opacity: 0, height: 0 },
                      className: "overflow-hidden pl-4 space-y-1",
                      children: NAV_SERVICES.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[#F472B6] font-semibold text-xs uppercase tracking-[0.1em] mb-2 pl-4", children: col.heading }),
                        col.links.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Link,
                          {
                            to: "/services",
                            onClick: () => setMobile(false),
                            className: "block px-4 py-2 text-white/75 hover:text-[#F472B6] text-sm rounded hover:bg-white/5 transition",
                            children: link
                          },
                          link
                        ))
                      ] }, col.heading))
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      onClick: () => {
                        const newState = expandedMobileSection === "tech" ? null : "tech";
                        setExpandedMobileSection(newState);
                      },
                      className: "w-full text-left px-4 py-4 text-white text-base font-medium rounded-lg hover:bg-[#F472B6]/20 hover:text-[#F472B6] transition-all duration-200 flex items-center justify-between",
                      children: [
                        "Technologies",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.div,
                          {
                            animate: { rotate: expandedMobileSection === "tech" ? 180 : 0 },
                            transition: { duration: 0.2 },
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 18 })
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: expandedMobileSection === "tech" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { opacity: 0, height: 0 },
                      animate: { opacity: 1, height: "auto" },
                      exit: { opacity: 0, height: 0 },
                      className: "overflow-hidden pl-4 space-y-1",
                      children: NAV_SERVICES.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[#F472B6] font-semibold text-xs uppercase tracking-[0.1em] mb-2 pl-4", children: col.heading }),
                        col.links.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Link,
                          {
                            to: "/services",
                            onClick: () => setMobile(false),
                            className: "block px-4 py-2 text-white/75 hover:text-[#F472B6] text-sm rounded hover:bg-white/5 transition",
                            children: link
                          },
                          link
                        ))
                      ] }, col.heading))
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      onClick: () => {
                        const newState = expandedMobileSection === "industries" ? null : "industries";
                        setExpandedMobileSection(newState);
                      },
                      className: "w-full text-left px-4 py-4 text-white text-base font-medium rounded-lg hover:bg-[#F472B6]/20 hover:text-[#F472B6] transition-all duration-200 flex items-center justify-between",
                      children: [
                        "Industries",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.div,
                          {
                            animate: { rotate: expandedMobileSection === "industries" ? 180 : 0 },
                            transition: { duration: 0.2 },
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 18 })
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: expandedMobileSection === "industries" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { opacity: 0, height: 0 },
                      animate: { opacity: 1, height: "auto" },
                      exit: { opacity: 0, height: 0 },
                      className: "overflow-hidden pl-4 space-y-1",
                      children: NAV_INDUSTRIES.flat().map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Link,
                        {
                          to: "/industries",
                          onClick: () => setMobile(false),
                          className: "block px-4 py-2 text-white/75 hover:text-[#F472B6] text-sm rounded hover:bg-white/5 transition",
                          children: link
                        },
                        link
                      ))
                    }
                  ) })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-white/20 px-6 py-6 flex-shrink-0 bg-[#1E0A3C]/95", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: "/contact",
                      onClick: () => setMobile(false),
                      className: "block w-full text-center bg-[#F472B6] hover:bg-[#EC4899] text-[#1E0A3C] font-bold py-3 rounded-full transition-all duration-200 mb-6",
                      children: "Talk to Our Team"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-white/70 text-sm space-y-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-xs uppercase tracking-wide mb-1", children: "Phone" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: SITE.phone })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-xs uppercase tracking-wide mb-1", children: "Email" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: SITE.email })
                    ] })
                  ] })
                ] })
              ]
            }
          )
        ] }) })
      ]
    }
  );
}
const COMPANY_LINKS = [
  { label: "About The Bot", to: "/about" },
  { label: "Our Projects", to: "/projects" },
  { label: "Industries", to: "/industries" },
  { label: "Learning Centre", to: "/learning" },
  { label: "Consultancy", to: "/services" },
  { label: "Blog & Insights", to: "/blog" },
  { label: "Careers", to: "/careers" },
  { label: "Talk to Our Team", to: "/contact" }
];
const INDUSTRY_LINKS = [
  "Manufacturing",
  "Education",
  "Healthcare",
  "Retail & E-Commerce",
  "Logistics",
  "Finance & Trading",
  "Information Technology",
  "Agriculture",
  "Government"
];
const SERVICE_LINKS = NAV_SERVICES[0].links.slice(0, 9);
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "bg-[#1E0A3C] text-white pt-16 pb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 lg:px-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/logo1.png", alt: "The Bot logo", className: "h-12 w-auto" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-sm mt-3 mb-6 max-w-xs", children: "Building the enterprise software that runs modern businesses." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://www.linkedin.com/company/the-bot-agency-india/",
              target: "_blank",
              rel: "noopener noreferrer",
              "aria-label": "LinkedIn",
              className: "w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#F472B6]/30 transition",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Linkedin, { size: 16, className: "text-white/80" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://www.instagram.com/thebot.agency/",
              target: "_blank",
              rel: "noopener noreferrer",
              "aria-label": "Instagram",
              className: "w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#F472B6]/30 transition",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { size: 16, className: "text-white/80" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://www.facebook.com/profile.php?id=61573600355011",
              target: "_blank",
              rel: "noopener noreferrer",
              "aria-label": "Facebook",
              className: "w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#F472B6]/30 transition",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facebook, { size: 16, className: "text-white/80" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://www.youtube.com/@TheBotAgency",
              target: "_blank",
              rel: "noopener noreferrer",
              "aria-label": "YouTube",
              className: "w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#F472B6]/30 transition",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Youtube, { size: 16, className: "text-white/80" })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[#F472B6] font-semibold text-xs uppercase tracking-[0.18em] mb-4", children: "Services" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: SERVICE_LINKS.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/services",
            className: "text-white/60 text-sm hover:text-[#F472B6] transition",
            children: l
          }
        ) }, l)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[#F472B6] font-semibold text-xs uppercase tracking-[0.18em] mb-4", children: "Company" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: COMPANY_LINKS.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: item.to,
            className: "text-white/60 text-sm hover:text-[#F472B6] transition",
            children: item.label
          }
        ) }, item.label)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[#F472B6] font-semibold text-xs uppercase tracking-[0.18em] mb-4", children: "Industries" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: INDUSTRY_LINKS.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/industries",
            className: "text-white/60 text-sm hover:text-[#F472B6] transition",
            children: l
          }
        ) }, l)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[#F472B6] font-semibold text-xs uppercase tracking-[0.18em] mb-4", children: "Get In Touch" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-white/60 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14, className: "mt-1 shrink-0" }),
            "Mumbai, Maharashtra (Head Office)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14, className: "mt-1 shrink-0" }),
            "Tirunelveli, Tamil Nadu"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14, className: "mt-1 shrink-0" }),
            "Anna Nagar, Chennai"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 14, className: "mt-1 shrink-0" }),
            SITE.phone
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 14, className: "mt-1 shrink-0" }),
            SITE.email
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { size: 14, className: "mt-1 shrink-0" }),
            SITE.website
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row gap-3 md:gap-0 justify-between items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white/40 text-sm", children: "© 2025 The Bot Agency. All rights reserved." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-white/40 text-sm flex gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "hover:text-white/70", children: "Privacy Policy" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "hover:text-white/70", children: "Terms of Service" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "hover:text-white/70", children: "Sitemap" })
      ] })
    ] })
  ] }) });
}
function WhatsAppButton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "a",
    {
      href: `https://wa.me/${SITE.whatsapp}`,
      target: "_blank",
      rel: "noreferrer",
      "aria-label": "Chat with us on WhatsApp",
      className: "fixed bottom-6 right-6 z-50 w-12 h-12 bg-[#25D366] rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 24, className: "text-white" })
    }
  );
}
function SideCTA() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, x: 28 },
      animate: { opacity: 1, x: 0 },
      transition: { duration: 0.45, ease: "easeOut" },
      className: "fixed right-0 top-1/2 z-50 hidden -translate-y-1/2 md:block",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/contact",
          "aria-label": "Talk to Our Team",
          className: "group flex h-[208px] w-[52px] origin-right flex-col items-center justify-between rounded-l-[20px] rounded-r-none bg-[#0C73B8] py-3.5 text-white shadow-[0_18px_45px_rgba(12,115,184,0.28)] transition-transform duration-300 hover:scale-[1.02] hover:bg-[#117CC1]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition group-hover:bg-white/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 20, strokeWidth: 1.9 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex flex-1 items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "whitespace-nowrap text-[18px] font-medium tracking-tight [writing-mode:vertical-rl]", children: "Talk to Our Team" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Open contact page" })
          ]
        }
      )
    }
  );
}
const Toaster = ({ ...props }) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Toaster$1,
    {
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      },
      ...props
    }
  );
};
const POSTS = [
  {
    title: "How Strong Branding Improves SEO Rankings & Organic Traffic by 40%+",
    slug: "branding-and-seo-success",
    category: "SEO & Branding",
    excerpt: "Learn how brand authority signals improve SEO rankings. Discover the strategic connection between branding and search engine optimization that drives sustainable organic growth.",
    date: "June 11, 2026",
    readingTime: "10 min read",
    author: "The Bot Agency",
    tags: [
      "branding",
      "seo",
      "digital marketing",
      "brand authority",
      "organic growth",
      "search engine optimization"
    ],
    image: "/Blog 1.png",
    gradient: "from-[#2563EB] via-[#7C3AED] to-[#EC4899]",
    content: [
      {
        type: "heading",
        text: "Introduction"
      },
      {
        type: "paragraph",
        text: "When businesses think about SEO, the focus usually goes straight to keywords, backlinks, and technical optimization. While those elements matter, there’s another factor that quietly influences search performance more than most companies realize — branding."
      },
      {
        type: "paragraph",
        text: "A strong brand doesn’t just help people remember your business. It also sends trust signals to search engines. In today’s competitive digital landscape, branding and SEO are no longer separate strategies. They work together to build visibility, authority, and long-term growth."
      },
      {
        type: "paragraph",
        text: "For businesses trying to rank higher on search engines while building customer trust, understanding this relationship is essential."
      },
      {
        type: "heading",
        text: "Problem Statement"
      },
      {
        type: "paragraph",
        text: "Many businesses invest heavily in SEO but still struggle to achieve sustainable rankings or quality traffic. The common issue is that their SEO strategy is disconnected from their brand identity."
      },
      {
        type: "paragraph",
        text: "Here’s what typically happens:"
      },
      {
        type: "list",
        items: [
          "Websites rank temporarily but fail to retain visitors",
          "Users don’t recognize or trust the brand",
          "Click-through rates remain low despite high impressions",
          "Content feels generic and lacks authority",
          "Competitors with stronger brand presence outperform them over time"
        ]
      },
      {
        type: "paragraph",
        text: "Search engines are becoming smarter. They no longer evaluate websites based only on keywords. User behavior, engagement, trust, authority, and brand recognition now play a major role in determining rankings."
      },
      {
        type: "paragraph",
        text: "Without strong branding, SEO efforts often become short-term wins instead of long-term business growth."
      },
      {
        type: "heading",
        text: "How We Solve"
      },
      {
        type: "paragraph",
        text: "At The Bot Agency, we approach SEO differently. Instead of treating branding and SEO as separate departments, we combine both into a unified digital growth strategy."
      },
      {
        type: "heading",
        text: "1. Building Brand Authority"
      },
      {
        type: "paragraph",
        text: "We help businesses create a clear and consistent brand voice across their website, content, and digital platforms. This improves user trust and increases engagement metrics that search engines value."
      },
      {
        type: "heading",
        text: "2. Creating Search-Focused Brand Content"
      },
      {
        type: "paragraph",
        text: "Our content strategies are designed not only to rank but also to strengthen brand identity. We create content that answers user intent while positioning businesses as industry leaders."
      },
      {
        type: "heading",
        text: "3. Improving User Experience"
      },
      {
        type: "paragraph",
        text: "Strong branding creates familiarity and trust. Combined with SEO optimization, this leads to:"
      },
      {
        type: "list",
        items: [
          "Better click-through rates",
          "Longer session durations",
          "Lower bounce rates",
          "Higher conversions"
        ]
      },
      {
        type: "paragraph",
        text: "These behavioral signals contribute directly to improved search rankings."
      },
      {
        type: "heading",
        text: "4. Data-Driven SEO Strategy"
      },
      {
        type: "paragraph",
        text: "We analyze search trends, competitor positioning, and audience behavior to build campaigns that support both visibility and brand growth."
      },
      {
        type: "heading",
        text: "5. Long-Term Organic Growth"
      },
      {
        type: "paragraph",
        text: "Instead of chasing short-term ranking tricks, we focus on sustainable SEO strategies that strengthen brand credibility over time."
      },
      {
        type: "quote",
        text: "The strongest SEO strategies are built on strong brands. Visibility attracts visitors, but trust turns them into customers."
      },
      {
        type: "paragraph",
        text: "To understand how your website performs from both a branding and SEO perspective, get a free website audit here: https://freeaudit.thebot.agency/"
      },
      {
        type: "heading",
        text: "Case Study"
      },
      {
        type: "paragraph",
        text: "A growing service-based business approached The Bot Agency after experiencing stagnant organic traffic despite ongoing SEO efforts."
      },
      {
        type: "heading",
        text: "Challenges"
      },
      {
        type: "list",
        items: [
          "Low brand recognition",
          "Weak content engagement",
          "High bounce rates",
          "Inconsistent messaging across pages"
        ]
      },
      {
        type: "heading",
        text: "Our Strategy"
      },
      {
        type: "list",
        items: [
          "Refined their brand positioning",
          "Redesigned content around customer intent",
          "Improved website structure and on-page SEO",
          "Created authority-driven content aligned with their industry expertise"
        ]
      },
      {
        type: "heading",
        text: "Results Within 6 Months"
      },
      {
        type: "list",
        items: [
          "Significant increase in organic traffic",
          "Higher keyword rankings for competitive search terms",
          "Improved user engagement metrics",
          "Better lead conversion rates",
          "Stronger online brand recognition"
        ]
      },
      {
        type: "paragraph",
        text: "The biggest transformation wasn’t just traffic growth — it was the increase in trust and authority that made SEO performance more sustainable."
      },
      {
        type: "heading",
        text: "Conclusion"
      },
      {
        type: "paragraph",
        text: "SEO may help businesses get discovered, but branding is what builds trust and long-term authority. The most successful digital strategies combine both to create sustainable visibility, stronger customer relationships, and higher conversion rates."
      },
      {
        type: "paragraph",
        text: "Businesses that align their branding with SEO efforts are more likely to stand out in competitive markets and maintain strong search performance over time."
      },
      {
        type: "paragraph",
        text: "If you want to identify the gaps affecting your website’s branding and SEO performance, start with a free website audit today: https://freeaudit.thebot.agency/"
      }
    ],
    faqs: [
      {
        question: "Why is branding important for SEO?",
        answer: "Branding helps improve trust, recognition, and user engagement, which are important ranking signals for search engines. A strong brand can increase click-through rates, reduce bounce rates, and improve overall SEO performance."
      },
      {
        question: "Can SEO work without strong branding?",
        answer: "SEO can generate short-term visibility without branding, but long-term success becomes difficult. Businesses with weak branding often struggle with low engagement, poor trust, and inconsistent conversions."
      },
      {
        question: "How does branding improve search engine rankings?",
        answer: "Strong branding increases user trust and authority. When users spend more time on a website, engage with content, and recognize a brand, search engines interpret those signals positively and may reward the website with better rankings."
      },
      {
        question: "What are the biggest mistakes businesses make with SEO and branding?",
        answer: "Many businesses focus only on technical SEO and keywords while ignoring brand messaging, consistency, and user experience. This creates traffic without building authority or trust."
      },
      {
        question: "How can businesses improve both branding and SEO together?",
        answer: "Businesses should create consistent messaging, publish high-quality content, improve website experience, and build authority within their industry. Combining these efforts creates stronger long-term SEO performance and brand recognition."
      }
    ]
  },
  {
    title: "Lazy Loading & SEO: Why It Matters for Core Web Vitals & Rankings (2024)",
    slug: "lazy-loading-seo-and-website-performance",
    category: "SEO & Web Performance",
    excerpt: "Lazy loading impacts Core Web Vitals and SEO rankings. Discover how to implement lazy loading correctly without harming search visibility or indexing.",
    date: "June 11, 2026",
    readingTime: "9 min read",
    author: "The Bot Agency",
    tags: [
      "lazy loading",
      "seo",
      "website performance",
      "core web vitals",
      "page speed",
      "technical seo"
    ],
    image: "/Blog 2.png",
    gradient: "from-[#0EA5E9] via-[#3B82F6] to-[#8B5CF6]",
    content: [
      {
        type: "heading",
        text: "Introduction"
      },
      {
        type: "paragraph",
        text: "In today's digital landscape, website speed plays a critical role in both user experience and search engine rankings. Visitors expect web pages to load quickly, and search engines prioritize websites that deliver a seamless browsing experience. As websites become more media-rich with images, videos, and interactive content, maintaining fast loading times becomes increasingly challenging."
      },
      {
        type: "paragraph",
        text: "One effective solution is lazy loading, a technique that delays the loading of non-essential content until users scroll to it. While lazy loading can significantly improve website performance, businesses must ensure it is implemented correctly to avoid potential SEO issues. Understanding the relationship between lazy loading, SEO, and website performance is essential for maximizing online visibility and user engagement."
      },
      {
        type: "heading",
        text: "Problem Statement"
      },
      {
        type: "paragraph",
        text: "Many websites struggle with slow loading speeds due to large images, embedded videos, and heavy page elements. These performance issues can lead to:"
      },
      {
        type: "list",
        items: [
          "Increased bounce rates",
          "Lower user engagement",
          "Reduced conversion rates",
          "Poor mobile experiences",
          "Lower search engine rankings"
        ]
      },
      {
        type: "paragraph",
        text: "To address these challenges, website owners often implement lazy loading. However, when configured incorrectly, lazy loading can create SEO problems such as:"
      },
      {
        type: "list",
        items: [
          "Search engines failing to discover important content",
          "Images not appearing in image search results",
          "Reduced crawlability",
          "Incomplete indexing of key page elements"
        ]
      },
      {
        type: "paragraph",
        text: "The challenge is finding a way to improve website speed without negatively impacting search engine visibility."
      },
      {
        type: "heading",
        text: "How We Solve It"
      },
      {
        type: "paragraph",
        text: "A successful lazy loading strategy requires a balance between performance optimization and SEO best practices."
      },
      {
        type: "heading",
        text: "Prioritize Critical Content"
      },
      {
        type: "paragraph",
        text: "Content that appears immediately when a page loads should be displayed without delay. This ensures visitors can access important information quickly and improves user experience."
      },
      {
        type: "heading",
        text: "Implement SEO-Friendly Lazy Loading"
      },
      {
        type: "paragraph",
        text: "Modern lazy loading techniques allow search engines to crawl and index content effectively while still reducing the amount of data loaded during the initial page visit."
      },
      {
        type: "heading",
        text: "Optimize Images and Media"
      },
      {
        type: "paragraph",
        text: "Combining lazy loading with image compression, next-generation image formats, and efficient media delivery creates substantial performance improvements."
      },
      {
        type: "heading",
        text: "Improve Core Web Vitals"
      },
      {
        type: "paragraph",
        text: "Proper lazy loading can positively impact key performance metrics, including:"
      },
      {
        type: "list",
        items: [
          "Largest Contentful Paint (LCP)",
          "Interaction to Next Paint (INP)",
          "Cumulative Layout Shift (CLS)"
        ]
      },
      {
        type: "paragraph",
        text: "These metrics directly influence both user satisfaction and search rankings."
      },
      {
        type: "heading",
        text: "Monitor Performance Continuously"
      },
      {
        type: "paragraph",
        text: "Website performance and SEO should be monitored regularly to ensure that optimization efforts continue delivering results as content grows and user behavior evolves."
      },
      {
        type: "quote",
        text: "The fastest websites are not those that load everything instantly, but those that load the right content at the right time."
      },
      {
        type: "paragraph",
        text: "To identify performance bottlenecks and SEO issues affecting your website, request a free website audit at: https://freeaudit.thebot.agency/"
      },
      {
        type: "heading",
        text: "Case Study"
      },
      {
        type: "heading",
        text: "Improving Performance for a Content-Heavy Website"
      },
      {
        type: "paragraph",
        text: "A business operating a content-rich website experienced declining engagement despite publishing high-quality content regularly. Analysis revealed that large images and media assets were slowing page load times, particularly on mobile devices."
      },
      {
        type: "heading",
        text: "Challenges"
      },
      {
        type: "list",
        items: [
          "Slow page speed across multiple pages",
          "Poor Core Web Vitals scores",
          "High bounce rates",
          "Reduced user engagement"
        ]
      },
      {
        type: "heading",
        text: "Solution"
      },
      {
        type: "list",
        items: [
          "Lazy loading for below-the-fold images",
          "Image compression and optimization",
          "Improved content delivery",
          "Performance testing and monitoring"
        ]
      },
      {
        type: "heading",
        text: "Results"
      },
      {
        type: "list",
        items: [
          "Faster page loading times",
          "Improved user engagement",
          "Better mobile performance",
          "Lower bounce rates",
          "Increased organic search visibility"
        ]
      },
      {
        type: "paragraph",
        text: "The improvements demonstrated how proper lazy loading can enhance both website performance and SEO outcomes when executed correctly."
      },
      {
        type: "heading",
        text: "Conclusion"
      },
      {
        type: "paragraph",
        text: "Lazy loading is a valuable performance optimization technique that helps websites load faster, improve user experiences, and support better search engine rankings. However, the benefits are only realized when it is implemented with SEO considerations in mind. Businesses that focus solely on speed without considering crawlability and indexing can unintentionally limit their search visibility."
      },
      {
        type: "paragraph",
        text: "By adopting SEO-friendly lazy loading practices, organizations can achieve the best of both worlds: faster websites and stronger organic performance. Regular audits and performance assessments are essential for identifying opportunities and ensuring that optimization efforts continue delivering results."
      },
      {
        type: "paragraph",
        text: "Want to find out whether your website's lazy loading strategy is helping or hurting your SEO? Get a free website audit today: https://freeaudit.thebot.agency/"
      }
    ],
    faqs: [
      {
        question: "What is lazy loading in web development?",
        answer: "Lazy loading is a performance optimization technique that delays the loading of images, videos, and other non-critical content until users scroll to that section of the page. This helps reduce initial page load times and improves user experience."
      },
      {
        question: "Does lazy loading improve SEO?",
        answer: "Yes, when implemented correctly. Lazy loading can improve page speed and Core Web Vitals, which are important ranking factors. However, poor implementation may prevent search engines from indexing important content."
      },
      {
        question: "Can lazy loading hurt website rankings?",
        answer: "It can if search engines cannot access or crawl important images and page elements. Using SEO-friendly lazy loading methods ensures content remains discoverable while improving performance."
      },
      {
        question: "How does lazy loading affect Core Web Vitals?",
        answer: "Lazy loading can improve metrics such as Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and overall page responsiveness by reducing the amount of content loaded initially."
      },
      {
        question: "Which website elements should use lazy loading?",
        answer: "Below-the-fold images, videos, embedded content, and non-critical page elements are ideal candidates for lazy loading. Critical content visible when the page first loads should not be delayed."
      }
    ]
  },
  {
    title: "Competitor SEO Analysis: Find High-Value Keywords & Ranking Opportunities",
    slug: "analyze-competitor-seo-strategies-effectively",
    category: "SEO Strategy",
    excerpt: "Master competitor SEO analysis to identify keyword gaps, reverse-engineer rankings, and discover untapped opportunities for your website.",
    date: "June 11, 2026",
    readingTime: "10 min read",
    author: "The Bot Agency",
    tags: [
      "competitor seo",
      "seo analysis",
      "keyword research",
      "backlinks",
      "technical seo",
      "organic growth"
    ],
    image: "/Blog 3.png",
    gradient: "from-[#2563EB] via-[#7C3AED] to-[#EC4899]",
    content: [
      {
        type: "heading",
        text: "Introduction"
      },
      {
        type: "paragraph",
        text: "In today's competitive digital landscape, achieving strong search engine rankings requires more than optimizing your own website. Businesses that consistently outperform competitors in search results understand one crucial principle: successful SEO starts with understanding what is already working in your market."
      },
      {
        type: "paragraph",
        text: "Competitor SEO analysis helps businesses uncover valuable insights into keyword strategies, content performance, backlink opportunities, and technical optimizations that drive organic traffic. By studying competitors' strengths and weaknesses, companies can identify gaps, refine their SEO approach, and create a roadmap for sustainable growth."
      },
      {
        type: "paragraph",
        text: "Understanding your competitors' SEO strategies allows you to make informed decisions, prioritize the right opportunities, and stay ahead in an increasingly crowded online marketplace."
      },
      {
        type: "heading",
        text: "Problem Statement"
      },
      {
        type: "paragraph",
        text: "Many businesses invest time and resources into SEO but struggle to see consistent improvements in rankings, traffic, and conversions. Some of the most common challenges include:"
      },
      {
        type: "list",
        items: [
          "Targeting keywords that do not generate qualified traffic.",
          "Creating content without understanding what users are searching for.",
          "Missing valuable backlink opportunities that competitors are leveraging.",
          "Overlooking technical SEO issues that impact visibility.",
          "Lacking insights into the strategies driving competitor success."
        ]
      },
      {
        type: "paragraph",
        text: "Without a clear understanding of competitor SEO performance, businesses often rely on assumptions rather than data, resulting in slower growth and missed opportunities."
      },
      {
        type: "heading",
        text: "How We Solve It"
      },
      {
        type: "paragraph",
        text: "A structured competitor SEO analysis helps uncover actionable insights that can improve your search performance and strengthen your digital presence."
      },
      {
        type: "heading",
        text: "1. Analyze Competitor Keywords"
      },
      {
        type: "paragraph",
        text: "Review the keywords competitors are ranking for and identify valuable opportunities that your website may be missing. This helps prioritize content and optimization efforts around high-intent search terms."
      },
      {
        type: "heading",
        text: "2. Evaluate Content Strategies"
      },
      {
        type: "paragraph",
        text: "Study the content that performs best for competitors to understand:"
      },
      {
        type: "list",
        items: [
          "Topics attracting the most traffic",
          "Content depth and structure",
          "Search intent alignment",
          "Content formats driving engagement"
        ]
      },
      {
        type: "paragraph",
        text: "These insights can help create more relevant and competitive content."
      },
      {
        type: "heading",
        text: "3. Review Backlink Profiles"
      },
      {
        type: "paragraph",
        text: "Backlinks continue to play a critical role in search rankings. Analyzing competitor backlink profiles can reveal:"
      },
      {
        type: "list",
        items: [
          "High-authority websites linking to competitors",
          "Potential outreach opportunities",
          "Industry-relevant link-building sources",
          "Content that naturally attracts backlinks"
        ]
      },
      {
        type: "heading",
        text: "4. Benchmark Technical SEO Performance"
      },
      {
        type: "paragraph",
        text: "Compare technical SEO elements such as:"
      },
      {
        type: "list",
        items: [
          "Website speed",
          "Mobile responsiveness",
          "Internal linking structure",
          "Crawlability and indexing",
          "Core Web Vitals performance"
        ]
      },
      {
        type: "paragraph",
        text: "This helps identify areas where improvements can enhance search visibility."
      },
      {
        type: "heading",
        text: "5. Discover Untapped Opportunities"
      },
      {
        type: "paragraph",
        text: "The goal isn't to copy competitors but to identify gaps and opportunities they may have overlooked. This creates a pathway to build a stronger and more effective SEO strategy."
      },
      {
        type: "paragraph",
        text: "To understand your website's current SEO performance and identify growth opportunities, you can get a free website audit here: https://freeaudit.thebot.agency/"
      },
      {
        type: "heading",
        text: "Case Study"
      },
      {
        type: "heading",
        text: "Challenge"
      },
      {
        type: "paragraph",
        text: "A growing service-based business experienced stagnant organic traffic despite consistently publishing content and investing in SEO efforts."
      },
      {
        type: "heading",
        text: "Analysis"
      },
      {
        type: "paragraph",
        text: "A detailed competitor SEO review revealed:"
      },
      {
        type: "list",
        items: [
          "Several high-value keywords were not being targeted.",
          "Competitor content better matched user search intent.",
          "Important backlink opportunities were being missed.",
          "Technical SEO issues were limiting visibility."
        ]
      },
      {
        type: "heading",
        text: "Strategy Implementation"
      },
      {
        type: "paragraph",
        text: "The business focused on:"
      },
      {
        type: "list",
        items: [
          "Expanding keyword targeting based on competitor insights.",
          "Creating more comprehensive content around high-opportunity topics.",
          "Improving technical SEO performance.",
          "Building authority through strategic backlink acquisition."
        ]
      },
      {
        type: "heading",
        text: "Results"
      },
      {
        type: "paragraph",
        text: "Within six months, the business achieved:"
      },
      {
        type: "list",
        items: [
          "Increased organic traffic.",
          "Higher rankings for competitive keywords.",
          "Improved lead generation from search.",
          "Stronger visibility compared to key competitors."
        ]
      },
      {
        type: "paragraph",
        text: "The results demonstrated how competitor SEO analysis can uncover opportunities that directly contribute to business growth."
      },
      {
        type: "heading",
        text: "Conclusion"
      },
      {
        type: "paragraph",
        text: "Competitor SEO analysis is one of the most effective ways to strengthen your search strategy and accelerate organic growth. By understanding how competitors attract traffic, rank for valuable keywords, and build authority, businesses can make smarter decisions and focus on strategies that deliver measurable results."
      },
      {
        type: "paragraph",
        text: "Rather than relying on guesswork, a data-driven competitor analysis approach helps identify opportunities, eliminate weaknesses, and create a clear roadmap for SEO success."
      },
      {
        type: "paragraph",
        text: "If you're ready to uncover hidden SEO opportunities and understand how your website compares to competitors, start with a free website audit today: https://freeaudit.thebot.agency/"
      }
    ],
    faqs: [
      {
        question: "What is competitor SEO analysis?",
        answer: "Competitor SEO analysis is the process of evaluating your competitors' keywords, content, backlinks, and technical SEO strategies to identify opportunities that can improve your own search engine rankings and organic traffic."
      },
      {
        question: "Why is competitor SEO analysis important?",
        answer: "It helps businesses understand what is working in their industry, discover keyword opportunities, identify content gaps, and create more effective SEO strategies based on real market data."
      },
      {
        question: "Which SEO factors should be analyzed when reviewing competitors?",
        answer: "The most important factors include keyword rankings, content performance, backlink profiles, domain authority, technical SEO elements, internal linking structures, and user experience metrics."
      },
      {
        question: "How often should competitor SEO analysis be conducted?",
        answer: "Businesses should perform competitor SEO analysis at least quarterly. However, highly competitive industries may benefit from monthly reviews to stay ahead of changing search trends."
      },
      {
        question: "How can competitor SEO analysis improve rankings?",
        answer: "By identifying successful keywords, uncovering backlink opportunities, improving content quality, and addressing technical SEO gaps, businesses can strengthen their search visibility and outperform competitors."
      }
    ]
  },
  {
    title: "Complete Pre-Launch SEO Checklist: 50+ Technical & On-Page Requirements",
    slug: "advanced-seo-checklists-website-launch-projects",
    category: "Technical SEO",
    excerpt: "New website launch SEO checklist: technical requirements, canonical tags, structured data, mobile optimization, and on-page best practices.",
    date: "June 11, 2026",
    readingTime: "12 min read",
    author: "The Bot Agency",
    tags: [
      "website launch seo",
      "technical seo",
      "core web vitals",
      "seo checklist",
      "website migration",
      "search visibility"
    ],
    image: "/Blog 4.png",
    gradient: "from-[#0EA5E9] via-[#6366F1] to-[#8B5CF6]",
    content: [
      {
        type: "heading",
        text: "Introduction"
      },
      {
        type: "paragraph",
        text: "Launching a new website is an exciting milestone for any business. However, even the most visually appealing and technically sophisticated website can struggle to generate traffic if SEO is overlooked during the launch process. Search engines need clear signals to understand, index, and rank your website effectively. Missing critical SEO elements during launch can lead to indexing issues, ranking drops, poor user experience, and lost business opportunities."
      },
      {
        type: "paragraph",
        text: "A successful website launch requires careful planning, technical precision, and a comprehensive SEO strategy to ensure your site is fully optimized from day one. An advanced SEO checklist helps businesses avoid common pitfalls and create a strong foundation for long-term organic growth."
      },
      {
        type: "heading",
        text: "Problem Statement"
      },
      {
        type: "paragraph",
        text: "Many businesses focus heavily on design, functionality, and content while underestimating the importance of launch-stage SEO. As a result, common issues often arise:"
      },
      {
        type: "list",
        items: [
          "Search engines fail to index important pages.",
          "Broken links and redirect errors create poor user experiences.",
          "Metadata is missing or duplicated across pages.",
          "Website speed and Core Web Vitals are not optimized.",
          "Mobile usability issues negatively impact rankings.",
          "Structured data implementation is incomplete or incorrect.",
          "Existing rankings are lost during website migrations.",
          "Analytics and tracking systems are not properly configured."
        ]
      },
      {
        type: "paragraph",
        text: "These mistakes can significantly impact search visibility, website performance, and lead generation during the critical weeks following launch."
      },
      {
        type: "heading",
        text: "How We Solve It"
      },
      {
        type: "paragraph",
        text: "A structured SEO launch process helps eliminate risks and ensures every critical element is addressed before and after deployment."
      },
      {
        type: "heading",
        text: "1. Technical SEO Verification"
      },
      {
        type: "paragraph",
        text: "Before launch, conduct a complete technical audit to ensure:"
      },
      {
        type: "list",
        items: [
          "Proper robots.txt configuration",
          "XML sitemap generation and validation",
          "Crawlability and indexability checks",
          "Canonical tag implementation",
          "HTTPS verification",
          "Redirect mapping and testing"
        ]
      },
      {
        type: "heading",
        text: "2. On-Page SEO Optimization"
      },
      {
        type: "paragraph",
        text: "Every important page should include:"
      },
      {
        type: "list",
        items: [
          "Optimized title tags",
          "Compelling meta descriptions",
          "Proper heading structure (H1-H6)",
          "Keyword-focused content optimization",
          "Internal linking strategy",
          "Image optimization and alt text"
        ]
      },
      {
        type: "heading",
        text: "3. Performance & Core Web Vitals Review"
      },
      {
        type: "paragraph",
        text: "Evaluate:"
      },
      {
        type: "list",
        items: [
          "Page speed performance",
          "Mobile responsiveness",
          "Largest Contentful Paint (LCP)",
          "Interaction to Next Paint (INP)",
          "Cumulative Layout Shift (CLS)"
        ]
      },
      {
        type: "paragraph",
        text: "These metrics directly impact both rankings and user experience."
      },
      {
        type: "heading",
        text: "4. Analytics & Tracking Setup"
      },
      {
        type: "paragraph",
        text: "Verify:"
      },
      {
        type: "list",
        items: [
          "Google Analytics implementation",
          "Conversion tracking",
          "Event tracking",
          "Goal configuration",
          "Search Console integration"
        ]
      },
      {
        type: "heading",
        text: "5. Post-Launch Monitoring"
      },
      {
        type: "paragraph",
        text: "SEO efforts should continue after deployment by monitoring:"
      },
      {
        type: "list",
        items: [
          "Indexing status",
          "Crawl errors",
          "Traffic trends",
          "Ranking fluctuations",
          "Technical issues"
        ]
      },
      {
        type: "paragraph",
        text: "For businesses that want to identify hidden SEO issues before launch, a comprehensive free audit can provide valuable insights: https://freeaudit.thebot.agency/"
      }
    ],
    faqs: [
      {
        question: "Why is SEO important before launching a website?",
        answer: "SEO is essential before launch because it helps search engines properly crawl, index, and rank your website. Without SEO preparation, businesses may experience traffic loss, indexing issues, and poor search visibility from day one."
      },
      {
        question: "What should be included in a website launch SEO checklist?",
        answer: "A website launch SEO checklist should include technical SEO audits, XML sitemap validation, robots.txt review, redirect mapping, metadata optimization, mobile responsiveness checks, Core Web Vitals improvements, and analytics setup."
      },
      {
        question: "How can website migrations affect SEO rankings?",
        answer: "Website migrations can negatively impact rankings if redirects are not properly implemented or if important pages are not optimized. A detailed migration strategy helps preserve rankings and maintain organic traffic."
      },
      {
        question: "What are Core Web Vitals and why do they matter?",
        answer: "Core Web Vitals are performance metrics that measure user experience, including page load speed, interactivity, and visual stability. Google uses these signals as ranking factors, making them important for SEO success."
      },
      {
        question: "Why should businesses perform a post-launch SEO audit?",
        answer: "A post-launch SEO audit helps identify indexing problems, crawl errors, broken links, ranking fluctuations, and technical issues that may arise after deployment, ensuring long-term website performance and visibility."
      }
    ]
  },
  {
    title: "AI Search Engines & SEO: How to Rank in ChatGPT, Perplexity & Beyond",
    slug: "seo-ai-search-generative-engines",
    category: "AI SEO",
    excerpt: "SEO strategy for AI-powered search and generative engines. Optimize for ChatGPT, Perplexity, Claude, and future AI search platforms.",
    date: "June 11, 2026",
    readingTime: "11 min read",
    author: "The Bot Agency",
    tags: [
      "ai seo",
      "generative search",
      "ai search optimization",
      "technical seo",
      "topical authority",
      "future of seo"
    ],
    image: "/Blog 5.png",
    gradient: "from-[#2563EB] via-[#7C3AED] to-[#EC4899]",
    content: [
      {
        type: "heading",
        text: "Introduction"
      },
      {
        type: "paragraph",
        text: "Search is evolving faster than ever. With the rise of AI-powered search experiences and generative engines, users are increasingly receiving direct, conversational answers instead of traditional lists of website links. Platforms powered by large language models can synthesize information from multiple sources, helping users find answers faster and more efficiently."
      },
      {
        type: "paragraph",
        text: "This shift is changing how businesses approach online visibility. Ranking on search engines remains important, but brands must now also ensure their content is discoverable, understandable, and trustworthy enough to be referenced by AI systems. As generative search becomes more prevalent, organizations need to rethink their SEO strategies to remain competitive."
      },
      {
        type: "heading",
        text: "Problem Statement"
      },
      {
        type: "paragraph",
        text: "Many businesses continue to rely on SEO strategies designed for traditional search engines. While these methods still have value, they may not be sufficient in an environment where AI engines generate answers instead of simply displaying links."
      },
      {
        type: "paragraph",
        text: "Common challenges include:"
      },
      {
        type: "heading",
        text: "Declining Organic Traffic"
      },
      {
        type: "paragraph",
        text: "AI-generated responses can answer user questions directly, reducing the need for users to click through to websites."
      },
      {
        type: "heading",
        text: "Reduced Brand Visibility"
      },
      {
        type: "paragraph",
        text: "Even businesses with strong search rankings may not appear in AI-generated responses if their content lacks authority, context, or structured information."
      },
      {
        type: "heading",
        text: "Changing User Behavior"
      },
      {
        type: "paragraph",
        text: "Users are increasingly searching with natural language questions rather than short keyword phrases, requiring a different content strategy."
      },
      {
        type: "heading",
        text: "Lack of AI Search Readiness"
      },
      {
        type: "paragraph",
        text: "Many websites are not optimized for how generative engines evaluate, understand, and surface content."
      },
      {
        type: "paragraph",
        text: "Without adapting to these changes, businesses risk losing visibility, traffic, and potential customers as AI-powered search continues to grow."
      },
      {
        type: "heading",
        text: "How We Solve"
      },
      {
        type: "paragraph",
        text: "To succeed in the age of AI search, businesses need a strategy that goes beyond traditional SEO."
      },
      {
        type: "paragraph",
        text: "Our approach focuses on:"
      },
      {
        type: "heading",
        text: "Building Topical Authority"
      },
      {
        type: "paragraph",
        text: "Creating comprehensive, trustworthy content that demonstrates expertise and provides complete answers to user questions."
      },
      {
        type: "heading",
        text: "Optimizing for Conversational Search"
      },
      {
        type: "paragraph",
        text: "Developing content that aligns with how people naturally ask questions and how AI engines interpret intent."
      },
      {
        type: "heading",
        text: "Strengthening Technical Foundations"
      },
      {
        type: "paragraph",
        text: "Ensuring websites are properly structured, easy to crawl, fast-loading, and enriched with relevant schema markup."
      },
      {
        type: "heading",
        text: "Enhancing Entity Recognition"
      },
      {
        type: "paragraph",
        text: "Helping search engines and AI systems clearly understand a brand, its services, and its expertise."
      },
      {
        type: "heading",
        text: "Continuous Performance Analysis"
      },
      {
        type: "paragraph",
        text: "Monitoring visibility across evolving search environments and refining strategies based on emerging trends and opportunities."
      },
      {
        type: "paragraph",
        text: "By combining technical SEO, content strategy, and AI-focused optimization, businesses can improve their chances of being surfaced and referenced in generative search results."
      },
      {
        type: "heading",
        text: "Case Study"
      },
      {
        type: "heading",
        text: "B2B Technology Company Expands Visibility Beyond Traditional Search"
      },
      {
        type: "paragraph",
        text: "A growing B2B technology company noticed that while its website ranked well for several competitive keywords, overall lead generation had plateaued."
      },
      {
        type: "heading",
        text: "Challenges"
      },
      {
        type: "list",
        items: [
          "Strong keyword rankings but limited growth in qualified traffic",
          "Minimal visibility within emerging AI-powered search experiences",
          "Content focused heavily on keywords rather than comprehensive answers",
          "Increasing competition from larger industry players"
        ]
      },
      {
        type: "heading",
        text: "Solution"
      },
      {
        type: "list",
        items: [
          "Expanding content depth and topical coverage",
          "Optimizing pages for conversational search queries",
          "Improving technical SEO and structured data",
          "Strengthening authority signals across key topics"
        ]
      },
      {
        type: "heading",
        text: "Results"
      },
      {
        type: "paragraph",
        text: "Within several months, the company experienced:"
      },
      {
        type: "list",
        items: [
          "Increased visibility across AI-driven search experiences",
          "Improved engagement from high-intent visitors",
          "Growth in qualified lead generation",
          "Stronger authority within its industry niche"
        ]
      },
      {
        type: "paragraph",
        text: "The company was able to future-proof its search strategy and improve discoverability across both traditional and AI-powered search environments."
      },
      {
        type: "heading",
        text: "Conclusion"
      },
      {
        type: "paragraph",
        text: "SEO is no longer just about ranking higher on search engines. In the era of AI search and generative engines, businesses must focus on becoming trusted sources of information that AI systems can confidently understand, reference, and recommend."
      },
      {
        type: "paragraph",
        text: "Organizations that adapt early will be better positioned to capture visibility, traffic, and customers as search continues to evolve. The key is building a strategy that combines authoritative content, technical excellence, and AI search optimization."
      },
      {
        type: "paragraph",
        text: "Want to know how prepared your website is for AI-powered search?"
      },
      {
        type: "paragraph",
        text: "Get a free website audit today:"
      },
      {
        type: "paragraph",
        text: "https://freeaudit.thebot.agency/"
      }
    ],
    faqs: [
      {
        question: "What is AI Search Optimization?",
        answer: "AI Search Optimization is the process of optimizing content, website structure, and authority signals so that AI-powered search engines and generative platforms can understand, reference, and recommend your business in their responses."
      },
      {
        question: "How is AI search different from traditional search engines?",
        answer: "Traditional search engines primarily provide a list of ranked links, while AI search engines generate direct answers by analyzing and synthesizing information from multiple sources. This changes how users discover content and interact with brands online."
      },
      {
        question: "Will traditional SEO still matter in the age of AI search?",
        answer: "Yes. Traditional SEO remains important because AI systems still rely on many of the same signals, including quality content, website performance, authority, and structured data. However, businesses must also optimize for conversational search and AI discoverability."
      },
      {
        question: "Why is my website not appearing in AI-generated search results?",
        answer: "Common reasons include weak topical authority, insufficient content depth, poor technical SEO, lack of structured data, inconsistent brand signals, and content that does not effectively answer user intent."
      },
      {
        question: "How can businesses prepare for the future of AI-powered search?",
        answer: "Businesses should focus on creating authoritative content, improving technical SEO, optimizing for conversational queries, strengthening entity recognition, and regularly auditing their website's AI search readiness."
      }
    ]
  },
  {
    title: "Conversion-Focused Web Design: Increase Lead Generation by 50%+ (CRO Guide)",
    slug: "conversion-focused-websites-generate-more-leads",
    category: "Website Development",
    excerpt: "Build websites that convert. Master CRO principles, persuasive design, and lead capture optimization to generate more qualified leads.",
    date: "June 11, 2026",
    readingTime: "10 min read",
    author: "The Bot Agency",
    tags: [
      "website development",
      "conversion optimization",
      "lead generation",
      "user experience",
      "website design",
      "cro"
    ],
    image: "/Blog 6.png",
    gradient: "from-[#0EA5E9] via-[#6366F1] to-[#8B5CF6]",
    content: [
      {
        type: "heading",
        text: "Introduction"
      },
      {
        type: "paragraph",
        text: "A website is often the first interaction potential customers have with your business. While having an attractive website is important, design alone doesn't generate leads. Businesses need websites that are strategically built to convert visitors into inquiries, consultations, and customers."
      },
      {
        type: "paragraph",
        text: "Many companies invest heavily in digital marketing campaigns, only to lose potential leads because their websites fail to guide visitors toward taking action. A conversion-focused website bridges this gap by combining user experience, persuasive content, and data-driven design principles to maximize lead generation."
      },
      {
        type: "paragraph",
        text: "At The Bot Agency, we help businesses create websites that not only look professional but also drive measurable business results. Learn more about our services at https://www.thebot.agency/."
      },
      {
        type: "heading",
        text: "Problem Statement"
      },
      {
        type: "paragraph",
        text: "Many business websites struggle with low conversion rates despite receiving steady traffic. Common issues include:"
      },
      {
        type: "heading",
        text: "Unclear Value Proposition"
      },
      {
        type: "paragraph",
        text: "Visitors often leave within seconds if they cannot immediately understand what a business offers and how it can help them."
      },
      {
        type: "heading",
        text: "Poor User Experience"
      },
      {
        type: "paragraph",
        text: "Complicated navigation, slow loading times, and confusing page structures create friction that discourages users from taking action."
      },
      {
        type: "heading",
        text: "Weak Calls-to-Action (CTAs)"
      },
      {
        type: "paragraph",
        text: "Many websites fail to guide visitors toward the next step, whether it's scheduling a consultation, requesting a quote, or contacting the business."
      },
      {
        type: "heading",
        text: "Lack of Trust Signals"
      },
      {
        type: "paragraph",
        text: "Without testimonials, case studies, certifications, or social proof, visitors may hesitate to engage with a business."
      },
      {
        type: "heading",
        text: "Mobile Performance Issues"
      },
      {
        type: "paragraph",
        text: "With a majority of users browsing on mobile devices, websites that are not optimized for mobile experiences often lose valuable leads."
      },
      {
        type: "paragraph",
        text: "These challenges result in missed opportunities, lower ROI from marketing efforts, and slower business growth."
      },
      {
        type: "heading",
        text: "How We Solve It"
      },
      {
        type: "paragraph",
        text: "At The Bot Agency, we build conversion-focused websites designed around user behavior and business objectives."
      },
      {
        type: "heading",
        text: "Strategic Website Architecture"
      },
      {
        type: "paragraph",
        text: "We create intuitive navigation and page structures that guide visitors seamlessly through the customer journey, making it easy for them to find information and take action."
      },
      {
        type: "heading",
        text: "Clear Messaging and Positioning"
      },
      {
        type: "paragraph",
        text: "Our team develops compelling headlines, value propositions, and content that communicate the business's unique benefits from the moment a visitor lands on the website."
      },
      {
        type: "heading",
        text: "Conversion-Driven Design"
      },
      {
        type: "paragraph",
        text: "Every element is designed with a purpose. From CTA placement to visual hierarchy, we ensure visitors are consistently encouraged toward conversion actions."
      },
      {
        type: "heading",
        text: "Mobile-First Optimization"
      },
      {
        type: "paragraph",
        text: "We prioritize responsive design and fast-loading experiences to ensure excellent performance across all devices."
      },
      {
        type: "heading",
        text: "Trust-Building Elements"
      },
      {
        type: "paragraph",
        text: "We integrate testimonials, client success stories, industry certifications, and other credibility indicators that help build confidence and reduce buyer hesitation."
      },
      {
        type: "heading",
        text: "Data and Performance Tracking"
      },
      {
        type: "paragraph",
        text: "By implementing analytics and conversion tracking, we continuously measure website performance and identify opportunities for ongoing improvement."
      },
      {
        type: "heading",
        text: "Case Study"
      },
      {
        type: "heading",
        text: "Challenge"
      },
      {
        type: "paragraph",
        text: "A service-based business was generating website traffic through paid advertising and organic search but struggled to convert visitors into qualified leads. Despite receiving a significant number of monthly visitors, inquiry submissions remained low."
      },
      {
        type: "heading",
        text: "Solution"
      },
      {
        type: "paragraph",
        text: "The Bot Agency redesigned the website with a conversion-focused strategy that included:"
      },
      {
        type: "list",
        items: [
          "Simplified navigation and user flow",
          "Stronger value proposition messaging",
          "Prominent call-to-action placement",
          "Mobile experience optimization",
          "Customer testimonials and trust signals",
          "Improved page loading speed"
        ]
      },
      {
        type: "heading",
        text: "Results"
      },
      {
        type: "paragraph",
        text: "Within a few months of launch, the business experienced:"
      },
      {
        type: "list",
        items: [
          "Increased lead form submissions",
          "Higher visitor engagement rates",
          "Reduced bounce rates",
          "Improved conversion rates across key landing pages",
          "Better return on marketing investment"
        ]
      },
      {
        type: "paragraph",
        text: "The website evolved from being a digital brochure into a powerful lead-generation asset that supported business growth."
      },
      {
        type: "heading",
        text: "Conclusion"
      },
      {
        type: "paragraph",
        text: "A successful website is more than just an online presence—it is a business growth tool. By focusing on user experience, clear messaging, strategic design, and conversion optimization, businesses can transform their websites into consistent sources of qualified leads."
      },
      {
        type: "paragraph",
        text: "At The Bot Agency, we specialize in building websites that are designed to convert, helping businesses maximize the value of their digital presence and marketing efforts. If you're looking to generate more leads and improve website performance, visit https://www.thebot.agency/ to learn how we can help."
      }
    ],
    faqs: [
      {
        question: "What is a conversion-focused website?",
        answer: "A conversion-focused website is designed to encourage visitors to take specific actions such as filling out a contact form, booking a consultation, requesting a quote, or making a purchase. Every design and content element is optimized to improve conversions."
      },
      {
        question: "Why is website conversion optimization important?",
        answer: "Website conversion optimization helps businesses maximize the value of their traffic by turning more visitors into leads and customers, resulting in better ROI from marketing efforts."
      },
      {
        question: "What are the key elements of a high-converting website?",
        answer: "Key elements include a clear value proposition, strong calls-to-action (CTAs), mobile responsiveness, fast loading speed, intuitive navigation, trust signals, and persuasive content."
      },
      {
        question: "How can mobile optimization improve lead generation?",
        answer: "A mobile-optimized website provides a seamless user experience across devices, reducing bounce rates and making it easier for visitors to engage with your business and complete conversion actions."
      },
      {
        question: "How does The Bot Agency build conversion-focused websites?",
        answer: "The Bot Agency combines strategic website architecture, user-centered design, compelling messaging, mobile-first development, trust-building elements, and performance tracking to create websites that generate more qualified leads."
      }
    ]
  },
  {
    title: "Website Development Best Practices: Agile Workflows & Faster Delivery",
    slug: "website-development-workflows-improve-project-delivery",
    category: "Website Development",
    excerpt: "Accelerate web development using agile workflows, version control, automated testing, and CI/CD to deliver quality websites on schedule.",
    date: "June 11, 2026",
    readingTime: "11 min read",
    author: "The Bot Agency",
    tags: [
      "website development",
      "project delivery",
      "agile development",
      "web development workflow",
      "website strategy",
      "quality assurance"
    ],
    image: "/Blog 7.png",
    gradient: "from-[#0EA5E9] via-[#6366F1] to-[#8B5CF6]",
    content: [
      {
        type: "heading",
        text: "Introduction"
      },
      {
        type: "paragraph",
        text: "In today’s competitive digital landscape, businesses need websites that are delivered quickly, perform flawlessly, and align with their strategic objectives. However, website development projects often encounter delays caused by unclear requirements, communication gaps, evolving scopes, and inefficient project management practices."
      },
      {
        type: "paragraph",
        text: "A structured website development workflow helps organizations streamline collaboration, reduce project risks, and ensure successful outcomes. By following proven processes from planning through deployment, businesses can improve efficiency, maintain quality, and accelerate time-to-market."
      },
      {
        type: "paragraph",
        text: "At The Bot Agency, we implement workflow-driven website development practices that help businesses launch high-performing websites while maintaining transparency and accountability throughout the project lifecycle. Learn more at https://www.thebot.agency/"
      },
      {
        type: "heading",
        text: "Problem Statement"
      },
      {
        type: "paragraph",
        text: "Many website development projects face recurring challenges that negatively impact delivery timelines and overall success."
      },
      {
        type: "heading",
        text: "Unclear Requirements"
      },
      {
        type: "paragraph",
        text: "Projects often begin without a complete understanding of business objectives, user expectations, and technical requirements. This leads to revisions, scope creep, and delays."
      },
      {
        type: "heading",
        text: "Communication Gaps"
      },
      {
        type: "paragraph",
        text: "When stakeholders, designers, developers, and content teams are not aligned, misunderstandings can result in duplicated efforts and project setbacks."
      },
      {
        type: "heading",
        text: "Inefficient Development Processes"
      },
      {
        type: "paragraph",
        text: "Without standardized workflows, teams may struggle with inconsistent task management, poor resource allocation, and missed milestones."
      },
      {
        type: "heading",
        text: "Late-Stage Issue Discovery"
      },
      {
        type: "paragraph",
        text: "Many organizations postpone testing until development is nearly complete. This often uncovers critical issues that require significant rework and extend launch schedules."
      },
      {
        type: "heading",
        text: "Scalability Concerns"
      },
      {
        type: "paragraph",
        text: "Websites built without long-term planning can become difficult to maintain, update, or expand as business requirements evolve."
      },
      {
        type: "paragraph",
        text: "These obstacles can increase costs, delay launches, and reduce the overall effectiveness of a company's digital presence."
      },
      {
        type: "heading",
        text: "How We Solve"
      },
      {
        type: "paragraph",
        text: "At The Bot Agency, our website development workflow is designed to improve project delivery while ensuring quality, performance, and scalability."
      },
      {
        type: "heading",
        text: "1. Discovery and Strategic Planning"
      },
      {
        type: "paragraph",
        text: "Every successful website starts with a clear strategy. We begin by understanding:"
      },
      {
        type: "list",
        items: [
          "Business goals",
          "Target audience",
          "Industry requirements",
          "User expectations",
          "Conversion objectives"
        ]
      },
      {
        type: "paragraph",
        text: "This foundation ensures that every design and development decision supports measurable business outcomes."
      },
      {
        type: "heading",
        text: "2. Information Architecture and Planning"
      },
      {
        type: "paragraph",
        text: "Before development begins, we establish:"
      },
      {
        type: "list",
        items: [
          "Website structure",
          "User journey mapping",
          "Wireframes",
          "Content organization",
          "Technical specifications"
        ]
      },
      {
        type: "paragraph",
        text: "This planning phase reduces uncertainty and creates alignment across all stakeholders."
      },
      {
        type: "heading",
        text: "3. Agile Development Methodology"
      },
      {
        type: "paragraph",
        text: "We follow an iterative development approach that enables:"
      },
      {
        type: "list",
        items: [
          "Regular progress reviews",
          "Faster feedback cycles",
          "Improved collaboration",
          "Early issue identification"
        ]
      },
      {
        type: "paragraph",
        text: "This methodology helps maintain momentum while keeping projects on schedule."
      },
      {
        type: "heading",
        text: "4. Performance-First Development"
      },
      {
        type: "paragraph",
        text: "Performance is integrated into every stage of development through:"
      },
      {
        type: "list",
        items: [
          "Mobile-responsive design",
          "Optimized code architecture",
          "Fast-loading pages",
          "SEO-friendly implementation",
          "User-focused navigation"
        ]
      },
      {
        type: "paragraph",
        text: "This ensures the website delivers a positive experience across devices and platforms."
      },
      {
        type: "heading",
        text: "5. Continuous Quality Assurance"
      },
      {
        type: "paragraph",
        text: "Quality assurance is embedded throughout the workflow, including:"
      },
      {
        type: "list",
        items: [
          "Functional testing",
          "Cross-browser testing",
          "Mobile compatibility checks",
          "Performance optimization",
          "Security validation"
        ]
      },
      {
        type: "paragraph",
        text: "Addressing issues early minimizes risks and contributes to smoother deployments."
      },
      {
        type: "heading",
        text: "6. Structured Deployment and Ongoing Support"
      },
      {
        type: "paragraph",
        text: "Our launch process follows a detailed deployment checklist to ensure a seamless transition from development to production. Post-launch support helps businesses maintain performance and adapt to future growth requirements."
      },
      {
        type: "heading",
        text: "Case Study"
      },
      {
        type: "heading",
        text: "Accelerating Website Delivery for a Growing Business"
      },
      {
        type: "paragraph",
        text: "A growing company required a modern website that could strengthen its digital presence and generate more qualified leads. The challenge was delivering the project within a tight timeframe without compromising quality."
      },
      {
        type: "heading",
        text: "Challenges"
      },
      {
        type: "list",
        items: [
          "Aggressive launch deadline",
          "Need for responsive design",
          "SEO readiness from launch",
          "Improved lead-generation functionality",
          "Limited internal technical resources"
        ]
      },
      {
        type: "heading",
        text: "Our Approach"
      },
      {
        type: "list",
        items: [
          "Conducted a comprehensive discovery session.",
          "Defined project requirements and architecture.",
          "Developed the website using agile methodologies.",
          "Integrated conversion-focused features.",
          "Performed continuous testing throughout development.",
          "Executed a streamlined deployment strategy."
        ]
      },
      {
        type: "heading",
        text: "Results"
      },
      {
        type: "paragraph",
        text: "The business achieved:"
      },
      {
        type: "list",
        items: [
          "Faster project completion",
          "Enhanced online credibility",
          "Improved user engagement",
          "Better lead-generation opportunities",
          "A scalable platform for future growth"
        ]
      },
      {
        type: "paragraph",
        text: "The success of the project demonstrated how a well-defined development workflow can improve efficiency while delivering measurable business value."
      },
      {
        type: "heading",
        text: "Conclusion"
      },
      {
        type: "paragraph",
        text: "Successful website projects are built on more than great design and development skills—they require clear processes, effective collaboration, and a structured workflow that keeps projects moving forward efficiently."
      },
      {
        type: "paragraph",
        text: "By implementing strategic planning, agile development, continuous testing, and performance-focused execution, businesses can significantly improve project delivery outcomes while reducing risks and delays."
      },
      {
        type: "paragraph",
        text: "At The Bot Agency, we help organizations build high-performing websites through proven development workflows that prioritize quality, scalability, and business growth. To learn more about our website development services and how we can support your next project, visit:"
      },
      {
        type: "paragraph",
        text: "https://www.thebot.agency/"
      }
    ],
    faqs: [
      {
        question: "What is a website development workflow?",
        answer: "A website development workflow is a structured process that guides a project from planning and design to development, testing, deployment, and ongoing support. It helps teams stay organized and deliver projects efficiently."
      },
      {
        question: "Why are website development workflows important?",
        answer: "Workflows improve communication, reduce project delays, streamline collaboration, and ensure consistent quality throughout the development lifecycle."
      },
      {
        question: "How does agile development improve website project delivery?",
        answer: "Agile development enables teams to work in iterative phases, gather feedback regularly, identify issues early, and make improvements throughout the project instead of waiting until the end."
      },
      {
        question: "What are the key stages of a successful website development workflow?",
        answer: "The key stages include discovery and strategy, planning and architecture, UI/UX design, development, quality assurance testing, deployment, and ongoing maintenance."
      },
      {
        question: "How can businesses reduce delays in website development projects?",
        answer: "Businesses can reduce delays by clearly defining requirements, maintaining stakeholder communication, following structured workflows, conducting continuous testing, and using agile project management practices."
      }
    ]
  },
  {
    title: "Scalable Web Architecture: Build Sites That Grow Without Redesigns",
    slug: "build-scalable-websites-grow-business",
    category: "Website Development",
    excerpt: "Build scalable websites using microservices, cloud-native architecture, and load balancing. Grow your traffic without costly redesigns.",
    date: "June 11, 2026",
    readingTime: "11 min read",
    author: "The Bot Agency",
    tags: [
      "scalable websites",
      "website development",
      "website performance",
      "business growth",
      "seo",
      "web architecture"
    ],
    image: "/Blog 8.png",
    gradient: "from-[#0EA5E9] via-[#6366F1] to-[#8B5CF6]",
    content: [
      {
        type: "heading",
        text: "Introduction"
      },
      {
        type: "paragraph",
        text: "In today's digital-first economy, a website is more than just an online presence—it is the foundation of your business growth strategy. As businesses expand, attract more customers, and introduce new products or services, their websites must be capable of handling increased traffic, functionality, and operational demands."
      },
      {
        type: "paragraph",
        text: "Unfortunately, many companies build websites that meet only their current needs. As the business grows, these websites become slow, difficult to manage, expensive to upgrade, and unable to support new opportunities. A scalable website, on the other hand, is designed with future growth in mind, ensuring that your digital infrastructure evolves alongside your business."
      },
      {
        type: "paragraph",
        text: "At The Bot Agency, we help businesses create future-ready websites that combine performance, flexibility, and growth-focused technology, enabling them to scale confidently in competitive markets."
      },
      {
        type: "paragraph",
        text: "Learn more: https://www.thebot.agency/"
      },
      {
        type: "heading",
        text: "Problem Statement"
      },
      {
        type: "paragraph",
        text: "Many businesses face significant challenges when their websites are not built for scalability. Common issues include:"
      },
      {
        type: "heading",
        text: "1. Slow Website Performance"
      },
      {
        type: "paragraph",
        text: "As traffic increases, poorly structured websites often experience slower loading times, negatively affecting user experience and search engine rankings."
      },
      {
        type: "heading",
        text: "2. Limited Functionality"
      },
      {
        type: "paragraph",
        text: "Businesses frequently need to add new features such as eCommerce capabilities, CRM integrations, customer portals, or automation tools. Non-scalable websites struggle to accommodate these enhancements."
      },
      {
        type: "heading",
        text: "3. High Maintenance Costs"
      },
      {
        type: "paragraph",
        text: "When websites are built without a long-term strategy, every update requires extensive redevelopment, resulting in increased costs and delays."
      },
      {
        type: "heading",
        text: "4. Poor User Experience"
      },
      {
        type: "paragraph",
        text: "Growing businesses attract diverse audiences across devices and regions. Websites that cannot adapt often create friction for users, leading to lower engagement and conversion rates."
      },
      {
        type: "heading",
        text: "5. Security and Reliability Risks"
      },
      {
        type: "paragraph",
        text: "As businesses scale, cyber threats and operational demands increase. Outdated website architecture can expose businesses to security vulnerabilities and unexpected downtime."
      },
      {
        type: "paragraph",
        text: "Without a scalable foundation, businesses often find themselves rebuilding their websites entirely—an expensive and avoidable process."
      },
      {
        type: "heading",
        text: "How We Solve It"
      },
      {
        type: "paragraph",
        text: "At The Bot Agency, we approach website development with growth as the primary objective. Our scalable website solutions are designed to support businesses today while preparing them for tomorrow."
      },
      {
        type: "heading",
        text: "Strategic Architecture Planning"
      },
      {
        type: "paragraph",
        text: "We begin by understanding your business goals, growth projections, customer journey, and operational requirements. This allows us to create a website architecture that supports future expansion without major disruptions."
      },
      {
        type: "heading",
        text: "Flexible and Modular Development"
      },
      {
        type: "paragraph",
        text: "Our websites are built using modular frameworks that allow new features, pages, integrations, and functionalities to be added as your business evolves."
      },
      {
        type: "heading",
        text: "Performance Optimization"
      },
      {
        type: "paragraph",
        text: "Speed and performance remain critical as traffic grows. We implement optimized code structures, responsive design principles, caching systems, and performance-focused development practices to ensure fast load times at every stage of growth."
      },
      {
        type: "heading",
        text: "SEO-Ready Foundation"
      },
      {
        type: "paragraph",
        text: "A scalable website should not only support business growth but also drive it. We build websites with technical SEO best practices, clean site structures, and optimized content frameworks that help improve search visibility and attract qualified traffic."
      },
      {
        type: "heading",
        text: "Seamless Integrations"
      },
      {
        type: "paragraph",
        text: "Whether you need CRM systems, marketing automation, analytics platforms, ERP solutions, or customer management tools, we create websites that integrate smoothly with your existing business ecosystem."
      },
      {
        type: "heading",
        text: "Security and Reliability"
      },
      {
        type: "paragraph",
        text: "Our development process includes robust security protocols, regular maintenance strategies, and scalable hosting solutions to ensure long-term reliability and business continuity."
      },
      {
        type: "heading",
        text: "Case Study"
      },
      {
        type: "heading",
        text: "Helping a Growing Business Build for Long-Term Success"
      },
      {
        type: "paragraph",
        text: "A growing company approached The Bot Agency with concerns about website performance, scalability, and future expansion. Their existing website was functional but lacked the flexibility required to support increasing traffic, new services, and evolving customer expectations."
      },
      {
        type: "heading",
        text: "Challenges"
      },
      {
        type: "list",
        items: [
          "Slow loading speeds during traffic spikes",
          "Difficulty adding new pages and functionality",
          "Inconsistent mobile experience",
          "Limited integration capabilities",
          "Challenges managing website growth efficiently"
        ]
      },
      {
        type: "heading",
        text: "Our Solution"
      },
      {
        type: "list",
        items: [
          "Developed a scalable website architecture",
          "Enhanced website speed and responsiveness",
          "Created a flexible content management structure",
          "Implemented seamless third-party integrations",
          "Optimized the website for future growth and expansion"
        ]
      },
      {
        type: "heading",
        text: "Results"
      },
      {
        type: "list",
        items: [
          "Improved website performance",
          "Better user experience across devices",
          "Simplified website management",
          "Increased scalability for future business needs",
          "Stronger foundation for ongoing digital growth"
        ]
      },
      {
        type: "paragraph",
        text: "By focusing on scalability from the beginning, the business gained a website that could support its growth without requiring costly rebuilds."
      },
      {
        type: "heading",
        text: "Conclusion"
      },
      {
        type: "paragraph",
        text: "Building a scalable website is not just about meeting today's requirements—it's about preparing your business for tomorrow's opportunities. A well-designed, scalable website can support increasing traffic, evolving customer expectations, new technologies, and expanding business operations without compromising performance or user experience."
      },
      {
        type: "paragraph",
        text: "At The Bot Agency, we specialize in creating websites that are built to grow with your business, ensuring long-term flexibility, reliability, and success. Whether you're launching a new website or upgrading an existing one, investing in scalability today can save significant time, costs, and challenges in the future."
      },
      {
        type: "paragraph",
        text: "To learn more about scalable website development and how The Bot Agency can help your business grow, visit:"
      },
      {
        type: "paragraph",
        text: "https://www.thebot.agency/"
      }
    ],
    faqs: [
      {
        question: "What is a scalable website?",
        answer: "A scalable website is designed to handle increased traffic, content, functionality, and business growth without compromising performance, user experience, or security."
      },
      {
        question: "Why is website scalability important for growing businesses?",
        answer: "Website scalability ensures your website can support business expansion, increased customer demand, and new features without requiring a complete rebuild, saving both time and money."
      },
      {
        question: "How can a scalable website improve user experience?",
        answer: "A scalable website maintains fast loading speeds, responsive design, and reliable performance even as traffic grows, creating a seamless experience for visitors across all devices."
      },
      {
        question: "What features should a scalable website include?",
        answer: "A scalable website should include flexible architecture, modular development, SEO optimization, security measures, responsive design, and integration capabilities for future business needs."
      },
      {
        question: "How does The Bot Agency build scalable websites?",
        answer: "The Bot Agency creates scalable websites through strategic planning, performance optimization, flexible development frameworks, seamless integrations, and secure infrastructure that supports long-term business growth."
      }
    ]
  },
  {
    title: "Content Marketing for Competitive Keywords: Rank for High-Value Terms",
    slug: "create-content-that-ranks-for-competitive-keywords",
    category: "SEO Strategy",
    excerpt: "Rank for competitive keywords with data-driven content marketing. Master keyword targeting, content optimization, and link strategies that work.",
    date: "June 11, 2026",
    readingTime: "10 min read",
    author: "The Bot Agency",
    tags: [
      "seo content",
      "competitive keywords",
      "keyword research",
      "content strategy",
      "search intent",
      "organic traffic"
    ],
    image: "Blog 9.png",
    gradient: "from-[#0EA5E9] via-[#6366F1] to-[#8B5CF6]",
    content: [
      {
        type: "heading",
        text: "Introduction"
      },
      {
        type: "paragraph",
        text: "Ranking for competitive keywords is one of the biggest challenges in digital marketing. Businesses invest significant time and resources into creating content, yet many struggle to secure top positions on search engine results pages. With increasing competition and evolving search algorithms, achieving strong rankings requires more than simply targeting popular keywords."
      },
      {
        type: "paragraph",
        text: "Successful content combines strategic keyword research, deep audience understanding, search intent alignment, and ongoing optimization. When these elements work together, businesses can improve visibility, attract qualified traffic, and generate meaningful results from organic search."
      },
      {
        type: "heading",
        text: "Problem Statement"
      },
      {
        type: "paragraph",
        text: "Many companies face the same obstacles when trying to rank for highly competitive keywords:"
      },
      {
        type: "list",
        items: [
          "Strong competitors already dominate the top search positions.",
          "Content is created around keywords without considering user intent.",
          "Articles lack depth, expertise, and unique insights.",
          "SEO best practices are not fully implemented.",
          "Existing content is rarely updated or optimized over time."
        ]
      },
      {
        type: "paragraph",
        text: "As a result, websites often struggle to gain visibility, attract organic traffic, and convert visitors into leads or customers."
      },
      {
        type: "heading",
        text: "How We Solve It"
      },
      {
        type: "paragraph",
        text: "Creating content that ranks for competitive keywords requires a systematic approach."
      },
      {
        type: "heading",
        text: "1. Conduct Thorough Keyword Research"
      },
      {
        type: "paragraph",
        text: "The foundation of successful content starts with identifying the right keywords. This includes targeting primary keywords, related search terms, and long-tail variations that support the main topic."
      },
      {
        type: "heading",
        text: "2. Understand Search Intent"
      },
      {
        type: "paragraph",
        text: "Every keyword has an intent behind it. Some users are looking for information, while others are comparing solutions or preparing to make a purchase. Content should directly address the reason behind the search."
      },
      {
        type: "heading",
        text: "3. Analyze Top-Ranking Competitors"
      },
      {
        type: "paragraph",
        text: "Studying the content already ranking on the first page helps identify opportunities to create more comprehensive, valuable, and engaging resources."
      },
      {
        type: "heading",
        text: "4. Create High-Quality Content"
      },
      {
        type: "paragraph",
        text: "Search engines prioritize content that demonstrates expertise, relevance, and usefulness. Well-structured articles that provide actionable insights tend to perform better over time."
      },
      {
        type: "heading",
        text: "5. Optimize On-Page Elements"
      },
      {
        type: "paragraph",
        text: "Strong SEO optimization includes:"
      },
      {
        type: "list",
        items: [
          "Strategic keyword placement",
          "Clear heading hierarchy",
          "Optimized meta titles and descriptions",
          "Internal linking opportunities",
          "Improved readability and user experience"
        ]
      },
      {
        type: "heading",
        text: "6. Monitor and Improve Performance"
      },
      {
        type: "paragraph",
        text: "SEO is not a one-time activity. Regular performance reviews help identify opportunities to update content, improve rankings, and maintain visibility in competitive search results."
      },
      {
        type: "paragraph",
        text: "Businesses looking to identify SEO opportunities can start by using a free website audit: https://freeaudit.thebot.agency/"
      },
      {
        type: "heading",
        text: "Case Study"
      },
      {
        type: "paragraph",
        text: "A growing B2B technology company was struggling to rank for several high-value industry keywords. Despite publishing blog content consistently, organic traffic growth remained stagnant."
      },
      {
        type: "heading",
        text: "The Challenge"
      },
      {
        type: "list",
        items: [
          "Low visibility for competitive keywords",
          "Limited organic traffic growth",
          "Poor alignment between content and search intent",
          "Strong competition from established industry websites"
        ]
      },
      {
        type: "heading",
        text: "The Solution"
      },
      {
        type: "paragraph",
        text: "The company implemented a structured content strategy that included:"
      },
      {
        type: "list",
        items: [
          "Detailed keyword and competitor research",
          "Content gap analysis",
          "Creation of comprehensive topic-focused content",
          "On-page SEO optimization",
          "Ongoing content updates and performance tracking"
        ]
      },
      {
        type: "heading",
        text: "The Results"
      },
      {
        type: "paragraph",
        text: "Over the following months, the company achieved:"
      },
      {
        type: "list",
        items: [
          "Improved rankings for competitive keywords",
          "Increased organic traffic",
          "Higher engagement rates",
          "Growth in qualified lead generation"
        ]
      },
      {
        type: "paragraph",
        text: "The improvement came from focusing on content quality, search intent, and continuous optimization rather than simply increasing publishing frequency."
      },
      {
        type: "heading",
        text: "Conclusion"
      },
      {
        type: "paragraph",
        text: "Ranking for competitive keywords is a long-term process that requires strategy, consistency, and a commitment to creating valuable content. Businesses that invest in thorough keyword research, search intent analysis, high-quality content creation, and ongoing optimization are far more likely to achieve sustainable organic growth."
      },
      {
        type: "paragraph",
        text: "Rather than guessing what may be holding your website back, start with a professional website audit to uncover opportunities for improvement. Get your free website audit here:"
      },
      {
        type: "paragraph",
        text: "https://freeaudit.thebot.agency/"
      },
      {
        type: "paragraph",
        text: "A comprehensive audit can help identify technical issues, content gaps, and SEO opportunities that can improve rankings and drive more organic traffic."
      }
    ],
    faqs: [
      {
        question: "What are competitive keywords?",
        answer: "Competitive keywords are search terms that many websites target because they have high search volume and strong business value. Ranking for them typically requires high-quality content and a solid SEO strategy."
      },
      {
        question: "Why is search intent important for SEO content?",
        answer: "Search intent helps ensure your content matches what users are actually looking for. When content aligns with user intent, it has a better chance of ranking higher and improving engagement metrics."
      },
      {
        question: "How can I find the right keywords for my content?",
        answer: "You can use keyword research tools to identify primary keywords, long-tail keywords, related search terms, and content opportunities based on search volume, competition, and relevance."
      },
      {
        question: "How long does it take to rank for competitive keywords?",
        answer: "The timeline varies depending on competition, domain authority, content quality, and SEO efforts. In most cases, noticeable improvements can take several months of consistent optimization."
      },
      {
        question: "How often should I update SEO content?",
        answer: "Content should be reviewed and updated regularly to maintain relevance, improve rankings, address new search trends, and ensure information remains accurate and valuable."
      }
    ]
  },
  {
    title: "Website Accessibility Improves SEO Ranking: WCAG Compliance Benefits",
    slug: "seo-impact-website-accessibility-inclusive-design",
    category: "Technical SEO",
    excerpt: "Accessible web design improves SEO rankings and user experience. Discover WCAG standards, accessible design patterns, and why accessibility matters for search.",
    date: "June 11, 2026",
    readingTime: "11 min read",
    author: "The Bot Agency",
    tags: [
      "website accessibility",
      "inclusive design",
      "technical seo",
      "user experience",
      "core web vitals",
      "seo"
    ],
    image: "/Blog 10.png",
    gradient: "from-[#0EA5E9] via-[#6366F1] to-[#8B5CF6]",
    content: [
      {
        type: "heading",
        text: "Introduction"
      },
      {
        type: "paragraph",
        text: "Search engine optimization (SEO) has evolved far beyond keywords and backlinks. Today, search engines prioritize websites that deliver exceptional user experiences, making accessibility and inclusive design critical factors in achieving sustainable search rankings. Website accessibility ensures that people of all abilities can access, navigate, and interact with online content, while inclusive design creates experiences that work for the widest possible audience."
      },
      {
        type: "paragraph",
        text: "As search engines continue to focus on user satisfaction, businesses that invest in accessibility are seeing benefits that extend beyond compliance. Improved usability, stronger engagement metrics, and enhanced search visibility are just some of the advantages that accessible websites enjoy. In today's competitive digital landscape, accessibility is not just a design consideration—it is an SEO advantage."
      },
      {
        type: "heading",
        text: "Problem Statement"
      },
      {
        type: "paragraph",
        text: "Many organizations invest heavily in SEO strategies but overlook accessibility and inclusive design. As a result, they face challenges that can negatively impact both user experience and search performance."
      },
      {
        type: "paragraph",
        text: "Common issues include:"
      },
      {
        type: "list",
        items: [
          "Poor website navigation that makes it difficult for users to find information.",
          "Missing or inadequate image descriptions that reduce content accessibility.",
          "Improper heading structures that confuse both users and search engines.",
          "Low color contrast and readability issues that affect engagement.",
          "Inaccessible forms and interactive elements that create barriers for visitors.",
          "Higher bounce rates and lower conversion rates due to usability challenges."
        ]
      },
      {
        type: "paragraph",
        text: "When users struggle to interact with a website, search engines often interpret those signals as indicators of a poor experience. This can lead to lower rankings, reduced organic traffic, and missed business opportunities."
      },
      {
        type: "heading",
        text: "How We Solve"
      },
      {
        type: "paragraph",
        text: "Our approach focuses on identifying accessibility barriers that may be limiting both user experience and SEO performance. By aligning accessibility best practices with search optimization strategies, businesses can create websites that perform better for users and search engines alike."
      },
      {
        type: "heading",
        text: "Accessibility Assessment"
      },
      {
        type: "paragraph",
        text: "A thorough accessibility review helps uncover issues that may be affecting website performance, including:"
      },
      {
        type: "list",
        items: [
          "Navigation and usability barriers",
          "Missing image alternative text",
          "Content structure and heading hierarchy issues",
          "Mobile accessibility concerns",
          "Form and interactive element challenges",
          "Readability and visual accessibility problems"
        ]
      },
      {
        type: "paragraph",
        text: "Businesses can begin evaluating their website's accessibility and SEO readiness with a free audit:"
      },
      {
        type: "paragraph",
        text: "https://freeaudit.thebot.agency/"
      },
      {
        type: "heading",
        text: "Content and Structure Optimization"
      },
      {
        type: "paragraph",
        text: "Accessible content is easier for both users and search engines to understand. Improvements often include:"
      },
      {
        type: "list",
        items: [
          "Clear and logical heading structures",
          "Descriptive links and calls to action",
          "Properly labeled images and multimedia",
          "Readable content layouts",
          "Semantic HTML implementation"
        ]
      },
      {
        type: "heading",
        text: "Technical Enhancements"
      },
      {
        type: "paragraph",
        text: "Technical improvements that support accessibility often contribute directly to SEO success, such as:"
      },
      {
        type: "list",
        items: [
          "Faster page load speeds",
          "Improved mobile usability",
          "Better crawlability and indexing",
          "Enhanced site architecture",
          "Stronger user engagement signals"
        ]
      },
      {
        type: "heading",
        text: "Inclusive User Experience"
      },
      {
        type: "paragraph",
        text: "An inclusive website serves a broader audience and creates a more seamless experience for all visitors. This can lead to:"
      },
      {
        type: "list",
        items: [
          "Increased time on site",
          "Lower bounce rates",
          "Higher engagement levels",
          "Improved conversion rates",
          "Greater customer satisfaction"
        ]
      },
      {
        type: "heading",
        text: "Case Study"
      },
      {
        type: "heading",
        text: "The Challenge"
      },
      {
        type: "paragraph",
        text: "An online retailer was experiencing declining engagement despite ongoing SEO efforts. While the website contained quality content, users encountered accessibility barriers such as inconsistent navigation, missing image descriptions, and poorly structured content."
      },
      {
        type: "heading",
        text: "The Solution"
      },
      {
        type: "paragraph",
        text: "A comprehensive accessibility and SEO review identified several opportunities for improvement. The website underwent enhancements including:"
      },
      {
        type: "list",
        items: [
          "Improved content hierarchy and heading structures",
          "Accessibility-focused navigation updates",
          "Image alternative text optimization",
          "Mobile usability improvements",
          "Better page organization and readability"
        ]
      },
      {
        type: "heading",
        text: "The Results"
      },
      {
        type: "paragraph",
        text: "Within several months of implementing these changes, the business achieved:"
      },
      {
        type: "list",
        items: [
          "Increased organic search visibility",
          "Higher user engagement rates",
          "Reduced bounce rates",
          "Improved conversion performance",
          "Better overall user experience across devices"
        ]
      },
      {
        type: "paragraph",
        text: "The results demonstrated that accessibility improvements can directly contribute to stronger SEO outcomes and measurable business growth."
      },
      {
        type: "heading",
        text: "Conclusion"
      },
      {
        type: "paragraph",
        text: "Website accessibility and inclusive design are becoming increasingly important components of modern SEO. Search engines reward websites that provide positive user experiences, and accessibility plays a key role in achieving that goal. By removing barriers, improving usability, and creating inclusive digital experiences, businesses can strengthen their search visibility while serving a broader audience."
      },
      {
        type: "paragraph",
        text: "Organizations that prioritize accessibility often benefit from improved engagement, stronger rankings, and better conversion performance. Understanding where accessibility gaps exist is the first step toward unlocking these advantages."
      },
      {
        type: "paragraph",
        text: "To evaluate your website's accessibility and SEO performance, start with a free audit:"
      },
      {
        type: "paragraph",
        text: "https://freeaudit.thebot.agency/"
      }
    ],
    faqs: [
      {
        question: "How does website accessibility impact SEO?",
        answer: "Website accessibility improves SEO by making content easier for search engines to crawl and understand. Accessible websites often have better site structure, improved user engagement, and lower bounce rates, all of which contribute to stronger search rankings."
      },
      {
        question: "What is inclusive design in web development?",
        answer: "Inclusive design is the practice of creating websites and digital experiences that can be used by people with diverse abilities, backgrounds, and needs. It focuses on usability and accessibility for the widest possible audience."
      },
      {
        question: "Why do search engines favor accessible websites?",
        answer: "Search engines prioritize websites that provide positive user experiences. Features such as clear navigation, proper heading structures, image alt text, and mobile-friendly design help search engines better understand and rank content."
      },
      {
        question: "What are some common website accessibility issues?",
        answer: "Common accessibility issues include missing image alt text, poor color contrast, inaccessible forms, unclear navigation, improper heading hierarchy, and websites that cannot be fully navigated using a keyboard."
      },
      {
        question: "How can businesses assess their website accessibility?",
        answer: "Businesses can evaluate their website accessibility through a professional audit that identifies usability barriers, accessibility gaps, technical issues, and SEO opportunities. A comprehensive assessment helps improve both user experience and search performance."
      }
    ]
  }
];
const vtech = "/assets/vtech-DSKiFoSs.png";
const vtech1 = "/assets/vtech1-BdsISmFE.png";
const vtech2 = "/assets/vtech2-DEqCh3bm.png";
const digimax = "/assets/digimax-DhaTzlhm.png";
const digimax1 = "/assets/digimax1-DgE4Sbqf.png";
const vamtech = "/assets/vamtech-145sVm_c.png";
const vamtech1 = "/assets/vamtech1-BSrCs4Cd.png";
const pars = "/assets/pars-BiK5JHoo.png";
const sagoserve = "/assets/sagoserve-IzMHT2rw.png";
const vivegan = "/assets/vivegan-CsBZYAfS.png";
const vivegan1 = "/assets/vivegan1-BbDwPvCP.png";
const vivegan2 = "/assets/vivegan2-3RWYkuQ6.png";
const nspower = "/assets/nspower-Dd_Xdfly.png";
const plainfuel = "/assets/plainfuel-CNJAPejU.png";
const ojk = "/assets/ojk-BCdSIJN2.png";
const green = "/assets/green-CROWViuU.png";
const green1 = "/assets/green1-CWXxcyH_.png";
const sago1 = "/assets/sago1-CmiVYbwc.png";
const nagar1 = "/assets/nagar1-CfuaW5BG.png";
const ojk1 = "/assets/ojk1-vUuygNT2.png";
const ojk2 = "/assets/ojk2-BBkEtk7S.png";
const ns1 = "/assets/ns1-DlozBLrp.png";
const fule1 = "/assets/fule1-COEMLta0.png";
const fule2 = "/assets/fule2-DSxxmonZ.png";
const pars1 = "/assets/pars1-BJ0t-eJt.png";
const pars2 = "/assets/pars2-5b5EFtOr.png";
const ns2 = "/assets/ns2-BqcDSaCW.png";
const sago2 = "/assets/sago2-Bem1mPx9.png";
const swar = "/assets/swar-CR2n3pTy.png";
const matrimony = "/assets/matrimony-DAKROvb8.png";
const PROJECTS = [
  {
    name: "Vivegan",
    slug: "vivegan",
    category: "Dynamic website",
    images: [vivegan, vivegan1, vivegan2],
    description: "Vivegan is a consumer-facing brand focused on wholesome plant-based products. We designed a conversion-first website highlighting product lines, nutrition details, and a simple checkout flow."
  },
  {
    name: "VTech",
    slug: "vtech",
    category: "Ecommerce Website",
    images: [vtech, vtech1, vtech2],
    description: "VTech needed a scalable online store and catalogue to showcase hardware products. The solution included optimized product pages and performance-first images."
  },
  {
    name: "Digimax",
    slug: "digimax",
    category: "Digital Marketing",
    images: [digimax, digimax1],
    description: "Digimax is a digital agency; we built a portfolio-driven site that surfaces case studies, lead capture, and analytics integrations to measure campaign ROI."
  },
  {
    name: "VamTech",
    slug: "vamtech",
    category: "Dynamic website",
    images: [vamtech, vamtech1],
    description: "VamTech is an engineering services firm. The site focuses on credibility — team profiles, service pages, and downloadable resources for partners."
  },
  {
    name: "SagoServe",
    slug: "sagoserve",
    category: "Services",
    images: [sagoserve, sago1, sago2],
    description: "SagoServe provides B2B services. We designed a clean, trust-building site with clear service funnels and contact forms to increase lead quality."
  },
  {
    name: "Pars India",
    slug: "pars-india",
    category: "Corporate",
    images: [pars, pars1, pars2],
    description: "Pars India required a modern corporate identity online — responsive pages, team sections, and clear calls-to-action for partner inquiries."
  },
  {
    name: "NS Power Corp",
    slug: "ns-power-corp",
    category: "Energy Website",
    images: [nspower, ns1, ns2],
    description: "NS Power Corp is an industrial client; the site emphasizes projects, partner credentials, and technical documentation access."
  },
  {
    name: "Nagarathar Matrimony",
    slug: "nagarathar-matrimony",
    category: "Platform",
    images: [matrimony, nagar1],
    description: "A matrimonial platform tailored for a regional audience — we created a responsive listing UI, filters, and secure messaging patterns."
  },
  {
    name: "PlainFuel",
    slug: "plainfuel",
    category: "Ecommerce",
    images: [plainfuel, fule1, fule2],
    description: "PlainFuel is a retail brand. The project focused on fast-loading product galleries, simple navigation, and shipping optimizations."
  },
  {
    name: "OJK Job",
    slug: "ojk job",
    category: "job platform",
    images: [ojk, ojk1, ojk2],
    description: "Find your next career move at OJK Jobs. We are your one-stop platform for thousands of fresh and experienced job listings. Search for opportunities instantly, reliably, and locally. Start your job search today!"
  },
  {
    name: "Greenheap Gold",
    slug: "Greenheap Gold",
    category: "Ecommerce",
    images: [green, green1],
    description: "Embrace the luxury of gold with Greenheap Gold. Discover our exclusive gold scheme with investments starting from just ₹100. Check live buy prices for 22k and 24k gold, as well as silver, and explore our range of hallmarked BIS 916 jewellery. Start your investment journey today!"
  },
  {
    name: "Swaraatmikam",
    slug: "Swaraatmikam",
    category: "platform",
    images: [swar],
    description: "Welcome to Swaraatmikam, an online sanctuary dedicated to artistic transformation. We nurture students from basics to brilliance, preserving the soul of music. Explore our curriculum and join our academy today to begin your musical journey."
  }
];
const SITE_URL = "https://thebot.agency";
const SEO = {
  title: "The Bot — Enterprise Software & Digital Transformation",
  description: "The Bot builds enterprise CRM, HRMS, ERP, workflow automation, cloud applications, and digital transformation solutions for businesses, industries, and government organisations across India.",
  siteName: "The Bot",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  email: "sales@thebot.agency",
  phone: "+91 98929 69648",
  twitterHandle: "@thebotagency"
};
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
  description: "The Bot builds enterprise software, automation platforms, and AI-first solutions for businesses, industries, and government organisations across India.",
  potentialAction: [
    {
      "@type": "CommunicateAction",
      name: "Talk to Our Team",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SEO.url}/contact`
      }
    }
  ]
};
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SEO.siteName,
  url: SEO.url,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SEO.url}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string"
  }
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
    addressCountry: "IN"
  })),
  openingHours: "Mo-Sa 09:00-19:00"
};
localBusinessSchema.serviceArea = ["Chennai", "Bangalore", "Coimbatore", "India"];
const serviceItemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Digital Services",
  itemListElement: NAV_SERVICES.flatMap((col) => col.links).map((service, index) => ({
    "@type": "Service",
    position: index + 1,
    name: service
  }))
};
const industryItemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Industries Served",
  itemListElement: NAV_INDUSTRIES.flat().map((industry, index) => ({
    "@type": "Thing",
    position: index + 1,
    name: industry
  }))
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
      name: SEO.siteName
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Bot CRM",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    creator: {
      "@type": "Organization",
      name: SEO.siteName
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Bot ERP",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    creator: {
      "@type": "Organization",
      name: SEO.siteName
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Bot Inventory Management",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    creator: {
      "@type": "Organization",
      name: SEO.siteName
    }
  }
];
const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: `About ${SEO.siteName}`,
  url: `${SEO.url}/about`,
  description: "The Bot provides software development, automation, CRM, HRMS, ERP, AI solutions, branding, and digital marketing services."
};
const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contact ${SEO.siteName}`,
  url: `${SEO.url}/contact`,
  telephone: SEO.phone,
  email: SEO.email
};
const defaultSchemaScripts = [
  organizationSchema,
  websiteSchema,
  localBusinessSchema
];
const buildSchemaPayload = (path) => {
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
const getRootHead = () => {
  const rootHead = buildHeadPayload({
    path: "/",
    title: SEO.title,
    description: SEO.description
  });
  return {
    meta: [
      ...rootHead.meta,
      { "script:ld+json": defaultSchemaScripts }
    ],
    links: rootHead.links
  };
};
const SEO_KEYWORDS = [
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
  "enterprise cloud solutions"
];
const SEO_PAGES = [
  {
    path: "/",
    title: "AI Automation & Digital Transformation Company | The Bot — Chennai, Bangalore, India",
    description: "AI automation and enterprise software company in Chennai & Bangalore. The Bot delivers CRM, ERP, HRMS, and workflow automation — Book a free consultation to accelerate digital transformation."
  },
  {
    path: "/services",
    title: "Enterprise Software & Digital Transformation Services | The Bot — Chennai & Bangalore",
    description: "End-to-end software, AI automation, CRM and ERP development to modernise enterprise operations. Request a free discovery call with our experts."
  },
  {
    path: "/industries",
    title: "Industry-Focused Enterprise Solutions | The Bot — Manufacturing, Healthcare, Retail",
    description: "Industry-specific enterprise software, automation and AI solutions for manufacturing, healthcare, retail, logistics and government. Talk to our sector specialists."
  },
  {
    path: "/contact",
    title: "Talk to Our Team — Contact The Bot | Enterprise Software & Digital Transformation",
    description: "Talk to our enterprise software and AI automation experts in Chennai and Bangalore. Book a free consultation or schedule a discovery call today."
  },
  {
    path: "/blog",
    title: "Industry Insights & Business Automation Guides | The Bot",
    description: "Read thought leadership, strategy guides, and business transformation articles from The Bot's expert technology team."
  },
  {
    path: "/about",
    title: "About The Bot — Enterprise Software & Digital Transformation Experts",
    description: "Learn how The Bot delivers enterprise software, AI automation and digital transformation — staffed by cross-functional teams delivering measurable business outcomes."
  },
  {
    path: "/portfolio",
    title: "Enterprise Software Portfolio | The Bot — Case Studies & Outcomes",
    description: "Explore case studies of CRM, ERP and automation projects delivering measurable ROI. See our enterprise work across industries and government."
  },
  {
    path: "/projects",
    title: "Enterprise Project Success Stories | The Bot",
    description: "Explore case studies and project stories of enterprise software, automation, cloud, and digital transformation solutions delivered by The Bot."
  },
  {
    path: "/learning",
    title: "Learning Centre | The Bot — Training, Internships, Digital Skills",
    description: "Discover The Bot's training, live projects, internships, and digital marketing courses built for aspiring technology professionals."
  }
];
const buildHeadPayload = ({ title, description, path, keywords, image }) => {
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
      { name: "twitter:creator", content: SEO.twitterHandle }
    ],
    links: [{ rel: "canonical", href: url }]
  };
};
const getPageHead = (path) => {
  const page = SEO_PAGES.find((entry) => entry.path === path);
  const baseHead = buildHeadPayload(page ?? SEO_PAGES[0]);
  const schemaMeta = buildSchemaPayload(path).map((schema) => ({
    "script:ld+json": schema
  }));
  return {
    meta: [...baseHead.meta, ...schemaMeta],
    links: baseHead.links
  };
};
const resolveImageUrl = (image) => {
  if (!image) return SEO.logo;
  return image.startsWith("http") ? image : `${SITE_URL}${image}`;
};
const getBlogPostHead = (slug) => {
  const post = POSTS.find((item) => item.slug === slug);
  if (!post) {
    return getPageHead("/blog");
  }
  return buildHeadPayload({
    path: `/blog/${slug}`,
    title: `${post.title} | The Bot Blog`,
    description: post.excerpt,
    keywords: [
      .../* @__PURE__ */ new Set([
        post.category,
        ...post.tags,
        "enterprise blog",
        "digital transformation insights",
        "workflow automation article"
      ])
    ],
    image: resolveImageUrl(post.image)
  });
};
const getPortfolioHead = (slug) => {
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) {
    return getPageHead("/portfolio");
  }
  return buildHeadPayload({
    path: `/portfolio/${slug}`,
    title: `${project.name} | Portfolio | The Bot`,
    description: project.description,
    keywords: [
      .../* @__PURE__ */ new Set([
        project.category ?? "portfolio",
        project.name,
        "enterprise portfolio",
        "software case study"
      ])
    ],
    image: resolveImageUrl(project.images[0])
  });
};
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-white px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-[#1E0A3C]", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-full bg-[#F472B6] px-6 py-3 text-sm font-semibold text-[#1E0A3C]",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-white px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold", children: "This page didn't load" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-gray-500", children: "Something went wrong. Try again." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex gap-2 justify-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "rounded-full bg-[#F472B6] px-6 py-2.5 text-sm font-semibold text-[#1E0A3C]",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "rounded-full border px-6 py-2.5 text-sm font-semibold", children: "Go home" })
    ] })
  ] }) });
}
const Route$b = createRootRouteWithContext()({
  head: () => getRootHead(),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("head", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("link", { rel: "stylesheet", href: appCss })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$b.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(QueryClientProvider, { client: queryClient, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "pt-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SideCTA, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppButton, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, {})
  ] });
}
const $$splitComponentImporter$a = () => import("./services-jjW4vcNV.mjs");
const Route$a = createFileRoute("/services")({
  component: lazyRouteComponent($$splitComponentImporter$a, "component"),
  head: () => getPageHead("/services")
});
const $$splitComponentImporter$9 = () => import("./projects-D8MFEHM0.mjs");
const Route$9 = createFileRoute("/projects")({
  component: lazyRouteComponent($$splitComponentImporter$9, "component"),
  head: () => getPageHead("/projects")
});
const $$splitComponentImporter$8 = () => import("./portfolio-vJQuvNw6.mjs");
const Route$8 = createFileRoute("/portfolio")({
  component: lazyRouteComponent($$splitComponentImporter$8, "component"),
  head: () => getPageHead("/portfolio")
});
const $$splitComponentImporter$7 = () => import("./learning-B5LQBIo-.mjs");
const Route$7 = createFileRoute("/learning")({
  component: lazyRouteComponent($$splitComponentImporter$7, "component"),
  head: () => getPageHead("/learning")
});
const $$splitComponentImporter$6 = () => import("./industries-B7AVZOjS.mjs");
const Route$6 = createFileRoute("/industries")({
  component: lazyRouteComponent($$splitComponentImporter$6, "component"),
  head: () => getPageHead("/industries")
});
const $$splitComponentImporter$5 = () => import("./contact-Q2_N-ay2.mjs");
const Route$5 = createFileRoute("/contact")({
  component: lazyRouteComponent($$splitComponentImporter$5, "component"),
  head: () => getPageHead("/contact")
});
const $$splitComponentImporter$4 = () => import("./blog-gotHPLa1.mjs");
const Route$4 = createFileRoute("/blog")({
  component: lazyRouteComponent($$splitComponentImporter$4, "component"),
  head: () => getPageHead("/blog")
});
const $$splitComponentImporter$3 = () => import("./about-DDcleebY.mjs");
const Route$3 = createFileRoute("/about")({
  component: lazyRouteComponent($$splitComponentImporter$3, "component"),
  head: () => getPageHead("/about")
});
const $$splitComponentImporter$2 = () => import("./index-DLxCIYsE.mjs");
const Route$2 = createFileRoute("/")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
  head: () => getPageHead("/")
});
const $$splitComponentImporter$1 = () => import("./portfolio._slug-BI4UvY9S.mjs");
const Route$1 = createFileRoute("/portfolio/$slug")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
  head: ({
    params
  }) => getPortfolioHead(params.slug)
});
const $$splitComponentImporter = () => import("./blog._slug-DO2A1RMm.mjs");
const Route = createFileRoute("/blog/$slug")({
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  head: ({
    params
  }) => getBlogPostHead(params.slug)
});
const ServicesRoute = Route$a.update({
  id: "/services",
  path: "/services",
  getParentRoute: () => Route$b
});
const ProjectsRoute = Route$9.update({
  id: "/projects",
  path: "/projects",
  getParentRoute: () => Route$b
});
const PortfolioRoute = Route$8.update({
  id: "/portfolio",
  path: "/portfolio",
  getParentRoute: () => Route$b
});
const LearningRoute = Route$7.update({
  id: "/learning",
  path: "/learning",
  getParentRoute: () => Route$b
});
const IndustriesRoute = Route$6.update({
  id: "/industries",
  path: "/industries",
  getParentRoute: () => Route$b
});
const ContactRoute = Route$5.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$b
});
const BlogRoute = Route$4.update({
  id: "/blog",
  path: "/blog",
  getParentRoute: () => Route$b
});
const AboutRoute = Route$3.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$b
});
const IndexRoute = Route$2.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$b
});
const PortfolioSlugRoute = Route$1.update({
  id: "/$slug",
  path: "/$slug",
  getParentRoute: () => PortfolioRoute
});
const BlogSlugRoute = Route.update({
  id: "/$slug",
  path: "/$slug",
  getParentRoute: () => BlogRoute
});
const BlogRouteChildren = {
  BlogSlugRoute
};
const BlogRouteWithChildren = BlogRoute._addFileChildren(BlogRouteChildren);
const PortfolioRouteChildren = {
  PortfolioSlugRoute
};
const PortfolioRouteWithChildren = PortfolioRoute._addFileChildren(
  PortfolioRouteChildren
);
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  BlogRoute: BlogRouteWithChildren,
  ContactRoute,
  IndustriesRoute,
  LearningRoute,
  PortfolioRoute: PortfolioRouteWithChildren,
  ProjectsRoute,
  ServicesRoute
};
const routeTree = Route$b._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  CLIENTS as C,
  OFFICES as O,
  POSTS as P,
  Route$1 as R,
  SITE as S,
  PROJECTS as a,
  Route as b,
  cn as c,
  plainfuel as p,
  router as r
};
