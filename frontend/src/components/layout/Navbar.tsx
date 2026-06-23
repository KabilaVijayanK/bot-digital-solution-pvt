import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { useScrolled } from "../../hooks/useScrolled";
import { NAV_SERVICES, NAV_INDUSTRIES, NAV_COMPANY, SITE } from "../../data/site";
import { cn } from "../../lib/utils";

const TOP_LINKS = [
  { label: "Who We Are", key: "company", to: "/about" },
  { label: "Services", key: "services", to: "/services" },
  { label: "Technologies", key: "tech", to: "/services" },
  { label: "Industries", key: "industries", to: "/industries" },
  { label: "Blogs", key: "blog", to: "/blog" },
  { label: "Design", key: "portfolio", to: "/portfolio" },
];

function MegaPanel({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18 }}
          className="absolute left-0 right-0 top-full bg-[#1E0A3C] shadow-2xl border-t border-white/10 z-40"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Navbar() {
  const scrolled = useScrolled(60);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [expandedMobileSection, setExpandedMobileSection] = useState<string | null>(null);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobile]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 transition-all",
        scrolled ? "shadow-md" : "shadow-sm",
      )}
      onMouseLeave={() => setOpen(null)}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-18 py-4">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="The Bot logo" className="h-28 w-auto" />
          <span className="sr-only">The Bot</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {TOP_LINKS.map((l) => {
            const hasDropdown = ["services", "industries", "company"].includes(l.key);
            return (
              <div
                key={l.key}
                onMouseEnter={() => setOpen(hasDropdown ? l.key : null)}
                className="relative"
              >
                <Link
                  to={l.to}
                  className="flex items-center gap-1 text-gray-700 hover:text-[#7C3AED] font-medium text-sm transition"
                >
                  {l.label}
                  {hasDropdown && <ChevronDown size={14} />}
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden md:inline-flex bg-[#F472B6] hover:bg-[#EC4899] text-[#1E0A3C] font-semibold px-6 py-2.5 rounded-full text-sm transition"
          >
            Talk to Our Team
          </Link>
          <button
            className="lg:hidden p-2 text-[#1E0A3C]"
            onClick={() => setMobile(true)}
            aria-label="Open menu"
          >
            <Menu size={26} />
          </button>
        </div>
      </div>

      {/* Mega menus */}
      <MegaPanel open={open === "services"}>
        <div className="grid grid-cols-3 gap-10">
          {NAV_SERVICES.map((col) => (
            <div key={col.heading}>
              <div className="text-[#F472B6] font-semibold text-xs uppercase tracking-[0.18em] mb-4">
                {col.heading}
              </div>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      to="/services"
                      className="text-white/75 hover:text-[#F472B6] text-sm leading-7 transition"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </MegaPanel>

      <MegaPanel open={open === "industries"}>
        <div className="grid grid-cols-2 gap-10">
          {NAV_INDUSTRIES.map((col, i) => (
            <ul key={i} className="space-y-2">
              {col.map((link) => (
                <li key={link}>
                  <Link
                    to="/industries"
                    className="text-white/80 hover:text-[#F472B6] text-sm leading-8 transition"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </MegaPanel>

      <MegaPanel open={open === "company"}>
        <ul className="space-y-2">
          {NAV_COMPANY.map((link) => (
            <li key={link}>
              <Link
                to="/about"
                className="text-white/80 hover:text-[#F472B6] text-sm leading-8 transition"
              >
                {link}
              </Link>
            </li>
          ))}
        </ul>
      </MegaPanel>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobile && (
          <>
            {/* Backdrop - click to close */}
            <div
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
              onClick={() => setMobile(false)}
            />
            {/* Mobile Menu Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              className="fixed top-0 right-0 h-screen w-full max-w-xs z-50 bg-[#1E0A3C] overflow-hidden flex flex-col lg:hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-6 border-b border-white/20 flex-shrink-0">
                <h2 className="text-xl font-bold text-white">Menu</h2>
                <button
                  onClick={() => setMobile(false)}
                  className="p-1 hover:bg-white/10 rounded-lg transition"
                  aria-label="Close menu"
                >
                  <X size={28} className="text-white" />
                </button>
              </div>

              {/* Menu Items - Scrollable */}
              <div className="flex-1 overflow-y-auto px-6 py-6">
                <nav className="space-y-1">
                  {/* Regular Links */}
                  {[
                    { label: "Home", to: "/", id: "home" },
                    { label: "Who We Are", to: "/about", id: "about" },
                    { label: "Portfolio", to: "/portfolio", id: "portfolio" },
                    { label: "Learning Centre", to: "/learning", id: "learning" },
                    { label: "Blog", to: "/blog", id: "blog" },
                  ].map((item) => (
                    <Link
                      key={item.id}
                      to={item.to}
                      onClick={() => setMobile(false)}
                      className="block w-full text-left px-4 py-4 text-white text-base font-medium rounded-lg hover:bg-[#F472B6]/20 hover:text-[#F472B6] transition-all duration-200"
                    >
                      {item.label}
                    </Link>
                  ))}

                  {/* Expandable Services Section */}
                  <button
                    onClick={() => {
                      const newState = expandedMobileSection === "services" ? null : "services";
                      setExpandedMobileSection(newState);
                    }}
                    className="w-full text-left px-4 py-4 text-white text-base font-medium rounded-lg hover:bg-[#F472B6]/20 hover:text-[#F472B6] transition-all duration-200 flex items-center justify-between"
                  >
                    Services
                    <motion.div
                      animate={{ rotate: expandedMobileSection === "services" ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown size={18} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {expandedMobileSection === "services" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden pl-4 space-y-1"
                      >
                        {NAV_SERVICES.map((col) => (
                          <div key={col.heading} className="mb-3">
                            <div className="text-[#F472B6] font-semibold text-xs uppercase tracking-[0.1em] mb-2 pl-4">
                              {col.heading}
                            </div>
                            {col.links.map((link) => (
                              <Link
                                key={link}
                                to="/services"
                                onClick={() => setMobile(false)}
                                className="block px-4 py-2 text-white/75 hover:text-[#F472B6] text-sm rounded hover:bg-white/5 transition"
                              >
                                {link}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Expandable Technologies Section */}
                  <button
                    onClick={() => {
                      const newState = expandedMobileSection === "tech" ? null : "tech";
                      setExpandedMobileSection(newState);
                    }}
                    className="w-full text-left px-4 py-4 text-white text-base font-medium rounded-lg hover:bg-[#F472B6]/20 hover:text-[#F472B6] transition-all duration-200 flex items-center justify-between"
                  >
                    Technologies
                    <motion.div
                      animate={{ rotate: expandedMobileSection === "tech" ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown size={18} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {expandedMobileSection === "tech" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden pl-4 space-y-1"
                      >
                        {NAV_SERVICES.map((col) => (
                          <div key={col.heading} className="mb-2">
                            <div className="text-[#F472B6] font-semibold text-xs uppercase tracking-[0.1em] mb-2 pl-4">
                              {col.heading}
                            </div>
                            {col.links.map((link) => (
                              <Link
                                key={link}
                                to="/services"
                                onClick={() => setMobile(false)}
                                className="block px-4 py-2 text-white/75 hover:text-[#F472B6] text-sm rounded hover:bg-white/5 transition"
                              >
                                {link}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Expandable Industries Section */}
                  <button
                    onClick={() => {
                      const newState = expandedMobileSection === "industries" ? null : "industries";
                      setExpandedMobileSection(newState);
                    }}
                    className="w-full text-left px-4 py-4 text-white text-base font-medium rounded-lg hover:bg-[#F472B6]/20 hover:text-[#F472B6] transition-all duration-200 flex items-center justify-between"
                  >
                    Industries
                    <motion.div
                      animate={{ rotate: expandedMobileSection === "industries" ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown size={18} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {expandedMobileSection === "industries" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden pl-4 space-y-1"
                      >
                        {NAV_INDUSTRIES.flat().map((link) => (
                          <Link
                            key={link}
                            to="/industries"
                            onClick={() => setMobile(false)}
                            className="block px-4 py-2 text-white/75 hover:text-[#F472B6] text-sm rounded hover:bg-white/5 transition"
                          >
                            {link}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </nav>
              </div>

              {/* Footer - Fixed */}
              <div className="border-t border-white/20 px-6 py-6 flex-shrink-0 bg-[#1E0A3C]/95">
                <Link
                  to="/contact"
                  onClick={() => setMobile(false)}
                  className="block w-full text-center bg-[#F472B6] hover:bg-[#EC4899] text-[#1E0A3C] font-bold py-3 rounded-full transition-all duration-200 mb-6"
                >
                  Talk to Our Team
                </Link>

                <div className="text-white/70 text-sm space-y-2">
                  <div>
                    <p className="text-white/50 text-xs uppercase tracking-wide mb-1">Phone</p>
                    <p className="font-medium">{SITE.phone}</p>
                  </div>
                  <div>
                    <p className="text-white/50 text-xs uppercase tracking-wide mb-1">Email</p>
                    <p className="font-medium">{SITE.email}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
