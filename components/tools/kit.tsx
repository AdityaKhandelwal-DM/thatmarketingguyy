"use client";

/**
 * Small shared building blocks for the calculators: currency, number
 * inputs, result tiles and number formatting. No data leaves the browser.
 */
import { createContext, useContext, useState } from "react";
import { cn } from "@/lib/utils";

export const CURRENCIES = [
  { code: "USD", label: "US dollar ($)" },
  { code: "GBP", label: "British pound (£)" },
  { code: "EUR", label: "Euro (€)" },
  { code: "AUD", label: "Australian dollar (A$)" },
  { code: "CAD", label: "Canadian dollar (C$)" },
  { code: "SGD", label: "Singapore dollar (S$)" },
  { code: "AED", label: "UAE dirham (AED)" },
  { code: "INR", label: "Indian rupee (₹)" },
] as const;

const CurrencyCtx = createContext<{ code: string; set: (c: string) => void }>({ code: "USD", set: () => {} });

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [code, set] = useState("USD");
  return <CurrencyCtx.Provider value={{ code, set }}>{children}</CurrencyCtx.Provider>;
}

export function useMoney() {
  const { code } = useContext(CurrencyCtx);
  return (n: number | null, digits = 2) =>
    n === null || !isFinite(n)
      ? "–"
      : new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: code,
          maximumFractionDigits: digits,
          // whole amounts stay clean ($600); others show full cents ($30.20)
          minimumFractionDigits: Number.isInteger(Math.round(n * 100) / 100) ? 0 : digits,
        }).format(n);
}

export const fmt = (n: number | null, digits = 2) =>
  n === null || !isFinite(n) ? "–" : new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(n);
export const pct = (n: number | null, digits = 2) => (n === null || !isFinite(n) ? "–" : `${fmt(n * 100, digits)}%`);
export const ratio = (n: number | null) => (n === null || !isFinite(n) ? "–" : `${fmt(n, 2)}×`);

/** a ÷ b, or null when it can't be computed */
export const div = (a: number, b: number) => (b > 0 && isFinite(a) ? a / b : null);

export function CurrencySelect() {
  const { code, set } = useContext(CurrencyCtx);
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] font-semibold text-text-primary">Currency</span>
      <select
        value={code}
        onChange={(e) => set(e.target.value)}
        className="h-11 rounded-btn border border-border bg-white px-3 text-[15px] text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
      >
        {CURRENCIES.map((c) => (
          <option key={c.code} value={c.code}>{c.label}</option>
        ))}
      </select>
    </label>
  );
}

export function NumField({
  label,
  value,
  onChange,
  hint,
  suffix,
  prefix,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
  suffix?: string;
  prefix?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] font-semibold text-text-primary">{label}</span>
      <span className="relative flex items-center">
        {prefix && <span className="absolute left-3 text-[14px] text-text-muted">{prefix}</span>}
        <input
          type="number"
          inputMode="decimal"
          min="0"
          step="any"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "h-11 w-full rounded-btn border border-border bg-white text-[15px] text-text-primary tabular-nums focus:outline-none focus:ring-2 focus:ring-primary/30",
            prefix ? "pl-7" : "pl-3",
            suffix ? "pr-10" : "pr-3"
          )}
        />
        {suffix && <span className="absolute right-3 text-[14px] text-text-muted">{suffix}</span>}
      </span>
      {hint && <span className="text-[12px] text-text-muted leading-snug">{hint}</span>}
    </label>
  );
}

export const num = (s: string) => {
  const n = parseFloat(s);
  return isFinite(n) && n >= 0 ? n : 0;
};

export function Result({ label, value, note, big }: { label: string; value: string; note?: string; big?: boolean }) {
  return (
    <div className={cn("rounded-xl border px-4 py-3", big ? "bg-primary border-primary text-white" : "bg-white border-border")}>
      <div className={cn("text-[11px] tracking-[.06em] uppercase font-semibold", big ? "text-white/70" : "text-text-muted")}>{label}</div>
      <div className={cn("tabular-nums font-bold mt-0.5", big ? "text-[30px]" : "text-[22px] text-text-primary")}>{value}</div>
      {note && <div className={cn("text-[12px] mt-1 leading-snug", big ? "text-white/80" : "text-text-secondary")}>{note}</div>}
    </div>
  );
}

export function Panel({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("bg-white border border-border rounded-card p-5 md:p-6 shadow-card", className)}>
      <div data-panel={title} className="text-[13px] tracking-[.08em] uppercase font-bold text-text-muted mb-4">{title}</div>
      {children}
    </div>
  );
}

export function Tabs<T extends string>({ value, options, onChange }: { value: T; options: { id: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <div className="inline-flex rounded-btn border border-border bg-bg-light p-1 mb-5" role="tablist">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="tab"
          aria-selected={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            "px-4 py-2 text-[13px] font-semibold rounded-[8px] transition-colors",
            value === o.id ? "bg-white text-primary shadow-sm" : "text-text-secondary hover:text-text-primary"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Calculator shell: inputs on the left, results on the right. Use inside
 *  withCurrency() so results can format money in the chosen currency. */
export function Calculator({ inputs, results, currency = true, top }: { inputs: React.ReactNode; results: React.ReactNode; currency?: boolean; top?: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-5">
      <Panel title="Your numbers">
        {top}
        <div className="grid gap-4">
          {currency && <CurrencySelect />}
          {inputs}
        </div>
      </Panel>
      <Panel title="Results" className="bg-bg-light">
        <div className="grid gap-3">{results}</div>
      </Panel>
    </div>
  );
}

export function withCurrency(Inner: React.ComponentType) {
  return function Wrapped() {
    return (
      <CurrencyProvider>
        <Inner />
      </CurrencyProvider>
    );
  };
}
