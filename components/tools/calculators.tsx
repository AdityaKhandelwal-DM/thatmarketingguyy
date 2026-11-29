"use client";

/**
 * The calculators behind /free-digital-marketing-tools/*. Pure arithmetic
 * in the browser; every formula is written out in content/tools/<slug>.md.
 * Fields start with example numbers so the results are never empty.
 */
import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { Calculator, NumField, Result, Tabs, div, fmt, num, pct, ratio, useMoney, withCurrency, Panel } from "./kit";

/* ── ROAS ─────────────────────────────────────────────────────────────────── */
export const RoasCalculator = withCurrency(function Roas() {
  const money = useMoney();
  const [spend, setSpend] = useState("1000");
  const [revenue, setRevenue] = useState("4000");
  const [margin, setMargin] = useState("40");
  const s = num(spend), r = num(revenue), m = num(margin) / 100;
  const roas = div(r, s);
  const beRoas = m > 0 ? 1 / m : null;
  const profit = m > 0 ? r * m - s : null;
  return (
    <Calculator
      inputs={
        <>
          <NumField label="Ad spend" value={spend} onChange={setSpend} hint="Total spend for the period, from Ads Manager or Google Ads." />
          <NumField label="Revenue from those ads" value={revenue} onChange={setRevenue} hint="Sales value the ads brought in over the same period." />
          <NumField label="Gross margin (optional)" value={margin} onChange={setMargin} suffix="%" hint="What's left of each sale after product cost. Leave at 0 to skip profit." />
        </>
      }
      results={
        <>
          <Result big label="ROAS" value={ratio(roas)} note={roas !== null ? `Every ${money(1)} of ad spend brought back ${money(roas)} in revenue.` : "Enter ad spend to calculate."} />
          <div className="grid grid-cols-2 gap-3">
            <Result label="ROAS as a %" value={pct(roas, 0)} />
            <Result label="Break-even ROAS" value={ratio(beRoas)} note={beRoas ? "From your margin" : "Add a margin"} />
          </div>
          <Result
            label="Gross profit after ad spend"
            value={money(profit)}
            note={profit === null ? "Add your margin to see profit." : profit >= 0 ? "Above break-even: the ads paid for themselves." : "Below break-even: the ads cost more than the margin they earned."}
          />
        </>
      }
    />
  );
});

/* ── Break-even ROAS ──────────────────────────────────────────────────────── */
export const BreakEvenRoasCalculator = withCurrency(function BreakEven() {
  const money = useMoney();
  const [price, setPrice] = useState("60");
  const [cogs, setCogs] = useState("18");
  const [ship, setShip] = useState("8");
  const [fee, setFee] = useState("3");
  const [other, setOther] = useState("2");
  const [target, setTarget] = useState("10");
  const p = num(price);
  const contribution = p - num(cogs) - num(ship) - p * (num(fee) / 100) - num(other);
  const cm = div(contribution, p);
  const be = cm !== null && cm > 0 ? 1 / cm : null;
  const t = num(target) / 100;
  const targetRoas = cm !== null && cm - t > 0 ? 1 / (cm - t) : null;
  return (
    <Calculator
      inputs={
        <>
          <NumField label="Average order value" value={price} onChange={setPrice} hint="What a customer pays per order, before tax." />
          <NumField label="Product cost per order" value={cogs} onChange={setCogs} />
          <NumField label="Shipping and fulfilment per order" value={ship} onChange={setShip} />
          <NumField label="Payment fees" value={fee} onChange={setFee} suffix="%" hint="Card or gateway fee as a % of the order." />
          <NumField label="Other costs per order" value={other} onChange={setOther} hint="Packaging, returns allowance, app fees." />
          <NumField label="Profit you want to keep (optional)" value={target} onChange={setTarget} suffix="%" hint="% of order value left after ads. Gives a target ROAS." />
        </>
      }
      results={
        <>
          <Result big label="Break-even ROAS" value={ratio(be)} note={be ? "Below this, every order loses money once the ad cost is paid." : "Your costs are higher than the order value."} />
          <div className="grid grid-cols-2 gap-3">
            <Result label="Profit per order before ads" value={money(contribution)} />
            <Result label="Contribution margin" value={pct(cm, 1)} />
          </div>
          <Result label="Most you can pay per sale" value={money(contribution > 0 ? contribution : null)} note="Your break-even cost per purchase." />
          <Result label={`Target ROAS for ${fmt(t * 100, 1)}% profit`} value={ratio(targetRoas)} note={targetRoas ? "Aim for this to keep that profit after ads." : "That profit target leaves no room for ad spend."} />
        </>
      }
    />
  );
});

/* ── Meta Ads ─────────────────────────────────────────────────────────────── */
export const MetaAdsCalculator = withCurrency(function MetaAds() {
  const money = useMoney();
  const [spend, setSpend] = useState("500");
  const [imp, setImp] = useState("60000");
  const [reach, setReach] = useState("25000");
  const [clicks, setClicks] = useState("900");
  const [leads, setLeads] = useState("45");
  const [purch, setPurch] = useState("12");
  const [rev, setRev] = useState("1800");
  const s = num(spend), i = num(imp), r = num(reach), c = num(clicks), l = num(leads), p = num(purch), v = num(rev);
  return (
    <Calculator
      inputs={
        <>
          <NumField label="Amount spent" value={spend} onChange={setSpend} />
          <div className="grid grid-cols-2 gap-4">
            <NumField label="Impressions" value={imp} onChange={setImp} />
            <NumField label="Reach" value={reach} onChange={setReach} />
          </div>
          <NumField label="Link clicks" value={clicks} onChange={setClicks} />
          <div className="grid grid-cols-2 gap-4">
            <NumField label="Leads or chats" value={leads} onChange={setLeads} hint="0 if not a lead campaign" />
            <NumField label="Purchases" value={purch} onChange={setPurch} hint="0 if you don't sell online" />
          </div>
          <NumField label="Purchase value (revenue)" value={rev} onChange={setRev} />
        </>
      }
      results={
        <>
          <div className="grid grid-cols-2 gap-3">
            <Result label="CPM" value={money(div(s, i) !== null ? (s / i) * 1000 : null)} note="Cost per 1,000 impressions" />
            <Result label="Frequency" value={fmt(div(i, r))} note="Times each person saw it" />
            <Result label="CTR" value={pct(div(c, i))} note="Clicks ÷ impressions" />
            <Result label="CPC" value={money(div(s, c))} note="Cost per link click" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Result label="Cost per lead" value={money(div(s, l))} />
            <Result label="Click to lead" value={pct(div(l, c))} />
            <Result label="Cost per purchase" value={money(div(s, p))} />
            <Result label="Click to purchase" value={pct(div(p, c))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Result big label="ROAS" value={ratio(div(v, s))} />
            <Result label="Average order value" value={money(div(v, p))} />
          </div>
        </>
      }
    />
  );
});

/* ── Google Ads budget ────────────────────────────────────────────────────── */
export const GoogleAdsBudgetCalculator = withCurrency(function GoogleBudget() {
  const money = useMoney();
  const [mode, setMode] = useState<"budget" | "goal">("budget");
  const [daily, setDaily] = useState("50");
  const [goal, setGoal] = useState("60");
  const [cpc, setCpc] = useState("2.50");
  const [cvr, setCvr] = useState("5");
  const [days, setDays] = useState("30");
  const c = num(cpc), r = num(cvr) / 100, d = num(days);
  const spend = num(daily) * d;
  const clicks = div(spend, c);
  const conv = clicks !== null ? clicks * r : null;
  const needClicks = div(num(goal), r);
  const needBudget = needClicks !== null ? needClicks * c : null;
  return (
    <Calculator
      top={<Tabs value={mode} onChange={setMode} options={[{ id: "budget", label: "Budget → results" }, { id: "goal", label: "Goal → budget" }]} />}
      inputs={
        <>
          {mode === "budget" ? (
            <NumField label="Daily budget" value={daily} onChange={setDaily} />
          ) : (
            <NumField label="Conversions you want" value={goal} onChange={setGoal} hint="Calls, forms or sales over the period." />
          )}
          <NumField label="Average cost per click" value={cpc} onChange={setCpc} hint="From your account, or Keyword Planner's top-of-page bid range." />
          <NumField label="Conversion rate" value={cvr} onChange={setCvr} suffix="%" hint="% of clicks that call, fill a form or buy." />
          <NumField label="Days" value={days} onChange={setDays} />
        </>
      }
      results={
        mode === "budget" ? (
          <>
            <Result big label="Estimated conversions" value={fmt(conv, 0)} note={`Over ${fmt(d, 0)} days at your CPC and conversion rate.`} />
            <div className="grid grid-cols-2 gap-3">
              <Result label="Total spend" value={money(spend, 0)} />
              <Result label="Clicks" value={fmt(clicks, 0)} />
            </div>
            <Result label="Cost per conversion" value={money(conv ? spend / conv : null)} note="Check this against what a customer is worth to you." />
          </>
        ) : (
          <>
            <Result big label="Daily budget needed" value={money(needBudget !== null && d > 0 ? needBudget / d : null)} note={`To reach ${fmt(num(goal), 0)} conversions in ${fmt(d, 0)} days.`} />
            <div className="grid grid-cols-2 gap-3">
              <Result label="Total budget" value={money(needBudget, 0)} />
              <Result label="Clicks needed" value={fmt(needClicks, 0)} />
            </div>
            <Result label="Cost per conversion" value={money(div(c, r))} note="CPC ÷ conversion rate." />
          </>
        )
      }
    />
  );
});

/* ── Lead generation ──────────────────────────────────────────────────────── */
export const LeadGenerationCalculator = withCurrency(function LeadGen() {
  const money = useMoney();
  const [mode, setMode] = useState<"analyse" | "plan">("analyse");
  const [spend, setSpend] = useState("2000");
  const [clicks, setClicks] = useState("1600");
  const [leads, setLeads] = useState("120");
  const [qual, setQual] = useState("60");
  const [cust, setCust] = useState("12");
  const [value, setValue] = useState("800");
  const [tCust, setTCust] = useState("20");
  const [l2c, setL2c] = useState("10");
  const [c2l, setC2l] = useState("6");
  const [cpc, setCpc] = useState("1.80");
  const [qr, setQr] = useState("50");

  const s = num(spend), k = num(clicks), l = num(leads), q = num(qual), cu = num(cust), v = num(value);
  const needLeads = div(num(tCust), num(l2c) / 100);
  const needClicks = needLeads !== null ? div(needLeads, num(c2l) / 100) : null;
  const needBudget = needClicks !== null ? needClicks * num(cpc) : null;
  return (
    <Calculator
      top={<Tabs value={mode} onChange={setMode} options={[{ id: "analyse", label: "Check my funnel" }, { id: "plan", label: "Plan a goal" }]} />}
      inputs={
        mode === "analyse" ? (
          <>
            <div className="grid grid-cols-2 gap-4">
              <NumField label="Ad spend" value={spend} onChange={setSpend} />
              <NumField label="Clicks" value={clicks} onChange={setClicks} />
              <NumField label="Leads" value={leads} onChange={setLeads} />
              <NumField label="Qualified leads" value={qual} onChange={setQual} hint="Leads that fit" />
              <NumField label="Customers" value={cust} onChange={setCust} />
              <NumField label="Value per customer" value={value} onChange={setValue} />
            </div>
          </>
        ) : (
          <>
            <NumField label="Customers you want" value={tCust} onChange={setTCust} />
            <div className="grid grid-cols-2 gap-4">
              <NumField label="Lead to customer" value={l2c} onChange={setL2c} suffix="%" />
              <NumField label="Click to lead" value={c2l} onChange={setC2l} suffix="%" />
              <NumField label="Cost per click" value={cpc} onChange={setCpc} />
              <NumField label="Leads that qualify" value={qr} onChange={setQr} suffix="%" />
            </div>
          </>
        )
      }
      results={
        mode === "analyse" ? (
          <>
            <div className="grid grid-cols-2 gap-3">
              <Result label="Cost per lead" value={money(div(s, l))} />
              <Result label="Cost per qualified lead" value={money(div(s, q))} />
              <Result label="Click to lead" value={pct(div(l, k))} />
              <Result label="Lead to customer" value={pct(div(cu, l))} />
            </div>
            <Result big label="Cost per customer (CAC)" value={money(div(s, cu))} note="The number that decides whether the campaign pays." />
            <div className="grid grid-cols-2 gap-3">
              <Result label="Revenue from customers" value={money(cu * v, 0)} />
              <Result label="Return on ad spend" value={ratio(div(cu * v, s))} />
            </div>
          </>
        ) : (
          <>
            <Result big label="Budget needed" value={money(needBudget, 0)} note={`For ${fmt(num(tCust), 0)} customers at your rates.`} />
            <div className="grid grid-cols-2 gap-3">
              <Result label="Leads needed" value={fmt(needLeads, 0)} />
              <Result label="Of which qualified" value={fmt(needLeads !== null ? needLeads * (num(qr) / 100) : null, 0)} />
              <Result label="Clicks needed" value={fmt(needClicks, 0)} />
              <Result label="Cost per lead" value={money(div(num(cpc), num(c2l) / 100))} />
            </div>
            <Result label="Cost per customer (CAC)" value={money(needBudget !== null ? div(needBudget, num(tCust)) : null)} />
          </>
        )
      }
    />
  );
});

/* ── Keyword match types ──────────────────────────────────────────────────── */
type Match = "broad" | "phrase" | "exact";
const LABEL: Record<Match, string> = { broad: "Broad match", phrase: "Phrase match", exact: "Exact match" };
const EDITOR: Record<Match, string> = { broad: "Broad", phrase: "Phrase", exact: "Exact" };

function clean(raw: string, lower: boolean) {
  let k = raw.replace(/[\[\]"+]/g, " ").replace(/^\s*-+/, "").replace(/\s+/g, " ").trim();
  if (lower) k = k.toLowerCase();
  return k;
}
function wrap(k: string, m: Match) {
  return m === "broad" ? k : m === "phrase" ? `"${k}"` : `[${k}]`;
}

function CopyBox({ title, text, count }: { title: string; text: string; count: number }) {
  const [done, setDone] = useState(false);
  return (
    <div className="bg-white border border-border rounded-xl">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border">
        <span className="text-[13px] font-bold text-text-primary">
          {title} <span className="text-text-muted font-semibold">({count})</span>
        </span>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(text);
            setDone(true);
            setTimeout(() => setDone(false), 1500);
          }}
          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-primary hover:text-primary-dark"
        >
          {done ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {done ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="px-4 py-3 text-[13px] text-text-primary whitespace-pre-wrap max-h-48 overflow-auto font-mono">{text || " "}</pre>
    </div>
  );
}

export function KeywordMatchTypeGenerator() {
  const [input, setInput] = useState("dentist near me\nemergency dentist\nteeth whitening cost\nDentist Near Me");
  const [negative, setNegative] = useState(false);
  const [types, setTypes] = useState<Record<Match, boolean>>({ broad: true, phrase: true, exact: true });
  const [dedupe, setDedupe] = useState(true);
  const [lower, setLower] = useState(true);
  const [sort, setSort] = useState(false);
  const [editor, setEditor] = useState(false);

  const keywords = useMemo(() => {
    let list = input.split(/\r?\n|,/).map((k) => clean(k, lower)).filter(Boolean);
    if (dedupe) list = list.filter((k, i, a) => a.findIndex((x) => x.toLowerCase() === k.toLowerCase()) === i);
    if (sort) list = [...list].sort((a, b) => a.localeCompare(b));
    return list;
  }, [input, lower, dedupe, sort]);

  const active = (Object.keys(types) as Match[]).filter((m) => types[m]);
  const out = (m: Match) =>
    keywords
      .map((k) => (editor ? `${k}\t${negative ? "Negative " : ""}${EDITOR[m]}` : wrap(k, m)))
      .join("\n");

  const Toggle = ({ on, set, label }: { on: boolean; set: (v: boolean) => void; label: string }) => (
    <button
      type="button"
      onClick={() => set(!on)}
      className={cn(
        "px-3 py-1.5 rounded-full border text-[13px] font-semibold transition-colors",
        on ? "bg-primary text-white border-primary" : "bg-white text-text-secondary border-border hover:border-primary/40"
      )}
      aria-pressed={on}
    >
      {label}
    </button>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-5">
      <Panel title="Your keywords">
        <Tabs value={negative ? "neg" : "pos"} onChange={(v) => setNegative(v === "neg")} options={[{ id: "pos", label: "Keywords" }, { id: "neg", label: "Negative keywords" }]} />
        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-semibold text-text-primary">One keyword per line (or comma-separated)</span>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={9}
            className="w-full rounded-btn border border-border bg-white p-3 text-[14px] font-mono text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </label>
        <div className="mt-4">
          <div className="text-[13px] font-semibold text-text-primary mb-2">Match types</div>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(types) as Match[]).map((m) => (
              <Toggle key={m} on={types[m]} set={(v) => setTypes({ ...types, [m]: v })} label={LABEL[m]} />
            ))}
          </div>
        </div>
        <div className="mt-4">
          <div className="text-[13px] font-semibold text-text-primary mb-2">Clean-up</div>
          <div className="flex flex-wrap gap-2">
            <Toggle on={dedupe} set={setDedupe} label="Remove duplicates" />
            <Toggle on={lower} set={setLower} label="Lowercase" />
            <Toggle on={sort} set={setSort} label="Sort A–Z" />
            <Toggle on={editor} set={setEditor} label="Google Ads Editor format" />
          </div>
        </div>
      </Panel>
      <Panel title={negative ? "Negative keywords, ready to paste" : "Keywords, ready to paste"} className="bg-bg-light">
        <div className="grid gap-3">
          {active.length === 0 && <p className="text-[14px] text-text-secondary">Pick at least one match type.</p>}
          {active.map((m) => (
            <CopyBox key={m} title={`${negative ? "Negative " : ""}${LABEL[m].toLowerCase()}`} text={out(m)} count={keywords.length} />
          ))}
          <p className="text-[12px] text-text-muted leading-snug">
            {editor
              ? "Editor format is tab-separated (keyword, match type), so it pastes into the Keyword and Criterion type columns."
              : negative
                ? "Paste into a negative keyword list or the campaign's negative keywords. The symbols set the negative match type."
                : "Paste into an ad group's keywords. Broad has no symbols, phrase uses quotes, exact uses square brackets."}
          </p>
        </div>
      </Panel>
    </div>
  );
}

/* ── CPM ──────────────────────────────────────────────────────────────────── */
export const CpmCalculator = withCurrency(function Cpm() {
  const money = useMoney();
  const [mode, setMode] = useState<"cpm" | "cost" | "imp">("cpm");
  const [cost, setCost] = useState("500");
  const [imp, setImp] = useState("60000");
  const [cpm, setCpm] = useState("8");
  const c = num(cost), i = num(imp), m = num(cpm);
  return (
    <Calculator
      top={<Tabs value={mode} onChange={setMode} options={[{ id: "cpm", label: "Find CPM" }, { id: "cost", label: "Find cost" }, { id: "imp", label: "Find impressions" }]} />}
      inputs={
        <>
          {mode !== "cost" && <NumField label="Ad spend" value={cost} onChange={setCost} />}
          {mode !== "imp" && <NumField label="Impressions" value={imp} onChange={setImp} />}
          {mode !== "cpm" && <NumField label="CPM (cost per 1,000 impressions)" value={cpm} onChange={setCpm} />}
        </>
      }
      results={
        mode === "cpm" ? (
          <>
            <Result big label="CPM" value={money(div(c, i) !== null ? (c / i) * 1000 : null)} note={`You paid this for every 1,000 times the ad was shown.`} />
            <Result label="Cost per single impression" value={money(div(c, i), 4)} />
          </>
        ) : mode === "cost" ? (
          <>
            <Result big label="Campaign cost" value={money((m * i) / 1000)} note={`${fmt(i, 0)} impressions at a ${money(m)} CPM.`} />
          </>
        ) : (
          <>
            <Result big label="Impressions" value={fmt(div(c, m) !== null ? (c / m) * 1000 : null, 0)} note={`What ${money(c, 0)} buys at a ${money(m)} CPM.`} />
            <Result label={`Impressions per ${money(1)} spent`} value={fmt(div(1000, m), 0)} />
          </>
        )
      }
    />
  );
});

/* ── CTR ──────────────────────────────────────────────────────────────────── */
export const CtrCalculator = withCurrency(function Ctr() {
  const money = useMoney();
  const [mode, setMode] = useState<"ctr" | "clicks">("ctr");
  const [clicks, setClicks] = useState("900");
  const [imp, setImp] = useState("60000");
  const [cost, setCost] = useState("500");
  const [ctr, setCtr] = useState("1.5");
  const k = num(clicks), i = num(imp), c = num(cost);
  const est = i * (num(ctr) / 100);
  return (
    <Calculator
      top={<Tabs value={mode} onChange={setMode} options={[{ id: "ctr", label: "Find CTR" }, { id: "clicks", label: "Estimate clicks" }]} />}
      inputs={
        mode === "ctr" ? (
          <>
            <NumField label="Clicks" value={clicks} onChange={setClicks} hint="Use link clicks in Meta, clicks in Google Ads." />
            <NumField label="Impressions" value={imp} onChange={setImp} />
            <NumField label="Ad spend (optional)" value={cost} onChange={setCost} hint="Adds CPC and CPM." />
          </>
        ) : (
          <>
            <NumField label="Impressions" value={imp} onChange={setImp} />
            <NumField label="Click-through rate" value={ctr} onChange={setCtr} suffix="%" />
            <NumField label="Ad spend (optional)" value={cost} onChange={setCost} />
          </>
        )
      }
      results={
        mode === "ctr" ? (
          <>
            <Result big label="Click-through rate" value={pct(div(k, i))} note={div(k, i) !== null ? `About 1 click for every ${fmt(div(i, k), 0)} impressions.` : undefined} />
            <div className="grid grid-cols-2 gap-3">
              <Result label="CPC" value={money(c > 0 ? div(c, k) : null)} />
              <Result label="CPM" value={money(c > 0 && i > 0 ? (c / i) * 1000 : null)} />
            </div>
          </>
        ) : (
          <>
            <Result big label="Expected clicks" value={fmt(est, 0)} note={`${fmt(i, 0)} impressions at ${fmt(num(ctr), 2)}% CTR.`} />
            <Result label="Cost per click" value={money(c > 0 ? div(c, est) : null)} />
          </>
        )
      }
    />
  );
});

/* ── Engagement rate ──────────────────────────────────────────────────────── */
export function EngagementRateCalculator() {
  const [likes, setLikes] = useState("420");
  const [comments, setComments] = useState("35");
  const [shares, setShares] = useState("18");
  const [saves, setSaves] = useState("27");
  const [posts, setPosts] = useState("1");
  const [followers, setFollowers] = useState("12000");
  const [reach, setReach] = useState("8500");
  const inter = num(likes) + num(comments) + num(shares) + num(saves);
  const n = Math.max(1, num(posts));
  const perPost = inter / n;
  return (
    <Calculator
      currency={false}
      inputs={
        <>
          <div className="grid grid-cols-2 gap-4">
            <NumField label="Likes" value={likes} onChange={setLikes} />
            <NumField label="Comments" value={comments} onChange={setComments} />
            <NumField label="Shares" value={shares} onChange={setShares} />
            <NumField label="Saves" value={saves} onChange={setSaves} />
          </div>
          <NumField label="Number of posts these totals cover" value={posts} onChange={setPosts} hint="1 for a single post; or add up several posts and enter how many." />
          <div className="grid grid-cols-2 gap-4">
            <NumField label="Followers" value={followers} onChange={setFollowers} />
            <NumField label="Average reach per post (optional)" value={reach} onChange={setReach} />
          </div>
        </>
      }
      results={
        <>
          <Result big label="Engagement rate by followers" value={pct(div(perPost, num(followers)))} note="Interactions per post ÷ followers. The number most people quote." />
          <Result label="Engagement rate by reach" value={pct(num(reach) > 0 ? div(perPost, num(reach)) : null)} note="Interactions per post ÷ people who saw it. Fairer when reach is far below followers." />
          <div className="grid grid-cols-2 gap-3">
            <Result label="Interactions per post" value={fmt(perPost, 1)} />
            <Result label="Total interactions" value={fmt(inter, 0)} />
          </div>
        </>
      }
    />
  );
}

/* ── UTM builder ──────────────────────────────────────────────────────────── */
const UTM_PRESETS: Record<string, { label: string; source: string; medium: string; campaign: string; content: string; term: string }> = {
  meta: { label: "Meta ads", source: "facebook", medium: "paid_social", campaign: "{{campaign.name}}", content: "{{ad.name}}", term: "" },
  google: { label: "Google Ads", source: "google", medium: "cpc", campaign: "", content: "", term: "" },
  instagram: { label: "Instagram bio", source: "instagram", medium: "social", campaign: "bio_link", content: "", term: "" },
  email: { label: "Email", source: "newsletter", medium: "email", campaign: "", content: "", term: "" },
  whatsapp: { label: "WhatsApp", source: "whatsapp", medium: "messaging", campaign: "", content: "", term: "" },
  gbp: { label: "Google Business Profile", source: "google", medium: "organic", campaign: "gbp_listing", content: "", term: "" },
};

/** encode a UTM value but keep Meta {{macros}} and Google {ValueTrack} readable */
const enc = (v: string) => encodeURIComponent(v).replace(/%7B/gi, "{").replace(/%7D/gi, "}");

function TextField({ label, value, set, hint }: { label: string; value: string; set: (v: string) => void; hint?: string }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[13px] font-semibold text-text-primary">{label}</span>
      <input
        type="text"
        value={value}
        onChange={(e) => set(e.target.value)}
        className="h-11 w-full rounded-btn border border-border bg-white px-3 text-[15px] text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
      />
      {hint && <span className="text-[12px] text-text-muted leading-snug">{hint}</span>}
    </label>
  );
}

export function UtmBuilder() {
  const [url, setUrl] = useState("https://www.example.com/offer");
  const [source, setSource] = useState("facebook");
  const [medium, setMedium] = useState("paid_social");
  const [campaign, setCampaign] = useState("spring_sale");
  const [content, setContent] = useState("");
  const [term, setTerm] = useState("");
  const [tidy, setTidy] = useState(true);
  const [copied, setCopied] = useState(false);

  const clean = (v: string) => (tidy && !/\{/.test(v) ? v.trim().toLowerCase().replace(/\s+/g, "_") : v.trim());
  const params: [string, string][] = (
    [
      ["utm_source", source],
      ["utm_medium", medium],
      ["utm_campaign", campaign],
      ["utm_content", content],
      ["utm_term", term],
    ] as [string, string][]
  )
    .map(([k, v]) => [k, clean(v)] as [string, string])
    .filter(([, v]) => v);

  let base = url.trim();
  if (base && !/^https?:\/\//i.test(base)) base = "https://" + base;
  const [noHash, hash = ""] = base.split("#");
  const query = params.map(([k, v]) => `${k}=${enc(v)}`).join("&");
  const full = base ? `${noHash}${query ? (noHash.includes("?") ? "&" : "?") + query : ""}${hash ? "#" + hash : ""}` : "";
  const missing = !source.trim() || !medium.trim() || !campaign.trim();


  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-5">
      <Panel title="Your link">
        <div className="mb-4">
          <div className="text-[13px] font-semibold text-text-primary mb-2">Start from a preset</div>
          <div className="flex flex-wrap gap-2">
            {Object.entries(UTM_PRESETS).map(([id, p]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setSource(p.source);
                  setMedium(p.medium);
                  if (p.campaign || id !== "meta") setCampaign(p.campaign || campaign);
                  setContent(p.content);
                  setTerm(p.term);
                }}
                className="px-3 py-1.5 rounded-full border border-border bg-white text-[13px] font-semibold text-text-secondary hover:border-primary/40 hover:text-primary"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-4">
          <TextField label="Website URL" value={url} set={setUrl} hint="The page people should land on." />
          <div className="grid grid-cols-2 gap-4">
            <TextField label="Campaign source (utm_source)" value={source} set={setSource} hint="Where: facebook, google, newsletter" />
            <TextField label="Campaign medium (utm_medium)" value={medium} set={setMedium} hint="How: paid_social, cpc, email" />
          </div>
          <TextField label="Campaign name (utm_campaign)" value={campaign} set={setCampaign} hint="Which campaign: spring_sale, clinic_offer" />
          <div className="grid grid-cols-2 gap-4">
            <TextField label="Content (utm_content, optional)" value={content} set={setContent} hint="Which ad or link" />
            <TextField label="Term (utm_term, optional)" value={term} set={setTerm} hint="Keyword or audience" />
          </div>
          <label className="flex items-center gap-2 text-[13px] text-text-secondary">
            <input type="checkbox" checked={tidy} onChange={(e) => setTidy(e.target.checked)} className="w-4 h-4 accent-[#036D9A]" />
            Lowercase values and replace spaces with underscores
          </label>
        </div>
      </Panel>
      <Panel title="Your tagged URL" className="bg-bg-light">
        <div className="bg-white border border-border rounded-xl p-4 break-all font-mono text-[13.5px] text-text-primary min-h-[96px]">{full || "Enter a website URL"}</div>
        <div className="flex flex-wrap gap-3 mt-4">
          <button
            type="button"
            disabled={!full}
            onClick={() => {
              navigator.clipboard?.writeText(full);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="inline-flex items-center gap-2 bg-primary text-white rounded-btn px-5 py-2.5 text-[14px] font-semibold hover:bg-primary-dark disabled:opacity-50"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? "Copied" : "Copy URL"}
          </button>
          {full && !/\{/.test(full) && (
            <a href={full} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-btn border-2 border-primary text-primary px-5 py-2 text-[14px] font-semibold hover:bg-primary hover:text-white">
              Test the link
            </a>
          )}
        </div>
        {missing && <p className="text-[13px] text-text-secondary mt-4">Fill in source, medium and campaign: GA4 needs all three to report the link properly.</p>}
        {params.length > 0 && (
          <div className="mt-5 grid gap-2">
            {params.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between bg-white border border-border rounded-lg px-3 py-2 text-[13px]">
                <span className="font-mono text-text-muted">{k}</span>
                <span className="font-semibold text-text-primary break-all text-right">{v}</span>
              </div>
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}

/* ── Google review link ───────────────────────────────────────────────────── */
function LinkOutput({ link, label, test = true }: { link: string; label: string; test?: boolean }) {
  const [copied, setCopied] = useState(false);
  return (
    <>
      <div className="bg-white border border-border rounded-xl p-4 break-all font-mono text-[13.5px] text-text-primary min-h-[72px]">{link || label}</div>
      <div className="flex flex-wrap gap-3 mt-4">
        <button
          type="button"
          disabled={!link}
          onClick={() => {
            navigator.clipboard?.writeText(link);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="inline-flex items-center gap-2 bg-primary text-white rounded-btn px-5 py-2.5 text-[14px] font-semibold hover:bg-primary-dark disabled:opacity-50"
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied ? "Copied" : "Copy link"}
        </button>
        {link && test && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-btn border-2 border-primary text-primary px-5 py-2 text-[14px] font-semibold hover:bg-primary hover:text-white">
            Test the link
          </a>
        )}
      </div>
    </>
  );
}

export function GoogleReviewLinkGenerator() {
  const [placeId, setPlaceId] = useState("");
  const [name, setName] = useState("");
  const id = placeId.trim().replace(/^.*placeid=/i, "").replace(/[&#].*$/, "");
  const valid = /^[A-Za-z0-9_-]{20,}$/.test(id);
  const link = valid ? `https://search.google.com/local/writereview?placeid=${id}` : "";
  const msg = link ? `Hi! Thanks for choosing ${name.trim() || "us"}. If you have a minute, we'd really appreciate a Google review: ${link}` : "";
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-5">
      <Panel title="Your business">
        <div className="grid gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-text-primary">Google Place ID</span>
            <input
              type="text"
              value={placeId}
              onChange={(e) => setPlaceId(e.target.value)}
              placeholder="e.g. ChIJN1t_tDeuEmsRUsoyG83frY4"
              className="h-11 w-full rounded-btn border border-border bg-white px-3 text-[15px] font-mono text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <span className="text-[12px] text-text-muted leading-snug">
              Find it by searching your business in{" "}
              <a href="https://developers.google.com/maps/documentation/places/web-service/place-id#find-id" target="_blank" rel="noopener noreferrer" className="text-primary underline">
                Google&apos;s Place ID Finder
              </a>{" "}
              and copying the ID it shows.
            </span>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-text-primary">Business name (optional)</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-11 w-full rounded-btn border border-border bg-white px-3 text-[15px] text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <span className="text-[12px] text-text-muted">Used in the ready-to-send message.</span>
          </label>
          {placeId && !valid && <p className="text-[13px] text-accent">That doesn&apos;t look like a Place ID yet. It&apos;s a long code that usually starts with ChIJ.</p>}
        </div>
      </Panel>
      <Panel title="Your review link" className="bg-bg-light">
        <LinkOutput link={link} label="Paste your Place ID to create the link" />
        {msg && (
          <div className="mt-6">
            <div className="text-[13px] font-semibold text-text-primary mb-2">Message to send customers</div>
            <LinkOutput link={msg} label="" test={false} />
          </div>
        )}
      </Panel>
    </div>
  );
}

/* ── WhatsApp link ────────────────────────────────────────────────────────── */
export function WhatsAppLinkGenerator() {
  const [code, setCode] = useState("1");
  const [phone, setPhone] = useState("");
  const [text, setText] = useState("Hi! I saw your ad and I'd like to know more.");
  const digits = (code + phone).replace(/\D/g, "").replace(/^0+/, "");
  const local = phone.replace(/\D/g, "").replace(/^0+/, "");
  const ok = local.length >= 6 && digits.length >= 8 && digits.length <= 15;
  const link = ok ? `https://wa.me/${code.replace(/\D/g, "")}${local}${text.trim() ? `?text=${encodeURIComponent(text.trim())}` : ""}` : "";
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-5">
      <Panel title="Your WhatsApp number">
        <div className="grid gap-4">
          <div className="grid grid-cols-[110px_1fr] gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-text-primary">Country code</span>
              <span className="relative flex items-center">
                <span className="absolute left-3 text-[15px] text-text-muted">+</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 4))}
                  className="h-11 w-full rounded-btn border border-border bg-white pl-7 pr-3 text-[15px] text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </span>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-text-primary">Phone number</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="555 123 4567"
                className="h-11 w-full rounded-btn border border-border bg-white px-3 text-[15px] text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </label>
          </div>
          <span className="text-[12px] text-text-muted -mt-2">Examples: US/Canada 1, UK 44, UAE 971, Australia 61, Singapore 65, India 91. Leave out the leading 0.</span>
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-text-primary">Pre-filled message (optional)</span>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              className="w-full rounded-btn border border-border bg-white p-3 text-[15px] text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <span className="text-[12px] text-text-muted">The customer can edit it before sending. Mention the offer so you know where they came from.</span>
          </label>
        </div>
      </Panel>
      <Panel title="Your click-to-chat link" className="bg-bg-light">
        <LinkOutput link={link} label="Enter your number to create the link" />
      </Panel>
    </div>
  );
}

/** Server pages render <ToolWidget slug="…" />; the lookup happens here, on the client. */
export function ToolWidget({ slug }: { slug: string }) {
  const C = CALCULATORS[slug];
  return C ? <C /> : null;
}

const CALCULATORS: Record<string, React.ComponentType> = {
  "roas-calculator": RoasCalculator,
  "break-even-roas-calculator": BreakEvenRoasCalculator,
  "meta-ads-calculator": MetaAdsCalculator,
  "google-ads-budget-calculator": GoogleAdsBudgetCalculator,
  "lead-generation-calculator": LeadGenerationCalculator,
  "keyword-match-type-generator": KeywordMatchTypeGenerator,
  "cpm-calculator": CpmCalculator,
  "ctr-calculator": CtrCalculator,
  "utm-builder": UtmBuilder,
  "engagement-rate-calculator": EngagementRateCalculator,
  "google-review-link-generator": GoogleReviewLinkGenerator,
  "whatsapp-link-generator": WhatsAppLinkGenerator,
};
