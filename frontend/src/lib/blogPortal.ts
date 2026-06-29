import type { Post, PostContent, PostFAQ } from "../data/blog";

export type BlogPost = Post & { source: "portal" | "local" };

export type PortalDebugInfo = {
  enabled: boolean;
  portalDomain?: string;
  clientId?: string;
  requestUrl?: string;
  status?: number;
  statusText?: string;
  blogsLoaded: number;
  errorMessage?: string;
  responseBodySnippet?: string;
};

const DEFAULT_IMAGE = "/Blog 1.png";
const DEFAULT_GRADIENT = "from-[#2563EB] via-[#7C3AED] to-[#EC4899]";

function getPortalConfig() {
  const portalDomain = import.meta.env.VITE_PORTAL_DOMAIN?.trim();
  const clientId = import.meta.env.VITE_PORTAL_CLIENT_ID?.trim();
  return {
    portalDomain,
    clientId,
    enabled: Boolean(portalDomain && clientId),
  };
}

function buildRequestUrl(portalDomain: string, clientId: string): string {
  const url = new URL("/api/blogs/", portalDomain);
  url.searchParams.set("access_key", clientId);
  return url.toString();
}

function safeString(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number") return String(value);
  return "";
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function normalizeDate(value: unknown) {
  const raw = safeString(value);
  const parsed = new Date(raw);
  if (!raw || Number.isNaN(parsed.getTime())) {
    return "Unknown date";
  }
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function normalizeContent(value: unknown, fallbackText: string): PostContent[] {
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (item && typeof item === "object" && !Array.isArray(item)) {
          const type = safeString((item as Record<string, unknown>).type).toLowerCase();
          switch (type) {
            case "heading":
            case "quote":
              return { type, text: stripHtml(safeString((item as Record<string, unknown>).text)) };
            case "list":
              return {
                type: "list",
                items: Array.isArray((item as Record<string, unknown>).items)
                  ? ((item as Record<string, unknown>).items as unknown[])
                      .map((text) => safeString(text))
                      .filter(Boolean)
                  : [],
              };
            default:
              return { type: "paragraph", text: stripHtml(safeString((item as Record<string, unknown>).text || item)) };
          }
        }
        return { type: "paragraph", text: stripHtml(safeString(item)) };
      })
      .filter((block): block is PostContent => Boolean(block && block.text));
  }

  if (typeof value === "string") {
    return [{ type: "paragraph", text: stripHtml(value) }];
  }

  if (value && typeof value === "object") {
    const text = safeString((value as Record<string, unknown>).text || (value as Record<string, unknown>).content);
    if (text) {
      return [{ type: "paragraph", text: stripHtml(text) }];
    }
  }

  return [{ type: "paragraph", text: fallbackText }];
}

function normalizeFaqs(value: unknown): PostFAQ[] {
  const rawFaqs = Array.isArray(value) ? value : (value && typeof value === "object" ? (value as Record<string, unknown>).faqs ?? (value as Record<string, unknown>).questions ?? [] : []);
  if (!Array.isArray(rawFaqs)) return [];

  return rawFaqs
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const question = safeString((item as Record<string, unknown>).question || (item as Record<string, unknown>).q);
      const answer = safeString((item as Record<string, unknown>).answer || (item as Record<string, unknown>).a || (item as Record<string, unknown>).response);
      if (!question || !answer) return null;
      return { question, answer };
    })
    .filter((faq): faq is PostFAQ => Boolean(faq));
}

function normalizeTags(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => safeString(item)).filter(Boolean);
  }
  if (typeof value === "string") {
    return value.split(",").map((tag) => tag.trim()).filter(Boolean);
  }
  return [];
}

export function normalizePortalBlog(raw: unknown): BlogPost | null {
  if (!raw || typeof raw !== "object") {
    return null;
  }

  const record = raw as Record<string, unknown>;
  const title = safeString(record.title || record.name || record.headline || record.heading || "Untitled blog post");
  const slug = safeString(record.slug || record.uid || record.id || title);
  const normalizedSlug = slug ? slugify(slug) : slugify(title);

  const category = safeString(record.category || record.topic || record.section || "Blog");
  const excerpt = safeString(record.excerpt || record.summary || record.description || record.intro || "");
  const date = normalizeDate(record.date || record.published_at || record.publishedAt || record.created_at || record.createdAt || record.updated_at);
  const image = safeString(record.image || record.image_url || record.cover_image || record.hero_image || record.thumbnail || DEFAULT_IMAGE) || DEFAULT_IMAGE;
  const author = safeString(record.author || (record.author && typeof record.author === "object" ? safeString((record.author as Record<string, unknown>).name) : "")) || "The Bot Agency";
  const readingTime = safeString(record.readingTime || record.reading_time || record.time_to_read || record.duration || "5 min read") || "5 min read";
  const tags = normalizeTags(record.tags || record.keywords || record.labels || record.topics);
  const content = normalizeContent(record.content ?? record.body ?? record.html ?? excerpt ?? "Read more on the blog portal.", excerpt || "Read more on the blog portal.");
  const faqs = normalizeFaqs(record.faqs || record.questions || record.qna || record.faq || []);

  return {
    title,
    slug: normalizedSlug,
    category: category || "Blog",
    excerpt: excerpt || title,
    date,
    readingTime,
    author,
    tags,
    image,
    gradient: DEFAULT_GRADIENT,
    content,
    faqs,
    source: "portal",
  };
}

export function extractPortalBlogList(response: unknown): unknown[] {
  if (Array.isArray(response)) return response;
  if (!response || typeof response !== "object") return [];

  const record = response as Record<string, unknown>;
  if (Array.isArray(record.results)) return record.results;
  if (Array.isArray(record.data)) return record.data;
  return [];
}

function parseBlogDate(value: string) {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return 0;
  return parsed.getTime();
}

export function sortByNewestDate(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => parseBlogDate(b.date) - parseBlogDate(a.date));
}

export function mergePortalAndLocalBlogs(portalPosts: BlogPost[], localPosts: BlogPost[]) {
  const portalSorted = sortByNewestDate(portalPosts);
  const seenSlugs = new Set(portalSorted.map((post) => post.slug));
  const localFallback = localPosts.filter((post) => !seenSlugs.has(post.slug));
  return [...portalSorted, ...sortByNewestDate(localFallback)];
}

export async function fetchPortalBlogs(): Promise<{ posts: BlogPost[]; debug: PortalDebugInfo }> {
  const config = getPortalConfig();
  const debug: PortalDebugInfo = {
    enabled: config.enabled,
    portalDomain: config.portalDomain,
    clientId: config.clientId,
    blogsLoaded: 0,
  };

  if (!config.enabled) {
    debug.errorMessage = "Portal environment variables are not configured.";
    debug.statusText = "disabled";
    debug.responseBodySnippet = "";
    debugLog(debug);
    return { posts: [], debug };
  }

  const requestUrl = buildRequestUrl(config.portalDomain, config.clientId);
  debug.requestUrl = requestUrl;

  try {
    const response = await fetch(requestUrl, { cache: "no-store" });
    debug.status = response.status;
    debug.statusText = response.statusText;

    const text = await response.text();
    debug.responseBodySnippet = text.slice(0, 120);

    if (!response.ok) {
      debug.errorMessage = `Portal request failed with status ${response.status}.`;
      debugLog(debug);
      return { posts: [], debug };
    }

    let body: unknown;
    try {
      body = text ? JSON.parse(text) : null;
    } catch (error) {
      debug.errorMessage = `Invalid JSON response from portal.`;
      debugLog(debug);
      return { posts: [], debug };
    }

    const rawItems = extractPortalBlogList(body);
    const posts = rawItems
      .map(normalizePortalBlog)
      .filter((post): post is BlogPost => Boolean(post && post.slug));

    debug.blogsLoaded = posts.length;
    if (posts.length === 0) {
      debug.errorMessage = debug.errorMessage ?? "Portal returned empty blog list.";
    }

    debugLog(debug);
    return { posts, debug };
  } catch (error: unknown) {
    debug.errorMessage = safeString(error instanceof Error ? error.message : String(error));
    debugLog(debug);
    return { posts: [], debug };
  }
}

function debugLog(debug: PortalDebugInfo) {
  console.group("[Portal]");
  console.log("Enabled:", debug.enabled);
  if (debug.portalDomain) console.log("Portal URL:", debug.portalDomain);
  if (debug.requestUrl) console.log("Request URL:", debug.requestUrl);
  if (debug.clientId) console.log("Client ID:", debug.clientId);
  if (typeof debug.status === "number") console.log("Response Status:", debug.status, debug.statusText || "");
  console.log("Blogs Loaded:", debug.blogsLoaded);
  if (debug.responseBodySnippet) console.log("Response Body:", debug.responseBodySnippet);
  if (debug.errorMessage) console.error("Error:", debug.errorMessage);
  console.groupEnd();
}
