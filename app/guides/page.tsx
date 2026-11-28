import type { Metadata } from "next";
import { Breadcrumbs, Card } from "@/components/ui";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Plain-English Money Guides",
  description: "Short, practical guides on saving, budgeting and paying off debt on a normal paycheck.",
  alternates: { canonical: "/guides/" },
};

export default function Guides() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Guides" }]} />
      <h1 className="text-4xl font-extrabold text-brand-900">Money guides</h1>
      <p className="mt-3 text-lg text-muted">Short reads, real numbers, and one action at the end of each.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {GUIDES.map((g) => <Card key={g.slug} href={`/guides/${g.slug}/`} title={g.title} text={g.description} tag={`${g.tag} · ${g.minutes} min read`} />)}
      </div>
    </div>
  );
}
