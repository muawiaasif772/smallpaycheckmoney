import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, JsonLd, Note, articleSchema } from "@/components/ui";
import { GUIDES, getGuide } from "@/lib/guides";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return { title: g.title, description: g.description, alternates: { canonical: `/guides/${g.slug}/` } };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <JsonLd data={articleSchema({ title: g.title, description: g.description, path: `/guides/${g.slug}/` })} />
      <Breadcrumbs items={[{ href: "/guides/", label: "Guides" }, { label: g.title }]} />
      <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">{g.tag} · {g.minutes} min read</span>
      <h1 className="mt-4 text-4xl font-extrabold leading-tight text-brand-900">{g.title}</h1>
      <p className="mt-3 text-sm text-muted">Updated {new Date(SITE.updated).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
      <div className="prose-money mt-8">
        <p className="text-lg">{g.intro}</p>
        {g.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p.map((p) => <p key={p}>{p}</p>)}
            {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          </section>
        ))}
      </div>
      <div className="mt-8 rounded-2xl bg-brand-900 p-6 text-white">
        <p className="text-xs font-bold uppercase tracking-wider text-sun">Your one action today</p>
        <p className="mt-2 text-lg leading-relaxed">{g.action}</p>
      </div>
      <h2 className="mb-3 mt-10 text-xl font-extrabold text-brand-900">Keep going</h2>
      <ul className="space-y-2">
        {g.related.map((r) => <li key={r.href}><Link href={r.href} className="font-bold text-brand-600 underline underline-offset-4">{r.label}</Link></li>)}
      </ul>
      <Note>General money education in plain English — not personal financial advice. For decisions about your own debts, taxes or investments, talk to a qualified professional.</Note>
    </article>
  );
}
