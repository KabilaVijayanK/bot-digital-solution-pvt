import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { SITE } from "../../data/site";

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${SITE.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-20 right-6 z-50 w-12 h-12 bg-[#25D366] rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
    >
      <MessageCircle size={24} className="text-white" />
    </a>
  );
}

export function ContactCard() {
  const [open, setOpen] = useState(true);

  return (
    <div className="fixed bottom-2 right-8 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="w-[280px] rounded-[26px] border border-slate-200 bg-white p-4 shadow-[0_20px_40px_rgba(15,23,42,0.12)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#7C3AED]">Quick connect</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-950">Let’s schedule a short chat</h3>
                <p className="mt-1 text-sm text-slate-600">See how our team can help you launch faster and save time.</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close contact card"
                className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-3xl bg-slate-50 p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4338CA]">
                <MessageCircle size={18} />
              </div>
              <div className="text-sm text-slate-600">
                <p className="font-medium text-slate-900">Fast response</p>
                <p className="mt-0.5">We reply within one business day.</p>
              </div>
            </div>

            <Link
              to="/contact"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4338CA] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3730A3]"
            >
              Talk to us
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close contact card" : "Open contact card"}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#111827] text-white shadow-[0_12px_28px_rgba(15,23,42,0.2)] transition hover:bg-[#0f172a]"
      >
        <MessageCircle size={18} className="text-[#A78BFA]" />
      </button>
    </div>
  );
}

export function SideCTA() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="fixed right-0 top-1/2 z-50 hidden -translate-y-1/2 md:block"
    >
      <Link
        to="/contact"
        aria-label="Talk to Our Team"
        className="group flex h-[208px] w-[52px] origin-right flex-col items-center justify-between rounded-l-[20px] rounded-r-none bg-[#0C73B8] py-3.5 text-white shadow-[0_18px_45px_rgba(12,115,184,0.28)] transition-transform duration-300 hover:scale-[1.02] hover:bg-[#117CC1]"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition group-hover:bg-white/20">
          <MessageCircle size={20} strokeWidth={1.9} />
        </span>

        <span className="flex flex-1 items-center justify-center">
          <span className="whitespace-nowrap text-[18px] font-medium tracking-tight [writing-mode:vertical-rl]">
            Talk to Our Team
          </span>
        </span>

        <span className="sr-only">Open contact page</span>
      </Link>
    </motion.div>
  );
}

export function MobileCTABar() {
  return (
    <a
      href="/contact"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 brand-gradient text-white py-3.5 text-center font-semibold"
    >
      Get Free AI Automation Consultation →
    </a>
  );
}
