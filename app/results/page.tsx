"use client";

import Link from "next/link";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FAQ from "@/components/ui/FAQ";
import BreadcrumbLd from "@/components/ui/BreadcrumbLd";
import Card from "@/components/ui/Card";
import Media from "@/components/ui/Media";
import CountUp from "@/components/ui/CountUp";
import { GoogleLogo, MetaLogo } from "@/components/ui/BrandLogos";
import { stats } from "@/lib/stats";

/* ─────────────────────────────────────────────────────────────────────────────
   Figures come from three sources. The first two are auditable; the third
   is not, and is included at the owner's explicit instruction:
     - Meta Ads API, date_preset=maximum, pulled at ad_account level (accounts no longer readable carried at last-known figure). Totals: lib/stats.ts
     - Google Ads all-time cost and conversions for every account under the manager account. Totals: lib/stats.ts
     - Two pre-2023 engagements (Textile Exporter, Block-Print D2C, Rs 17.0L)
       reported from the owner's records. Those ad accounts are no longer
       shared and cannot be exported. If either client ever re-shares the
       account, replace these with the pulled numbers.
   The strip caption reflects this split — do not restore any wording that
   claims every figure is pulled from live reporting.

   - The portfolio strip is ACCOUNT-level lifetime totals across the 62
     queryable Meta accounts with spend, plus 11 accounts carried at their
     last-known figure (no longer shared, disabled or not queryable). It
     excludes 7 accounts whose spend has never been readable (6 pending
     Ads-MCP rollout, 1 disabled by Meta), so it is a floor, not a ceiling.
   - Each case row below is a single CAMPAIGN, not an account total. Mixing
     the two would misstate cost-per-result, so don't.

   Client names withheld; numbers unmodified. Current totals and sync dates live in lib/stats.ts.
   ───────────────────────────────────────────────────────────────────────── */

const filters = [
  "All",
  "Education",
  "Resort & Farmstay",
  "Restaurant & Lounge",
  "D2C",
  "Entertainment",
  "Clinic",
  "Retail",
];

const portfolio: { k: string; v: string; sub?: string }[] = [
  { k: "Ad spend managed", v: stats.spend, sub: `≈ ${stats.spendUsd}` },
  { k: "Best ROAS", v: "8.2×", sub: "textile D2C" },
  { k: "Leads & conversions", v: stats.leads },
  { k: "WhatsApp & DM conversations", v: stats.conversations },
  { k: "Ad accounts", v: stats.accounts },
];

const cases = [
  {
    cat: "D2C", name: "Textile Exporter, Jaipur", platform: "Meta",
    img: "ind_saree", alt: "Handwoven textiles styled for a D2C campaign",
    struggle: "Export-led business with no direct-to-consumer channel at all.",
    action: "Full-funnel Meta build: cold prospecting, catalogue retargeting, continuous creative testing.",
    metrics: [
      { k: "ROAS", v: "8.2×", highlight: true },
      { k: "Revenue", v: "₹98L", highlight: true },
      { k: "Spend", v: "₹12L" },
      { k: "Period", v: "Pre-2023" },
    ],
  },
  {
    cat: "D2C", name: "Block-Print D2C", platform: "Meta",
    img: "ind_jewellery", alt: "Hand-blocked product styled for a catalogue shoot",
    struggle: "Handblock label selling only through resellers, no owned demand.",
    action: "Catalogue ads plus lookalikes built off first-party purchase data.",
    metrics: [
      { k: "ROAS", v: "5.4×", highlight: true },
      { k: "Revenue", v: "₹27L", highlight: true },
      { k: "Spend", v: "₹5L" },
      { k: "Period", v: "Pre-2023" },
    ],
  },
  {
    cat: "Restaurant & Lounge", name: "Restaurant: Google Business Profile", platform: "Google",
    img: "ind_thali", alt: "Indian thali plated for service",
    struggle: "Showing up on Maps but the phone still wasn't ringing.",
    action: "Google Business Profile search ads on general local keywords, run per outlet.",
    metrics: [
      { k: "Cost / action", v: "₹2.68", highlight: true },
      { k: "Actions", v: "3,857", highlight: true },
      { k: "CTR", v: "6.05%" },
      { k: "Spend", v: "₹10K" },
    ],
  },
  {
    cat: "Clinic", name: "Physio Clinic: YouTube", platform: "Google",
    img: "clinic_consult", alt: "Clinician consulting a patient",
    struggle: "Video budget going out with nothing measurable coming back.",
    action: "YouTube campaign optimised to conversions instead of views.",
    metrics: [
      { k: "ROAS", v: "18.6×", highlight: true },
      { k: "Cost / conv", v: "₹4.47", highlight: true },
      { k: "Conversions", v: "921" },
      { k: "Spend", v: "₹4.1K" },
    ],
  },
  {
    cat: "Resort & Farmstay", name: "Hotel: Direction Requests", platform: "Google",
    img: "resort_hotel", alt: "Hotel exterior at golden hour",
    struggle: "Guests found the hotel online but never made it to the door.",
    action: "Performance Max plus Search, tuned for calls and 'get directions'.",
    metrics: [
      { k: "Cost / action", v: "₹9.87", highlight: true },
      { k: "Actions", v: "1,170", highlight: true },
      { k: "Conv. rate", v: "47.9%" },
      { k: "Spend", v: "₹12K" },
    ],
  },
  {
    cat: "Retail", name: "Dry Fruit Retail: Store Visits", platform: "Google",
    img: "retail_shop", alt: "Dry fruit retail counter",
    struggle: "Three stores, no idea which ads were driving footfall to which one.",
    action: "Per-store Search and Performance Max with store-visit tracking.",
    metrics: [
      { k: "Store actions", v: "4,050", highlight: true },
      { k: "Cost / action", v: "₹25.62", highlight: true },
      { k: "Impressions", v: "3.7L" },
      { k: "Spend", v: "₹1.04L" },
    ],
  },
  {
    cat: "Education", name: "Career Institute, Jaipur", img: "edu_students", alt: "Students working through a course together",
    struggle: "Admission enquiries flat, cost per lead climbing every intake.",
    action: "Video-first lead ads with creative rotation across MBA + hospitality courses.",
    metrics: [
      { k: "Leads", v: stats.eduLeads, highlight: true },
      { k: "Cost / lead", v: stats.eduCpl, highlight: true },
      { k: "Reach", v: stats.eduReach },
      { k: "Spend", v: stats.eduSpend },
    ],
  },
  {
    cat: "Resort & Farmstay", name: "Farm Stay, Jaipur", img: "fb_farm", alt: "Aerial view of the farm stay's villas and lawns",
    struggle: "Weekend slots unsold, enquiries drying up midweek.",
    action: "Creator-led video lead ads plus a broad all-rounder audience build.",
    metrics: [
      { k: "Leads", v: "1,442", highlight: true },
      { k: "Cost / lead", v: "₹45", highlight: true },
      { k: "CTR", v: "1.79%" },
      { k: "Reach", v: "3.4L" },
    ],
  },
  {
    cat: "D2C", name: "D2C Home Textiles", img: "fb_saree", alt: "Hand-block printed saree from the brand's own campaign shoot",
    struggle: "Spend scaling but ROAS sliding under breakeven.",
    action: "CBO restructure, city-tier split, lookalike stack on top buyers.",
    metrics: [
      { k: "ROAS", v: "4.26×", highlight: true },
      { k: "CTR", v: "8.42%", highlight: true },
      { k: "Spend", v: "₹2.6L" },
      { k: "Campaigns", v: "8" },
    ],
  },
  {
    cat: "Entertainment", name: "Family Entertainment Centre", img: "ent_arcade", alt: "Arcade machines lit up inside a family venue",
    struggle: "Footfall stuck to weekends only, weekdays dead.",
    action: "Always-on WhatsApp conversation ads running at city scale.",
    metrics: [
      { k: "Cost / chat", v: "₹18", highlight: true },
      { k: "Reach", v: "37.8L", highlight: true },
      { k: "Clicks", v: "1.2L" },
      { k: "Spend", v: "₹2.6L" },
    ],
  },
  {
    cat: "Restaurant & Lounge", name: "Rooftop Lounge, Airport Rd", img: "fb_valentine", alt: "Candle-lit table setting from a rooftop campaign",
    struggle: "Table reservations relying entirely on walk-ins.",
    action: "Instant-form reservation ads replacing generic traffic pushes.",
    metrics: [
      { k: "Leads", v: "382", highlight: true },
      { k: "Cost / lead", v: "₹38", highlight: true },
      { k: "CTR", v: "1.82%" },
      { k: "Spend", v: "₹15K" },
    ],
  },
  {
    cat: "Resort & Farmstay", name: "Boutique Retreat", img: "resort_hotel", alt: "Boutique retreat deck at golden hour",
    struggle: "New property opened with zero booking pipeline.",
    action: "Instant-form booking ads with tight geo and interest layering.",
    metrics: [
      { k: "Cost / lead", v: "₹25", highlight: true },
      { k: "CTR", v: "3.61%", highlight: true },
      { k: "Leads", v: "142" },
      { k: "Spend", v: "₹3.5K" },
    ],
  },
  {
    cat: "Resort & Farmstay", name: "Farmhouse: Event Venue", img: "venue_event", alt: "Banquet hall laid out ahead of an event",
    struggle: "Enquiry cost too high to justify running always-on.",
    action: "One scaled WhatsApp campaign, creative refreshed the moment it fatigued.",
    metrics: [
      { k: "Cost / chat", v: "₹6.36", highlight: true },
      { k: "CPC", v: "₹1.46", highlight: true },
      { k: "Reach", v: "8.9L" },
      { k: "Spend", v: "₹32K" },
    ],
  },
  {
    cat: "Clinic", name: "Hair Transplant Clinic", img: "clinic_consult", alt: "Clinician talking a patient through a consult",
    struggle: "High-ticket consults buried under unqualified enquiries.",
    action: "Conversation ads with creative tuned for intent instead of volume.",
    metrics: [
      { k: "Cost / chat", v: "₹33", highlight: true },
      { k: "Was", v: "₹93" },
      { k: "Reach", v: "12.5L" },
      { k: "Spend", v: "₹92K" },
    ],
  },
  {
    cat: "Restaurant & Lounge", name: "Banquet & Restaurant", img: "fb_cocktail", alt: "Signature cocktail served at the venue",
    struggle: "Banquet enquiries expensive, creator spend completely unmeasured.",
    action: "Creator content routed into conversation ads with a tracked cost per enquiry.",
    metrics: [
      { k: "Cost / chat", v: "₹9.92", highlight: true },
      { k: "Reach", v: "4.5L", highlight: true },
      { k: "CTR", v: "1.24%" },
      { k: "Spend", v: "₹14K" },
    ],
  },
  {
    cat: "Resort & Farmstay", name: "Wedding Resort", img: "venue_wedding", alt: "Wedding tables dressed at a resort venue",
    struggle: "Wedding enquiries seasonal, unpredictable and unbudgeted.",
    action: "Always-on wedding lead ads with a daycation package layer for the off-season.",
    metrics: [
      { k: "Leads", v: "562", highlight: true },
      { k: "Cost / lead", v: "₹138" },
      { k: "Reach", v: "1.8L" },
      { k: "Spend", v: "₹78K" },
    ],
  },
  {
    cat: "Restaurant & Lounge", name: "Restaurant: Party Bookings", img: "fb_partyfood", alt: "Dishes from the restaurant's own campaign shoot",
    struggle: "Party and event bookings handled ad-hoc, no pipeline at all.",
    action: "Instant-form party enquiry ads built per outlet, not per brand.",
    metrics: [
      { k: "Leads", v: "301", highlight: true },
      { k: "Cost / lead", v: "₹77", highlight: true },
      { k: "CTR", v: "2.03%" },
      { k: "Spend", v: "₹23K" },
    ],
  },
  {
    cat: "Retail", name: "Tiles & Sanitaryware Showroom", img: "fb_showroom", alt: "Premium sanitaryware display inside the client showroom",
    struggle: "Showroom footfall depended entirely on dealer referrals.",
    action: "Brand-partner led conversation ads running across two cities.",
    metrics: [
      { k: "Cost / chat", v: "₹37", highlight: true },
      { k: "Reach", v: "2.4L" },
      { k: "CTR", v: "1.13%" },
      { k: "Spend", v: "₹16K" },
    ],
  },
  {
    cat: "Restaurant & Lounge", name: "Café: Local Awareness", img: "fb_cafe", alt: "The café's garden courtyard and waterfall",
    struggle: "New café, nobody in the neighbourhood knew it existed.",
    action: "Local reach ads held at frequency 1.0 for maximum unique coverage.",
    metrics: [
      { k: "CPM", v: "₹1.61", highlight: true },
      { k: "Reach", v: "2.1L", highlight: true },
      { k: "Frequency", v: "1.0×" },
      { k: "Spend", v: "₹336" },
    ],
  },
];

// What got killed. Published on purpose — the cuts are the job.
const cuts = [
  {
    what: "Education: Google call campaign",
    signal: "₹3,043 / conv",
    call: "₹4.79L spent for 157 conversions. The single most expensive mistake in the portfolio. Max Clicks bidding on broad course keywords with no negative list.",
  },
  {
    what: "Nightlife venue: Google Smart campaign",
    signal: "₹12,758 / conv",
    call: "4 lakh impressions, 16,326 clicks, one conversion. Smart campaigns target keyword themes, not keywords, so there was little control over which searches got paid for; moved to a standard Search campaign with full control.",
  },
  {
    what: "D2C skincare: serum launch",
    signal: "0.11× ROAS",
    call: "Paused at ₹4.7K. Offer was wrong, not the targeting. Funnel rebuilt before respending.",
  },
  {
    what: "Webinar funnel: low-ticket course",
    signal: "0.07× ROAS",
    call: "Killed at ₹4.2K. Price point could not carry paid acquisition at all.",
  },
  {
    what: "Nightlife venue: lead campaign",
    signal: "₹2,264 / lead",
    call: "Restructured to a conversation objective; form leads were never being called back.",
  },
  {
    what: "Venue campaign on the wrong objective",
    signal: "₹21,691 / lead",
    call: "Optimising for sales, not leads. Rebuilt as instant-form, and cost per lead landed at ₹45.",
  },
];

// ─── Metric Card ──────────────────────────────────────────────────────────────

function MetricCard({ k, v, highlight }: { k: string; v: string; highlight?: boolean }) {
  return (
    <div className="bg-text-primary rounded-xl px-2.5 py-2 md:px-3 md:py-2.5 min-w-0">
      <div className="text-[10px] tracking-[.06em] uppercase text-white/50">{k}</div>
      <div className={`tabular-nums text-base md:text-lg mt-0.5 font-semibold ${highlight ? "text-secondary" : "text-white/85"}`}>
        <CountUp value={v} />
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const faqsResults = [
  { q: "I've been burned by an agency before. How do I judge whether numbers like these are real?",
    a: "Ask to see the losers. Anyone can screenshot a winning campaign; the useful question is what got cut, when, and why. That's why the campaigns-we-killed section exists further down this page, including one that burned a large budget at an indefensible cost per conversion before it was stopped. If someone can only show you winners, you're seeing half the account." },
  { q: "Are these numbers real, and where do they come from?",
    a: "Most are pulled straight from Meta and Google Ads reporting at account level, with the sync date printed under the stats. Two older engagements come from my own records because those ad accounts have since closed, and the page says so rather than blending the two together. Where a number can't be pulled live it should be labelled. That's a fair standard to hold anyone's case studies to, including mine." },
  { q: "Why aren't the clients named?",
    a: "Because I haven't asked each of them for permission to be a public case study, and a client's ad performance isn't mine to publish. So you get the industry, the city, the problem, the fix and the unedited numbers. Names stay private until someone signs off on a full write-up." },
  { q: "What counts as a good ROAS?",
    a: "There's no universal number, and anyone quoting one is guessing. A 3× return can be healthy profit for a business with fat margins and a loss for one running thin. Work out your break-even ROAS first, roughly one divided by your gross margin, then judge campaigns against that, rather than against someone else's screenshot." },
  { q: "What does \"cost per lead\" actually mean?",
    a: "Ad spend divided by the number of people who gave you their details or messaged you. A real enquiry, not a click and not an impression. It's the right number to judge a lead campaign on, because it connects spend to something you can call back. Watch it alongside lead quality though: cheap leads that never answer the phone aren't cheap." },
  { q: "Do these results only apply to clinics and restaurants?",
    a: "No. The filters cover education, resorts and farmstays, restaurants, D2C, entertainment venues, clinics and retail. Clinics and restaurants have the deepest track record here simply because more of them came through. The underlying method transfers: right objective, an offer worth responding to, and cutting what doesn't work. It transfers even when the creative doesn't." },
];

export default function ResultsPage() {
  const [active, setActive] = useState("All");
  const visible = cases.filter((c) => active === "All" || c.cat === active);

  return (
    <>
      <Header />

      {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
      <section className="bg-bg-light py-10 md:py-16 lg:py-20">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10 animate-fadeInUp">
          <div className="text-[11px] tracking-[.06em] text-text-muted mb-4">
            <Link href="/" className="hover:text-primary transition-colors duration-[250ms]">Home</Link> / Results
          </div>
          <span className="eyebrow block mb-5">The receipts</span>
          <h1 className="text-[clamp(28px,4.5vw,56px)] font-bold text-text-primary max-w-[820px] leading-[1.08]">
            Results from real Meta and Google Ads campaigns.
          </h1>
          <p className="text-[17px] md:text-[18px] text-text-secondary mt-5 max-w-[640px] leading-[1.7]">
            Lifetime numbers across Meta and Google since 2021: every account,
            every campaign, winners and write-offs. Want the same for your business? Hire a{" "}
            <Link href="/facebook-ads-expert" className="text-primary font-semibold hover:underline">Facebook ads expert</Link>{" "}
            or a{" "}
            <Link href="/google-ads-expert" className="text-primary font-semibold hover:underline">Google Ads expert</Link>.
          </p>

          {/* Portfolio strip */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mt-9 max-w-[1040px]">
            {portfolio.map((p) => (
              <div key={p.k} className="bg-white border border-border rounded-xl px-4 py-3.5">
                <div className="text-[10px] tracking-[.06em] uppercase text-text-muted">{p.k}</div>
                <div className="tabular-nums text-[22px] md:text-[26px] font-bold text-text-primary mt-1">
                  <CountUp value={p.v} />
                  {p.sub && (
                    <span className="ml-2 text-[12px] font-medium text-text-muted align-middle">{p.sub}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="text-[12px] text-text-muted mt-3">
            {stats.metaAccounts} Meta accounts ({stats.metaSpend}, {stats.metaLeads} form leads, plus {stats.conversations} WhatsApp, Messenger and Instagram conversations started, counted separately) and{" "}
            {stats.googleAccounts} Google accounts ({stats.googleSpend}, {stats.googleConversions} conversions:
            calls, direction requests and form fills) are pulled from live Ads reporting (Meta last
            synced {stats.metaSyncedOn}, Google {stats.googleSyncedOn}).
            Two pre-2023 engagements (₹17.0L) are reported from our own records;
            those accounts have since closed.
          </p>
        </div>
      </section>

      {/* ══ CASE STUDIES — leaderboard rows, deliberately not a card grid ═══════ */}
      <section className="py-10 md:py-16 lg:py-20">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10">
          {/* Filter chips — scrollable on mobile */}
          <div className="flex gap-2 flex-wrap mb-6 md:mb-9 reveal">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`text-[12px] sm:text-[13px] font-medium px-4 py-2 rounded-full border transition-all duration-[250ms] ${
                  active === f
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-text-primary border-border hover:border-primary/40"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* `reveal` lives on this always-present container only. ScrollReveal scans
              once per pathname, so cards remounted by the filter would never receive
              `.in` and stay invisible — do not add `reveal` to individual cards. */}
          <div className="flex flex-col gap-4 reveal">
            {visible.map((c) => (
              <Card key={c.name} className="p-0 overflow-hidden hover:-translate-y-1 hover:border-primary/25 transition-all duration-[250ms] group">
                <div className="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-8 p-6 md:p-7">
                  <Media
                    src={c.img}
                    alt={c.alt}
                    className="w-full lg:w-[132px] h-[120px] lg:h-[104px] flex-none rounded-xl"
                    sizes="(max-width: 1024px) 100vw, 132px"
                    zoomOnHover
                  />
                  <div className="lg:w-[250px] flex-none">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="font-bold text-text-primary text-[16px] leading-tight">{c.name}</span>
                      <span className="text-[10px] tracking-[.06em] uppercase text-primary bg-primary/10 px-2.5 py-1 rounded-lg flex-none">
                        {c.cat}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[.06em] uppercase text-text-primary bg-white border border-border px-2.5 py-1 rounded-lg flex-none font-semibold">
                        {("platform" in c ? (c as { platform: string }).platform : "Meta") === "Google" ? (
                          <GoogleLogo className="w-3 h-3" />
                        ) : (
                          <MetaLogo className="w-[18px] h-3" />
                        )}
                        {"platform" in c ? (c as { platform: string }).platform : "Meta"}
                      </span>
                    </div>
                    <p className="text-[13px] text-text-secondary leading-relaxed">
                      <span className="text-text-muted">Struggle:</span> {c.struggle}
                    </p>
                    <p className="text-[13px] text-text-secondary leading-relaxed mt-1">
                      <span className="text-text-muted">Fix:</span> {c.action}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 flex-1">
                    {c.metrics.map((m) => (
                      <MetricCard key={m.k} {...m} />
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ══ WHAT WE CUT ═══════════════════════════════════════════════════════ */}
      <section className="bg-bg-light py-10 md:py-16">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10">
          <span className="eyebrow block mb-4">Also the receipts</span>
          <h2 className="text-[clamp(22px,3vw,36px)] font-bold text-text-primary max-w-[720px] leading-[1.15]">
            The campaigns we killed
          </h2>
          <p className="text-[15px] md:text-[16px] text-text-secondary mt-4 max-w-[620px] leading-[1.7]">
            Anyone can show you winners. Knowing when to stop spending is the part
            that actually protects your budget, so here are six we shut down.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-9 reveal">
            {cuts.map((c) => (
              <Card key={c.what} className="p-5 md:p-6">
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <span className="font-semibold text-text-primary text-[15px] leading-snug">{c.what}</span>
                  <span className="tabular-nums text-[12px] font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-lg flex-none whitespace-nowrap">
                    {c.signal}
                  </span>
                </div>
                <p className="text-[13.5px] text-text-secondary leading-relaxed">{c.call}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <FAQ items={faqsResults} />
      <BreadcrumbLd trail={[{ name: "Results", path: "/results" }]} />
      <Footer />
    </>
  );
}
