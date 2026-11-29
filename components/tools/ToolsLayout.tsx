import fs from "fs";
import path from "path";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BreadcrumbLd from "@/components/ui/BreadcrumbLd";
import { MetaLogo, GoogleAdsLogo, AnalyticsLogo, GBPLogo, WhatsAppLogo, InstagramLogo } from "@/components/ui/BrandLogos";
import { ArrowUpRight } from "lucide-react";
import { extractFaq, parseFrontmatter, renderMarkdown } from "@/lib/blog";
import { fillStats } from "@/lib/stats";
import { HUB, TOOLS, toolPath, type ToolMeta, type ToolPlatform } from "@/lib/tools";

const BASE = "https://www.thatmarketingguyy.com";

/** content/tools/<name>.md → intro (frontmatter) + html + FAQ items */
export function loadToolContent(name: string) {
  const file = path.join(process.cwd(), "content", "tools", `${name}.md`);
  const raw = fillStats(fs.readFileSync(file, "utf8"));
  const { meta, body } = parseFrontmatter(raw);
  return { intro: meta.intro ?? "", html: renderMarkdown(body), faq: extractFaq(body) };
}

export function PlatformMarks({ platform, size = "w-4 h-4" }: { platform: ToolPlatform; size?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      {(platform === "meta" || platform === "both") && <MetaLogo className={size} />}
      {(platform === "google-ads" || platform === "both") && <GoogleAdsLogo className={size} />}
      {platform === "analytics" && <AnalyticsLogo className={size} />}
      {platform === "gbp" && <GBPLogo className={size} />}
      {platform === "whatsapp" && <WhatsAppLogo className={size} />}
      {platform === "instagram" && <InstagramLogo className={size} />}
    </span>
  );
}

export function ToolCard({ t }: { t: ToolMeta }) {
  return (
    <Link
      href={toolPath(t.slug)}
      className="group flex flex-col bg-white border border-border rounded-card p-6 shadow-card hover:-translate-y-1 hover:border-primary/30 transition-all duration-[250ms]"
    >
      <div className="flex items-center justify-between mb-5">
        <span className="w-11 h-11 rounded-xl bg-white border border-border shadow-sm flex items-center justify-center">
          <PlatformMarks platform={t.platform} size="w-5 h-5" />
        </span>
        <ArrowUpRight className="w-5 h-5 text-text-muted group-hover:text-primary transition-colors duration-[250ms]" />
      </div>
      <span className="text-[11px] tracking-[.06em] uppercase font-semibold text-primary">{t.group}</span>
      <h3 className="text-[18px] font-bold text-text-primary mt-1 group-hover:text-primary transition-colors duration-[250ms]">{t.name}</h3>
      <p className="text-[14px] text-text-secondary leading-relaxed mt-2">{t.short}</p>
    </Link>
  );
}

export function ToolsShell({
  crumbs,
  eyebrow,
  title,
  intro,
  children,
  ld,
}: {
  crumbs: { name: string; path: string }[];
  eyebrow: React.ReactNode;
  title: string;
  intro: string;
  children: React.ReactNode;
  ld: object[];
}) {
  return (
    <>
      <Header />
      <main>
        <section className="bg-bg-light py-10 md:py-14">
          <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10">
            <div className="text-[11px] tracking-[.06em] text-text-muted mb-4">
              <Link href="/" className="hover:text-primary">Home</Link>
              {crumbs.map((c, i) => (
                <span key={c.path}>
                  {" / "}
                  {i < crumbs.length - 1 ? <Link href={c.path} className="hover:text-primary">{c.name}</Link> : c.name}
                </span>
              ))}
            </div>
            <div className="eyebrow mb-4">{eyebrow}</div>
            <h1 className="text-[clamp(28px,4.2vw,50px)] font-bold text-text-primary max-w-[900px] leading-[1.1]">{title}</h1>
            <p className="text-[16px] md:text-[18px] text-text-secondary mt-4 max-w-[720px] leading-[1.7]">{intro}</p>
          </div>
        </section>
        {children}
      </main>
      <Footer />
      <BreadcrumbLd trail={crumbs} />
      {ld.map((o, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />
      ))}
    </>
  );
}

export function faqLd(items: { q: string; a: string }[]) {
  if (!items.length) return null;
  const strip = (s: string) => s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1").replace(/\*\*/g, "");
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: strip(i.a) } })),
  };
}

export function toolAppLd(t: ToolMeta) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: t.name,
    url: `${BASE}${toolPath(t.slug)}`,
    description: t.description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (runs in the browser)",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    creator: { "@type": "Person", name: "Aditya Khandelwal", url: BASE },
  };
}

export function hubListLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: HUB.name,
    itemListElement: TOOLS.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: `${BASE}${toolPath(t.slug)}` })),
  };
}
