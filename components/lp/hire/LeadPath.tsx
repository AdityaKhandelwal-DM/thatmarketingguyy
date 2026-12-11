"use client";

import { useEffect, useRef, useState } from "react";
import { BadgeCheck, ChevronLeft, ChevronRight, Phone, Search, Ban } from "lucide-react";
import { GoogleAdsLogo, GoogleLogo, InstagramLogo, MetaLogo, WhatsAppLogo } from "@/components/ui/BrandLogos";
import { cn } from "@/lib/utils";

/*
 * "How an ad becomes an enquiry": the visitor picks a business type and a
 * platform, then steps through the journey a real customer takes, shown as
 * the screens that customer would see. Everything in the mock screens is an
 * illustration for a made-up business: no results or numbers are claimed.
 *
 * Plays through once when it first scrolls into view (skipped with reduced
 * motion), and stops the moment the visitor touches anything.
 */

type Path = "google" | "meta";

interface Biz {
  label: string;
  query: string;
  junk: string;
  ad: { h: string; d: string };
  page: { h: string; points: string[]; cta: string };
  creative: { line: string; bg: string };
  formQ: { q: string; a: string[] };
  lead: { name: string; msg: string };
}

const BIZ: Record<string, Biz> = {
  fitout: {
    label: "Interior fit-out",
    query: "office fit out company dubai",
    junk: "fit out jobs dubai",
    ad: { h: "Office Fit-Out in Dubai | Book a Free Site Visit", d: "Design and build for offices and retail. One team from drawings to handover." },
    page: { h: "Office fit-out in Dubai, designed and built by one team", points: ["Free site visit", "Fixed written quote", "Projects you can visit"], cta: "Book a site visit" },
    creative: { line: "Your new office, designed and built by one team", bg: "from-[#334155] to-[#0F172A]" },
    formQ: { q: "How big is the space?", a: ["Under 2,000 sq ft", "2,000–5,000 sq ft", "Over 5,000 sq ft"] },
    lead: { name: "Sara", msg: "Hi, I found you on Google. We need a fit-out for a 2,400 sq ft office in Business Bay. Can someone visit this week?" },
  },
  setup: {
    label: "Business setup",
    query: "business setup company in dubai",
    junk: "business setup jobs",
    ad: { h: "Business Setup in Dubai | Free Consultation", d: "Mainland and free zone licences, visas and bank accounts handled for you." },
    page: { h: "Start your company in Dubai without the paperwork", points: ["Mainland or free zone", "Visas included", "One fixed price"], cta: "Get a cost estimate" },
    creative: { line: "Your Dubai company, licensed and ready to trade", bg: "from-[#036D9A] to-[#02587A]" },
    formQ: { q: "When do you want to start?", a: ["This month", "In 1–3 months", "Just exploring"] },
    lead: { name: "Omar", msg: "Hello, I want to open a trading company in a free zone with 2 visas. What would it cost?" },
  },
  home: {
    label: "Home services",
    query: "ac repair dubai marina",
    junk: "ac repair course",
    ad: { h: "AC Repair in Dubai Marina | Same-Day Visits", d: "Servicing, gas top-up and duct cleaning by certified technicians." },
    page: { h: "AC repair in Dubai Marina, same-day visits", points: ["Certified technicians", "Price before we start", "Weekend slots"], cta: "Book a technician" },
    creative: { line: "AC not cooling? A technician at your door today", bg: "from-[#0E7490] to-[#155E75]" },
    formQ: { q: "What do you need?", a: ["Repair", "Servicing", "Duct cleaning"] },
    lead: { name: "Priya", msg: "Hi, my AC stopped cooling. I'm in Marina, can a technician come today after 5?" },
  },
  clinic: {
    label: "Clinic",
    query: "dermatologist jumeirah",
    junk: "dermatologist salary uae",
    ad: { h: "Dermatologist in Jumeirah | Book This Week", d: "DHA-licensed doctors for skin, hair and laser treatments. Online booking." },
    page: { h: "See a dermatologist in Jumeirah this week", points: ["DHA-licensed doctors", "Insurance accepted", "Evening appointments"], cta: "Book a consultation" },
    creative: { line: "Skin concerns? See a dermatologist this week", bg: "from-[#9D174D] to-[#831843]" },
    formQ: { q: "What would you like help with?", a: ["Acne or scarring", "Hair loss", "Laser treatment"] },
    lead: { name: "Layla", msg: "Hi, I'd like a consultation for acne scarring. Do you have anything on Thursday evening?" },
  },
  restaurant: {
    label: "Restaurant or café",
    query: "office lunch catering dubai",
    junk: "catering jobs dubai",
    ad: { h: "Office Lunch Catering in Dubai | Daily Menus", d: "Fresh team lunches delivered to your office. Order for 10 to 200 people." },
    page: { h: "Team lunches delivered to your office, every day", points: ["Menus that change daily", "10 to 200 people", "Monthly invoicing"], cta: "Get a catering quote" },
    creative: { line: "Lunch for the whole office, delivered at 12:30", bg: "from-[#B45309] to-[#92400E]" },
    formQ: { q: "How many people?", a: ["10–30", "30–100", "Over 100"] },
    lead: { name: "James", msg: "Hi, we're 40 people in JLT and want lunch delivered three days a week. Can you send a menu?" },
  },
};

const STAGES: Record<Path, { t: string; b: string; leak: string }[]> = {
  google: [
    {
      t: "They search for what you sell",
      b: "Your ad shows only on searches that mean buying. I block job, course and salary searches with negative keywords.",
      leak: "Without that filter, a big share of the budget goes on people who will never buy.",
    },
    {
      t: "Your ad answers that exact search",
      b: "The headline repeats what they typed, with a call button and the reasons to pick you.",
      leak: "One generic ad for every search lowers the click rate and raises what each click costs.",
    },
    {
      t: "They land on a page built for that search",
      b: "Not your home page. One offer, one short form, fast on a phone.",
      leak: "Home pages make people hunt for the next step, and most leave instead.",
    },
    {
      t: "The enquiry arrives on your WhatsApp",
      b: "With their answers attached, so your first reply can be specific.",
      leak: "Enquiries that sit unanswered for hours usually go to whoever replied first.",
    },
    {
      t: "Google learns which searches bring enquiries",
      b: "Every enquiry is reported back to Google Ads with the search that produced it, so budget moves to the searches that work.",
      leak: "Without conversion tracking, Google optimises for clicks, not customers.",
    },
  ],
  meta: [
    {
      t: "They see your ad while scrolling",
      b: "They aren't searching, so the ad has to stop the scroll and say who it's for in the first line.",
      leak: "A pretty image with no clear offer gets likes, not enquiries.",
    },
    {
      t: "They fill a short form inside Instagram",
      b: "Name and number come from their profile. One qualifying question filters out people who would never buy.",
      leak: "Forms with no question fill up with people who tapped by accident.",
    },
    {
      t: "The enquiry arrives on your WhatsApp",
      b: "Straight to your phone within seconds, with their answer attached.",
      leak: "Leads downloaded once a day from Meta are cold by the time anyone calls.",
    },
    {
      t: "Meta learns which leads became customers",
      b: "Leads you mark as qualified are sent back through the Conversions API, so Meta finds more people like your buyers.",
      leak: "Without that signal, Meta finds more form-fillers, not more customers.",
    },
  ],
};

const STEP_MS = 3400;

export default function LeadPath({ platform }: { platform: "google" | "meta" | "both" }) {
  const [path, setPath] = useState<Path>(platform === "meta" ? "meta" : "google");
  const [bizKey, setBizKey] = useState("fitout");
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const played = useRef(false);

  const stages = STAGES[path];
  const biz = BIZ[bizKey];
  const last = stages.length - 1;

  // Play through once, the first time the section is properly in view.
  useEffect(() => {
    const el = root.current;
    if (!el || played.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !played.current) {
          played.current = true;
          setPlaying(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (stage >= last) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => setStage((s) => s + 1), STEP_MS);
    return () => window.clearTimeout(t);
  }, [playing, stage, last]);

  const take = (fn: () => void) => {
    played.current = true;
    setPlaying(false);
    fn();
  };

  return (
    <div ref={root} onPointerDown={() => setPlaying(false)} onKeyDown={() => setPlaying(false)}>
      {/* Controls: platform, then business */}
      <div className="flex flex-col gap-4">
        <div role="tablist" aria-label="Where the customer comes from" className="grid grid-cols-2 sm:inline-flex sm:self-start gap-1 p-1 rounded-btn bg-white border border-border">
          {(
            [
              ["google", ["Google search", "From a Google search"], <GoogleLogo key="g" className="w-4 h-4" />],
              ["meta", ["Instagram & FB", "From Instagram & Facebook"], <MetaLogo key="m" className="w-5 h-5" />],
            ] as const
          ).map(([id, label, icon]) => (
            <button
              key={id}
              role="tab"
              aria-selected={path === id}
              onClick={() => take(() => { setPath(id); setStage(0); })}
              className={cn(
                "inline-flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 min-h-[44px] rounded-[8px] text-[14px] font-semibold transition-colors",
                path === id ? "bg-text-primary text-white" : "text-text-secondary hover:text-text-primary"
              )}
            >
              <span className={cn("flex-none flex items-center justify-center rounded-full w-6 h-6", path === id && "bg-white")}>{icon}</span>
              <span className="sm:hidden">{label[0]}</span>
              <span className="hidden sm:inline">{label[1]}</span>
            </button>
          ))}
        </div>
        <div>
          <p id="lp-biz" className="text-[14px] text-text-secondary">Show it for</p>
          <div role="radiogroup" aria-labelledby="lp-biz" className="mt-2 flex flex-wrap gap-2">
            {Object.entries(BIZ).map(([k, b]) => (
              <button
                key={k}
                role="radio"
                aria-checked={bizKey === k}
                onClick={() => take(() => setBizKey(k))}
                className={cn(
                  "px-3.5 py-2 min-h-[40px] rounded-full border text-[14px] font-medium transition-colors",
                  bizKey === k ? "border-primary bg-primary/10 text-primary" : "border-border bg-white text-text-secondary hover:border-primary/50"
                )}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 grid lg:grid-cols-[1fr_340px] gap-8 lg:gap-14 items-start lg:items-center">
        {/* The steps, as a real sequence */}
        <ol className="order-2 lg:order-1 relative flex flex-col">
          {stages.map((s, i) => {
            const active = i === stage;
            const done = i < stage;
            return (
              <li key={s.t} className="relative pl-14 pb-2">
                {i < last && (
                  <span aria-hidden="true" className="absolute left-[19px] top-10 bottom-0 w-[2px] bg-border overflow-hidden">
                    <span className={cn("block w-full bg-primary transition-[height] duration-500", done ? "h-full" : "h-0")} />
                  </span>
                )}
                <button
                  onClick={() => take(() => setStage(i))}
                  aria-current={active ? "step" : undefined}
                  aria-label={`Step ${i + 1}: ${s.t}`}
                  className={cn(
                    "absolute left-0 top-0 w-10 h-10 rounded-full flex items-center justify-center font-bold tabular-nums text-[15px] transition-colors border-2",
                    active ? "bg-primary border-primary text-white" : done ? "bg-[#E6F0F5] border-[#E6F0F5] text-primary" : "bg-white border-border text-text-secondary"
                  )}
                >
                  {i + 1}
                </button>
                <button
                  onClick={() => take(() => setStage(i))}
                  className={cn("text-left pt-2 text-[17px] font-bold transition-colors", active ? "text-text-primary" : "text-text-secondary hover:text-text-primary")}
                >
                  {s.t}
                </button>
                <div className={cn("grid transition-[grid-template-rows] duration-300", active ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <div className="overflow-hidden">
                    <p className="mt-2 text-[15px] leading-[1.65] text-text-secondary">{s.b}</p>
                    <p className="mt-3 mb-4 text-[14px] leading-[1.6] text-text-primary bg-secondary/40 border-l-[3px] border-secondary rounded-r-[8px] px-3 py-2">
                      <span className="font-semibold">Where it leaks: </span>
                      {s.leak}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {/* The screen the customer sees at this step */}
        <div className="order-1 lg:order-2 flex flex-col items-center">
          <Phone3 path={path} stage={stage} biz={biz} typing={playing && stage === 0} />
          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={() => take(() => setStage((s) => Math.max(0, s - 1)))}
              disabled={stage === 0}
              aria-label="Previous step"
              className="w-11 h-11 rounded-full border border-border bg-white flex items-center justify-center text-text-primary disabled:opacity-40"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="tabular-nums text-[14px] text-text-secondary min-w-[70px] text-center" aria-live="polite">
              Step {stage + 1} of {stages.length}
            </span>
            <button
              onClick={() => take(() => setStage((s) => Math.min(last, s + 1)))}
              disabled={stage === last}
              aria-label="Next step"
              className="w-11 h-11 rounded-full border border-border bg-white flex items-center justify-center text-text-primary disabled:opacity-40"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <p className="mt-2 text-[12.5px] text-text-secondary">Example screens for a made-up business</p>
        </div>
      </div>
    </div>
  );
}

/* ── Phone and screens ────────────────────────────────────────────────────── */

function Phone3({ path, stage, biz, typing }: { path: Path; stage: number; biz: Biz; typing: boolean }) {
  const key = `${path}-${stage}`;
  let screen: React.ReactNode;
  if (path === "google") {
    screen = [
      <GSearch key="s" biz={biz} typing={typing} />,
      <GAd key="a" biz={biz} />,
      <Landing key="l" biz={biz} />,
      <WhatsApp key="w" biz={biz} source="Google" />,
      <GTracked key="t" biz={biz} />,
    ][stage];
  } else {
    screen = [
      <IgFeed key="f" biz={biz} />,
      <MetaForm key="m" biz={biz} />,
      <WhatsApp key="w" biz={biz} source="Instagram" />,
      <MetaTracked key="t" biz={biz} />,
    ][stage];
  }
  return (
    <div
      className="w-[300px] h-[500px] rounded-[36px] bg-text-primary p-[10px] shadow-[0_30px_70px_-25px_rgba(15,23,42,.55)]"
      aria-hidden="true"
    >
      <div className="relative w-full h-full rounded-[27px] bg-white overflow-hidden">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[86px] h-[22px] rounded-full bg-text-primary z-10" />
        <div key={key} className="h-full pt-9 motion-safe:animate-[lpIn_.35s_ease-out]">
          {screen}
        </div>
      </div>
      <style>{`@keyframes lpIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

function Typed({ text, run }: { text: string; run: boolean }) {
  const [n, setN] = useState(run ? 0 : text.length);
  useEffect(() => {
    if (!run) {
      setN(text.length);
      return;
    }
    setN(0);
    const id = window.setInterval(() => setN((c) => (c >= text.length ? c : c + 1)), 55);
    return () => window.clearInterval(id);
  }, [text, run]);
  return (
    <>
      {text.slice(0, n)}
      <span className="inline-block w-[1.5px] h-[13px] bg-[#1a73e8] align-middle ml-[1px] motion-safe:animate-pulse" />
    </>
  );
}

function SearchBar({ q, typing = false }: { q: string; typing?: boolean }) {
  return (
    <div className="px-3">
      <div className="flex items-center justify-center gap-1.5 py-2">
        <GoogleLogo className="w-5 h-5" />
        <span className="text-[17px] font-medium tracking-tight">
          <span className="text-[#4285F4]">G</span><span className="text-[#EA4335]">o</span><span className="text-[#FBBC05]">o</span><span className="text-[#4285F4]">g</span><span className="text-[#34A853]">l</span><span className="text-[#EA4335]">e</span>
        </span>
      </div>
      <div className="flex items-center gap-2 h-10 px-3 rounded-full border border-[#dfe1e5] shadow-[0_1px_6px_rgba(32,33,36,.18)] text-[13px] text-[#202124]">
        <Search className="w-4 h-4 text-[#9aa0a6] flex-none" />
        <span className="truncate">
          <Typed text={q} run={typing} />
        </span>
      </div>
    </div>
  );
}

function Skeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="px-4 flex flex-col gap-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex flex-col gap-1.5">
          <span className="h-2 w-24 rounded bg-[#e8eaed]" />
          <span className="h-3 w-48 rounded bg-[#c6dafc]" />
          <span className="h-2 w-full rounded bg-[#f1f3f4]" />
          <span className="h-2 w-4/5 rounded bg-[#f1f3f4]" />
        </div>
      ))}
    </div>
  );
}

function GSearch({ biz, typing }: { biz: Biz; typing: boolean }) {
  return (
    <div className="pt-6">
      <SearchBar q={biz.query} typing={typing} />
      <div className="mt-5 px-4 flex flex-col gap-2">
        {[biz.query, `${biz.query} price`, `best ${biz.query}`].map((s) => (
          <div key={s} className="flex items-center gap-3 text-[12.5px] text-[#202124]">
            <Search className="w-3.5 h-3.5 text-[#9aa0a6]" />
            {s}
          </div>
        ))}
      </div>
      <div className="mt-6 mx-4 rounded-[10px] border border-dashed border-[#d93025]/40 bg-[#fce8e6]/60 px-3 py-2 text-[11.5px] text-[#a50e0e] flex items-center gap-2">
        <Ban className="w-3.5 h-3.5 flex-none" />
        <span>&ldquo;{biz.junk}&rdquo; never sees your ad</span>
      </div>
    </div>
  );
}

function GAd({ biz }: { biz: Biz }) {
  return (
    <div className="pt-1">
      <SearchBar q={biz.query} />
      <div className="mt-3 mx-2 p-3 rounded-[12px] ring-2 ring-primary/60 bg-white">
        <p className="text-[11px] font-bold text-[#202124]">Sponsored</p>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-[#f1f3f4] flex items-center justify-center text-[10px] font-bold text-[#5f6368]">Y</span>
          <div className="leading-tight">
            <p className="text-[11.5px] text-[#202124]">Your Company</p>
            <p className="text-[10.5px] text-[#4d5156]">www.yourcompany.ae</p>
          </div>
        </div>
        <p className="mt-1.5 text-[14.5px] leading-[1.3] text-[#1a0dab]">{biz.ad.h}</p>
        <p className="mt-1 text-[11.5px] leading-[1.45] text-[#4d5156]">{biz.ad.d}</p>
        <div className="mt-2 flex gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#e8f0fe] text-[#1a73e8] text-[11px] font-medium">
            <Phone className="w-3 h-3" /> Call
          </span>
          <span className="px-2.5 py-1 rounded-full border border-[#dadce0] text-[#1a0dab] text-[11px]">Our projects</span>
        </div>
      </div>
      <div className="mt-4 opacity-70">
        <Skeleton rows={2} />
      </div>
    </div>
  );
}

function Landing({ biz }: { biz: Biz }) {
  return (
    <div className="h-full flex flex-col">
      <div className="mx-2 mb-2 h-7 rounded-full bg-[#f1f3f4] flex items-center px-3 text-[10.5px] text-[#5f6368]">yourcompany.ae/{biz.query.split(" ")[0]}</div>
      <div className="px-4 pt-2">
        <p className="text-[11px] font-semibold text-primary">Your Company</p>
        <p className="mt-2 text-[18px] font-bold leading-[1.2] text-text-primary">{biz.page.h}</p>
        <ul className="mt-3 flex flex-col gap-1.5">
          {biz.page.points.map((p) => (
            <li key={p} className="flex items-center gap-2 text-[12px] text-text-secondary">
              <BadgeCheck className="w-3.5 h-3.5 text-primary" />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-4 rounded-[12px] border border-border p-3 flex flex-col gap-2">
          <span className="h-8 rounded-[8px] border border-border px-2.5 flex items-center text-[11.5px] text-text-muted">Your name</span>
          <span className="h-8 rounded-[8px] border border-border px-2.5 flex items-center text-[11.5px] text-text-muted">WhatsApp number</span>
          <span className="h-9 rounded-[8px] bg-text-primary text-white text-[12.5px] font-semibold flex items-center justify-center">{biz.page.cta}</span>
        </div>
      </div>
    </div>
  );
}

function WhatsApp({ biz, source }: { biz: Biz; source: string }) {
  return (
    <div className="h-full flex flex-col bg-[#efeae2]">
      <div className="bg-[#008069] text-white px-3 py-2.5 flex items-center gap-2.5">
        <span className="w-8 h-8 rounded-full bg-white/25 flex items-center justify-center text-[13px] font-bold">{biz.lead.name[0]}</span>
        <div className="leading-tight">
          <p className="text-[13px] font-semibold">{biz.lead.name}</p>
          <p className="text-[10.5px] text-white/80">New enquiry from {source}</p>
        </div>
        <WhatsAppLogo className="w-5 h-5 ml-auto" />
      </div>
      <div className="flex-1 px-3 py-3 flex flex-col gap-2 text-[12.5px] leading-[1.45] text-[#111b21]">
        <span className="self-center px-2 py-0.5 rounded-md bg-white/80 text-[10px] text-[#54656f]">Today</span>
        <div className="self-start max-w-[85%] bg-white rounded-[10px] rounded-tl-[2px] px-2.5 py-1.5 shadow-[0_1px_.5px_rgba(0,0,0,.13)]">
          {biz.lead.msg}
          <span className="block text-right text-[9.5px] text-[#667781] mt-0.5">10:42</span>
        </div>
        <div className="self-end max-w-[85%] bg-[#d9fdd3] rounded-[10px] rounded-tr-[2px] px-2.5 py-1.5 shadow-[0_1px_.5px_rgba(0,0,0,.13)] motion-safe:animate-[lpIn_.4s_ease-out_.9s_both]">
          Thanks {biz.lead.name}! Can I call you in 10 minutes to go through it?
          <span className="block text-right text-[9.5px] text-[#667781] mt-0.5">10:44 ✓✓</span>
        </div>
      </div>
    </div>
  );
}

function GTracked({ biz }: { biz: Biz }) {
  return (
    <div className="px-3 pt-3">
      <div className="flex items-center gap-2">
        <GoogleAdsLogo className="w-5 h-5" />
        <p className="text-[13px] font-semibold text-[#202124]">Search terms</p>
      </div>
      <div className="mt-3 rounded-[10px] border border-[#dadce0] divide-y divide-[#dadce0] text-[11.5px]">
        {[
          [biz.query, "Enquiry", "good"],
          [`${biz.query} price`, "Enquiry", "good"],
          [`best ${biz.query}`, "Clicks only", "mid"],
          [biz.junk, "Blocked", "bad"],
        ].map(([q, s, tone]) => (
          <div key={q} className="flex items-center justify-between gap-2 px-2.5 py-2">
            <span className="truncate text-[#202124]">{q}</span>
            <span
              className={cn(
                "flex-none px-2 py-0.5 rounded-full text-[10.5px] font-semibold",
                tone === "good" && "bg-[#e6f4ea] text-[#137333]",
                tone === "mid" && "bg-[#fef7e0] text-[#8a5300]",
                tone === "bad" && "bg-[#fce8e6] text-[#a50e0e]"
              )}
            >
              {s}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[11.5px] leading-[1.5] text-[#5f6368]">
        More budget goes to the searches marked <span className="font-semibold text-[#137333]">Enquiry</span>. The rest are trimmed or blocked.
      </p>
    </div>
  );
}

function IgFeed({ biz }: { biz: Biz }) {
  return (
    <div>
      <div className="px-3 py-1.5 flex items-center gap-2 border-b border-[#efefef]">
        <InstagramLogo className="w-5 h-5" />
        <span className="text-[15px] font-semibold tracking-tight">Instagram</span>
      </div>
      <div className="px-3 py-2 flex items-center gap-2">
        <span className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#FEDA75] via-[#D62976] to-[#4F5BD5] p-[2px]">
          <span className="block w-full h-full rounded-full bg-white" />
        </span>
        <div className="leading-tight">
          <p className="text-[12px] font-semibold">yourcompany</p>
          <p className="text-[10.5px] text-[#737373]">Sponsored</p>
        </div>
      </div>
      <div className={cn("aspect-square bg-gradient-to-br flex flex-col justify-end p-4", biz.creative.bg)}>
        <p className="text-white text-[21px] font-bold leading-[1.15]">{biz.creative.line}</p>
        <p className="mt-2 text-white/80 text-[11px]">{biz.label} · Dubai</p>
      </div>
      <div className="px-3 py-2.5 flex items-center justify-between bg-[#0095f6]/10 border-b border-[#efefef]">
        <span className="text-[12.5px] font-semibold text-[#0095f6]">Get quote</span>
        <ChevronRight className="w-4 h-4 text-[#0095f6]" />
      </div>
      <div className="px-3 pt-2 flex flex-col gap-1.5">
        <span className="h-2 w-4/5 rounded bg-[#efefef]" />
        <span className="h-2 w-3/5 rounded bg-[#efefef]" />
      </div>
    </div>
  );
}

function MetaForm({ biz }: { biz: Biz }) {
  return (
    <div className="h-full bg-[#f0f2f5] px-3 pt-2">
      <div className="rounded-[12px] bg-white p-3.5">
        <div className="flex items-center gap-2">
          <MetaLogo className="w-5 h-5" />
          <p className="text-[12px] font-semibold text-[#1c2b33]">Your Company</p>
        </div>
        <p className="mt-3 text-[13.5px] font-bold text-[#1c2b33]">{biz.formQ.q}</p>
        <div className="mt-2 flex flex-col gap-1.5">
          {biz.formQ.a.map((a, i) => (
            <span key={a} className={cn("flex items-center gap-2 h-8 px-2.5 rounded-[8px] border text-[12px]", i === 1 ? "border-[#0866ff] bg-[#0866ff]/5 text-[#1c2b33]" : "border-[#dadde1] text-[#65676b]")}>
              <span className={cn("w-3.5 h-3.5 rounded-full border-2", i === 1 ? "border-[#0866ff] bg-[#0866ff] shadow-[inset_0_0_0_2px_white]" : "border-[#bcc0c4]")} />
              {a}
            </span>
          ))}
        </div>
        <p className="mt-4 text-[11.5px] font-semibold text-[#1c2b33]">Contact information</p>
        <div className="mt-1.5 flex flex-col gap-1.5 text-[11.5px]">
          <span className="h-8 px-2.5 rounded-[8px] bg-[#f0f2f5] flex items-center text-[#1c2b33]">{biz.lead.name} K.</span>
          <span className="h-8 px-2.5 rounded-[8px] bg-[#f0f2f5] flex items-center text-[#1c2b33]">+971 5• ••• ••••</span>
        </div>
        <p className="mt-1.5 text-[10px] text-[#65676b]">Filled in from their profile</p>
        <span className="mt-3 h-9 rounded-[8px] bg-[#0866ff] text-white text-[12.5px] font-semibold flex items-center justify-center">Submit</span>
      </div>
    </div>
  );
}

function MetaTracked({ biz }: { biz: Biz }) {
  return (
    <div className="px-3 pt-3">
      <div className="flex items-center gap-2">
        <MetaLogo className="w-5 h-5" />
        <p className="text-[13px] font-semibold text-[#1c2b33]">Leads sent back to Meta</p>
      </div>
      <div className="mt-3 rounded-[10px] border border-[#dadde1] divide-y divide-[#dadde1] text-[11.5px]">
        {[
          [biz.lead.name, "Qualified", true],
          ["Hamad", "Qualified", true],
          ["Nadia", "Not a fit", false],
          ["Ravi", "Became a customer", true],
        ].map(([n, s, ok]) => (
          <div key={n as string} className="flex items-center justify-between gap-2 px-2.5 py-2">
            <span className="text-[#1c2b33]">{n as string}</span>
            <span className={cn("px-2 py-0.5 rounded-full text-[10.5px] font-semibold", ok ? "bg-[#e7f3ff] text-[#0866ff]" : "bg-[#f0f2f5] text-[#65676b]")}>
              {s as string}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[11.5px] leading-[1.5] text-[#65676b]">
        Meta looks for more people like the ones marked <span className="font-semibold text-[#0866ff]">Qualified</span> and <span className="font-semibold text-[#0866ff]">Became a customer</span>.
      </p>
    </div>
  );
}
