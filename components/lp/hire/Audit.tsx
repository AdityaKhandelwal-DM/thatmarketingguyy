"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Mail } from "lucide-react";
import { WhatsAppLogo } from "@/components/ui/BrandLogos";
import { cn } from "@/lib/utils";
import { mailtoUrl, whatsappUrl } from "@/lib/contact";
import { getGclid, trackLead, trackWhatsAppClick } from "@/lib/ads";
import type { Check as CheckItem } from "@/app/uae/hire/variants";

/*
 * Interactive core of /uae/hire. The health check (hero) and the audit form
 * share one state, so the answers a visitor gives up top travel with the lead.
 * No backend: submitting opens WhatsApp with everything prefilled, the same as
 * the site's LeadForm. Nothing here opens by itself.
 */

type Answer = "yes" | "no";

interface AuditCtx {
  variant: string;
  checks: CheckItem[];
  answers: Record<string, Answer>;
  setAnswer: (id: string, a: Answer) => void;
}

const Ctx = createContext<AuditCtx | null>(null);

function useAudit() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAudit outside AuditProvider");
  return c;
}

export function AuditProvider({
  variant,
  checks,
  children,
}: {
  variant: string;
  checks: CheckItem[];
  children: React.ReactNode;
}) {
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const setAnswer = (id: string, a: Answer) => setAnswers((cur) => ({ ...cur, [id]: a }));
  return <Ctx.Provider value={{ variant, checks, answers, setAnswer }}>{children}</Ctx.Provider>;
}

export function goToForm() {
  const section = document.getElementById("audit-form");
  // Stacked layout (phones, tablets): aim at the form card itself, not the section heading.
  const el = window.innerWidth < 1024 ? document.getElementById("audit-card") ?? section : section;
  if (!el) return;
  // The page is long: a smooth scroll from the top takes seconds on phones.
  // Jump to one screen above the form, then glide the last screen.
  const top = el.getBoundingClientRect().top + window.scrollY;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (Math.abs(top - window.scrollY) > window.innerHeight * 1.5) {
    window.scrollTo({ top: top - window.innerHeight * 0.8, behavior: "instant" as ScrollBehavior });
  }
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  // One glow around the form card, so it's obvious where to start.
  const card = document.getElementById("audit-card");
  if (card && !reduce && card.animate) {
    card.animate(
      [
        { boxShadow: "0 0 0 4px #FDEA6F, 0 0 0 4px rgba(255,255,255,.75)" },
        { boxShadow: "0 0 0 4px #FDEA6F, 0 0 0 24px rgba(255,255,255,0)" },
      ],
      { duration: 1100, delay: 450, iterations: 2, easing: "ease-out" }
    );
  }
  window.setTimeout(() => el.querySelector<HTMLElement>("button, input")?.focus({ preventScroll: true }), 450);
}

/* ── Health check ─────────────────────────────────────────────────────────── */

export function HealthCheck() {
  const { checks, answers, setAnswer } = useAudit();
  const answered = checks.filter((c) => answers[c.id]).length;
  const leaks = checks.filter((c) => answers[c.id] === "no").length;
  const done = answered === checks.length;

  const verdict = !answered
    ? "Answer honestly. Nobody sees this until you send it."
    : !done
      ? `${answered} of ${checks.length} answered`
      : leaks === 0
        ? "No obvious leaks. The audit will look for smaller wins in bidding and targeting."
        : leaks <= 2
          ? `${leaks} leak${leaks > 1 ? "s" : ""} found. Each one is costing you leads every day the ads run.`
          : `${leaks} leaks found. Fixing these usually matters more than raising the budget.`;

  return (
    <div className="bg-white rounded-card border border-border shadow-[0_24px_60px_-20px_rgba(3,109,154,.28)] overflow-hidden">
      <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-border">
        <h2 className="text-[17px] font-bold text-text-primary">Your ad account health check</h2>
        <div className="flex gap-1.5 mt-3" aria-hidden="true">
          {checks.map((c) => (
            <span
              key={c.id}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors duration-300",
                answers[c.id] === "yes" ? "bg-primary" : answers[c.id] === "no" ? "bg-accent" : "bg-border"
              )}
            />
          ))}
        </div>
        <p className="text-[13px] text-text-secondary mt-2.5 min-h-[20px]" aria-live="polite">
          {verdict}
        </p>
      </div>

      <ol className="divide-y divide-border">
        {checks.map((c) => {
          const a = answers[c.id];
          return (
            <li key={c.id} className="px-5 sm:px-6 py-3.5">
              <div className="flex items-start gap-3">
                <p className="flex-1 text-[14px] leading-[1.5] text-text-primary">{c.q}</p>
                <div className="flex-none flex rounded-btn border border-border overflow-hidden" role="group" aria-label={c.q}>
                  {(["yes", "no"] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      aria-pressed={a === v}
                      onClick={() => setAnswer(c.id, v)}
                      className={cn(
                        "min-w-[52px] px-3 py-2.5 text-[14px] font-semibold capitalize transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
                        v === "no" && "border-l border-border",
                        a === v
                          ? v === "yes"
                            ? "bg-primary text-white"
                            : "bg-accent text-white"
                          : "bg-white text-text-secondary hover:bg-bg-light"
                      )}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <div
                className={cn(
                  "grid transition-[grid-template-rows] duration-300",
                  a === "no" ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <p className="overflow-hidden text-[12.5px] leading-[1.5] text-accent">
                  <span className="block pt-1.5">{c.leak}</span>
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="px-5 sm:px-6 py-4 bg-bg-light border-t border-border">
        <button
          type="button"
          onClick={goToForm}
          data-cta="healthcheck-audit"
          className="w-full inline-flex items-center justify-center font-semibold text-[15px] px-5 py-3.5 rounded-btn bg-primary text-white hover:bg-primary-dark transition-colors"
        >
          {leaks > 0 ? "Get these fixed: request the free audit" : "Request the free audit"}
        </button>
        <p className="text-[12.5px] text-text-secondary text-center mt-2">Your answers are added to the request.</p>
      </div>
    </div>
  );
}

/* ── Audit form: four short steps ─────────────────────────────────────────── */

const PLATFORMS = ["Google Ads", "Meta (Facebook & Instagram)", "Both", "Not sure yet"];
const BUSINESSES = [
  "Interior design & fit-out",
  "Business setup & PRO",
  "Home services",
  "Clinic or healthcare",
  "Restaurant or café",
  "Something else",
];
const BUDGETS = [
  "Not running ads yet",
  "Under AED 3,000 a month",
  "AED 3,000 – 10,000 a month",
  "AED 10,000 – 30,000 a month",
  "Over AED 30,000 a month",
];

/** Country codes for the WhatsApp number. UAE first; the rest are where enquiries come from. */
const CODES = [
  { c: "+971", n: "UAE" },
  { c: "+966", n: "Saudi Arabia" },
  { c: "+974", n: "Qatar" },
  { c: "+968", n: "Oman" },
  { c: "+965", n: "Kuwait" },
  { c: "+973", n: "Bahrain" },
  { c: "+44", n: "UK" },
  { c: "+1", n: "USA / Canada" },
  { c: "+61", n: "Australia" },
  { c: "+65", n: "Singapore" },
  { c: "+91", n: "India" },
];

/**
 * Full international number from the picked code and what was typed. A number
 * typed with its own + or 00 wins; otherwise a local leading 0 is dropped and
 * the picked code added, so the WhatsApp link opens straight away.
 */
function fullPhone(code: string, p: string) {
  const t = p.trim();
  const d = t.replace(/\D/g, "");
  if (!d) return "";
  if (t.startsWith("+")) return `+${d}`;
  if (d.startsWith("00")) return `+${d.slice(2)}`;
  const local = d.replace(/^0+/, "");
  if (local.startsWith(code.slice(1)) && local.length > 10) return `+${local}`;
  return `${code} ${local}`;
}

const input =
  "w-full h-12 px-4 bg-white border border-border rounded-btn text-[15px] text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 aria-[invalid=true]:border-accent transition";
const label = "block text-[13px] font-semibold text-text-primary mb-1.5";

function Options({
  options,
  value,
  onPick,
  cols = 1,
}: {
  options: string[];
  value: string;
  onPick: (v: string) => void;
  cols?: 1 | 2;
}) {
  return (
    <div className={cn("grid gap-2.5", cols === 2 && "sm:grid-cols-2")} role="radiogroup">
      {options.map((o) => {
        const on = value === o;
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onPick(o)}
            className={cn(
              "flex items-center gap-3 text-left px-4 py-3.5 rounded-btn border bg-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary",
              on ? "border-primary bg-primary/[.05]" : "border-border hover:border-primary/50"
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "w-5 h-5 rounded-full border-2 flex-none flex items-center justify-center",
                on ? "border-primary" : "border-border"
              )}
            >
              {on && <span className="w-2.5 h-2.5 rounded-full bg-primary" />}
            </span>
            <span className="text-[14.5px] font-medium text-text-primary">{o}</span>
          </button>
        );
      })}
    </div>
  );
}

export function AuditForm() {
  const { variant, checks, answers } = useAudit();
  const [step, setStep] = useState(0);
  const [platform, setPlatform] = useState("");
  const [business, setBusiness] = useState("");
  const [budget, setBudget] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [code, setCode] = useState("+971");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState("");
  const [sent, setSent] = useState(false);
  const headRef = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  // Move focus to the new step's question, for keyboard and screen-reader users.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    headRef.current?.focus();
  }, [step]);

  const pick = (set: (v: string) => void) => (v: string) => {
    set(v);
    window.setTimeout(() => setStep((s) => s + 1), 180);
  };

  const message = () => {
    const answered = checks.filter((c) => answers[c.id]);
    const lines = [
      `Name: ${name.trim()}`,
      company.trim() && `Business: ${company.trim()}`,
      `WhatsApp/phone: ${fullPhone(code, phone)}`,
      `Email: ${email.trim()}`,
      `Platform: ${platform}`,
      `Business type: ${business}`,
      `Monthly ad budget: ${budget}`,
      note.trim() && `\nMessage: ${note.trim()}`,
      answered.length > 0 &&
        `\nHealth check:\n${answered.map((c) => `${answers[c.id] === "yes" ? "Yes" : "No"}: ${c.q}`).join("\n")}`,
      `\n(Page: /uae/hire?s=${variant}${getGclid() ? `, gclid ${getGclid()}` : ""})`,
    ].filter(Boolean);
    return `Hi Aditya, I'd like the free ads audit.\n\n${lines.join("\n")}`;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "").replace(/^0+/, "");
    const [field, problem] = !name.trim()
      ? ["af-name", "Add your name so I know who I'm talking to."]
      : digits.length < 7
        ? ["af-phone", "Add your WhatsApp number, for example 50 123 4567."]
        : !/^\S+@\S+\.\S+$/.test(email.trim())
          ? ["af-email", "Add your email so the written audit has somewhere to go."]
          : ["", ""];
    setError(problem);
    setErrorField(field);
    if (problem) {
      document.getElementById(field)?.focus();
      return;
    }
    trackLead({ email, phone: fullPhone(code, phone) });
    window.open(whatsappUrl(message()), "_blank", "noopener");
    setSent(true);
  };

  const steps = [
    { q: "Which platform do you want audited?", body: <Options options={PLATFORMS} value={platform} onPick={pick(setPlatform)} /> },
    { q: "What kind of business is it?", body: <Options options={BUSINESSES} value={business} onPick={pick(setBusiness)} cols={2} /> },
    { q: "What do you spend on ads each month?", body: <Options options={BUDGETS} value={budget} onPick={pick(setBudget)} /> },
  ];

  if (sent) {
    return (
      <div className="text-center py-8" role="status">
        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <Check className="w-7 h-7 text-primary" strokeWidth={2.5} />
        </div>
        <h3 className="text-[22px] font-bold text-text-primary">WhatsApp is open with your audit request.</h3>
        <p className="text-[15px] text-text-secondary mt-2 max-w-[420px] mx-auto leading-relaxed">
          Press send and I&apos;ll reply personally during UAE working hours. If WhatsApp didn&apos;t open, use one of these.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
          <a
            href={whatsappUrl(message())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 font-semibold text-[15px] px-5 py-3 rounded-btn bg-primary text-white hover:bg-primary-dark transition-colors"
          >
            <WhatsAppLogo className="w-5 h-5" /> Open WhatsApp again
          </a>
          <a
            href={mailtoUrl("Free ads audit request", message())}
            className="inline-flex items-center justify-center gap-2 font-semibold text-[15px] px-5 py-3 rounded-btn border-2 border-primary text-primary hover:bg-primary/5 transition-colors"
          >
            <Mail className="w-5 h-5" strokeWidth={2} /> Send by email instead
          </a>
        </div>
      </div>
    );
  }

  const total = steps.length + 1;

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <span className="text-[13px] font-semibold text-text-secondary">
          Step {step + 1} of {total}
        </span>
        {step > 0 && (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
        )}
      </div>
      <div className="flex gap-1.5 mb-7" aria-hidden="true">
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className={cn("h-1 flex-1 rounded-full transition-colors duration-300", i <= step ? "bg-primary" : "bg-border")} />
        ))}
      </div>

      {step < steps.length ? (
        <div key={step} className="animate-fadeInUp">
          <h3 ref={headRef} tabIndex={-1} className="text-[20px] md:text-[22px] font-bold text-text-primary mb-5 outline-none">
            {steps[step].q}
          </h3>
          {steps[step].body}
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="animate-fadeInUp">
          <h3 ref={headRef} tabIndex={-1} className="text-[20px] md:text-[22px] font-bold text-text-primary mb-5 outline-none">
            Where should I send the audit?
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="af-name" className={label}>Your name</label>
              <input id="af-name" aria-invalid={errorField === "af-name" || undefined} aria-describedby={errorField === "af-name" ? "af-error" : undefined} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={input} />
            </div>
            <div>
              <label htmlFor="af-company" className={label}>
                Business name <span className="font-normal text-text-secondary">(optional)</span>
              </label>
              <input id="af-company" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} className={input} />
            </div>
            <div>
              <label htmlFor="af-phone" className={label}>WhatsApp number</label>
              <div className="flex gap-2">
                <label htmlFor="af-code" className="sr-only">Country code</label>
                <select
                  id="af-code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  autoComplete="tel-country-code"
                  className={cn(input, "w-[104px] flex-none px-2.5")}
                >
                  {CODES.map((o) => (
                    <option key={o.c} value={o.c}>
                      {o.c} {o.n}
                    </option>
                  ))}
                </select>
                <input
                  id="af-phone" aria-invalid={errorField === "af-phone" || undefined} aria-describedby={errorField === "af-phone" ? "af-error" : undefined}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="50 123 4567"
                  className={cn(input, "min-w-0")}
                />
              </div>
            </div>
            <div>
              <label htmlFor="af-email" className={label}>Email</label>
              <input id="af-email" aria-invalid={errorField === "af-email" || undefined} aria-describedby={errorField === "af-email" ? "af-error" : undefined} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@business.ae" className={input} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="af-note" className={label}>
                What should I look at first? <span className="font-normal text-text-secondary">(optional)</span>
              </label>
              <textarea
                id="af-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="For example: lots of clicks but few calls, or leads stopped after a change."
                className={cn(input, "h-auto py-3 resize-y leading-relaxed")}
              />
            </div>
          </div>

          {error && (
            <p id="af-error" role="alert" className="text-[13.5px] text-accent font-medium mt-4">
              {error}
            </p>
          )}

          <button
            type="submit"
            data-cta="form-submit"
            className="mt-6 w-full inline-flex items-center justify-center gap-2.5 font-semibold text-[16px] px-6 py-4 rounded-btn bg-primary text-white hover:bg-primary-dark transition-colors"
          >
            <WhatsAppLogo className="w-5 h-5" /> Send my audit request
          </button>
          <p className="text-[12.5px] text-text-secondary mt-3 text-center">
            Opens WhatsApp with your answers filled in. You press send.
          </p>
        </form>
      )}
    </div>
  );
}

/* ── WhatsApp link + mobile sticky bar ────────────────────────────────────── */

const WA_TEXT = "Hi Aditya, I saw your ad and I'd like to talk about my ads.";

export function WhatsAppButton({ id, className, children, tabIndex }: { id: string; className?: string; children?: React.ReactNode; tabIndex?: number }) {
  return (
    <a
      href={whatsappUrl(WA_TEXT)}
      target="_blank"
      rel="noopener noreferrer"
      data-cta={id}
      tabIndex={tabIndex}
      onClick={() => trackWhatsAppClick()}
      className={className}
    >
      {children ?? (
        <>
          <WhatsAppLogo className="w-5 h-5" /> Message me on WhatsApp
        </>
      )}
    </a>
  );
}

export function AuditButton({ id, className, children }: { id: string; className?: string; children: React.ReactNode }) {
  return (
    // A real link, so it still jumps to the form before JavaScript has loaded.
    <a
      href="#audit-form"
      onClick={(e) => {
        e.preventDefault();
        goToForm();
      }}
      data-cta={id}
      className={className}
    >
      {children}
    </a>
  );
}

/** Mobile only. Shows after the hero, hides while the form itself is on screen. */
export function StickyBar() {
  const [past, setPast] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const el = document.getElementById("audit-form");
    const io = el ? new IntersectionObserver(([e]) => setFormVisible(e.isIntersecting), { threshold: 0.15 }) : null;
    if (el && io) io.observe(el);
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  const show = past && !formVisible;
  return (
    <div
      className={cn(
        "md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur border-t border-border px-3 pt-2.5 flex items-center gap-2.5 transition-transform duration-300",
        show ? "translate-y-0" : "translate-y-full"
      )}
      style={{ paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom))" }}
      aria-hidden={!show}
    >
      <button
        type="button"
        onClick={goToForm}
        tabIndex={show ? 0 : -1}
        data-cta="sticky-audit"
        className="flex-1 font-semibold text-[15px] px-5 py-3.5 rounded-btn bg-primary text-white"
      >
        Get the free audit
      </button>
      <WhatsAppButton
        id="sticky-whatsapp"
        tabIndex={show ? 0 : -1}
        className="flex-none w-[52px] h-[52px] rounded-btn border-2 border-primary text-primary flex items-center justify-center"
      >
        <WhatsAppLogo className="w-6 h-6" />
        <span className="sr-only">Message on WhatsApp</span>
      </WhatsAppButton>
    </div>
  );
}
