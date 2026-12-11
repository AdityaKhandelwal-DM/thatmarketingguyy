"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

/*
 * "What your budget turns into": the visitor's own numbers flow through
 * budget → clicks → enquiries → customers. Pure arithmetic on their inputs;
 * the starting values are labelled as an example, nothing is claimed.
 */

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

function Slider({
  label, value, min, max, step, onChange, show,
}: {
  label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; show: string;
}) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[14px] text-text-secondary">{label}</label>
        <span className="tabular-nums text-[16px] font-bold text-text-primary">{show}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full h-2 rounded-full appearance-none cursor-pointer accent-primary bg-border [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-[0_1px_6px_rgba(0,0,0,.3)] [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-primary [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-white"
        style={{ background: `linear-gradient(to right, #036D9A ${pct}%, #E5E7EB ${pct}%)` }}
      />
    </div>
  );
}

export default function BudgetPath() {
  const [budget, setBudget] = useState(5000);
  const [cpc, setCpc] = useState(8);
  const [rate, setRate] = useState(5);
  const [close, setClose] = useState(20);

  const clicks = budget / cpc;
  const enquiries = (clicks * rate) / 100;
  const customers = (enquiries * close) / 100;
  const perEnquiry = enquiries ? budget / enquiries : 0;
  const perCustomer = customers ? budget / customers : 0;
  const better = (clicks * (rate + 2)) / 100 - enquiries;

  const rows = [
    { l: "Ad budget", v: `AED ${fmt(budget)}`, w: 100 },
    { l: "People who click your ad", v: fmt(clicks), w: 78 },
    { l: "Enquiries on your WhatsApp", v: fmt(enquiries), w: 52 },
    { l: "New customers", v: fmt(customers), w: 30 },
  ];

  return (
    <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-start">
      <div className="bg-white rounded-card border border-border p-6 md:p-7 flex flex-col gap-6">
        <Slider label="Monthly ad budget" value={budget} min={3000} max={30000} step={500} onChange={setBudget} show={`AED ${fmt(budget)}`} />
        <Slider label="Cost per click" value={cpc} min={2} max={30} step={0.5} onChange={setCpc} show={`AED ${cpc.toFixed(cpc % 1 ? 1 : 0)}`} />
        <Slider label="Visitors who enquire" value={rate} min={1} max={20} step={0.5} onChange={setRate} show={`${rate}%`} />
        <Slider label="Enquiries you turn into customers" value={close} min={5} max={60} step={5} onChange={setClose} show={`${close}%`} />
        <p className="text-[13px] leading-[1.6] text-text-secondary">Starting values are only an example. Move them to match your business.</p>
      </div>

      <div>
        <ol className="flex flex-col items-center gap-1.5" aria-label="What the budget turns into each month">
          {rows.map((r, i) => (
            <li
              key={r.l}
              className={cn(
                "rounded-[12px] px-4 py-3.5 flex items-center justify-between gap-3 transition-[width] duration-300 min-w-[260px]",
                i === 0 ? "bg-text-primary text-white" : i === rows.length - 1 ? "bg-secondary text-text-primary" : "bg-primary text-white"
              )}
              style={{ width: `${r.w}%` }}
            >
              <span className="text-[13.5px] leading-tight opacity-90">{r.l}</span>
              <span className="tabular-nums text-[20px] md:text-[22px] font-bold whitespace-nowrap">{r.v}</span>
            </li>
          ))}
        </ol>
        <dl className="mt-6 grid grid-cols-2 gap-4">
          <div className="flex flex-col-reverse border-l-2 border-primary pl-3">
            <dt className="text-[13px] text-text-secondary mt-1">cost per enquiry</dt>
            <dd className="tabular-nums text-[24px] font-bold text-text-primary leading-none">AED {fmt(perEnquiry)}</dd>
          </div>
          <div className="flex flex-col-reverse border-l-2 border-primary pl-3">
            <dt className="text-[13px] text-text-secondary mt-1">cost per new customer</dt>
            <dd className="tabular-nums text-[24px] font-bold text-text-primary leading-none">AED {fmt(perCustomer)}</dd>
          </div>
        </dl>
        <p className="mt-6 text-[15px] leading-[1.65] text-text-primary bg-secondary/40 border-l-[3px] border-secondary rounded-r-[8px] px-4 py-3" aria-live="polite">
          If two more visitors in every hundred enquired, the same AED {fmt(budget)} would bring{" "}
          <span className="font-bold tabular-nums">{fmt(better)} more enquiries</span> a month. That comes from a better page and better
          searches, not a bigger budget.
        </p>
      </div>
    </div>
  );
}
