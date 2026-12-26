/**
 * Free marketing tools: registry shared by the hub
 * (/free-digital-marketing-tools), each tool page, the sitemap and the menus.
 * Explanatory copy for each tool lives in content/tools/<slug>.md.
 */

export type ToolPlatform = "meta" | "google-ads" | "both" | "analytics" | "gbp" | "whatsapp" | "instagram";

export interface ToolMeta {
  slug: string;
  name: string;
  /** H1 on the tool page; contains the keyword */
  h1: string;
  /** ≤ 60 characters, shown in Google */
  metaTitle: string;
  /** 140–155 characters */
  description: string;
  keyword: string;
  /** one line for cards and the hub */
  short: string;
  platform: ToolPlatform;
  group: "Profit & ROAS" | "Ad metrics" | "Google Ads & tracking" | "Social & local";
}

export const HUB = {
  path: "/free-digital-marketing-tools",
  name: "Free Digital Marketing Tools",
  metaTitle: "Free Digital Marketing Tools & Ad Calculators",
  description:
    "Free digital marketing tools: ROAS, CPM, CTR and budget calculators, a UTM builder, WhatsApp and Google review link generators, and more for small businesses.",
  keyword: "free digital marketing tools",
};

export const TOOLS: ToolMeta[] = [
  {
    slug: "roas-calculator",
    name: "ROAS Calculator",
    h1: "ROAS Calculator: Work Out Your Return on Ad Spend",
    metaTitle: "Free ROAS Calculator (Return on Ad Spend)",
    description:
      "Free ROAS calculator: enter ad spend and revenue to get your return on ad spend, ROAS as a percentage and profit after ads. Works in USD, GBP, AED and more.",
    keyword: "roas calculator",
    short: "Return on ad spend from spend and revenue, plus profit after ads.",
    platform: "both",
    group: "Profit & ROAS",
  },
  {
    slug: "break-even-roas-calculator",
    name: "Break-Even ROAS Calculator",
    h1: "Break-Even ROAS Calculator: The Minimum ROAS Your Ads Need",
    metaTitle: "Break-Even ROAS Calculator: Your Minimum ROAS",
    description:
      "Free break-even ROAS calculator: enter price, product cost, shipping and fees to find the minimum ROAS your ads need and the most you can pay per sale.",
    keyword: "break even roas calculator",
    short: "The lowest ROAS you can run at without losing money on each order.",
    platform: "both",
    group: "Profit & ROAS",
  },
  {
    slug: "meta-ads-calculator",
    name: "Meta Ads Calculator",
    h1: "Meta Ads Calculator: CPM, CPC, CTR, Cost per Lead and ROAS",
    metaTitle: "Meta Ads Calculator: CPM, CPC, CTR, CPL & ROAS",
    description:
      "Free Meta ads calculator for Facebook and Instagram: turn spend, impressions, clicks, leads and sales into CPM, CPC, CTR, frequency, cost per lead and ROAS.",
    keyword: "meta ads calculator",
    short: "Every Facebook and Instagram metric from your raw campaign numbers.",
    platform: "meta",
    group: "Ad metrics",
  },
  {
    slug: "google-ads-budget-calculator",
    name: "Google Ads Budget Calculator",
    h1: "Google Ads Budget Calculator: Clicks, Conversions and Daily Budget",
    metaTitle: "Google Ads Budget Calculator: Clicks & Conversions",
    description:
      "Free Google Ads budget calculator: see the clicks and conversions a budget buys, or the daily budget you need to hit a conversion goal, from your CPC.",
    keyword: "google ads budget calculator",
    short: "What a budget buys, or what budget a conversion goal needs.",
    platform: "google-ads",
    group: "Google Ads & tracking",
  },
  {
    slug: "lead-generation-calculator",
    name: "Lead Generation Calculator",
    h1: "Lead Generation Calculator: Cost per Lead to Cost per Customer",
    metaTitle: "Lead Generation Calculator: CPL, CAC & Budget",
    description:
      "Free lead generation calculator: follow ad spend through clicks, leads and qualified leads to customers, or plan the budget a customer goal needs.",
    keyword: "lead generation calculator",
    short: "Follow spend from click to lead to paying customer, or plan backwards.",
    platform: "both",
    group: "Profit & ROAS",
  },
  {
    slug: "keyword-match-type-generator",
    name: "Keyword Match Type Generator",
    h1: "Keyword Match Type Generator for Google Ads",
    metaTitle: "Keyword Match Type Generator: Broad, Phrase, Exact",
    description:
      "Free keyword match type generator: paste a keyword list and get broad, phrase and exact match versions plus negatives, ready to paste into Google Ads.",
    keyword: "keyword match type generator",
    short: "Turn a keyword list into broad, phrase, exact and negative formats.",
    platform: "google-ads",
    group: "Google Ads & tracking",
  },
  {
    slug: "cpm-calculator",
    name: "CPM Calculator",
    h1: "CPM Calculator: Cost per 1,000 Impressions",
    metaTitle: "CPM Calculator: Cost per Thousand Impressions",
    description:
      "Free CPM calculator: find cost per 1,000 impressions, what a campaign costs at a given CPM, or the impressions a budget buys. For Meta, Google and YouTube ads.",
    keyword: "cpm calculator",
    short: "Cost per 1,000 impressions, or the budget and reach a CPM gives you.",
    platform: "both",
    group: "Ad metrics",
  },
  {
    slug: "ctr-calculator",
    name: "CTR Calculator",
    h1: "CTR Calculator: Click-Through Rate, CPC and CPM",
    metaTitle: "CTR Calculator: Click-Through Rate in Seconds",
    description:
      "Free CTR calculator: enter clicks and impressions to get your click-through rate, add spend to see CPC and CPM, or estimate the clicks a CTR will bring.",
    keyword: "ctr calculator",
    short: "Click-through rate from clicks and impressions, plus CPC and CPM.",
    platform: "both",
    group: "Ad metrics",
  },
  {
    slug: "utm-builder",
    name: "UTM Builder",
    h1: "UTM Builder: Create Trackable Campaign URLs",
    metaTitle: "Free UTM Builder: Campaign URL Generator for GA4",
    description:
      "Free UTM builder: add utm_source, utm_medium and utm_campaign to any link, with presets for Meta ads, Google Ads, email and WhatsApp. Tracks cleanly in GA4.",
    keyword: "utm builder",
    short: "Tag any link with UTM parameters so GA4 shows where visitors came from.",
    platform: "analytics",
    group: "Google Ads & tracking",
  },
  {
    slug: "engagement-rate-calculator",
    name: "Engagement Rate Calculator",
    h1: "Engagement Rate Calculator for Instagram and Social Media",
    metaTitle: "Engagement Rate Calculator for Instagram & Social",
    description:
      "Free engagement rate calculator for Instagram, Facebook, TikTok and LinkedIn: engagement by followers or by reach, per post or averaged across several posts.",
    keyword: "engagement rate calculator",
    short: "Engagement rate by followers or by reach, for one post or many.",
    platform: "instagram",
    group: "Social & local",
  },
  {
    slug: "google-review-link-generator",
    name: "Google Review Link Generator",
    h1: "Google Review Link Generator: A Direct Link to Leave a Review",
    metaTitle: "Google Review Link Generator for Your Business",
    description:
      "Free Google review link generator: turn your Place ID into a link that opens the review box for your business directly. Share it by WhatsApp, SMS or email.",
    keyword: "google review link generator",
    short: "A direct link that opens the Google review box for your business.",
    platform: "gbp",
    group: "Social & local",
  },
  {
    slug: "whatsapp-link-generator",
    name: "WhatsApp Link Generator",
    h1: "WhatsApp Link Generator: Click-to-Chat Links with a Message",
    metaTitle: "WhatsApp Link Generator with Pre-filled Message",
    description:
      "Free WhatsApp link generator: create a wa.me click-to-chat link with a pre-filled message for your website, ads, Instagram bio or Google Business Profile.",
    keyword: "whatsapp link generator",
    short: "A wa.me click-to-chat link with your message already typed in.",
    platform: "whatsapp",
    group: "Social & local",
  },
];

export const toolPath = (slug: string) => `${HUB.path}/${slug}`;
export const getTool = (slug: string) => TOOLS.find((t) => t.slug === slug);

/**
 * Tools other sites can embed with an iframe (/embed/<slug>). Each embed is
 * noindex with a canonical to the tool page, stays out of the sitemap, and
 * carries a followed credit link back to the tool page. `height` is the
 * iframe height in the copy-paste snippet, sized for the stacked layout a
 * blog column gets. `label` is the anchor text of the credit link.
 */
export const EMBEDS: Record<string, { label: string; height: number }> = {
  "roas-calculator": { label: "ROAS calculator", height: 1080 },
  "google-ads-budget-calculator": { label: "Google Ads budget calculator", height: 1170 },
};

export const SITE = "https://www.thatmarketingguyy.com";
export const embedPath = (slug: string) => `/embed/${slug}`;
