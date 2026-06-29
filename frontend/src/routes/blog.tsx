import { createFileRoute, Link, Outlet, useParams } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, HeroStatsCard } from "../components/sections/PageHero";
import { PortalDebugPanel } from "../components/ui/PortalDebugPanel";
import { usePortalBlogs } from "../hooks/usePortalBlogs";
import { POSTS } from "../data/blog";
import { getPageHead } from "../data/seo";

export const Route = createFileRoute("/blog")({
  component: BlogPage,
  head: () => getPageHead("/blog"),
});

function BlogPage() {
  const { slug } = useParams({ strict: false });
  const showList = !slug;
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");
  const { mergedPosts: posts, debug } = usePortalBlogs(POSTS);

  if (!showList) {
    return <Outlet />;
  }

  return (
    <>
      <PageHero
        breadcrumb="Blogs"
        title="Industry Insights, Strategy Guides & Professional Resources"
        subtitle="Explore curated articles, practical guides, and detailed business content by The Bot's expert team."
        rightCard={<HeroStatsCard />}
      />

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid gap-8">
            {posts.map((post, index) => (
              <div key={post.slug}>
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="group overflow-hidden rounded-[2rem] border border-gray-200 bg-white shadow-[0_20px_80px_rgba(29,16,79,0.08)] transition hover:-translate-y-1"
                >
                  <div
                    className={`grid gap-0 lg:grid-cols-[400px_minmax(0,1fr)] ${index % 2 === 1 ? "lg:grid-cols-[minmax(0,1fr)_400px]" : ""}`}
                  >
                    <div
                      className={`relative h-72 overflow-hidden lg:h-auto ${index % 2 === 1 ? "lg:order-2" : ""}`}
                    >
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div
                      className={`p-8 lg:p-10 flex flex-col justify-between ${index % 2 === 1 ? "lg:order-1" : ""}`}
                    >
                      <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#F472B6]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#9d174d]">
                          {post.category}
                        </span>
                        <h3 className="mt-5 text-2xl font-semibold text-slate-950 leading-tight">
                          {post.title}
                        </h3>
                        <p className="mt-5 text-sm text-slate-600 leading-7 line-clamp-4">
                          {post.excerpt}
                        </p>
                      </div>
                      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-sm text-slate-500">
                        <div className="flex flex-wrap items-center gap-4">
                          <span>{post.date}</span>
                          <span className="h-1 w-1 rounded-full bg-slate-300" />
                          <span>{post.readingTime}</span>
                        </div>
                        <span className="text-sm font-semibold text-[#7C3AED] transition group-hover:text-[#5B21B6]">
                          Read More →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FAF8FF] pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="rounded-[2rem] bg-[#1E0A3C] p-10 text-center text-white shadow-2xl">
            <h3 className="text-3xl font-semibold mb-4">Never miss a post from The Bot</h3>
            <p className="text-slate-300 mb-8 max-w-2xl mx-auto leading-7">
              Subscribe for the latest business strategy content, transformation guides, and
              practical digital insights delivered straight to your inbox.
            </p>
            {subscribed ? (
              <div className="rounded-3xl bg-white/10 border border-white/15 p-6 max-w-2xl mx-auto">
                <h4 className="text-lg font-semibold text-white mb-2">You're subscribed!</h4>
                <p className="text-slate-200">
                  Thanks for joining The Bot newsletter. We’ll send fresh digital transformation
                  insights to {email || "your inbox"} soon.
                </p>
              </div>
            ) : (
              <form
                className="mx-auto flex max-w-xl flex-col gap-4 sm:flex-row"
                onSubmit={(e) => {
                  e.preventDefault();
                  setError("");
                  const trimmed = email.trim();
                  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                  if (!trimmed || !validEmail.test(trimmed)) {
                    setError("Please enter a valid email address.");
                    return;
                  }
                  setSubscribed(true);
                }}
              >
                <div className="flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="min-w-0 w-full rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/60 focus:border-[#7C3AED] focus:outline-none"
                  />
                  {error ? <p className="mt-2 text-sm text-[#FBBF24]">{error}</p> : null}
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-[#F472B6] px-8 py-3 text-sm font-semibold text-[#1E0A3C] hover:bg-[#EC4899] transition"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
          <PortalDebugPanel debug={debug} />
        </div>
      </section>
    </>
  );
}
