/**
 * Topic groups ("clusters") for the blog.
 *
 * Every post belongs to one group. Each group has a hub: the page that
 * answers the broad question and links out to every post in the group.
 * Posts link back to the hub and to their neighbours through the
 * "More on this topic" box at the end of each post, so Google can see which
 * pages belong together and which one is the main one.
 *
 * Slugs listed here that aren't published yet are skipped automatically
 * (they come from the queue or open PRs), so a post joins its group the day
 * it goes live. Keep content/blog-briefs/CLUSTERS.md in step with this file.
 */

import type { PostMeta } from "./blog";

export interface ClusterLink {
  href: string;
  label: string;
  /** Show this hub only under posts of this platform (slug starts google- / facebook-). */
  platform?: "google" | "meta";
}

export interface Cluster {
  id: string;
  /** Shown as "More on {name}" under posts and as the section title on /blog. */
  name: string;
  /** One line under the section title on /blog. */
  blurb: string;
  /** The main page(s) of the group. A post slug or a site path. */
  hubs: ClusterLink[];
  /** Extra non-post links shown with the group (calculators). */
  tools?: ClusterLink[];
  /** Posts in the group, most important first. */
  slugs: string[];
}

export const CLUSTERS: Cluster[] = [
  {
    id: "hiring",
    name: "hiring someone to run your ads",
    blurb: "What to check before you pay a freelancer, consultant or agency, and what it should cost.",
    hubs: [
      { href: "/google-ads-expert", label: "Hiring a Google Ads expert: how I work", platform: "google" },
      { href: "/facebook-ads-expert", label: "Hiring a Facebook ads expert: how I work", platform: "meta" },
    ],
    slugs: [
      "how-to-hire-a-google-ads-consultant",
      "how-to-hire-a-facebook-ads-expert",
      "google-ads-expert-vs-agency",
      "facebook-ads-agency-or-freelancer-cost",
      "google-ads-consultation",
      "facebook-ads-agency-not-delivering-results",
      "google-ads-management",
      "google-ads-audit",
      "hire-facebook-ads-expert-india",
      // queued / in review
      "ppc-agency",
      "facebook-ads-agency-near-me",
      "google-ads-agency-dubai",
      "facebook-ads-consultant",
      "white-label-ppc",
      "facebook-ads-management",
      "google-partner-agency",
    ],
  },
  {
    id: "cost",
    name: "what ads cost",
    blurb: "Real budgets, cost per click and cost per lead on Google, Facebook, Instagram and YouTube.",
    hubs: [{ href: "/blog/google-ads-cost-per-day", label: "How much Google Ads costs" }],
    tools: [
      { href: "/free-digital-marketing-tools/google-ads-budget-calculator", label: "Google Ads budget calculator" },
      { href: "/free-digital-marketing-tools/roas-calculator", label: "ROAS calculator" },
    ],
    slugs: [
      "google-ads-cost-per-day",
      "facebook-ads-cost",
      "instagram-ads-cost",
      "youtube-ads-cost",
      "are-facebook-ads-worth-it-for-small-business",
    ],
  },
  {
    id: "local-google",
    name: "Google Ads for local and service businesses",
    blurb: "Calls, bookings and visits from people searching nearby, with a guide for each kind of business.",
    hubs: [{ href: "/blog/google-ads-for-local-business", label: "Google Ads for local businesses: the full guide" }],
    slugs: [
      "google-ads-for-local-business",
      "google-ads-for-small-business",
      "google-local-services-ads",
      "google-ads-for-plumbers",
      "google-ads-for-contractors",
      "google-ads-for-law-firms",
      "medical-practice-google-ads",
      "google-ads-for-therapists",
      "google-ads-for-chiropractors",
      "google-ads-for-restaurants",
      "google-ads-for-hotels",
      "google-ads-for-real-estate",
      "google-ads-for-nonprofits",
      "google-ads-vs-seo",
    ],
  },
  {
    id: "local-meta",
    name: "Facebook ads for local businesses",
    blurb: "Lead forms, messages and offers that bring local customers in, with a guide for each kind of business.",
    hubs: [{ href: "/blog/facebook-ads-for-local-business", label: "Facebook ads for local businesses: the full guide" }],
    slugs: [
      "facebook-ads-for-local-business",
      "facebook-ads-for-small-business",
      "facebook-ads-vs-google-ads-for-local-business",
      "facebook-lead-ads",
      "clinic-facebook-ads",
      "facebook-ads-for-chiropractors",
      "facebook-ads-for-personal-trainers",
      "facebook-ads-for-lawyers",
      "facebook-ads-for-real-estate",
      "facebook-ads-for-restaurants",
      "facebook-ads-for-hotels",
      "facebook-ads-for-events",
      "facebook-ads-for-schools",
      "facebook-ads-for-car-dealerships",
      "facebook-ads-for-contractors",
      "facebook-ads-for-plumbers",
      "facebook-ads-for-cleaning-business",
    ],
  },
  {
    id: "fixing",
    name: "fixing ads that aren't working",
    blurb: "What to check, in order, when ads spend without results or don't spend at all.",
    hubs: [{ href: "/blog/why-are-my-facebook-ads-not-working", label: "Why your Facebook ads aren't working" }],
    slugs: ["why-are-my-facebook-ads-not-working", "why-are-my-google-ads-not-working", "meta-ads-not-spending"],
  },
  {
    id: "online",
    name: "ads for online stores, B2B and SaaS",
    blurb: "Sales, trials and qualified leads when the customer buys online or the sale takes weeks.",
    hubs: [{ href: "/blog/google-ads-for-ecommerce", label: "Google Ads for e-commerce" }],
    slugs: [
      "google-ads-for-ecommerce",
      "facebook-ads-for-ecommerce",
      "facebook-ads-for-b2b",
      "google-ads-for-b2b",
      "google-ads-for-saas",
    ],
  },
];

/** The same business on the other platform, so each guide can point to its pair. */
const PAIRS: [string, string][] = [
  ["google-ads-for-hotels", "facebook-ads-for-hotels"],
  ["google-ads-for-restaurants", "facebook-ads-for-restaurants"],
  ["google-ads-for-real-estate", "facebook-ads-for-real-estate"],
  ["google-ads-for-law-firms", "facebook-ads-for-lawyers"],
  ["google-ads-for-chiropractors", "facebook-ads-for-chiropractors"],
  ["medical-practice-google-ads", "clinic-facebook-ads"],
  ["google-ads-for-plumbers", "facebook-ads-for-plumbers"],
  ["google-ads-for-contractors", "facebook-ads-for-contractors"],
  ["google-ads-for-ecommerce", "facebook-ads-for-ecommerce"],
  ["google-ads-for-b2b", "facebook-ads-for-b2b"],
  ["google-ads-for-small-business", "facebook-ads-for-small-business"],
  ["google-ads-for-local-business", "facebook-ads-for-local-business"],
  ["google-ads-cost-per-day", "facebook-ads-cost"],
];

export function clusterOf(slug: string): Cluster | undefined {
  return CLUSTERS.find((c) => c.slugs.includes(slug));
}

export interface RelatedBox {
  cluster: Cluster;
  hubs: ClusterLink[];
  posts: PostMeta[];
  pair?: PostMeta;
  tools: ClusterLink[];
}

/**
 * Links for the box at the end of a post: the group's hub (unless this post
 * is the hub), then the next posts in the group's list after this one,
 * wrapping round. Taking neighbours rather than "the top five" spreads the
 * links evenly, so every post in the group gets some.
 */
export function relatedFor(slug: string, all: PostMeta[], max = 5): RelatedBox | null {
  const cluster = clusterOf(slug);
  if (!cluster) return null;
  const live = new Map(all.map((p) => [p.slug, p]));
  let hubs = cluster.hubs.filter((h) => {
    if (h.href === `/blog/${slug}`) return false;
    if (h.href.startsWith("/blog/")) return live.has(h.href.slice(6));
    return true;
  });
  const platform = /google/.test(slug) && !/facebook/.test(slug) ? "google" : /facebook|meta/.test(slug) && !/google/.test(slug) ? "meta" : undefined;
  const matching = hubs.filter((h) => !h.platform || h.platform === platform);
  if (platform && matching.length) hubs = matching;
  const hubSlugs = new Set(cluster.hubs.map((h) => h.href.replace(/^\/blog\//, "")));
  const order = cluster.slugs.filter((s) => live.has(s));
  const i = order.indexOf(slug);
  const ring = [...order.slice(i + 1), ...order.slice(0, Math.max(i, 0))];
  const posts = ring
    .filter((s) => s !== slug && !hubSlugs.has(s))
    .slice(0, max)
    .map((s) => live.get(s)!);
  const pairSlug = PAIRS.find((p) => p.includes(slug))?.find((s) => s !== slug);
  const pair = pairSlug && !posts.some((p) => p.slug === pairSlug) ? live.get(pairSlug) : undefined;
  return { cluster, hubs, posts, pair, tools: cluster.tools ?? [] };
}

/** Published posts of a group, in the group's order (used by /blog and the service pages). */
export function postsIn(id: string, all: PostMeta[]): PostMeta[] {
  const cluster = CLUSTERS.find((c) => c.id === id);
  if (!cluster) return [];
  const live = new Map(all.map((p) => [p.slug, p]));
  return cluster.slugs.filter((s) => live.has(s)).map((s) => live.get(s)!);
}

/** Published posts from a list of slugs, in that order (unpublished ones skipped). */
export function pickPosts(slugs: string[], all: PostMeta[]): PostMeta[] {
  const live = new Map(all.map((p) => [p.slug, p]));
  return slugs.filter((s) => live.has(s)).map((s) => live.get(s)!);
}

/** Hiring guides listed on /google-ads-expert and /facebook-ads-expert. */
export const SERVICE_GUIDES: Record<"google" | "meta", string[]> = {
  google: [
    "how-to-hire-a-google-ads-consultant",
    "google-ads-expert-vs-agency",
    "ppc-agency",
    "google-ads-agency-dubai",
    "facebook-ads-agency-or-freelancer-cost",
    "google-ads-management",
    "google-ads-consultation",
    "google-ads-audit",
    "white-label-ppc",
    "google-partner-agency",
    "google-ads-cost-per-day",
    "google-ads-for-local-business",
  ],
  meta: [
    "how-to-hire-a-facebook-ads-expert",
    "facebook-ads-agency-or-freelancer-cost",
    "facebook-ads-agency-near-me",
    "facebook-ads-consultant",
    "facebook-ads-management",
    "facebook-ads-agency-not-delivering-results",
    "facebook-ads-cost",
    "facebook-ads-for-local-business",
    "why-are-my-facebook-ads-not-working",
  ],
};
