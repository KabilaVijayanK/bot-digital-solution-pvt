import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { b as Route, P as POSTS } from "./router-VDijzuyg.mjs";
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
function BlogDetailPage() {
  const {
    slug
  } = Route.useParams();
  const post = POSTS.find((item) => item.slug === slug);
  const related = POSTS.filter((item) => item.slug !== slug).slice(0, 3);
  if (!post) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[70vh] bg-white py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-6 lg:px-12 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-semibold text-slate-900 mb-4", children: "Blog post not found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-slate-600 mb-8", children: "The article you are looking for does not exist or the link may be broken." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog", className: "inline-flex rounded-full bg-[#F472B6] px-6 py-3 text-sm font-semibold text-[#1E0A3C] hover:bg-[#EC4899] transition", children: "Back to blogs" })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(motion.main, { initial: {
    opacity: 0,
    y: 16
  }, animate: {
    opacity: 1,
    y: 0
  }, transition: {
    duration: 0.45,
    ease: "easeOut"
  }, className: "bg-white pb-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-6 lg:px-12 py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog", className: "text-sm font-medium text-[#7C3AED] hover:text-[#5B21B6]", children: "← Back to blogs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-3 text-xs uppercase tracking-[0.25em] text-[#F472B6] font-semibold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.category }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.readingTime })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm text-slate-500", children: [
        post.date,
        " · by ",
        post.author
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden rounded-[2rem] shadow-[0_25px_80px_rgba(15,23,42,0.08)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: post.image, alt: post.title, className: "w-full object-covermicovermiddle h-[420px]" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid gap-10 lg:grid-cols-[1.85fr_1fr]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "space-y-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl sm:text-5xl font-semibold tracking-tight text-slate-950", children: post.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-3xl text-lg leading-8 text-slate-600", children: post.excerpt })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-8 text-slate-700", children: post.content.map((block, index) => {
          if (block.type === "heading") {
            return /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-semibold text-slate-900", children: block.text }, index);
          }
          if (block.type === "quote") {
            return /* @__PURE__ */ jsxRuntimeExports.jsx("blockquote", { className: "rounded-3xl border-l-4 border-[#F472B6] bg-[#F8F4FB] px-6 py-5 text-slate-800 italic", children: block.text }, index);
          }
          if (block.type === "list") {
            return /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "list-inside list-disc space-y-3 text-slate-700", children: block.items.map((item, itemIndex) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: item }, itemIndex)) }, index);
          }
          return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "leading-8 text-slate-700", children: block.text }, index);
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-[2rem] bg-[#F8F7FF] p-8 shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-semibold text-slate-950 mb-4", children: "Want to bring this to your team?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-slate-600 leading-7 mb-6", children: "If you liked this article, book a free consultation with The Bot to discuss your project, roadmap, and transformation plan." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "inline-flex rounded-full bg-[#F472B6] px-6 py-3 text-sm font-semibold text-[#1E0A3C] hover:bg-[#EC4899] transition", children: "Contact our experts" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-semibold text-slate-950 mb-6", children: "Frequently asked questions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: post.faqs.map((faq, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl bg-slate-50 p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-slate-900 mb-3", children: faq.question }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-slate-600 leading-7", children: faq.answer })
          ] }, index)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-slate-950 mb-4", children: "Quick facts" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-3 text-sm text-slate-700", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-slate-900", children: "Category:" }),
              " ",
              post.category
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-slate-900", children: "Reading time:" }),
              " ",
              post.readingTime
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-slate-900", children: "Author:" }),
              " ",
              post.author
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-slate-900", children: "Tags:" }),
              " ",
              post.tags.join(", ")
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-[2rem] bg-white p-6 shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-slate-950 mb-5", children: "More posts to explore" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: related.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/blog/$slug", params: {
            slug: item.slug
          }, className: "block rounded-3xl border border-slate-200 px-5 py-4 transition hover:border-[#F472B6]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm uppercase tracking-[0.24em] text-[#F472B6] font-semibold mb-2", children: item.category }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-base font-semibold text-slate-950 leading-tight mb-2", children: item.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-slate-500", children: item.date })
          ] }, item.slug)) })
        ] })
      ] })
    ] })
  ] }) });
}
export {
  BlogDetailPage as component
};
