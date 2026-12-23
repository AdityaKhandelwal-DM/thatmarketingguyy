import Image from "next/image";
import { Check, Plus } from "lucide-react";
import Mark from "@/components/lp/Mark";
import AdsTag from "@/components/lp/AdsTag";
import Results from "@/components/lp/hire/Results";
import LeadPath from "@/components/lp/hire/LeadPath";
import BudgetPath from "@/components/lp/hire/BudgetPath";
import { FitCheck, FormProgress, SectionCta } from "@/components/lp/hire/Engage";
import {
  AuditButton,
  AuditForm,
  AuditProvider,
  HealthCheck,
  StickyBar,
  WhatsAppButton,
} from "@/components/lp/hire/Audit";
import { stats } from "@/lib/stats";
import { checksFor, variantFor } from "./variants";

/*
 * Google Ads landing page for UAE hire-intent searches. One page, five
 * versions chosen by ?s= (see variants.ts). Built to convert:
 *   - the headline repeats the search,
 *   - the hero is a working health check, not a slogan,
 *   - every CTA leads to one 4-step form whose answers arrive on WhatsApp,
 *   - no site nav, no popups, nothing that opens by itself.
 */

const AED_PER_USD = 3.6725;
const totalInr = stats.raw.metaSpendInr + stats.raw.googleSpendInr + stats.raw.pre2023SpendInr;
const spendAed = `AED ${Math.floor(totalInr / (stats.raw.inrPerUsd / AED_PER_USD) / 10_000) * 10}K+`;

const proof = [
  { v: spendAed, l: "ad spend managed" },
  { v: stats.accounts, l: "ad accounts run" },
  { v: stats.leads, l: "leads and conversions" },
];

const next = [
  {
    t: "I reply on WhatsApp",
    b: "During UAE working hours, usually the same day. I'll ask for view access to your ad account, or your competitors' names if you aren't running ads yet.",
  },
  {
    t: "We go through it on a 15-minute call",
    b: "What's wasting budget, what's working, and the three changes I'd make first. You keep the notes whether you hire me or not.",
  },
  {
    t: "You decide",
    b: "If you want me to run it, the fee is from AED 2,500 a month, flat and in writing. The ad account stays in your name and your budget is paid straight to Google or Meta.",
  },
];

const fit = {
  yes: [
    "You sell a service and want enquiries: calls, forms or WhatsApp chats",
    "You can spend at least AED 3,000 a month on the ads themselves",
    "Someone on your side can reply to leads quickly",
    "You want to see the numbers every week, not once a quarter",
  ],
  no: [
    "You need SEO, a website or social media posting",
    "You want results in the first week from a brand-new account",
    "You'd rather not give view access to your ad account",
  ],
};

const faqs = [
  {
    q: "Why work with someone based in India?",
    a: "Two reasons. Cost: Dubai rent and salaries aren't built into my fee. Access: you deal with me, the person inside your account, not an account manager passing messages on. India is 1.5 hours ahead of the UAE, so your working day is mine.",
  },
  {
    q: "What does the free audit actually include?",
    a: "A review of your Meta or Google Ads account: tracking, campaign structure, targeting, search terms or creative, landing pages and how leads are followed up. If you aren't running ads yet, I look at what your competitors are running instead. We go through it together on a 15-minute call.",
  },
  {
    q: "What do you charge?",
    a: "From AED 2,500 a month, as a flat fee, not a percentage of your ad spend, so it doesn't grow when your budget does. The exact figure depends on how many platforms and campaigns you need, and you get it in writing after the audit. Your ad budget is separate and paid directly to Google or Meta.",
  },
  {
    q: "How much should I budget for ads?",
    a: "Plan on at least AED 3,000 a month for the ads, separate from my fee. Clicks in the UAE are expensive, and below that a campaign doesn't collect enough data to improve. For competitive services the right number is higher, and I'll tell you on the call.",
  },
  {
    q: "Who owns the ad account?",
    a: "You do. The account is created in your name or stays in your name, and you pay the platform directly. If we stop working together, everything I built stays with you.",
  },
  {
    q: "How soon will I see leads?",
    a: "Search campaigns usually bring the first enquiries in the first week or two. It takes four to eight weeks of data before bidding settles and the cost per lead becomes stable, and that's the number we judge it on.",
  },
];

export default async function HirePage({
  searchParams,
}: {
  searchParams: Promise<{ s?: string | string[] }>;
}) {
  const { s } = await searchParams;
  const v = variantFor(s);
  const checks = checksFor(v.platform);
  const [before, after] = v.h1[1].split(v.mark);

  return (
    <AuditProvider variant={v.key} checks={checks}>
      <div className="[&_:is(a,button,summary):focus-visible]:outline [&_:is(a,button,summary):focus-visible]:outline-2 [&_:is(a,button,summary):focus-visible]:outline-offset-2 [&_:is(a,button,summary):focus-visible]:outline-primary">
      <AdsTag />
      <FormProgress />

      <header className="border-b border-border bg-white">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-10 h-[64px] flex items-center justify-between">
          <Image
            src="/logo.svg"
            alt="That Marketing Guy | Aditya Khandelwal"
            width={2028}
            height={780}
            priority
            unoptimized
            className="h-[40px] sm:h-[46px] w-auto"
          />
          <AuditButton
            id="header-audit"
            className="hidden sm:inline-flex font-semibold text-[14px] px-5 py-2.5 rounded-btn bg-primary text-white hover:bg-primary-dark transition-colors"
          >
            Get the free audit
          </AuditButton>
        </div>
      </header>

      <main>
        {/* Hero: the promise on the left, the working health check on the right */}
        <section className="bg-bg-light border-b border-border">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-10 py-8 md:py-16 grid lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-x-14 lg:gap-y-0 items-start">
            <div className="lg:pt-6 lg:row-span-2">
              <p className="text-[14px] font-semibold text-primary">For businesses in Dubai, Abu Dhabi and Sharjah</p>
              <h1 className="mt-3 md:mt-4 text-[clamp(30px,4.6vw,54px)] font-bold leading-[1.08] text-text-primary">
                {v.h1[0]}{" "}
                <span className="text-text-primary/75">
                  {before}
                  <Mark delay={300}>{v.mark}</Mark>
                  {after}
                </span>
              </h1>
              <p className="mt-5 md:mt-6 text-[16px] md:text-[19px] leading-[1.65] text-text-secondary max-w-[560px]">{v.sub}</p>

              <div className="mt-7 md:mt-8 flex flex-col sm:flex-row gap-3">
                <AuditButton
                  id="hero-audit"
                  className="inline-flex items-center justify-center font-semibold text-[16px] px-7 py-4 rounded-btn bg-primary text-white hover:bg-primary-dark transition-colors"
                >
                  Get the free audit
                </AuditButton>
                <WhatsAppButton
                  id="hero-whatsapp"
                  className="inline-flex items-center justify-center gap-2.5 font-semibold text-[16px] px-7 py-4 rounded-btn border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors"
                />
              </div>

              <dl className="hidden lg:grid mt-10 grid-cols-3 gap-4 max-w-[520px]">
                {proof.map((p) => (
                  <div key={p.l} className="flex flex-col-reverse justify-end border-l-2 border-primary pl-3">
                    <dt className="text-[12.5px] text-text-secondary leading-snug mt-1">{p.l}</dt>
                    <dd className="tabular-nums text-[17px] sm:text-[20px] md:text-[24px] font-bold text-text-primary leading-none whitespace-nowrap">{p.v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <HealthCheck />

            <dl className="lg:hidden grid grid-cols-3 gap-4">
              {proof.map((p) => (
                <div key={p.l} className="flex flex-col-reverse justify-end border-l-2 border-primary pl-3">
                  <dt className="text-[12.5px] text-text-secondary leading-snug mt-1">{p.l}</dt>
                  <dd className="tabular-nums text-[17px] sm:text-[20px] font-bold text-text-primary leading-none whitespace-nowrap">{p.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* The journey: from an ad to an enquiry on WhatsApp, as the screens a customer sees */}
        <section className="py-14 md:py-20">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-10">
            <h2 className="text-[clamp(26px,3.4vw,40px)] font-bold leading-[1.12] max-w-[720px]">
              How an ad turns into an enquiry on your WhatsApp
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-text-secondary max-w-[640px]">
              Pick your business and follow a customer from the ad to your phone. Every step is a place where
              budget can leak, and each one is something I set up and check.
            </p>
            <div className="mt-8">
              <LeadPath platform={v.platform} />
            </div>
            <SectionCta
              id="path-audit"
              line="The audit walks through these same steps in your account and shows which ones are leaking."
              label="Check my account"
              next="What your budget turns into"
            />
          </div>
        </section>

        {/* The same journey in numbers, with the visitor's own figures */}
        <section className="py-14 md:py-20 bg-bg-light border-y border-border">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-10">
            <h2 className="text-[clamp(26px,3.4vw,40px)] font-bold leading-[1.12] max-w-[720px]">
              What your budget turns into
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-text-secondary max-w-[640px]">
              The same path, in numbers. Move the sliders to your figures and watch where enquiries are won or lost.
            </p>
            <div className="mt-8">
              <BudgetPath />
            </div>
            <SectionCta
              id="budget-audit"
              line="Not sure of your cost per click or how many visitors enquire? Those are the first two numbers the audit finds."
              label="Find my numbers"
              next="Results from accounts I run"
            />
          </div>
        </section>

        {/* Proof */}
        <section className="py-14 md:py-20">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-10">
            <h2 className="text-[clamp(26px,3.4vw,40px)] font-bold leading-[1.12] max-w-[700px]">
              Results from accounts I run
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-text-secondary max-w-[640px]">
              Clients stay anonymous until they agree to a write-up. These accounts are in India, where clicks
              cost less than in the UAE. What carries over is the structure and the tracking.
            </p>
            <div className="mt-8">
              <Results />
            </div>
            <SectionCta
              id="results-audit"
              line="On the call I'll tell you which of these setups suits your business, and what it would need in the UAE."
              label="Get the free audit"
              next="Who runs your account"
            />
          </div>
        </section>

        {/* Who you work with */}
        <section className="py-14 md:py-20">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-10 grid md:grid-cols-[300px_1fr] gap-10 md:gap-14 items-center max-w-[1000px]">
            <Image
              src="/images/hero-aditya.webp"
              alt="Aditya Khandelwal"
              width={860}
              height={1075}
              sizes="(max-width: 768px) 240px, 300px"
              unoptimized
              className="w-[240px] md:w-full h-auto rounded-card mx-auto md:mx-0 bg-bg-light"
            />
            <div>
              <h2 className="text-[clamp(24px,3vw,36px)] font-bold leading-[1.15]">You work with me, not an account manager.</h2>
              <p className="mt-5 text-[16px] md:text-[17px] leading-[1.75] text-text-secondary">
                I&apos;m Aditya Khandelwal. For five years I&apos;ve run Meta and Google Ads for small businesses:{" "}
                {stats.accounts} ad accounts so far, across clinics, restaurants, retail, hospitality and education.
                I&apos;ve also run Google Ads for clients in Canada and the UK.
              </p>
              <p className="mt-4 text-[16px] md:text-[17px] leading-[1.75] text-text-secondary">
                Every account is set up, run and reported on by me. You get a weekly update on WhatsApp with what
                was spent, how many leads came in and what each one cost.
              </p>
            </div>
          </div>
        </section>

        {/* Fit check: something to tick, with an answer */}
        <section className="py-14 md:py-20 bg-bg-light border-y border-border">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-10">
            <h2 className="text-[clamp(26px,3.4vw,40px)] font-bold leading-[1.12] max-w-[720px]">Is this a fit for your business?</h2>
            <div className="mt-8">
              <FitCheck yes={fit.yes} no={fit.no} />
            </div>
          </div>
        </section>

        {/* What happens next: a real sequence, so it's numbered */}
        <section className="py-14 md:py-20">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-10">
            <h2 className="text-[clamp(26px,3.4vw,40px)] font-bold leading-[1.12] max-w-[640px]">
              What happens after you request the audit
            </h2>
            <ol className="mt-10 grid md:grid-cols-3 gap-8 md:gap-10">
              {next.map((n, i) => (
                <li key={n.t}>
                  <span className="w-10 h-10 rounded-full bg-primary text-white font-bold flex items-center justify-center tabular-nums">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-[19px] font-bold text-text-primary">{n.t}</h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-text-secondary">{n.b}</p>
                </li>
              ))}
            </ol>
            <SectionCta
              id="next-audit"
              line="Step 1 is four quick answers. Your health check answers from the top of the page go with them."
              label="Start step 1"
              next="Questions people ask"
            />
          </div>
        </section>

        {/* FAQ: native details/summary, works without JS */}
        <section className="py-14 md:py-20 bg-bg-light border-y border-border">
          <div className="max-w-[820px] mx-auto px-4 sm:px-6">
            <h2 className="text-[clamp(26px,3.4vw,40px)] font-bold leading-[1.12]">Questions people ask before the audit</h2>
            <div className="mt-8 divide-y divide-border border-y border-border">
              {faqs.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none text-[16.5px] font-semibold text-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus className="w-5 h-5 text-primary flex-none transition-transform duration-200 group-open:rotate-45" />
                  </summary>
                  <p className="pb-5 -mt-1 text-[15px] leading-[1.75] text-text-secondary max-w-[68ch]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* The form */}
        <section id="audit-form" className="py-14 md:py-20 scroll-mt-4 bg-primary text-white">
          <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-10 grid lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-[auto_1fr] gap-x-14 gap-y-8 items-start">
            {/* On phones the card comes straight after the heading; checklist and price follow it */}
            <div className="lg:col-start-1 lg:row-start-1">
              <h2 className="text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.1] text-white">Request your free audit</h2>
              <p className="mt-5 text-[16px] md:text-[17px] leading-[1.7] text-white/90 max-w-[440px]">
                Four quick steps. Your answers, including the health check above, arrive with the request, so the
                call starts with your account instead of introductions.
              </p>
            </div>
            <div id="audit-card" className="lg:col-start-2 lg:row-start-1 lg:row-span-2 scroll-mt-4 bg-white text-text-primary rounded-card ring-4 ring-secondary shadow-[0_30px_80px_-20px_rgba(15,23,42,.55)] overflow-hidden">
              <div className="bg-secondary px-6 md:px-9 py-4">
                <p className="text-[18px] font-bold text-text-primary">Your free audit request</p>
                <p className="mt-0.5 text-[14px] text-text-primary/80">Fill this in and it reaches me on WhatsApp with your answers.</p>
              </div>
              <div className="p-6 md:p-9">
                <AuditForm />
              </div>
            </div>
            <div className="lg:col-start-1 lg:row-start-2">
              <ul className="lg:mt-0 flex flex-col gap-3">
                {["Tracking and conversion setup", "Wasted spend: search terms, placements, audiences", "Ads and landing pages", "How fast leads are followed up"].map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] text-white">
                    <Check className="w-5 h-5 text-secondary flex-none mt-0.5" strokeWidth={2.5} />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-white/25 max-w-[440px]">
                <p className="text-[15px] text-white/90">If you hire me after the audit</p>
                <p className="mt-1 flex items-baseline gap-2 flex-wrap">
                  <span className="text-[15px] text-white/90">from</span>
                  <span className="tabular-nums text-[34px] font-bold text-white leading-none">AED 2,500</span>
                  <span className="text-[15px] text-white/90">/ month</span>
                </p>
                <p className="mt-3 text-[14px] leading-[1.6] text-white/90">
                  Flat fee, not a percentage of ad spend. Your ad budget is paid directly to Google or Meta.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-text-primary text-white/55 text-[13px] py-8 pb-24 md:pb-8">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-10">
          <Image
            src="/logo-white.svg"
            alt="That Marketing Guy | Aditya Khandelwal"
            width={2028}
            height={780}
            unoptimized
            className="h-[40px] w-auto mb-4"
          />
        </div>
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row sm:justify-between gap-2">
          <span>© {new Date().getFullYear()} thatmarketingguy, Aditya Khandelwal, Jaipur, India</span>
          <span className="flex gap-4">
            <a href="https://www.thatmarketingguyy.com/privacy" className="underline underline-offset-2 hover:text-white">Privacy policy</a>
            <span>www.thatmarketingguyy.com</span>
          </span>
        </div>
      </footer>

      <StickyBar />
      </div>
    </AuditProvider>
  );
}
