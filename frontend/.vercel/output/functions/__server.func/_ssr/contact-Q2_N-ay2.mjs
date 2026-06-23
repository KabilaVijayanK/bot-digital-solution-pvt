import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useForm } from "../_libs/react-hook-form.mjs";
import { u } from "../_libs/hookform__resolvers.mjs";
import { e as emailjs } from "../_libs/emailjs__browser.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { P as PageHero, H as HeroStatsCard } from "./PageHero-Xs7S4HDZ.mjs";
import { O as OFFICES, S as SITE } from "./router-VDijzuyg.mjs";
import { r as MapPin, M as Mail, G as Globe, u as MessageCircle } from "../_libs/lucide-react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
const leadSchema = objectType({
  full_name: stringType().min(1, "Full name is required").transform((s) => s.trim()),
  company_name: stringType().min(1, "Company name is required").transform((s) => s.trim()),
  work_email: stringType().min(1, "Email is required").email("Invalid email").transform((s) => s.trim()),
  phone_number: stringType().min(1, "Phone number is required").max(32).regex(/^[0-9+()\s-]{6,32}$/, "Invalid phone number").transform((s) => s.trim()),
  service_interest: stringType().min(1, "Service interest is required").transform((s) => s.trim()),
  project_budget: stringType().optional().transform((s) => s ? s.trim() : ""),
  project_description: stringType().optional().transform((s) => s ? s.trim() : ""),
  // honeypot field
  hp_field: stringType().max(0).optional()
});
console.log("EmailJS ENV DEBUG:", {
  VITE_EMAILJS_PUBLIC_KEY: "EJczMtXvKuoqxA_Rb",
  VITE_EMAILJS_SERVICE_ID: "service_gfempfo",
  VITE_EMAILJS_TEMPLATE_ID: "template_jmv2jbe",
  VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID: "template_542eyno",
  MODE: "production",
  BASE_URL: "/"
});
function getEmailJsConfig() {
  return {
    publicKey: "EJczMtXvKuoqxA_Rb",
    serviceId: "service_gfempfo",
    templateId: "template_jmv2jbe",
    autoreplyTemplateId: "template_542eyno"
  };
}
async function sendLeadEmail(lead) {
  const { publicKey, serviceId, templateId, autoreplyTemplateId } = getEmailJsConfig();
  {
    try {
      emailjs.init(publicKey);
    } catch (err) {
      console.error("EmailJS initialization failed:", err);
    }
  }
  const params = {
    full_name: lead.full_name,
    company_name: lead.company_name || "",
    work_email: lead.work_email,
    phone_number: lead.phone_number || "",
    service_interest: lead.service_interest || "",
    project_budget: lead.project_budget || "",
    project_description: lead.project_description || "",
    submission_time: lead.submission_time || (/* @__PURE__ */ new Date()).toISOString(),
    page_url: lead.page_url || (typeof window !== "undefined" ? window.location.href : "")
  };
  const adminResult = await emailjs.send(serviceId, templateId, params);
  const autoreplyParams = {
    user_name: lead.full_name,
    user_email: lead.work_email
  };
  const userResult = await emailjs.send(serviceId, autoreplyTemplateId, autoreplyParams);
  return { adminResult, userResult };
}
const SUBMISSION_COOLDOWN_SECONDS = 30;
const LAST_SUB_KEY = "thebot_last_submission";
const LAST_HASH_KEY = "thebot_last_hash";
function makeHash(obj) {
  try {
    return btoa(JSON.stringify(obj));
  } catch (e) {
    return String(Date.now());
  }
}
function useEmailForm() {
  const [loading, setLoading] = reactExports.useState(false);
  const lastAttemptRef = reactExports.useRef(null);
  const canSubmit = reactExports.useCallback(() => {
    if (typeof window === "undefined" || typeof localStorage === "undefined") {
      return true;
    }
    const last = localStorage.getItem(LAST_SUB_KEY);
    if (!last) return true;
    const t = Number(last);
    if (Number.isNaN(t)) return true;
    return Date.now() - t > SUBMISSION_COOLDOWN_SECONDS * 1e3;
  }, []);
  const submit = reactExports.useCallback(
    async (values) => {
      if (values.hp_field) {
        console.warn("Spam detected via honeypot");
        return { ok: false, reason: "spam" };
      }
      if (!canSubmit()) {
        toast.error("Please wait a moment before submitting again.");
        return { ok: false, reason: "cooldown" };
      }
      setLoading(true);
      lastAttemptRef.current = Date.now();
      const payload = {
        full_name: values.full_name,
        company_name: values.company_name || "",
        work_email: values.work_email,
        phone_number: values.phone_number || "",
        service_interest: values.service_interest || "",
        project_budget: values.project_budget || "",
        project_description: values.project_description || "",
        submission_time: (/* @__PURE__ */ new Date()).toISOString(),
        page_url: window.location.href
      };
      const hash = makeHash(payload);
      const lastHash = typeof window !== "undefined" && typeof localStorage !== "undefined" ? localStorage.getItem(LAST_HASH_KEY) : null;
      if (lastHash === hash) {
        toast.error("Duplicate submission detected.");
        setLoading(false);
        return { ok: false, reason: "duplicate" };
      }
      try {
        const res = await sendLeadEmail(payload);
        if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
          localStorage.setItem(LAST_SUB_KEY, String(Date.now()));
          localStorage.setItem(LAST_HASH_KEY, hash);
        }
        toast.success("Thank you. Your enquiry has been submitted successfully.");
        setLoading(false);
        return { ok: true, res };
      } catch (err) {
        console.error("EmailJS send error", err);
        toast.error("Unable to send your enquiry at this moment. Please try again later.");
        setLoading(false);
        return { ok: false, reason: "send_error", err };
      }
    },
    [canSubmit]
  );
  return { loading, submit, canSubmit };
}
const SERVICES = ["CRM Software", "HRMS & Payroll", "ERP System", "Workflow Automation", "Inventory Management", "Cloud Application", "AI Business Tools", "Branding", "Website Building", "Digital Marketing", "Other"];
const BUDGETS = ["Under ₹1 Lakh", "₹1L–₹5L", "₹5L–₹15L", "₹15L–₹50L", "₹50L+"];
const field = "bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-sm w-full focus:border-purple-400 focus:ring-2 focus:ring-purple-100 focus:outline-none transition";
function ContactPage() {
  const [submitted, setSubmitted] = reactExports.useState(false);
  const {
    loading,
    submit
  } = useEmailForm();
  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isValid
    }
  } = useForm({
    resolver: u(leadSchema),
    mode: "onChange",
    defaultValues: {
      full_name: "",
      company_name: "",
      work_email: "",
      phone_number: "",
      service_interest: "",
      project_budget: "",
      project_description: "",
      hp_field: ""
    }
  });
  async function onSubmit(values) {
    const result = await submit(values);
    if (result.ok) {
      setSubmitted(true);
      reset();
      const el = document.getElementById("contact-success");
      if (el) el.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { breadcrumb: "Contact", title: "Let's Build Something Great Together", subtitle: "Tell us about your project — our team will get back to you within 2 business hours.", rightCard: /* @__PURE__ */ jsxRuntimeExports.jsx(HeroStatsCard, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-white py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-bold text-gray-900 mb-6", children: "Tell Us About Your Project" }),
        submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: "contact-success", className: "bg-[#F5F3FF] border border-purple-200 rounded-2xl p-8 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-xl font-bold text-[#1E0A3C] mb-2", children: "Thanks — we got your message!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-600", children: "Our team will reach out within 2 business hours." })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit(onSubmit), className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ...register("full_name"), placeholder: "Full Name*", className: field }),
            errors.full_name ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-red-500 text-sm mt-1", children: errors.full_name.message }) : null
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ...register("company_name"), placeholder: "Company Name*", className: field }),
            errors.company_name ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-red-500 text-sm mt-1", children: errors.company_name.message }) : null
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ...register("work_email"), type: "email", placeholder: "Work Email*", className: field }),
            errors.work_email ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-red-500 text-sm mt-1", children: errors.work_email.message }) : null
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ...register("phone_number"), type: "tel", placeholder: "Phone Number*", className: field }),
            errors.phone_number ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-red-500 text-sm mt-1", children: errors.phone_number.message }) : null
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { ...register("service_interest"), defaultValue: "", className: field, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", disabled: true, children: "Service Interest*" }),
              SERVICES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s))
            ] }),
            errors.service_interest ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-red-500 text-sm mt-1", children: errors.service_interest.message }) : null
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { ...register("project_budget"), defaultValue: "", className: field, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", disabled: true, children: "Project Budget" }),
              BUDGETS.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: b, children: b }, b))
            ] }),
            errors.project_budget ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-red-500 text-sm mt-1", children: errors.project_budget.message }) : null
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { ...register("project_description"), placeholder: "Tell us about your project (optional)", rows: 5, className: `${field} md:col-span-2` }),
            errors.project_description ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-red-500 text-sm mt-1", children: errors.project_description.message }) : null
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ...register("hp_field"), type: "text", name: "hp_field", className: "sr-only", tabIndex: -1, autoComplete: "off" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", disabled: loading, className: `md:col-span-2 ${loading ? "opacity-70 pointer-events-none" : ""} bg-[#F472B6] hover:bg-[#EC4899] text-[#1E0A3C] font-bold rounded-xl py-4 transition flex items-center justify-center gap-2`, children: [
            loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { className: "animate-spin h-5 w-5 text-white", xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { className: "opacity-25", cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("path", { className: "opacity-75", fill: "currentColor", d: "M4 12a8 8 0 018-8v8z" })
            ] }) : null,
            loading ? "Sending Message..." : "Send Message"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "md:col-span-2 text-gray-400 text-sm text-center", children: "We typically reply within 2 business hours. No commitment required." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-bold text-gray-900 mb-6", children: "Our Offices" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: OFFICES.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#F8F7FF] rounded-2xl p-6 flex gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 22, className: "text-[#EC4899] shrink-0 mt-1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h4", { className: "font-bold text-gray-900", children: [
              o.flag ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-2", children: o.flag }) : null,
              o.city
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[#EC4899] text-sm", children: o.state }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-gray-500 text-sm mt-1", children: o.desc })
          ] })
        ] }, o.city)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#1E0A3C] text-white rounded-2xl p-6 mt-4 space-y-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 16, className: "text-[#F472B6]" }),
            SITE.email
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { size: 16, className: "text-[#F472B6]" }),
            SITE.website
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white/60 pt-2 border-t border-white/10 mt-2", children: "Mon–Sat, 9AM–7PM IST" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `https://wa.me/${SITE.whatsapp}`, target: "_blank", rel: "noreferrer", className: "bg-[#25D366] hover:brightness-110 text-white rounded-xl py-3.5 font-semibold mt-4 flex items-center justify-center gap-2 transition", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 18 }),
          " Chat with us on WhatsApp →"
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#F8F7FF] py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 lg:px-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-2xl font-bold text-gray-900 mb-6", children: "Find Us" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-gray-100 rounded-2xl h-80 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: "Company location", src: "https://maps.google.com/maps?q=https://maps.app.goo.gl/SZFnb2PwsVynM6Ss6?g_st=ic&output=embed", className: "w-full h-full border-0", loading: "lazy", referrerPolicy: "no-referrer-when-downgrade" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "https://maps.app.goo.gl/SZFnb2PwsVynM6Ss6?g_st=ic", target: "_blank", rel: "noreferrer", className: "text-[#2563eb] underline", children: "Open location in Google Maps" }) })
    ] }) })
  ] });
}
export {
  ContactPage as component
};
