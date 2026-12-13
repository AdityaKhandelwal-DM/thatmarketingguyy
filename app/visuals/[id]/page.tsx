import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Visual, { type VisualSpec } from "@/components/visuals/Visual";
import { fillStats } from "@/lib/stats";

/*
 * Internal render target for scripts/make-visuals.mjs. It only exists when
 * the generator starts the dev server with VISUALS=1; on the live site every
 * request is a 404.
 */
export const dynamic = "force-dynamic";
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function VisualPage({ params }: { params: Promise<{ id: string }> }) {
  if (process.env.VISUALS !== "1") notFound();
  const { id } = await params;
  if (!/^[a-z0-9-]+$/.test(id)) notFound();
  const file = path.join(process.cwd(), "content", "visuals", `${id}.json`);
  if (!fs.existsSync(file)) notFound();
  const spec = JSON.parse(fillStats(fs.readFileSync(file, "utf8"))) as VisualSpec;
  return (
    <main id="visual-root" style={{ margin: 0, padding: 0 }}>
      <Visual spec={spec} />
    </main>
  );
}
