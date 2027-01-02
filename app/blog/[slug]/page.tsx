import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import Media from "@/components/ui/Media";
import BreadcrumbLd from "@/components/ui/BreadcrumbLd";
import { getAllPosts, getPost } from "@/lib/blog";
import { stats } from "@/lib/stats";
import { relatedFor } from "@/lib/clusters";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    // metaTitle is written to fit Google's ~60 characters on its own, so it
    // skips the "| thatmarketingguy" suffix.
    title: post.metaTitle ? { absolute: post.metaTitle } : post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.metaTitle ?? post.title,
      description: post.description,
      type: "article",
      images: [{ url: `/images/${post.image}.webp`, width: 1200, height: 630 }],
    },
  };
}

const fmt = (d: string) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = relatedFor(post.slug, getAllPosts());

  // Posts about Google topics point to the Google Ads page; everything else to Meta.
  const isGoogle = /google/i.test(`${post.keyword ?? ""} ${post.title}`);
  const service = isGoogle
    ? { href: "/google-ads-expert", label: "Hire a Google Ads expert" }
    : { href: "/facebook-ads-expert", label: "Hire a Facebook ads expert" };

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    image: `https://www.thatmarketingguyy.com/images/${post.image}.webp`,
    mainEntityOfPage: `https://www.thatmarketingguyy.com/blog/${post.slug}`,
    author: {
      "@type": "Person",
      "@id": "https://www.thatmarketingguyy.com/#person",
      name: "Aditya Khandelwal",
      url: "https://www.thatmarketingguyy.com/about",
    },
    publisher: { "@id": "https://www.thatmarketingguyy.com/#organization" },
  };

  const faqLd = post.faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <>
      <Header />

      <article>
        <section className="bg-bg-light py-10 md:py-16">
          <div className="w-full max-w-[820px] mx-auto px-4 sm:px-6 lg:px-10 animate-fadeInUp">
            <div className="text-[11px] tracking-[.06em] text-text-muted mb-4">
              <Link href="/" className="hover:text-primary transition-colors duration-[250ms]">Home</Link>
              {" / "}
              <Link href="/blog" className="hover:text-primary transition-colors duration-[250ms]">Blog</Link>
            </div>
            <h1 className="text-[clamp(26px,3.8vw,44px)] font-bold text-text-primary leading-[1.12]">
              {post.title}
            </h1>
            <div className="flex items-center gap-3 text-[13px] text-text-secondary mt-5">
              <span className="font-semibold text-text-primary">Aditya Khandelwal</span>
              <span aria-hidden="true">·</span>
              <span>{fmt(post.date)}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readMinutes} min read</span>
            </div>
          </div>
        </section>

        <section className="py-9 md:py-14">
          <div className="w-full max-w-[820px] mx-auto px-4 sm:px-6 lg:px-10 mb-10">
            <Media
              src={post.image}
              alt={post.title}
              className="aspect-[21/9] rounded-card shadow-card"
              sizes="(max-width: 820px) 100vw, 820px"
              priority
            />
          </div>
          <div
            className="prose-post w-full max-w-[760px] mx-auto px-4 sm:px-6 lg:px-10"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
          {/* "More on this topic": the group's hub, the next posts in the group
              and the same guide for the other platform (lib/clusters.ts). */}
          {related && (related.hubs.length > 0 || related.posts.length > 0) && (
            <nav
              aria-label={`More on ${related.cluster.name}`}
              className="w-full max-w-[760px] mx-auto px-4 sm:px-6 lg:px-10 mt-12"
            >
              <div className="border border-border rounded-card p-6">
                <h2 className="text-[18px] font-bold text-text-primary">More on {related.cluster.name}</h2>
                {related.hubs.length > 0 && (
                  <p className="text-[14px] text-text-secondary mt-2">
                    Start here:{" "}
                    {related.hubs.map((h, i) => (
                      <span key={h.href}>
                        {i > 0 && " · "}
                        <Link href={h.href} className="font-semibold text-primary hover:text-primary-dark">
                          {h.label}
                        </Link>
                      </span>
                    ))}
                  </p>
                )}
                {related.posts.length > 0 && (
                  <ul className="mt-3 space-y-2 text-[15px]">
                    {related.posts.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/blog/${p.slug}`} className="text-primary hover:text-primary-dark">
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                {(related.pair || related.tools.length > 0) && (
                  <p className="text-[14px] text-text-secondary mt-4">
                    {related.pair && (
                      <>
                        Same business, other platform:{" "}
                        <Link href={`/blog/${related.pair.slug}`} className="font-semibold text-primary hover:text-primary-dark">
                          {related.pair.title}
                        </Link>
                      </>
                    )}
                    {related.pair && related.tools.length > 0 && <br />}
                    {related.tools.length > 0 && (
                      <>
                        Free calculators:{" "}
                        {related.tools.map((t, i) => (
                          <span key={t.href}>
                            {i > 0 && " · "}
                            <Link href={t.href} className="font-semibold text-primary hover:text-primary-dark">
                              {t.label}
                            </Link>
                          </span>
                        ))}
                      </>
                    )}
                  </p>
                )}
              </div>
            </nav>
          )}
          {/* Author box: who wrote this and why they're worth listening to (E-E-A-T). */}
          <div className="w-full max-w-[760px] mx-auto px-4 sm:px-6 lg:px-10 mt-12">
            <div className="flex flex-col sm:flex-row gap-5 items-start bg-bg-light border border-border rounded-card p-6">
              <Media
                src="aditya-square"
                alt="Aditya Khandelwal, performance marketing expert"
                className="w-16 h-16 rounded-full flex-none"
                sizes="64px"
              />
              <div>
                <div className="text-[12px] tracking-[.06em] uppercase font-semibold text-text-muted">Written by</div>
                <div className="text-[17px] font-bold text-text-primary mt-0.5">Aditya Khandelwal</div>
                <p className="text-[14px] text-text-secondary leading-relaxed mt-2">
                  Performance marketing expert running Meta Ads and Google Ads for clinics, restaurants, resorts,
                  D2C brands and local businesses since 2021, across {stats.accounts} ad accounts and {stats.spend} (~{stats.spendUsd}) of
                  spend. Founder of Indian Blocks Print, his own D2C brand.
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-[13px] font-semibold">
                  <Link href="/about" className="text-primary hover:text-primary-dark">About Aditya</Link>
                  <Link href="/results" className="text-primary hover:text-primary-dark">Results</Link>
                  <a href="https://www.linkedin.com/in/aditya-khandelwal-performance-marketer/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-dark">LinkedIn</a>
                </div>
              </div>
            </div>
          </div>
          {/* Guides and case studies are written to help first, so they end with
              one quiet line instead of the contact box. Other posts keep the box:
              /contact plus the service page that matches the post's platform. */}
          <div className="w-full max-w-[760px] mx-auto px-4 sm:px-6 lg:px-10 mt-12">
            {post.type !== "post" ? (
              <p className="text-[14px] text-text-secondary leading-relaxed border-t border-border pt-6">
                If you&apos;d rather have someone run this for you, I manage{" "}
                {isGoogle ? "Google Ads" : "Meta ads"} for small businesses.{" "}
                <Link href={service.href} className="font-semibold text-primary hover:text-primary-dark">
                  See how I work
                </Link>
                .
              </p>
            ) : (
            <div className="bg-bg-light border border-border rounded-card p-6 md:p-8">
              <h2 className="text-[20px] md:text-[24px] font-bold text-text-primary leading-snug">
                Want me to look at your ads?
              </h2>
              <p className="text-[15px] text-text-secondary mt-2 leading-relaxed">
                Tell me your business, your market and what isn&apos;t working. I reply personally, usually on
                WhatsApp or email. I work with small businesses in the US, UK, UAE, Australia and Singapore.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mt-5">
                <Button href="/contact">Contact me about your ads</Button>
                <Button href={service.href} variant="secondary">{service.label}</Button>
              </div>
            </div>
            )}
            <div className="mt-6">
              <Link href="/blog" className="text-[14px] font-semibold text-primary hover:text-primary-dark">
                ← More breakdowns
              </Link>
            </div>
          </div>
        </section>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}

      <BreadcrumbLd
        trail={[
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <Footer />
    </>
  );
}
