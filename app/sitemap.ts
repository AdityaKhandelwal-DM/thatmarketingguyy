import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { HUB, TOOLS, toolPath } from "@/lib/tools";

const BASE = "https://www.thatmarketingguyy.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const allPosts = getAllPosts();
  // lastmod must be a real content date, never the build time: Google ignores
  // lastmod sitewide once it sees every URL "change" on each deploy. The home
  // page and /blog list every post, so they change when the newest post does.
  // Other pages carry no lastmod until they have a real date to report.
  const newestPost = allPosts
    .map((p) => p.updated ?? p.date)
    .sort()
    .pop();
  const listsPosts = ["", "/blog"];
  const staticRoutes = ["", "/facebook-ads-expert", "/google-ads-expert", "/results", "/about", "/learn", "/resources", "/blog", "/contact", "/careers"].map(
    (p) => ({
      url: `${BASE}${p}`,
      ...(listsPosts.includes(p) && newestPost ? { lastModified: new Date(newestPost) } : {}),
      changeFrequency: (p === "/blog" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: p === "" ? 1 : ["/results", "/facebook-ads-expert", "/google-ads-expert"].includes(p) ? 0.9 : 0.7,
    })
  );
  const posts = allPosts.map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: new Date(p.updated ?? p.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  const tools = [HUB.path, ...TOOLS.map((t) => toolPath(t.slug))].map((p) => ({
    url: `${BASE}${p}`,
    changeFrequency: "monthly" as const,
    priority: p === HUB.path ? 0.8 : 0.7,
  }));
  return [...staticRoutes, ...tools, ...posts];
}
