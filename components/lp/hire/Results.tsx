"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/* Numbers copied from /results (app/results/page.tsx). Keep them in sync. */
const TABS = [
  {
    id: "leads",
    label: "Lead forms",
    cases: [
      {
        name: "Career institute",
        did: "Video lead ads, creative rotated across courses every intake.",
        m: [["Leads", "2,766"], ["Cost per lead", "₹34"], ["Ad spend", "₹93K"]],
      },
      {
        name: "Farm stay and event venue",
        did: "Creator-led video lead ads to a broad audience, refreshed when results dipped.",
        m: [["Leads", "1,442"], ["Cost per lead", "₹45"], ["Click-through rate", "1.79%"]],
      },
    ],
  },
  {
    id: "search",
    label: "Google Search & Maps",
    cases: [
      {
        name: "Hotel",
        did: "Search plus Performance Max, optimised for calls and direction requests.",
        m: [["Calls & directions", "1,170"], ["Cost per action", "₹9.87"], ["Conversion rate", "47.9%"]],
      },
      {
        name: "Three-store retailer",
        did: "Per-store Search campaigns with store-visit tracking.",
        m: [["Store actions", "4,050"], ["Cost per action", "₹25.62"], ["Ad spend", "₹1.04L"]],
      },
    ],
  },
  {
    id: "sales",
    label: "Online sales",
    cases: [
      {
        name: "Textile exporter going direct",
        did: "Full-funnel Meta: prospecting, catalogue retargeting, constant creative tests.",
        m: [["Return on ad spend", "8.2×"], ["Revenue", "₹98L"], ["Ad spend", "₹12L"]],
      },
      {
        name: "Hand block-print label",
        did: "Catalogue ads and lookalikes built from their own buyer data.",
        m: [["Return on ad spend", "5.4×"], ["Revenue", "₹27L"], ["Ad spend", "₹5L"]],
      },
    ],
  },
];

export default function Results() {
  const [tab, setTab] = useState(TABS[0].id);
  const active = TABS.find((t) => t.id === tab)!;

  return (
    <div>
      <div role="tablist" aria-label="Result type" className="inline-flex flex-wrap gap-1 p-1 rounded-btn bg-white border border-border">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls="results-panel"
            onClick={() => setTab(t.id)}
            className={cn(
              "px-4 py-2.5 min-h-[44px] rounded-[8px] text-[14px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary",
              tab === t.id ? "bg-primary text-white" : "text-text-secondary hover:text-text-primary"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div id="results-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="grid md:grid-cols-2 gap-4 mt-6">
        {active.cases.map((c) => (
          <article key={c.name} className="animate-fadeInUp bg-white rounded-card border border-border p-6 md:p-7">
            <h3 className="text-[18px] font-bold text-text-primary">{c.name}</h3>
            <p className="text-[14.5px] text-text-secondary leading-[1.65] mt-2">{c.did}</p>
            <dl className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-border">
              {c.m.map(([k, v], i) => (
                <div key={k} className="flex flex-col-reverse justify-end">
                  <dt className="text-[12px] text-text-secondary mt-1.5 leading-snug">{k}</dt>
                  <dd className={cn("tabular-nums font-bold leading-none", i === 0 ? "text-[26px] text-primary" : "text-[19px] text-text-primary")}>
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}
