import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BreadcrumbLd from "@/components/ui/BreadcrumbLd";
import Card from "@/components/ui/Card";
import Media from "@/components/ui/Media";
import { getAllPosts, type PostMeta } from "@/lib/blog";
import { CLUSTERS, postsIn } from "@/lib/clusters";

export const metadata: Metadata = {
  title: "Meta Ads, Google Ads & Local SEO Blog",
  description:
    "What actually works in Meta Ads, Google Ads and the Google Map Pack, from live ad accounts: costs, setups, fixes and playbooks for small businesses.",
  alternates: { canonical: "/blog" },
};

const fmt = (d: string) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

function PostCard({ p }: { p: PostMeta }) {
  return (
    <Link href={`/blog/${p.slug}`} className="group">
      <Card className="p-0 overflow-hidden hover:-translate-y-1 hover:border-primary/25 transition-all duration-[250ms]">
        <div className="flex flex-col md:flex-row">
        <Media
          src={p.image}
          alt={p.title}
          className="w-full md:w-[280px] h-[150px] md:h-auto md:self-stretch flex-none"
          sizes="(max-width: 768px) 100vw, 280px"
          zoomOnHover
        />
        <div className="p-6 md:p-7 flex-1">
        <div className="flex items-center gap-3 text-[12px] text-text-muted mb-2">
          <span>{fmt(p.date)}</span>
          <span aria-hidden="true">·</span>
          <span>{p.readMinutes} min read</span>
        </div>
        <h3 className="text-[19px] md:text-[22px] font-bold text-text-primary leading-snug group-hover:text-primary transition-colors duration-[250ms]">
          {p.title}
        </h3>
        <p className="text-[14px] md:text-[15px] text-text-secondary mt-2 leading-relaxed max-w-[720px]">
          {p.description}
        </p>
        <span className="inline-block text-[13px] font-semibold text-primary mt-4">
          Read the breakdown →
        </span>
        </div>
        </div>
      </Card>
    </Link>
  );
}

export default function BlogPage() {
  const posts = getAllPosts();
  const byDate = (a: PostMeta, b: PostMeta) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0);
  const grouped = new Set<string>();
  const groups = CLUSTERS.map((c) => {
    const list = postsIn(c.id, posts).sort(byDate);
    list.forEach((p) => grouped.add(p.slug));
    const live = new Set(posts.map((p) => p.slug));
    const hubs = c.hubs.filter((h) => !h.href.startsWith("/blog/") || live.has(h.href.slice(6)));
    return { id: c.id, name: c.name, blurb: c.blurb, hubs, posts: list };
  }).filter((g) => g.posts.length > 0);
  const rest = posts.filter((p) => !grouped.has(p.slug));
  if (rest.length) groups.push({ id: "more", name: "more posts", blurb: "", hubs: [], posts: rest });

  return (
    <>
      <Header />

      {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
      <section className="bg-bg-light py-10 md:py-16 lg:py-20">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10 animate-fadeInUp">
          <div className="text-[11px] tracking-[.06em] text-text-muted mb-4">
            <Link href="/" className="hover:text-primary transition-colors duration-[250ms]">Home</Link> / Blog
          </div>
          <span className="eyebrow block mb-5">Marketing, made clear</span>
          <h1 className="text-[clamp(28px,4.5vw,56px)] font-bold text-text-primary max-w-[760px] leading-[1.08]">
            Real tactics from real ad accounts.
          </h1>
          <p className="text-[17px] md:text-[18px] text-text-secondary mt-5 max-w-[620px] leading-[1.7]">
            What works in Meta Ads, Google Ads and the Map Pack, from the accounts
            I manage. New posts every week, grouped by topic.
          </p>
        </div>
      </section>

      {/* ══ POSTS ═════════════════════════════════════════════════════════════ */}
      <section className="py-10 md:py-16 lg:py-20">
        <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10">
          {/* Posts grouped by topic (lib/clusters.ts), newest first inside each
              group, so readers and Google see which pages belong together. */}
          <div className="flex flex-col gap-14">
            {groups.map((g) => (
              <div key={g.id} id={g.id} className="scroll-mt-24">
                <h2 className="text-[22px] md:text-[28px] font-bold text-text-primary leading-snug first-letter:uppercase">
                  {g.name}
                </h2>
                <p className="text-[15px] text-text-secondary mt-2 max-w-[720px]">{g.blurb}</p>
                {g.hubs.length > 0 && (
                  <p className="text-[14px] text-text-secondary mt-2">
                    Start here:{" "}
                    {g.hubs.map((h, i) => (
                      <span key={h.href}>
                        {i > 0 && " · "}
                        <Link href={h.href} className="font-semibold text-primary hover:text-primary-dark">
                          {h.label}
                        </Link>
                      </span>
                    ))}
                  </p>
                )}
                <div className="flex flex-col gap-4 mt-6 reveal">
                  {g.posts.map((p) => (
                    <PostCard key={p.slug} p={p} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <BreadcrumbLd trail={[{ name: "Blog", path: "/blog" }]} />
    </>
  );
}
