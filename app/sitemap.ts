import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { HUB, TOOLS, toolPath } from "@/lib/tools";

const BASE = "https://www.thatmarketingguyy.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/facebook-ads-expert", "/google-ads-expert", "/results", "/about", "/learn", "/resources", "/blog", "/contact", "/careers"].map(
    (p) => ({
      url: `${BASE}${p}`,
      lastModified: new Date(),
      changeFrequency: (p === "/blog" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: p === "" ? 1 : ["/results", "/facebook-ads-expert", "/google-ads-expert"].includes(p) ? 0.9 : 0.7,
    })
  );
  const posts = getAllPosts().map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: new Date(p.updated ?? p.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  const tools = [HUB.path, ...TOOLS.map((t) => toolPath(t.slug))].map((p) => ({
    url: `${BASE}${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: p === HUB.path ? 0.8 : 0.7,
  }));
  return [...staticRoutes, ...tools, ...posts];
}
