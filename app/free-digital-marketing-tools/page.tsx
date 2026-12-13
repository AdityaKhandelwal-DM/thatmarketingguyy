import type { Metadata } from "next";
import { HUB, TOOLS } from "@/lib/tools";
import { MetaLogo, GoogleAdsLogo } from "@/components/ui/BrandLogos";
import { ToolCard, ToolsShell, faqLd, hubListLd, loadToolContent } from "@/components/tools/ToolsLayout";

// Setting openGraph here replaces the root layout's, so the share image is repeated.
const OG_IMAGE = { url: "/images/og-card.png", width: 1200, height: 630 };

export const metadata: Metadata = {
  title: { absolute: HUB.metaTitle },
  description: HUB.description,
  alternates: { canonical: HUB.path },
  openGraph: { title: HUB.metaTitle, description: HUB.description, url: HUB.path, type: "website", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: HUB.metaTitle, description: HUB.description, images: [OG_IMAGE.url] },
};

const GROUPS = ["Profit & ROAS", "Ad metrics", "Google Ads & tracking", "Social & local"] as const;

export default function ToolsHub() {
  const c = loadToolContent("index");
  const faq = faqLd(c.faq);
  return (
    <ToolsShell
      crumbs={[{ name: "Free tools", path: HUB.path }]}
      eyebrow={
        <span className="inline-flex items-center gap-2">
          <MetaLogo className="w-4 h-4" /> <GoogleAdsLogo className="w-4 h-4" /> Calculators for Meta and Google Ads
        </span>
      }
      title="Free Digital Marketing Tools and Ad Calculators"
      intro={c.intro}
      ld={[hubListLd(), ...(faq ? [faq] : [])]}
    >
      <section className="py-10 md:py-14">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10 flex flex-col gap-10">
          {GROUPS.map((g) => {
            const list = TOOLS.filter((t) => t.group === g);
            if (!list.length) return null;
            return (
              <div key={g}>
                <h2 className="text-[18px] md:text-[20px] font-bold text-text-primary mb-4 pb-3 border-b border-border">{g}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {list.map((t) => (
                    <ToolCard key={t.slug} t={t} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="pb-12 md:pb-20">
        <div className="prose-post w-full max-w-[760px] mx-auto px-4 sm:px-6 lg:px-10" dangerouslySetInnerHTML={{ __html: c.html }} />
      </section>
    </ToolsShell>
  );
}
