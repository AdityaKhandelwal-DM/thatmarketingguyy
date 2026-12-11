"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { AuditButton } from "@/components/lp/hire/Audit";

/*
 * Small pieces that carry a reader from one section to the next and on to
 * the form: a reading-progress bar, a section-end prompt, and an interactive
 * fit check. Nothing opens by itself.
 */

/** Thin bar under the top edge: how far the reader is from the audit form. */
export function FormProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const form = document.getElementById("audit-form");
    if (!form) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const end = form.offsetTop - window.innerHeight * 0.4;
      setP(Math.max(0, Math.min(1, window.scrollY / Math.max(1, end))));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div aria-hidden="true" className="fixed top-0 inset-x-0 h-[3px] z-50 bg-transparent">
      <div className="h-full bg-primary origin-left" style={{ transform: `scaleX(${p})` }} />
    </div>
  );
}

/** Closes a section: what the reader just saw, tied to what the audit does with it. */
export function SectionCta({
  id, line, label, next,
}: {
  id: string; line: string; label: string; next?: string;
}) {
  return (
    <div className="mt-10 md:mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-card border border-primary/25 bg-primary/[0.04] px-5 py-4 md:px-6">
      <p className="text-[15.5px] leading-[1.6] text-text-primary max-w-[620px]">{line}</p>
      <div className="flex items-center gap-4 flex-none">
        {next && (
          <span className="hidden md:inline-flex items-center gap-1.5 text-[13px] text-text-secondary">
            <ArrowDown className="w-3.5 h-3.5" /> {next}
          </span>
        )}
        <AuditButton
          id={id}
          className="inline-flex items-center justify-center font-semibold text-[15px] px-5 py-3 rounded-btn bg-primary text-white hover:bg-primary-dark transition-colors"
        >
          {label}
        </AuditButton>
      </div>
    </div>
  );
}

/** "Is this a fit?" as something to tick, with an answer at the end. */
export function FitCheck({ yes, no }: { yes: string[]; no: string[] }) {
  const [ticked, setTicked] = useState<Record<string, boolean>>({});
  const flip = (t: string) => setTicked((c) => ({ ...c, [t]: !c[t] }));
  const y = yes.filter((t) => ticked[t]).length;
  const n = no.filter((t) => ticked[t]).length;
  const any = y + n > 0;

  const verdict = !any
    ? "Tick everything that's true for you."
    : n > 0
      ? "Something on the right applies, so I may not be the right fit. Ask anyway if you're unsure: the audit costs nothing."
      : y === yes.length
        ? "You're exactly who this is for. The audit takes four quick answers."
        : `${y} of ${yes.length} so far.`;

  const item = (t: string, good: boolean) => (
    <li key={t}>
      <button
        type="button"
        role="checkbox"
        aria-checked={!!ticked[t]}
        onClick={() => flip(t)}
        className={cn(
          "w-full text-left flex gap-3 items-start rounded-[10px] px-3 py-2.5 min-h-[44px] text-[15px] leading-[1.55] transition-colors",
          ticked[t] ? (good ? "bg-primary/10 text-text-primary" : "bg-bg-light text-text-primary") : "text-text-secondary hover:bg-bg-light"
        )}
      >
        <span
          className={cn(
            "w-5 h-5 mt-0.5 flex-none rounded-[5px] border-2 flex items-center justify-center",
            ticked[t] ? (good ? "bg-primary border-primary text-white" : "bg-text-secondary border-text-secondary text-white") : "border-text-muted"
          )}
        >
          {ticked[t] && (good ? <Check className="w-3.5 h-3.5" strokeWidth={3} /> : <Minus className="w-3.5 h-3.5" strokeWidth={3} />)}
        </span>
        {t}
      </button>
    </li>
  );

  return (
    <div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-card border-2 border-primary/30 p-5 md:p-7">
          <h3 className="text-[19px] font-bold px-3">This is a good fit if</h3>
          <ul className="mt-3 flex flex-col gap-1">{yes.map((t) => item(t, true))}</ul>
        </div>
        <div className="rounded-card border border-border p-5 md:p-7">
          <h3 className="text-[19px] font-bold px-3">It&apos;s not a fit if</h3>
          <ul className="mt-3 flex flex-col gap-1">{no.map((t) => item(t, false))}</ul>
        </div>
      </div>
      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[15.5px] leading-[1.6] text-text-primary max-w-[620px]" aria-live="polite">{verdict}</p>
        {any && n === 0 && (
          <AuditButton
            id="fit-audit"
            className="inline-flex items-center justify-center font-semibold text-[15px] px-5 py-3 rounded-btn bg-primary text-white hover:bg-primary-dark transition-colors flex-none"
          >
            Start the audit
          </AuditButton>
        )}
      </div>
    </div>
  );
}
