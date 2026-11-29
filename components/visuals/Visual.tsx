/**
 * Blog banners and explanatory diagrams, rendered from a JSON spec in
 * content/visuals/<id>.json and screenshotted to public/images/<id>.webp by
 * scripts/make-visuals.mjs. Brand rules: white / #F8FAFC, Bice Blue, Maize
 * only as a small highlight, Montserrat, and the platform's real logo when a
 * visual is about Meta or Google (Meta infinity, never the old Facebook "f").
 */
import {
  MetaLogo,
  GoogleAdsLogo,
  GoogleLogo,
  YouTubeLogo,
  InstagramLogo,
  WhatsAppLogo,
  GBPLogo,
  AnalyticsLogo,
  GTMLogo,
  SearchConsoleLogo,
} from "@/components/ui/BrandLogos";

type LogoKey =
  | "meta" | "google-ads" | "google" | "youtube" | "instagram"
  | "whatsapp" | "gbp" | "analytics" | "gtm" | "search-console";

const LOGOS: Record<LogoKey, React.ComponentType<{ className?: string }>> = {
  meta: MetaLogo,
  "google-ads": GoogleAdsLogo,
  google: GoogleLogo,
  youtube: YouTubeLogo,
  instagram: InstagramLogo,
  whatsapp: WhatsAppLogo,
  gbp: GBPLogo,
  analytics: AnalyticsLogo,
  gtm: GTMLogo,
  "search-console": SearchConsoleLogo,
};

const PLATFORM_NAME: Partial<Record<LogoKey, string>> = {
  meta: "Meta Ads",
  "google-ads": "Google Ads",
  youtube: "YouTube Ads",
  instagram: "Instagram",
  whatsapp: "WhatsApp",
  gbp: "Business Profile",
  analytics: "GA4",
  gtm: "Tag Manager",
};

interface Base {
  eyebrow?: string;
  title: string;
  /** words inside `title` to paint in Bice Blue */
  highlight?: string;
  platforms?: LogoKey[];
  width?: number;
  height?: number;
}

export type VisualSpec =
  | (Base & {
      type: "banner";
      /** right-hand panel: a big number, or a short list */
      side?: { kind: "stat"; value: string; label: string; note?: string } | { kind: "list"; items: string[] };
    })
  | (Base & {
      type: "flow";
      steps: { label: string; value?: string; note?: string }[];
      /** index of the step where the leak is, drawn in Maize */
      leak?: number;
      takeaway?: string;
    })
  | (Base & {
      type: "compare";
      left: { name: string; rows: [string, string][]; verdict: string; good?: boolean };
      right: { name: string; rows: [string, string][]; verdict: string; good?: boolean };
      takeaway?: string;
    })
  | (Base & {
      type: "map";
      columns: [string, string, string];
      rows: { name: string; cells: [string, string] }[];
      takeaway?: string;
    })
  | (Base & {
      type: "checklist";
      items: { title: string; detail?: string }[];
      takeaway?: string;
    })
  | (Base & {
      type: "steps";
      steps: { title: string; detail: string }[];
      takeaway?: string;
    });

function Title({ title, highlight, size = "md" }: { title: string; highlight?: string; size?: "md" | "lg" }) {
  const cls = size === "lg" ? "text-[54px] leading-[1.08]" : "text-[34px] leading-[1.15]";
  if (!highlight || !title.includes(highlight)) {
    return <h1 className={`${cls} font-bold text-text-primary tracking-tight`}>{title}</h1>;
  }
  const [a, b] = title.split(highlight);
  return (
    <h1 className={`${cls} font-bold text-text-primary tracking-tight`}>
      {a}
      <span className="text-primary">{highlight}</span>
      {b}
    </h1>
  );
}

function Platforms({ keys, big }: { keys?: LogoKey[]; big?: boolean }) {
  if (!keys?.length) return null;
  return (
    <div className="flex items-center gap-2 flex-none">
      {keys.map((k) => {
        const L = LOGOS[k];
        return (
          <span
            key={k}
            className={`inline-flex items-center gap-2 whitespace-nowrap bg-white border border-border rounded-full shadow-sm ${big ? "px-4 py-2 text-[16px]" : "px-3 py-1.5 text-[13px]"} font-semibold text-text-primary`}
          >
            <L className={big ? "w-6 h-6" : "w-4 h-4"} />
            {PLATFORM_NAME[k]}
          </span>
        );
      })}
    </div>
  );
}

function Header({ spec }: { spec: Base }) {
  return (
    <div className="flex items-start justify-between gap-8 mb-8">
      <div className="max-w-[860px]">
        {spec.eyebrow && (
          <div className="text-[13px] tracking-[.12em] uppercase font-bold text-primary mb-3">{spec.eyebrow}</div>
        )}
        <Title title={spec.title} highlight={spec.highlight} />
      </div>
      <Platforms keys={spec.platforms} />
    </div>
  );
}

function Footer({ takeaway }: { takeaway?: string }) {
  return (
    <div className="mt-auto pt-6 flex items-end justify-between gap-8">
      {takeaway ? (
        <div className="flex-1 bg-primary/[.07] border border-primary/20 rounded-2xl px-6 py-4 text-[18px] font-semibold text-text-primary leading-snug">
          {takeaway}
        </div>
      ) : (
        <div />
      )}
      <Mark />
    </div>
  );
}

function Mark() {
  return (
    <div className="flex items-center gap-2 text-[14px] font-semibold text-text-secondary flex-none">
      <span className="w-2.5 h-2.5 rounded-full bg-primary" />
      thatmarketingguyy.com
    </div>
  );
}

export default function Visual({ spec }: { spec: VisualSpec }) {
  const w = spec.width ?? 1200;
  const h = spec.height ?? (spec.type === "banner" ? 630 : 675);

  return (
    <div
      id="visual"
      style={{ width: w, height: h }}
      className="relative overflow-hidden bg-white font-sans"
    >
      {/* soft brand wash */}
      <div className="absolute -right-40 -top-40 w-[560px] h-[560px] rounded-full bg-primary/[.06]" />
      <div className="absolute -left-24 -bottom-32 w-[380px] h-[380px] rounded-full bg-secondary/25" />
      <div className="relative h-full flex flex-col p-14">{body(spec)}</div>
    </div>
  );
}

function body(spec: VisualSpec) {
  switch (spec.type) {
    case "banner":
      return (
        <>
          <div className="flex-1 grid grid-cols-[1.25fr_0.75fr] gap-12 items-center">
            <div>
              {spec.eyebrow && (
                <div className="inline-block text-[14px] tracking-[.12em] uppercase font-bold text-text-primary bg-secondary px-3 py-1.5 rounded-md mb-6">
                  {spec.eyebrow}
                </div>
              )}
              <Title title={spec.title} highlight={spec.highlight} size="lg" />
              <div className="mt-8">
                <Platforms keys={spec.platforms} big />
              </div>
            </div>
            {spec.side && (
              <div className="bg-white border border-border rounded-[22px] shadow-card p-8">
                {spec.side.kind === "stat" ? (
                  <>
                    <div className="text-[13px] tracking-[.08em] uppercase font-bold text-text-muted">{spec.side.label}</div>
                    <div className="text-[76px] font-bold text-primary leading-none mt-3 tabular-nums">{spec.side.value}</div>
                    {spec.side.note && <div className="text-[15px] text-text-secondary mt-4 leading-snug">{spec.side.note}</div>}
                  </>
                ) : (
                  <ol className="flex flex-col gap-4">
                    {spec.side.items.map((it, i) => (
                      <li key={it} className="flex items-start gap-3">
                        <span className="w-8 h-8 rounded-lg bg-primary text-white text-[15px] font-bold flex items-center justify-center flex-none">
                          {i + 1}
                        </span>
                        <span className="text-[18px] font-semibold text-text-primary leading-snug pt-0.5">{it}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            )}
          </div>
          <div className="flex justify-end">
            <Mark />
          </div>
        </>
      );

    case "flow":
      return (
        <>
          <Header spec={spec} />
          <div className="flex-1 flex items-center">
          <div className="w-full flex items-stretch gap-3">
            {spec.steps.map((s, i) => {
              const leak = spec.leak === i;
              return (
                <div key={s.label} className="flex items-center gap-3 flex-1 min-w-0">
                  <div
                    className={`flex-1 min-w-0 rounded-2xl border p-5 h-full flex flex-col ${leak ? "bg-secondary/60 border-secondary" : "bg-white border-border shadow-sm"}`}
                  >
                    <div className="text-[12px] tracking-[.08em] uppercase font-bold text-text-muted">Step {i + 1}</div>
                    <div className="text-[21px] font-bold text-text-primary mt-1 leading-tight">{s.label}</div>
                    {s.value && <div className="text-[30px] font-bold text-primary mt-3 tabular-nums leading-none">{s.value}</div>}
                    {s.note && <div className="text-[16px] text-text-secondary mt-2.5 leading-snug">{s.note}</div>}
                  </div>
                  {i < spec.steps.length - 1 && <div className="text-[26px] font-bold text-primary flex-none">→</div>}
                </div>
              );
            })}
          </div>
          </div>
          <Footer takeaway={spec.takeaway} />
        </>
      );

    case "compare":
      return (
        <>
          <Header spec={spec} />
          <div className="grid grid-cols-2 gap-6">
            {[spec.left, spec.right].map((c) => (
              <div
                key={c.name}
                className={`rounded-2xl border-2 p-6 bg-white ${c.good ? "border-primary" : "border-border"}`}
              >
                <div className="text-[22px] font-bold text-text-primary mb-4">{c.name}</div>
                <div className="flex flex-col gap-2.5">
                  {c.rows.map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between border-b border-border pb-2.5">
                      <span className="text-[17px] text-text-secondary">{k}</span>
                      <span className="text-[19px] font-bold text-text-primary tabular-nums">{v}</span>
                    </div>
                  ))}
                </div>
                <div
                  className={`mt-4 text-[16px] font-semibold rounded-xl px-4 py-2.5 ${c.good ? "bg-primary text-white" : "bg-bg-light text-text-secondary"}`}
                >
                  {c.verdict}
                </div>
              </div>
            ))}
          </div>
          <Footer takeaway={spec.takeaway} />
        </>
      );

    case "map":
      return (
        <>
          <Header spec={spec} />
          <div className="rounded-2xl border border-border overflow-hidden bg-white">
            <div className="grid grid-cols-[0.8fr_1.1fr_1.1fr] bg-text-primary text-white text-[14px] tracking-[.06em] uppercase font-bold">
              {spec.columns.map((c) => (
                <div key={c} className="px-5 py-3">{c}</div>
              ))}
            </div>
            {spec.rows.map((r, i) => (
              <div key={r.name} className={`grid grid-cols-[0.8fr_1.1fr_1.1fr] ${i % 2 ? "bg-bg-light" : "bg-white"}`}>
                <div className="px-5 py-3.5 text-[17px] font-bold text-primary flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-primary text-white text-[13px] flex items-center justify-center flex-none">{i + 1}</span>
                  {r.name}
                </div>
                <div className="px-5 py-3.5 text-[16px] text-text-primary leading-snug">{r.cells[0]}</div>
                <div className="px-5 py-3.5 text-[16px] text-text-primary leading-snug font-semibold">{r.cells[1]}</div>
              </div>
            ))}
          </div>
          <Footer takeaway={spec.takeaway} />
        </>
      );

    case "checklist":
      return (
        <>
          <Header spec={spec} />
          <div className="grid grid-cols-2 gap-x-8 gap-y-3">
            {spec.items.map((it, i) => (
              <div key={it.title} className="flex items-start gap-3 bg-white border border-border rounded-xl px-4 py-3 shadow-sm">
                <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary text-[14px] font-bold flex items-center justify-center flex-none">
                  {i + 1}
                </span>
                <div>
                  <div className="text-[17px] font-bold text-text-primary leading-snug">{it.title}</div>
                  {it.detail && <div className="text-[14px] text-text-secondary leading-snug mt-0.5">{it.detail}</div>}
                </div>
              </div>
            ))}
          </div>
          <Footer takeaway={spec.takeaway} />
        </>
      );

    case "steps":
      return (
        <>
          <Header spec={spec} />
          <div className="flex-1 flex items-center">
          <div className="w-full grid gap-4" style={{ gridTemplateColumns: `repeat(${spec.steps.length}, minmax(0,1fr))` }}>
            {spec.steps.map((s, i) => (
              <div key={s.title} className="bg-white border border-border rounded-2xl p-6 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-primary text-white text-[18px] font-bold flex items-center justify-center mb-4">
                  {i + 1}
                </div>
                <div className="text-[21px] font-bold text-text-primary leading-tight">{s.title}</div>
                <div className="text-[17px] text-text-secondary mt-2.5 leading-snug">{s.detail}</div>
              </div>
            ))}
          </div>
          </div>
          <Footer takeaway={spec.takeaway} />
        </>
      );
  }
}
