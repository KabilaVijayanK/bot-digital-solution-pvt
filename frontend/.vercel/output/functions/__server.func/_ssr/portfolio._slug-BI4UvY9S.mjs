import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { R as Route$1, a as PROJECTS, p as plainfuel } from "./router-VDijzuyg.mjs";
import "../_libs/sonner.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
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
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/lucide-react.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function PortfolioDetailPage() {
  const {
    slug
  } = Route$1.useParams();
  const project = PROJECTS.find((p) => p.slug === slug);
  const [index, setIndex] = reactExports.useState(0);
  const [paused, setPaused] = reactExports.useState(false);
  const images = project?.images ?? [];
  const slides = images.length > 1 ? images : [images[0] ?? plainfuel].filter(Boolean);
  reactExports.useEffect(() => {
    if (paused || slides.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);
  reactExports.useEffect(() => {
    setIndex(0);
  }, [slug]);
  if (!project) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 lg:px-12 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold", children: "Project not found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/portfolio", className: "mt-4 inline-block text-sm text-[#F472B6]", children: "Back to portfolio" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.main, { initial: {
    opacity: 0,
    y: 16
  }, animate: {
    opacity: 1,
    y: 0
  }, exit: {
    opacity: 0,
    y: -16
  }, transition: {
    duration: 0.45,
    ease: "easeOut"
  }, className: "bg-white", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-gradient-to-r from-[#eef2ff] via-white to-[#fdf2f8] border-b border-slate-200", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 lg:px-12 py-14 lg:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-sm uppercase tracking-[0.28em] text-[#f472b6] font-semibold mb-3", children: project.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl sm:text-5xl font-semibold tracking-tight text-slate-950", children: project.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 max-w-2xl text-lg text-slate-700 leading-8", children: project.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-col gap-3 sm:flex-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "inline-flex items-center justify-center rounded-full bg-[#2563eb] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-200/50 transition hover:bg-[#1d4ed8]", children: "Talk to Our Team" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/portfolio", className: "inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50", children: "Back to portfolio" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4 sm:w-[420px] lg:w-[520px]", children: images.slice(0, 4).map((src, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.img, { src, alt: `${project.name} preview ${idx + 1}`, className: "h-36 w-full rounded-3xl object-cover shadow-lg", initial: {
        opacity: 0,
        scale: 0.96
      }, animate: {
        opacity: 1,
        scale: 1
      }, transition: {
        duration: 0.35,
        delay: idx * 0.05
      } }, src)) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-7xl mx-auto px-6 lg:px-12 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-10 lg:grid-cols-[1.7fr_1fr] items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-hidden rounded-[2rem] bg-slate-950 shadow-2xl", onMouseEnter: () => setPaused(true), onMouseLeave: () => setPaused(false), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(motion.img, { src: slides[index], alt: `${project.name} image ${index + 1}`, initial: {
            opacity: 0,
            y: 20
          }, animate: {
            opacity: 1,
            y: 0
          }, transition: {
            duration: 0.45
          }, className: "w-full object-contain" }, slides[index]),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 p-4 bg-slate-900/90 text-white", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold", children: "Gallery" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-slate-300", children: [
              "Image ",
              index + 1,
              " of ",
              slides.length
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-3", children: slides.map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setIndex(i), className: `min-w-[100px] overflow-hidden rounded-3xl border-2 transition ${i === index ? "border-[#60a5fa]" : "border-slate-200"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: `${project.name} thumb ${i + 1}`, className: "h-24 w-full object-cover" }) }, `${src}-${i}`)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "space-y-6 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl bg-gradient-to-br from-[#eff6ff] via-white to-[#fdf2f8] p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm uppercase tracking-[0.24em] text-[#2563eb] font-semibold", children: "Project details" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "mt-6 space-y-4 text-sm text-slate-700", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "font-semibold text-slate-900", children: "Category" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "mt-1", children: project.category })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "font-semibold text-slate-900", children: "Primary challenge" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "mt-1", children: "Deliver a strong brand experience with streamlined product discovery." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "font-semibold text-slate-900", children: "Outcome" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "mt-1", children: "Modern UX, faster page load, and polished product presentation." })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-semibold text-slate-950", children: "Business Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-slate-700 leading-7", children: project.description })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "block rounded-3xl bg-[#f472b6] px-6 py-3 text-center text-sm font-semibold text-[#1e0a3c] shadow-lg shadow-[#f472b6]/20 transition hover:bg-[#ec4899]", children: "Start Your Project — Talk to Our Team" })
      ] })
    ] }) })
  ] });
}
export {
  PortfolioDetailPage as component
};
