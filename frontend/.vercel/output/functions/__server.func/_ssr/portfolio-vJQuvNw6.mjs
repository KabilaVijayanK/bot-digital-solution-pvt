import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useParams, O as Outlet, L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PageHero } from "./PageHero-Xs7S4HDZ.mjs";
import { a as PROJECTS } from "./router-VDijzuyg.mjs";
import { C as CTABanner } from "./CTABanner-Cz3lkWJA.mjs";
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
import "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "./PillButton-PlY4CwZE.mjs";
function PortfolioGrid() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-7xl mx-auto px-6 lg:px-12 py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-[#F472B6] font-semibold uppercase tracking-[0.18em]", children: "Our Work" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl font-bold", children: "Success Stories & Projects" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "portfolio-grid", children: PROJECTS.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        className: "portfolio-card",
        whileHover: { scale: 1.02 },
        initial: { opacity: 0, y: 6 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.36 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { className: "media", src: p.images[0], alt: p.name }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "portfolio-body", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "portfolio-title", children: p.name.toUpperCase() }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/portfolio/$slug",
                params: { slug: p.slug },
                className: "portfolio-view inline-flex items-center justify-center",
                children: "View"
              }
            )
          ] })
        ]
      },
      p.slug
    )) })
  ] });
}
function PortfolioPage() {
  const {
    slug
  } = useParams({
    strict: false
  });
  const showGrid = !slug;
  const showHero = !slug;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    showHero && /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { breadcrumb: "Portfolio", title: "Selected Projects & Client Work", subtitle: "A curated selection of recent projects across industries — responsive, performant, and built for outcomes." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "bg-white", children: [
      showGrid && /* @__PURE__ */ jsxRuntimeExports.jsx(PortfolioGrid, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "transition-all duration-300", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CTABanner, {})
  ] });
}
export {
  PortfolioPage as component
};
