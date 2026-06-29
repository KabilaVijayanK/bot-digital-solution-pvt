import { useEffect, useMemo, useState } from "react";
import { fetchPortalBlogs, mergePortalAndLocalBlogs, type BlogPost, type PortalDebugInfo } from "../lib/blogPortal";
import type { Post } from "../data/blog";

export function usePortalBlogs(localPosts: Post[]) {
  const [portalPosts, setPortalPosts] = useState<BlogPost[]>([]);
  const [debug, setDebug] = useState<PortalDebugInfo>({ enabled: false, blogsLoaded: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | undefined>(undefined);

  const localPostsWithSource = useMemo(
    () => localPosts.map((post) => ({ ...post, source: "local" as const })),
    [localPosts],
  );

  useEffect(() => {
    let active = true;
    const load = async () => {
      const result = await fetchPortalBlogs();
      if (!active) return;
      setPortalPosts(result.posts);
      setDebug(result.debug);
      setError(result.debug.errorMessage);
      setLoading(false);
    };

    load();
    return () => {
      active = false;
    };
  }, []);

  const mergedPosts = useMemo(
    () => mergePortalAndLocalBlogs(portalPosts, localPostsWithSource),
    [portalPosts, localPostsWithSource],
  );

  return {
    portalPosts,
    localPosts: localPostsWithSource,
    mergedPosts,
    loading,
    error,
    debug,
  };
}
