import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useParams, O as Outlet, L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PageHero, H as HeroStatsCard } from "./PageHero-Xs7S4HDZ.mjs";
import { P as POSTS } from "./router-VDijzuyg.mjs";
import "../_libs/sonner.mjs";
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
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
function BlogPage() {
  const {
    slug
  } = useParams({
    strict: false
  });
  const showList = !slug;
  const [email, setEmail] = reactExports.useState("");
  const [subscribed, setSubscribed] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const posts = POSTS;
  if (!showList) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {});
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageHero, { breadcrumb: "Blogs", title: "Industry Insights, Strategy Guides & Professional Resources", subtitle: "Explore curated articles, practical guides, and detailed business content by The Bot's expert team.", rightCard: /* @__PURE__ */ jsxRuntimeExports.jsx(HeroStatsCard, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-white py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 lg:px-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-8", children: posts.map((post, index) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog/$slug", params: {
      slug: post.slug
    }, className: "group overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-[0_20px_80px_rgba(29,16,79,0.08)] transition hover:-translate-y-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `grid gap-0 lg:grid-cols-[400px_minmax(0,1fr)] ${index % 2 === 1 ? "lg:grid-cols-[minmax(0,1fr)_400px]" : ""}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `relative h-72 overflow-hidden lg:h-auto ${index % 2 === 1 ? "lg:order-2" : ""}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: post.image, alt: post.title, loading: "lazy", decoding: "async", className: "h-full w-full object-cover transition duration-500 group-hover:scale-105" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `p-8 lg:p-10 flex flex-col justify-between ${index % 2 === 1 ? "lg:order-1" : ""}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-2 rounded-full bg-[#F472B6]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#9d174d]", children: post.category }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 text-2xl font-semibold text-slate-950 leading-tight", children: post.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-sm text-slate-600 leading-7 line-clamp-4", children: post.excerpt })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-sm text-slate-500", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.date }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1 w-1 rounded-full bg-slate-300" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.readingTime })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-[#7C3AED] transition group-hover:text-[#5B21B6]", children: "Read More →" })
        ] })
      ] })
    ] }) }) }, post.slug)) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-[#FAF8FF] pb-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 lg:px-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-[2rem] bg-[#1E0A3C] p-10 text-center text-white shadow-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-3xl font-semibold mb-4", children: "Never miss a post from The Bot" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-slate-300 mb-8 max-w-2xl mx-auto leading-7", children: "Subscribe for the latest business strategy content, transformation guides, and practical digital insights delivered straight to your inbox." }),
      subscribed ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl bg-white/10 border border-white/15 p-6 max-w-2xl mx-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-lg font-semibold text-white mb-2", children: "You're subscribed!" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-slate-200", children: [
          "Thanks for joining The Bot newsletter. We’ll send fresh digital transformation insights to ",
          email || "your inbox",
          " soon."
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "mx-auto flex max-w-xl flex-col gap-4 sm:flex-row", onSubmit: (e) => {
        e.preventDefault();
        setError("");
        const trimmed = email.trim();
        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!trimmed || !validEmail.test(trimmed)) {
          setError("Please enter a valid email address.");
          return;
        }
        setSubscribed(true);
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", value: email, onChange: (e) => setEmail(e.target.value), placeholder: "Enter your email", className: "min-w-0 w-full rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/60 focus:border-[#7C3AED] focus:outline-none" }),
          error ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-[#FBBF24]", children: error }) : null
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "rounded-full bg-[#F472B6] px-8 py-3 text-sm font-semibold text-[#1E0A3C] hover:bg-[#EC4899] transition", children: "Subscribe" })
      ] })
    ] }) }) })
  ] });
}
export {
  BlogPage as component
};
