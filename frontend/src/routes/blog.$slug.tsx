import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { POSTS } from "../data/blog";
import { getBlogPostHead } from "../data/seo";
import { usePortalBlogs } from "../hooks/usePortalBlogs";

export const Route = createFileRoute("/blog/$slug")({
  component: BlogDetailPage,
  head: ({ params }) => getBlogPostHead(params.slug),
});

function BlogDetailPage() {
  const { slug } = Route.useParams();
  const { mergedPosts: posts } = usePortalBlogs(POSTS);
  const post = posts.find((item) => item.slug === slug);
  const related = posts.filter((item) => item.slug !== slug).slice(0, 3);

  if (!post) {
    return (
      <div className="min-h-[70vh] bg-white py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h1 className="text-3xl font-semibold text-slate-900 mb-4">Blog post not found</h1>
          <p className="text-slate-600 mb-8">
            The article you are looking for does not exist or the link may be broken.
          </p>
          <Link
            to="/blog"
            className="inline-flex rounded-full bg-[#F472B6] px-6 py-3 text-sm font-semibold text-[#1E0A3C] hover:bg-[#EC4899] transition"
          >
            Back to blogs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="bg-white pb-20"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link to="/blog" className="text-sm font-medium text-[#7C3AED] hover:text-[#5B21B6]">
              ← Back to blogs
            </Link>
            <div className="mt-4 flex flex-wrap gap-3 text-xs uppercase tracking-[0.25em] text-[#F472B6] font-semibold">
              <span>{post.category}</span>
              <span>{post.readingTime}</span>
            </div>
          </div>
          <div className="text-sm text-slate-500">
            {post.date} · by {post.author}
          </div>
        </div>

        <figure className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] shadow-[0_25px_80px_rgba(15,23,42,0.08)]">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="w-full max-h-[780px] object-cover object-center"
          />
        </figure>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.85fr_1fr]">
          <article className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-slate-950">
                {post.title}
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-slate-600">{post.excerpt}</p>
            </div>

            <div className="space-y-8 text-slate-700">
              {post.content.map((block, index) => {
                if (block.type === "heading") {
                  return (
                    <h2 key={index} className="text-2xl font-semibold text-slate-900">
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "quote") {
                  return (
                    <blockquote
                      key={index}
                      className="rounded-3xl border-l-4 border-[#F472B6] bg-[#F8F4FB] px-6 py-5 text-slate-800 italic"
                    >
                      {block.text}
                    </blockquote>
                  );
                }
                if (block.type === "list") {
                  return (
                    <ul key={index} className="list-inside list-disc space-y-3 text-slate-700">
                      {block.items.map((item, itemIndex) => (
                        <li key={itemIndex}>{item}</li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={index} className="leading-8 text-slate-700">
                    {block.text}
                  </p>
                );
              })}
            </div>

            <div className="rounded-[2rem] bg-[#F8F7FF] p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-950 mb-4">
                Want to bring this to your team?
              </h3>
              <p className="text-slate-600 leading-7 mb-6">
                If you liked this article, book a free consultation with The Bot to discuss your
                project, roadmap, and transformation plan.
              </p>
              <Link
                to="/contact"
                className="inline-flex rounded-full bg-[#F472B6] px-6 py-3 text-sm font-semibold text-[#1E0A3C] hover:bg-[#EC4899] transition"
              >
                Contact our experts
              </Link>
            </div>

            <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-950 mb-6">
                Frequently asked questions
              </h3>
              <div className="space-y-4">
                {post.faqs.map((faq, index) => (
                  <div key={index} className="rounded-3xl bg-slate-50 p-6">
                    <p className="font-semibold text-slate-900 mb-3">{faq.question}</p>
                    <p className="text-slate-600 leading-7">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </article>

          <aside className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-950 mb-4">Quick facts</h3>
              <ul className="space-y-3 text-sm text-slate-700">
                <li>
                  <strong className="text-slate-900">Category:</strong> {post.category}
                </li>
                <li>
                  <strong className="text-slate-900">Reading time:</strong> {post.readingTime}
                </li>
                <li>
                  <strong className="text-slate-900">Author:</strong> {post.author}
                </li>
                <li>
                  <strong className="text-slate-900">Tags:</strong> {post.tags.join(", ")}
                </li>
              </ul>
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-950 mb-5">More posts to explore</h3>
              <div className="space-y-4">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    to="/blog/$slug"
                    params={{ slug: item.slug }}
                    className="block rounded-3xl border border-slate-200 px-5 py-4 transition hover:border-[#F472B6]"
                  >
                    <div className="text-sm uppercase tracking-[0.24em] text-[#F472B6] font-semibold mb-2">
                      {item.category}
                    </div>
                    <h4 className="text-base font-semibold text-slate-950 leading-tight mb-2">
                      {item.title}
                    </h4>
                    <div className="text-sm text-slate-500">{item.date}</div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </motion.main>
  );
}
