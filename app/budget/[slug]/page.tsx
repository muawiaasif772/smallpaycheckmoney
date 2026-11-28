import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BudgetCalculator } from "@/components/calculators";
import { Breadcrumbs, FaqList, JsonLd, Note, articleSchema, faqSchema } from "@/components/ui";
import { BUDGETS, getBudget } from "@/lib/budgets";
import { SITE, money as fmt } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return BUDGETS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = getBudget((await params).slug);
  if (!b) return {};
  return { title: b.title, description: b.description, alternates: { canonical: `/budget/${b.slug}/` } };
}

const GROUP = {
  need: { label: "Need", cls: "bg-brand-100 text-brand-900" },
  want: { label: "Want", cls: "bg-sun/25 text-ink" },
  save: { label: "Save", cls: "bg-brand-900 text-white" },
};

export default async function BudgetPage({ params }: { params: Promise<{ slug: string }> }) {
  const b = getBudget((await params).slug);
  if (!b) notFound();
  const money = (n: number) => fmt(n, 0, b.currency ?? "USD");
  const chip = (x: typeof b) => x.label ?? `${fmt(x.amount, 0, x.currency ?? "USD")} a month`;

  const total = (g: string) => b.lines.filter((l) => l.group === g).reduce((s, l) => s + l.amount, 0);
  const needs = total("need"), wants = total("want"), save = total("save");
  const left = b.amount - needs - wants - save;
  const pct = (n: number) => `${((n / b.amount) * 100).toFixed(0)}%`;
  const others = BUDGETS.filter((x) => x.slug !== b.slug && (x.region ?? "US") === (b.region ?? "US"));

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <JsonLd data={articleSchema({ title: b.title, description: b.description, path: `/budget/${b.slug}/` })} />
      <JsonLd data={faqSchema(b.faqs)} />
      <Breadcrumbs items={[{ href: "/budget/", label: "Budgets by Paycheck" }, { label: chip(b) }]} />

      <h1 className="text-4xl font-extrabold leading-tight text-brand-900">{b.title}</h1>
      <p className="mt-3 text-sm text-muted">Updated {new Date(SITE.updated).toLocaleDateString("en-US", { month: "long", year: "numeric" })} · {SITE.name}</p>

      {/* Quick answer box */}
      <div className="mt-6 rounded-2xl border border-brand-200 bg-white p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-600">Quick answer</p>
        <p className="mt-2 leading-relaxed">
          On {money(b.amount)} a month ({b.hourly}), a realistic plan is about <strong>{pct(needs)} needs</strong>,{" "}
          <strong>{pct(wants)} wants</strong> and <strong>{pct(save)} savings</strong>, keeping {money(left)} as a buffer.
          The example below shows every line.
        </p>
      </div>

      <div className="prose-money mt-8">
        {b.intro.map((p) => <p key={p}>{p}</p>)}
      </div>

      {/* Budget table */}
      <h2 className="mt-10 text-2xl font-extrabold text-brand-900">Example month: {b.person.name}</h2>
      <p className="mt-2 text-muted">{b.person.name} {b.person.situation}. Illustrative example — your costs will differ.</p>

      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[["Needs", needs], ["Wants", wants], ["Savings", save], ["Buffer", left]].map(([l, v]) => (
          <div key={l as string} className="rounded-xl bg-white p-4 text-center shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">{l}</p>
            <p className="text-xl font-extrabold">{money(v as number)}</p>
            <p className="text-xs text-muted">{pct(v as number)}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-brand-50 text-xs uppercase tracking-wider text-muted">
            <tr><th className="p-3">Category</th><th className="p-3">Type</th><th className="p-3 text-right">Monthly</th></tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {b.lines.map((l) => (
              <tr key={l.cat}>
                <td className="p-3">
                  <span className="font-semibold">{l.cat}</span>
                  {l.note && <span className="block text-xs text-muted">{l.note}</span>}
                </td>
                <td className="p-3"><span className={`rounded-full px-2 py-0.5 text-xs font-bold ${GROUP[l.group].cls}`}>{GROUP[l.group].label}</span></td>
                <td className="p-3 text-right font-bold">{money(l.amount)}</td>
              </tr>
            ))}
            <tr className="bg-brand-50/60">
              <td className="p-3 font-bold" colSpan={2}>Left over (buffer)</td>
              <td className="p-3 text-right font-extrabold text-brand-700">{money(left)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="prose-money mt-4">
        {b.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p.map((p) => <p key={p}>{p}</p>)}
          </section>
        ))}
        <h2>Tips for this paycheck</h2>
        <ul>{b.tips.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>

      <h2 className="mb-4 mt-10 text-2xl font-extrabold text-brand-900">Try it with your own pay</h2>
      <BudgetCalculator initial={b.amount} currency={b.currency ?? "USD"} />

      <h2 className="mb-4 mt-10 text-2xl font-extrabold text-brand-900">Common questions</h2>
      <FaqList faqs={b.faqs} />

      <Note>
        <strong>General education, not financial advice.</strong> Example budgets use illustrative numbers. Taxes, rent and
        prices vary by location — check your own payslip and bills. See our <Link className="underline" href="/disclaimer/">disclaimer</Link>.
      </Note>

      <h2 className="mb-3 mt-10 text-xl font-extrabold text-brand-900">Other paychecks</h2>
      <div className="flex flex-wrap gap-2">
        {others.map((o) => (
          <Link key={o.slug} href={`/budget/${o.slug}/`} className="rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-bold text-brand-700 hover:border-brand-500">
            {chip(o)}
          </Link>
        ))}
      </div>
    </article>
  );
}
