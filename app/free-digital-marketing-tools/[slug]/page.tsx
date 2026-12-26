import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { EMBEDS, HUB, SITE, TOOLS, embedPath, getTool, toolPath } from "@/lib/tools";
import { ToolWidget } from "@/components/tools/calculators";
import { EmbedSnippet } from "@/components/tools/EmbedSnippet";
import { PlatformMarks, ToolCard, ToolsShell, faqLd, loadToolContent, toolAppLd } from "@/components/tools/ToolsLayout";

// Setting openGraph here replaces the root layout's, so the share image is repeated.
const OG_IMAGE = { url: "/images/og-card.png", width: 1200, height: 630 };

export const dynamicParams = false;
export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = getTool((await params).slug);
  if (!t) return {};
  return {
    title: { absolute: t.metaTitle },
    description: t.description,
    alternates: { canonical: toolPath(t.slug) },
    openGraph: { title: t.metaTitle, description: t.description, url: toolPath(t.slug), type: "website", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: t.metaTitle, description: t.description, images: [OG_IMAGE.url] },
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = getTool((await params).slug);
  if (!t) notFound();
  const c = loadToolContent(t.slug);
  const faq = faqLd(c.faq);
  const related = TOOLS.filter((x) => x.slug !== t.slug).slice(0, 3);
  const embed = EMBEDS[t.slug];
  const embedCode = embed
    ? `<iframe src="${SITE}${embedPath(t.slug)}" width="100%" height="${embed.height}" style="border:0" title="${embed.label[0].toUpperCase()}${embed.label.slice(1)}"></iframe>\n` +
      `<p>Free <a href="${SITE}${toolPath(t.slug)}">${embed.label}</a> by That Marketing Guy</p>`
    : null;

  return (
    <ToolsShell
      crumbs={[
        { name: "Free tools", path: HUB.path },
        { name: t.name, path: toolPath(t.slug) },
      ]}
      eyebrow={
        <span className="inline-flex items-center gap-2">
          <PlatformMarks platform={t.platform} /> Free marketing tool
        </span>
      }
      title={t.h1}
      intro={c.intro}
      ld={[toolAppLd(t), ...(faq ? [faq] : [])]}
    >
      <section className="py-8 md:py-12">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10">
          <ToolWidget slug={t.slug} />
        </div>
      </section>

      <section className="pb-10 md:pb-16">
        <div className="prose-post w-full max-w-[760px] mx-auto px-4 sm:px-6 lg:px-10" dangerouslySetInnerHTML={{ __html: c.html }} />
        {embedCode && (
          <div className="w-full max-w-[760px] mx-auto px-4 sm:px-6 lg:px-10 mt-10">
            <EmbedSnippet code={embedCode} />
          </div>
        )}
        <div className="w-full max-w-[760px] mx-auto px-4 sm:px-6 lg:px-10 mt-10">
          <p className="text-[14px] text-text-secondary leading-relaxed border-t border-border pt-6">
            If you&apos;d rather have someone look at the numbers behind your campaigns, I manage{" "}
            <Link href="/facebook-ads-expert" className="font-semibold text-primary hover:text-primary-dark">Meta ads</Link> and{" "}
            <Link href="/google-ads-expert" className="font-semibold text-primary hover:text-primary-dark">Google Ads</Link> for small businesses.
          </p>
        </div>
      </section>

      <section className="py-10 md:py-14 bg-bg-light">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 className="text-[clamp(20px,2.6vw,30px)] font-bold text-text-primary">More free marketing tools</h2>
            <Link href={HUB.path} className="text-[14px] font-semibold text-primary hover:text-primary-dark whitespace-nowrap">All tools →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((r) => (
              <ToolCard key={r.slug} t={r} />
            ))}
          </div>
        </div>
      </section>
    </ToolsShell>
  );
}
