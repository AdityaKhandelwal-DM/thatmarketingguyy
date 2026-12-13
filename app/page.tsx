import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQ from "@/components/ui/FAQ";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import CountUp from "@/components/ui/CountUp";
import Media from "@/components/ui/Media";
import Image from "next/image";
import {
  GoogleLogo,
  GoogleAdsLogo,
  AnalyticsLogo,
  GTMLogo,
  SearchConsoleLogo,
  MetaLogo,
  WhatsAppLogo,
  InstagramLogo,
  YouTubeLogo,
  GBPLogo,
} from "@/components/ui/BrandLogos";
import Link from "next/link";
import {
  HeartPulse,
  UtensilsCrossed,
  Package,
  Store,
  Gamepad2,
  Frown,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

import { stats } from "@/lib/stats";
import { getAllPosts, type PostMeta } from "@/lib/blog";
// ─── Data ─────────────────────────────────────────────────────────────────────

const niches: { icon: LucideIcon; title: string; desc: string; img: string; alt: string }[] = [
  { icon: HeartPulse, title: "Clinic owners", desc: "Fill your calendar with patient walk-ins, not vanity likes.", img: "clinic_consult", alt: "Doctor consulting a patient in a clinic" },
  { icon: UtensilsCrossed, title: "Restaurants & bakeries", desc: "Turn nearby phones into tables booked and orders placed.", img: "fb_partyfood", alt: "Dishes from a restaurant client's campaign shoot" },
  { icon: Package, title: "D2C founders", desc: "Scale ad spend without lighting money on fire.", img: "d2c_textile", alt: "Clothing rail from a D2C fashion brand" },
  { icon: Store, title: "Local store owners", desc: "Own the Google Map Pack so your shop shows up first.", img: "ind_jaipur", alt: "Hawa Mahal, Jaipur, with autorickshaws on the street below" },
  { icon: Gamepad2, title: "FunZone & venues", desc: "Pack weekends and slow days with local footfall.", img: "ent_arcade", alt: "Arcade games lit up inside an entertainment venue" },
  { icon: Frown, title: "Burned by agencies", desc: "Finally understand exactly what your money is doing.", img: "work_team", alt: "Team mapping out a plan on a whiteboard" },
];

// Client attribution intentionally omits names/photos until real permission
// is collected — see the note rendered below the section.
const testimonials = [
  {
    quote: "For the first time I understood where my ad money was going. Walk-ins doubled in two months.",
    result: "↑ 78% more walk-ins", role: "Skin Clinic Owner · Jaipur",
  },
  {
    quote: "No long contracts, no jargon. He fixed our targeting and showed me exactly what changed.",
    result: "↑ 150% more orders", role: "Cloud Kitchen Owner · Jaipur",
  },
  {
    quote: "We were paying an agency for reports nobody could read. Now our ROAS finally makes sense.",
    result: "5.5× ROAS", role: "D2C Skincare Founder",
  },
  {
    quote: "Google Map Pack went from page 3 to Top 3 in under 60 days. Zero ad spend.",
    result: "+300% calls", role: "Local Store Owner · Jaipur",
  },
  {
    quote: "I stopped dreading my ad reports the moment I understood what each number actually meant.",
    result: "ROAS: 4.8×", role: "FunZone Owner · Jaipur",
  },
];

type Logo = React.ComponentType<{ className?: string }>;

// Chip/tag label → platform logo. Facebook/Instagram topics use the current
// Meta mark, never the old Facebook "f".
const logoFor: Record<string, Logo> = {
  "Meta Ads": MetaLogo,
  "Google Ads": GoogleAdsLogo,
  YouTube: YouTubeLogo,
  "Business Profile": GBPLogo,
  "Local search": GBPLogo,
  "Tracking & reporting": AnalyticsLogo,
  "Conversion tracking": AnalyticsLogo,
};

// Numbered service cards (01–04).
const services: { logos: Logo[]; title: string; desc: string; href?: string }[] = [
  {
    logos: [MetaLogo, InstagramLogo],
    title: "Meta Ads",
    desc: "Facebook and Instagram campaigns built around walk-ins, orders and qualified leads, with creative testing and retargeting that keeps cost per result honest.",
    href: "/facebook-ads-expert",
  },
  {
    logos: [GoogleAdsLogo, YouTubeLogo],
    title: "Google Ads",
    desc: "Search, Performance Max, YouTube and call campaigns that catch people already looking for what you sell, tuned for calls, bookings and store visits.",
    href: "/google-ads-expert",
  },
  {
    logos: [GBPLogo, GoogleLogo],
    title: "Local search & Business Profile",
    desc: "Google Business Profile, reviews and Map Pack visibility, so the customer two streets away finds you before the shop next door.",
  },
  {
    logos: [AnalyticsLogo, GTMLogo, MetaLogo],
    title: "Tracking & reporting",
    desc: "GA4, Tag Manager, Meta Pixel and Conversions API set up properly, plus a weekly report you can actually read. You keep ownership of every account.",
  },
];

// Selected work: single campaigns from the verified Results page
// (app/results/page.tsx). Keep these in step with that page; never invent a
// figure here that isn't there.
const work: { tag: string; big: string; label: string; detail: string; chips: string[] }[] = [
  {
    tag: "D2C · Textiles",
    big: "8.2×",
    label: "ROAS on Meta Ads",
    detail: "An export-only textile business with no direct-to-consumer channel. Full-funnel Meta build: ₹98L revenue from ₹12L spend.",
    chips: ["Meta Ads", "Catalogue", "Retargeting"],
  },
  {
    tag: "Clinic · Physiotherapy",
    big: "18.6×",
    label: "ROAS from YouTube Ads",
    detail: "Video budget was going out with nothing measurable coming back. Re-optimised to conversions: 921 at ₹4.47 each.",
    chips: ["YouTube", "Google Ads", "Conversion tracking"],
  },
  {
    tag: "Education · Admissions",
    big: stats.eduLeads,
    label: `Admission leads at ${stats.eduCpl} each`,
    detail: "Enquiries were flat and cost per lead climbed every intake. Video-first lead ads with creative rotation across courses.",
    chips: ["Lead ads", "Video creative", "Testing"],
  },
  {
    tag: "Restaurant · Local",
    big: "3,857",
    label: "Calls & direction requests",
    detail: "On Maps, but the phone wasn't ringing. Business Profile search ads run per outlet, at ₹2.68 per action.",
    chips: ["Google Ads", "Business Profile", "Local"],
  },
];

// Career timeline, from Aditya's LinkedIn (read 2026-11-29). Most recent first.
const timeline: { when: string; role: string; org: string; desc: string }[] = [
  {
    when: "Jul 2024 – now",
    role: "Founder",
    org: "Indian Blocks Print",
    desc: "My own hand-block print brand from Jaipur. Product, shoots, shipping and Meta ads, run end to end with my own money on the line.",
  },
  {
    when: "Nov 2021 – now",
    role: "Founder",
    org: "Your Digital Buddies",
    desc: `Performance marketing for clinics, restaurants, D2C brands and local businesses: ${stats.accounts} ad accounts across Meta and Google so far.`,
  },
  {
    when: "May – Nov 2021",
    role: "Head of Digital Marketing",
    org: "Promotionwale",
    desc: "Ran lead generation and local Google Ads for small businesses, and learned what a lead is worth once sales gets hold of it.",
  },
  {
    when: "Feb – May 2021",
    role: "Digital Marketing Intern",
    org: "HoHo Media and Infotainment Agency",
    desc: "Where it started: my first lead-generation campaigns, on other people's budgets.",
  },
];

const stackGroups: { title: string; tools: { logo: React.ComponentType<{ className?: string }>; name: string }[] }[] = [
  {
    title: "Paid media",
    tools: [
      { logo: MetaLogo, name: "Meta Ads" },
      { logo: GoogleAdsLogo, name: "Google Ads" },
      { logo: YouTubeLogo, name: "YouTube Ads" },
      { logo: InstagramLogo, name: "Instagram Ads" },
    ],
  },
  {
    title: "Measurement",
    tools: [
      { logo: AnalyticsLogo, name: "Google Analytics 4" },
      { logo: GTMLogo, name: "Tag Manager" },
      { logo: SearchConsoleLogo, name: "Search Console" },
    ],
  },
  {
    title: "Local & messaging",
    tools: [
      { logo: GBPLogo, name: "Business Profile" },
      { logo: WhatsAppLogo, name: "WhatsApp Business" },
    ],
  },
];

// Resource hub: every published post, grouped, so the homepage links to the
// whole library (it updates itself as new posts merge).
const HIRING = /hire|cost|agency|consultation|expert-vs|worth/;
function groupPosts(posts: PostMeta[]) {
  const hiring = posts.filter((p) => HIRING.test(p.slug));
  const rest = posts.filter((p) => !HIRING.test(p.slug));
  const groups: { title: string; logos: Logo[]; posts: PostMeta[] }[] = [
    { title: "Facebook & Meta Ads", logos: [MetaLogo], posts: rest.filter((p) => p.slug.includes("facebook")) },
    { title: "Google Ads & local search", logos: [GoogleAdsLogo, GBPLogo], posts: rest.filter((p) => !p.slug.includes("facebook")) },
    { title: "Hiring, costs & agencies", logos: [MetaLogo, GoogleAdsLogo], posts: hiring },
  ];
  return groups.filter((g) => g.posts.length > 0);
}

const hubPages: { title: string; href: string }[] = [
  { title: "Facebook Ads expert", href: "/facebook-ads-expert" },
  { title: "Google Ads expert", href: "/google-ads-expert" },
  { title: "Google Ads for clinics in Dubai", href: "/uae/clinics" },
  { title: "Free marketing tools", href: "/free-digital-marketing-tools" },
  { title: "Results & case studies", href: "/results" },
  { title: "About Aditya", href: "/about" },
];

const faqsHome = [
  { q: "How much does a Facebook ads freelancer cost?",
    a: "Rates vary enormously by market. A US or UK freelancer typically charges several times what an India-based one does for the same work, and most price either a flat monthly retainer or a percentage of ad spend. What matters more than the rate is what's included. Ask three things of anyone you consider: who owns the ad account, do you get raw dashboard access, and does the reporting show cost per lead or just impressions." },
  { q: "Do you work with clients outside India?",
    a: "Yes, and I'm actively taking on more of it. So far I've run two Google Ads projects for overseas clients, one in Ontario and one for a film production company in the UK, both of which came to me through a third party. The work translates cleanly, so I'm now looking for clients directly in the US, UK, UAE, Australia and Singapore. You keep ownership of the ad account, and day-to-day runs over WhatsApp and email, so the timezone gap matters less than people expect." },
  { q: "Meta ads or Google ads: which one does my business need?",
    a: "It depends on whether demand already exists. Google catches people actively searching for what you sell, so it suits clinics, local services and anything with clear buying intent. Meta creates demand. It works when people don't yet know they want you, which is why restaurants, venues and D2C brands lean on it. Plenty of businesses need both, but if budget is tight, start where the intent already is." },
  { q: "What's the difference between hiring a freelancer and an agency?",
    a: "An agency gives you a team, a documented process and usually an account manager sitting between you and whoever actually touches your campaigns. A freelancer gives you direct access to the person in the account, and lower overhead. The trade-off is capacity. One person can't cover everything an agency can. Neither is automatically better; it depends on how much scale you need and how much distance you're willing to accept." },
  { q: "What size of business does this suit?",
    a: "Small and medium businesses: clinics, restaurants, D2C founders, local stores, venues. If you're spending a few hundred dollars a month, you probably don't need anyone managing it yet; you need the basics and to keep the budget. Paid management starts making sense once spend is large enough that a few percent of waste costs more than the fee does." },
  { q: "How long before ads start working?",
    a: "Meta needs roughly 50 conversion events a week per ad set before its optimisation settles. That's the learning phase, and judging results before it finishes is the most common mistake I see. On small budgets that usually means two to four weeks before the numbers mean anything. Google Search can show signal sooner, because the intent is already there when someone types the query." },
];


export default function Home() {
  const hub = groupPosts(getAllPosts());

  return (
    <>
      <Header />

      {/* ══ HERO — name first, role second, proof underneath ═══════════════════ */}
      <section className="py-10 md:py-20 lg:py-24 overflow-hidden">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-12 md:gap-16 items-center">

            <div className="animate-fadeInUp">
              <span className="eyebrow mb-5 block">That Marketing Guy · Aditya Khandelwal</span>

              <h1 className="text-[clamp(32px,4.8vw,56px)] font-bold text-text-primary leading-[1.08]">
                Aditya Khandelwal,<br />
                <span className="text-primary">Performance Marketing Expert</span>{" "}
                <span className="text-primary/80 text-[0.62em] font-semibold align-middle whitespace-nowrap">(Meta &amp; Google Ads)</span>
              </h1>

              <p className="text-[19px] md:text-[22px] font-semibold text-text-primary mt-5">
                I turn ad spend into walk-ins, orders and leads, and show you exactly how.
              </p>
              <p className="text-[16px] md:text-[17px] text-text-secondary mt-4 max-w-[560px] leading-[1.7]">
                5+ years running Meta Ads, Google Ads, local search and tracking for clinics,
                restaurants, D2C brands and local businesses. I work remotely with owners in the
                US, UK, UAE, Australia and Singapore.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <Button href="/results">See my work →</Button>
                <Button href="/contact" variant="secondary">Work with me</Button>
              </div>

              <div className="flex flex-wrap gap-2 mt-8">
                {["Meta Ads", "Google Ads", "Local search", "Tracking & reporting"].map((t) => {
                  const L = logoFor[t];
                  return (
                    <span key={t} className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-text-primary bg-white border border-border shadow-sm px-3 py-1.5 rounded-full">
                      {L && <L className="w-4 h-4" />}
                      {t}
                    </span>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-5 mt-8 pt-8 border-t border-border max-w-[460px]">
                {[
                  { n: stats.spendUsd, l: "ad spend managed" },
                  { n: stats.leads, l: "leads & conversions" },
                  { n: stats.conversations, l: "WhatsApp & DM conversations" },
                  { n: stats.accounts, l: "ad accounts run" },
                ].map((t) => (
                  <div key={t.l} className="flex flex-col">
                    <CountUp value={t.n} className="tabular-nums text-[22px] md:text-[32px] font-bold text-text-primary" />
                    <span className="text-[11px] sm:text-[12.5px] text-text-secondary mt-0.5">{t.l}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-first md:order-last animate-fadeInUp">
              <div className="relative max-w-[400px] mx-auto md:ml-auto">
                <Media
                  src="hero-aditya"
                  alt="Aditya Khandelwal, performance marketing expert for Meta and Google Ads, Jaipur"
                  className="aspect-[4/5] rounded-[22px] shadow-card"
                  sizes="(max-width: 768px) 90vw, 400px"
                  priority
                  unoptimized
                />
                <div className="absolute -left-3 sm:-left-6 bottom-6 bg-white rounded-xl px-4 py-3 shadow-card border border-border">
                  <div className="text-[10px] tracking-[.06em] uppercase text-text-muted">Best ROAS · textile D2C</div>
                  <div className="tabular-nums text-[22px] font-bold text-text-primary mt-0.5">
                    8.2<span className="text-primary">×</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══ WHAT I DO — numbered cards ═══════════════════════════════════════ */}
      <section className="py-10 md:py-16 lg:py-20 bg-bg-light">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-[720px] mb-7 md:mb-12 reveal">
            <span className="eyebrow block mb-4">What I do</span>
            <h2 className="text-[clamp(24px,3.4vw,42px)] font-bold text-text-primary">
              Paid ads, local search and the tracking that proves they work.
            </h2>
            <p className="text-[15px] md:text-[17px] text-text-secondary mt-3">
              I work across the whole path from ad to customer: the campaign, the page it lands on,
              and the numbers that tell you whether it paid off.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 reveal-stagger">
            {services.map((s, i) => {
              const inner = (
                <>
                  <div className="flex items-start justify-between mb-6">
                    <span className="tabular-nums text-[13px] font-bold text-text-muted">{String(i + 1).padStart(2, "0")}</span>
                    {s.href && (
                      <ArrowUpRight className="w-5 h-5 text-text-muted group-hover:text-primary transition-colors duration-[250ms]" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 mb-5">
                    {s.logos.map((L, j) => (
                      <div key={j} className="w-12 h-12 rounded-2xl bg-white border border-border shadow-sm flex items-center justify-center">
                        <L className="w-6 h-6" />
                      </div>
                    ))}
                  </div>
                  <h3 className="text-[18px] md:text-[20px] font-bold text-text-primary mb-2">{s.title}</h3>
                  <p className="text-[14px] md:text-[15px] text-text-secondary leading-relaxed">{s.desc}</p>
                </>
              );
              const cls =
                "block h-full bg-white border border-border rounded-card p-6 md:p-8 shadow-card transition-all duration-[250ms] reveal group";
              return s.href ? (
                <Link key={s.title} href={s.href} className={`${cls} hover:-translate-y-1 hover:border-primary/30`}>
                  {inner}
                </Link>
              ) : (
                <div key={s.title} className={cls}>{inner}</div>
              );
            })}
          </div>

          <div className="mt-8 md:mt-10 rounded-card border border-primary/15 bg-primary/[.06] px-6 py-5 md:px-8 md:py-6 reveal">
            <p className="text-[16px] md:text-[19px] font-bold text-text-primary">Growth is one connected system.</p>
            <p className="text-[14px] md:text-[16px] text-text-secondary mt-1.5 leading-relaxed">
              Ads bring the people. Your page turns them into enquiries. Tracking proves what worked.
              <span className="mark text-text-primary font-semibold"> And you understand every number.</span>
            </p>
          </div>
        </div>
      </section>

      {/* ══ SELECTED WORK — one big number per campaign ═══════════════════════ */}
      <section className="py-10 md:py-16 lg:py-20">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-7 md:mb-12 reveal">
            <div className="max-w-[680px]">
              <span className="eyebrow block mb-4">Selected work</span>
              <h2 className="text-[clamp(24px,3.4vw,42px)] font-bold text-text-primary">
                Real campaigns across D2C, clinics, education and local business.
              </h2>
            </div>
            <div className="flex-none">
              <Button href="/results" variant="secondary">All case studies →</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 reveal-stagger">
            {work.map((w, i) => (
              <Link
                key={w.label}
                href="/results"
                className="group bg-white border border-border rounded-card p-6 md:p-8 shadow-card hover:-translate-y-1 hover:border-primary/30 transition-all duration-[250ms] flex flex-col reveal"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[11px] tracking-[.06em] uppercase font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-lg">
                    {w.tag}
                  </span>
                  <span className="tabular-nums text-[13px] font-bold text-text-muted">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="tabular-nums text-[clamp(40px,5vw,60px)] font-bold text-text-primary leading-none">{w.big}</div>
                <div className="text-[16px] md:text-[18px] font-bold text-text-primary mt-2">{w.label}</div>
                <p className="text-[14px] text-text-secondary leading-relaxed mt-3 flex-1">{w.detail}</p>
                <div className="flex flex-wrap items-center gap-2 mt-5 pt-5 border-t border-border">
                  {w.chips.map((c) => {
                    const L = logoFor[c];
                    return (
                      <span key={c} className="inline-flex items-center gap-1.5 text-[11.5px] text-text-secondary bg-bg-light border border-border px-2.5 py-1 rounded-md">
                        {L && <L className="w-3.5 h-3.5" />}
                        {c}
                      </span>
                    );
                  })}
                  <ArrowUpRight className="w-5 h-5 ml-auto text-text-muted group-hover:text-primary transition-colors duration-[250ms]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FOUNDER PROOF — the one thing an agency can't claim ══════════════════ */}
      <section className="py-10 md:py-16 lg:py-20 bg-bg-light">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-center">
            <div className="reveal">
              <Media
                src="fb_saree"
                alt="Hand-block printed cotton saree, the craft behind Indian Blocks Print"
                className="aspect-[4/3] rounded-card shadow-card"
                sizes="(max-width: 1024px) 100vw, 480px"
              />
            </div>
            <div className="reveal">
              <span className="eyebrow block mb-4">Skin in the game</span>
              <h2 className="text-[clamp(24px,3.4vw,42px)] font-bold text-text-primary">
                I don&apos;t only run ads for clients. <span className="text-primary">I run my own brand.</span>
              </h2>
              <p className="text-[15px] md:text-[17px] text-text-secondary mt-4 leading-relaxed">
                In 2024 I started Indian Blocks Print, a hand-block print label from Jaipur. Rather
                than show you a PDF portfolio, I built a real brand: the product, the shoots, the courier
                disputes and the Meta ads, all paid for with my own money.
              </p>
              <blockquote className="mt-6 border-l-4 border-primary pl-5 text-[15px] md:text-[17px] font-semibold text-text-primary leading-snug">
                &ldquo;Ads are just the final chapter of the story. The real work happens before you click Publish.&rdquo;
              </blockquote>
              <ul className="mt-6 grid gap-3">
                {[
                  "Product, creative and ads under one roof, so I know what the ad can and can't fix",
                  "The same problems you face: returns, COD, shipping charges and slow weeks",
                  "What I learn spending on my own brand shapes how I run yours",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-3 text-[14px] md:text-[15px] text-text-secondary">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-none" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CAREER TIMELINE ═══════════════════════════════════════════════════ */}
      <section className="py-10 md:py-16 lg:py-20">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-[720px] mb-8 md:mb-12 reveal">
            <span className="eyebrow block mb-4">The journey</span>
            <h2 className="text-[clamp(24px,3.4vw,42px)] font-bold text-text-primary">
              5+ years, from my first lead campaign to building a brand of my own.
            </h2>
          </div>

          <ol className="relative border-l-2 border-border ml-2 md:ml-3 grid gap-8 md:gap-10 reveal-stagger">
            {timeline.map((t, i) => (
              <li key={t.org} className="relative pl-7 md:pl-10 reveal">
                <span
                  className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-4 border-white ${i === 0 ? "bg-primary" : "bg-text-muted"} shadow`}
                  aria-hidden="true"
                />
                <div className="text-[12px] tracking-[.06em] uppercase font-semibold text-primary">{t.when}</div>
                <h3 className="text-[18px] md:text-[21px] font-bold text-text-primary mt-1">
                  {t.role} <span className="text-text-secondary font-semibold">· {t.org}</span>
                </h3>
                <p className="text-[14px] md:text-[15px] text-text-secondary leading-relaxed mt-1.5 max-w-[680px]">{t.desc}</p>
              </li>
            ))}
          </ol>

          <p className="flex flex-wrap items-center gap-x-1.5 text-[13px] text-text-muted mt-8 md:mt-10">
            Before marketing: a B.Sc. in Biotechnology (2017–2020).
            <span className="inline-flex items-center gap-1.5">
              <GBPLogo className="w-4 h-4" /> Certified in Google My Business.
            </span>
          </p>
        </div>
      </section>

      {/* ══ THE STACK — grouped ═══════════════════════════════════════════════ */}
      <section className="py-10 md:py-14 bg-bg-light">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-[680px] mb-8 reveal">
            <span className="eyebrow block mb-4">The stack</span>
            <h2 className="text-[clamp(22px,3vw,34px)] font-bold text-text-primary">
              The platforms and tracking behind the work.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 reveal-stagger">
            {stackGroups.map((g) => (
              <div key={g.title} className="bg-white border border-border rounded-card p-6 shadow-card reveal">
                <h3 className="text-[13px] tracking-[.06em] uppercase font-bold text-text-muted mb-4">{g.title}</h3>
                <div className="flex flex-col gap-3">
                  {g.tools.map((t) => (
                    <div key={t.name} className="flex items-center gap-3">
                      <t.logo className="w-5 h-5 flex-none" />
                      <span className="text-[14px] font-semibold text-text-primary">{t.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ WHO THIS IS FOR ═══════════════════════════════════════════════════ */}
      <section className="py-10 md:py-16 lg:py-20 bg-bg-light">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-[680px] mb-7 md:mb-12 reveal">
            <span className="eyebrow block mb-4">Is this for you?</span>
            <h2 className="text-[clamp(24px,3.4vw,42px)] font-bold text-text-primary">
              I speak walk-ins, orders, and ROAS. Not &ldquo;impressions.&rdquo;
            </h2>
            <p className="text-[15px] md:text-[17px] text-text-secondary mt-3">
              If you&apos;ve been burned by an agency or just want to understand what your money is doing, this is for you.
            </p>
            <p className="text-[15px] md:text-[17px] text-text-secondary mt-3">
              Looking to hire? See how I work as a{" "}
              <Link href="/facebook-ads-expert" className="inline-flex items-center gap-1 text-primary font-semibold hover:underline">
                <MetaLogo className="w-4 h-4" /> Facebook ads expert
              </Link>{" "}
              and as a{" "}
              <Link href="/google-ads-expert" className="inline-flex items-center gap-1 text-primary font-semibold hover:underline">
                <GoogleAdsLogo className="w-4 h-4" /> Google Ads expert
              </Link>.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5 reveal-stagger">
            {niches.map((n) => (
              <Card
                key={n.title}
                className="p-0 overflow-hidden hover:-translate-y-1 hover:border-primary/25 transition-all duration-[250ms] group reveal"
              >
                <div className="relative">
                  <Media
                    src={n.img}
                    alt={n.alt}
                    className="h-[96px] sm:h-auto sm:aspect-[16/10]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                    zoomOnHover
                  />
                  {/* icon chip straddling the image edge */}
                  <div className="absolute -bottom-5 left-4 md:left-6 w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-white border border-border shadow-card flex items-center justify-center">
                    <n.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" strokeWidth={2} />
                  </div>
                </div>
                <div className="p-4 md:p-7 pt-7 md:pt-9">
                  <h3 className="text-[15px] md:text-[18px] text-text-primary font-bold mb-1.5 md:mb-2 leading-snug">{n.title}</h3>
                  <p className="text-[12.5px] md:text-[14px] text-text-secondary leading-relaxed">{n.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS — manual horizontal scroll, no auto-marquee ═══════════ */}
      <section className="py-10 md:py-16 bg-bg-light">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10 mb-6 md:mb-9 reveal">
          <span className="eyebrow block mb-4">What clients say</span>
          <h2 className="text-[clamp(24px,3.4vw,42px)] font-bold text-text-primary">
            The proof isn&apos;t my words. It&apos;s theirs.
          </h2>
        </div>

        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="w-[280px] md:w-[320px] flex-none bg-white border border-border rounded-card p-6 flex flex-col shadow-card snap-start"
              >
                <div className="text-secondary text-[13px] tracking-[2px] mb-3">★★★★★</div>
                <p className="text-[14px] text-text-primary leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
                <span className="self-start text-[11px] text-primary bg-primary/10 px-2.5 py-1.5 rounded-lg mt-4 font-medium">
                  {t.result}
                </span>
                <div className="pt-4 mt-4 border-t border-border">
                  <div className="text-[12px] text-text-secondary">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ RESOURCE HUB — links the whole library (SEO + useful) ══════════════ */}
      <section className="py-10 md:py-16 lg:py-20">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-7 md:mb-12 reveal">
            <div className="max-w-[680px]">
              <span className="eyebrow block mb-4">Free guides</span>
              <h2 className="text-[clamp(24px,3.4vw,42px)] font-bold text-text-primary">
                Everything I&apos;ve written about Meta Ads, Google Ads and hiring help.
              </h2>
            </div>
            <div className="flex-none">
              <Button href="/blog" variant="secondary">Visit the blog →</Button>
            </div>
          </div>

          {/* One row per topic; every guide gets its own box. */}
          <div className="flex flex-col gap-10 md:gap-14">
            {hub.map((g) => (
              <div key={g.title}>
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-border">
                  <div className="flex items-center gap-1.5">
                    {g.logos.map((L, j) => (
                      <div key={j} className="w-9 h-9 rounded-xl bg-white border border-border shadow-sm flex items-center justify-center">
                        <L className="w-5 h-5" />
                      </div>
                    ))}
                  </div>
                  <h3 className="text-[18px] md:text-[20px] font-bold text-text-primary">{g.title}</h3>
                  <span className="ml-auto text-[12px] font-semibold text-text-muted tabular-nums">
                    {g.posts.length} {g.posts.length === 1 ? "guide" : "guides"}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {g.posts.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/blog/${p.slug}`}
                      className="group flex flex-col justify-between gap-5 bg-white border border-border rounded-card p-5 md:p-6 shadow-card hover:-translate-y-1 hover:border-primary/30 transition-all duration-[250ms]"
                    >
                      <span className="text-[15px] font-semibold text-text-primary leading-snug group-hover:text-primary transition-colors duration-[250ms]">
                        {p.title}
                      </span>
                      <span className="flex items-center justify-between text-[12px] text-text-muted">
                        {p.readMinutes} min read
                        <ArrowUpRight className="w-4 h-4 group-hover:text-primary transition-colors duration-[250ms]" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <div>
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-border">
                <h3 className="text-[18px] md:text-[20px] font-bold text-text-primary">Services &amp; results</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {hubPages.map((p) => (
                  <Link
                    key={p.href}
                    href={p.href}
                    className="group flex items-center justify-between gap-3 bg-primary/[.06] border border-primary/15 rounded-card px-5 py-4 hover:-translate-y-1 hover:border-primary/40 transition-all duration-[250ms]"
                  >
                    <span className="text-[14px] font-semibold text-primary leading-snug">{p.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-primary flex-none" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CTA — the one dark band on this page ════════════════════════════ */}
      <section className="relative py-10 md:py-20 lg:py-24 bg-text-primary overflow-hidden">
        {/* Photo sits behind a heavy wash so the type keeps AA contrast */}
        <Image
          src="/images/band-workshop.webp"
          alt="Small business owners at a marketing workshop, watching a presentation"
          fill
          sizes="100vw"
          className="object-cover opacity-[.18]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-text-primary via-text-primary/90 to-text-primary/70"
          aria-hidden="true"
        />
        <div className="relative w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10 text-center reveal">
          <span className="eyebrow justify-center mb-5 block" style={{ color: "#FDEA6F" }}>
            Ready when you are
          </span>
          <h2 className="text-[clamp(26px,3.8vw,52px)] font-bold text-white mb-8">
            Stop guessing. Start knowing.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact">Tell me what you&apos;re running</Button>
            <Button href="/learn" variant="light">See what&apos;s coming →</Button>
          </div>
        </div>
      </section>

      <FAQ items={faqsHome} />
      <Footer />
    </>
  );
}
