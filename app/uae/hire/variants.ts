/*
 * One landing page, five ad-group versions. The Google Ads final URL carries
 * ?s=<key>, so the headline repeats what the person searched for. Keys match
 * marketing/google-ads-build (AG1 google, AG2 leads, AG3 expert, AG4 agency,
 * AG5 meta). Anything else falls back to "audit".
 */

export type Platform = "google" | "meta" | "both";

export interface Variant {
  key: string;
  /** Platform the health-check questions are written for. */
  platform: Platform;
  h1: [string, string];
  /** Words in h1[1] that get the highlighter stroke. */
  mark: string;
  sub: string;
}

export const VARIANTS: Record<string, Variant> = {
  google: {
    key: "google",
    platform: "google",
    h1: ["Google Ads for UAE businesses,", "judged on enquiries, not clicks."],
    mark: "enquiries",
    sub: "I build and run Google Search campaigns for service businesses in Dubai, Abu Dhabi and Sharjah. Start with a free audit of your account, or of your competitors' ads if you aren't running any yet.",
  },
  leads: {
    key: "leads",
    platform: "both",
    h1: ["Lead generation for UAE businesses,", "priced per lead, not per click."],
    mark: "per lead",
    sub: "Google and Meta campaigns built around one number: what a real enquiry costs you. Start with a free audit of what you're running now.",
  },
  expert: {
    key: "expert",
    platform: "both",
    h1: ["One senior ads expert", "running your account. Not a team of juniors."],
    mark: "running your account",
    sub: "I'm Aditya. I run Meta and Google Ads myself for small businesses, with no account manager in between. Start with a free audit and see how I work before you hire anyone.",
  },
  agency: {
    key: "agency",
    platform: "both",
    h1: ["A paid ads specialist for UAE businesses.", "Meta and Google Ads, nothing else."],
    mark: "nothing else",
    sub: "No SEO bundles, no social posting packages. Campaigns that bring enquiries, and tracking that shows you which ads brought them. Start with a free audit.",
  },
  meta: {
    key: "meta",
    platform: "meta",
    h1: ["Facebook and Instagram ads", "that bring leads, not likes."],
    mark: "leads, not likes",
    sub: "I build Meta lead campaigns for UAE businesses: instant forms, WhatsApp ads and landing pages, all tracked to the enquiry. Start with a free audit of your ad account.",
  },
  audit: {
    key: "audit",
    platform: "both",
    h1: ["Find out where your ad budget", "is leaking, in one free audit."],
    mark: "leaking",
    sub: "Answer six quick questions below, then send me your details. I'll go through your Meta or Google Ads account and tell you what I'd fix first, whether or not you hire me.",
  },
};

export function variantFor(s: string | string[] | undefined): Variant {
  const key = (Array.isArray(s) ? s[0] : s)?.toLowerCase();
  return (key && VARIANTS[key]) || VARIANTS.audit;
}

/* ── Health check ─────────────────────────────────────────────────────────── */

export interface Check {
  id: string;
  q: string;
  /** What a "no" means, shown once answered. */
  leak: string;
}

const COMMON: Check[] = [
  {
    id: "tracking",
    q: "Every lead is tracked as a conversion: forms, calls and WhatsApp chats.",
    leak: "The platform is optimising blind, so it buys clicks instead of leads.",
  },
  {
    id: "cpl",
    q: "You know last month's cost per lead without opening the ad account.",
    leak: "Without that number you can't tell a good month from a bad one.",
  },
  {
    id: "page",
    q: "Ads send people to a page built for that ad, not your homepage.",
    leak: "Homepages are written for everyone, so ad visitors leave without enquiring.",
  },
  {
    id: "reply",
    q: "New leads get a reply within 15 minutes during working hours.",
    leak: "Slow replies turn paid leads into your competitor's customers.",
  },
];

const GOOGLE: Check[] = [
  {
    id: "terms",
    q: "Search terms are reviewed and negatives added at least weekly.",
    leak: "Budget goes to searches like jobs, courses and freebies.",
  },
  {
    id: "network",
    q: "Display and Search Partners are switched off on Search campaigns.",
    leak: "Part of the budget runs on sites and apps nobody chose.",
  },
];

const META: Check[] = [
  {
    id: "creative",
    q: "New ad creative goes live at least every two weeks.",
    leak: "Tired ads keep running while the cost per lead creeps up.",
  },
  {
    id: "capi",
    q: "Pixel and Conversions API both send your lead events.",
    leak: "Meta sees only part of your results and targets the wrong people.",
  },
];

export function checksFor(p: Platform): Check[] {
  if (p === "google") return [...COMMON, ...GOOGLE];
  if (p === "meta") return [...COMMON, ...META];
  return [...COMMON, GOOGLE[0], META[1]];
}
