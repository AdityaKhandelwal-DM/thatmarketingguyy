import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { EMBEDS, SITE, getTool, toolPath } from "@/lib/tools";
import { ToolWidget } from "@/components/tools/calculators";

/*
 * Iframe version of a free tool, for other sites to embed (/embed/<slug>).
 * Only the calculator plus a followed credit link back to the tool page: no
 * header, footer or WhatsApp button (LeadPopup skips /embed). Noindex with a
 * canonical to the tool page so it never competes with it; kept out of the
 * sitemap; next.config sends frame-ancestors * for /embed/* only.
 */

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(EMBEDS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTool(slug);
  if (!t || !EMBEDS[slug]) return {};
  return {
    title: { absolute: `${t.name} | That Marketing Guy` },
    description: t.description,
    alternates: { canonical: `${SITE}${toolPath(slug)}` },
    robots: { index: false, follow: true },
  };
}

export default async function EmbedPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTool(slug);
  const e = EMBEDS[slug];
  if (!t || !e) notFound();

  return (
    <main className="p-3 sm:p-4">
      <ToolWidget slug={slug} />
      <p className="text-[13px] text-text-secondary text-center mt-4">
        Free{" "}
        <a href={`${SITE}${toolPath(slug)}`} target="_blank" rel="noopener" className="font-semibold text-primary hover:text-primary-dark">
          {e.label}
        </a>{" "}
        by That Marketing Guy
      </p>
    </main>
  );
}
