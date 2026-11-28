import Link from "next/link";
import { BudgetCalculator } from "@/components/calculators";
import { Card } from "@/components/ui";
import { ukBudgets, usBudgets } from "@/lib/budgets";
import { CALCS } from "@/lib/calcs";
import { GUIDES } from "@/lib/guides";
import { money } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-100 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-sun/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-brand-700 shadow-sm">
              Free tools · No sign-up · No hype
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-brand-900 md:text-5xl">
              Make a small paycheck <span className="text-brand-500">go further.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              Real budgets for real paychecks — $2,000 a month, $15 an hour, UK minimum wage, £30k. Plug in your numbers, see the plan, and
              take one small step today.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/budget/" className="rounded-full bg-brand-600 px-6 py-3 font-bold text-white shadow-sm hover:bg-brand-700">
                Find my paycheck budget
              </Link>
              <Link href="/calculators/" className="rounded-full border border-brand-200 bg-white px-6 py-3 font-bold text-brand-700 hover:border-brand-500">
                Free calculators
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-xl">
            <p className="text-sm font-bold uppercase tracking-wider text-muted">Example: $3,000 a month</p>
            <div className="mt-4 space-y-3">
              {[
                ["Needs", 1500, "bg-brand-500", "50%"],
                ["Wants", 900, "bg-sun", "30%"],
                ["Savings & debt", 600, "bg-brand-900", "20%"],
              ].map(([l, v, c, w]) => (
                <div key={l as string}>
                  <div className="mb-1 flex justify-between text-sm font-semibold">
                    <span>{l}</span>
                    <span>{money(v as number)}</span>
                  </div>
                  <div className="h-3 rounded-full bg-brand-50">
                    <div className={`h-3 rounded-full ${c}`} style={{ width: w as string }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 rounded-xl bg-brand-50 p-3 text-sm text-brand-900">
              💡 Saving just <strong>$25 a week</strong> = <strong>$1,300 a year</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Budgets by paycheck */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-brand-900">Budgets by paycheck</h2>
            <p className="mt-2 text-muted">Pick the number closest to your monthly take-home pay.</p>
          </div>
          <Link href="/budget/" className="hidden font-bold text-brand-600 md:block">See all →</Link>
        </div>
        {[["🇺🇸 US", usBudgets()], ["🇬🇧 UK", ukBudgets()]].map(([label, list]) => (
          <div key={label as string} className="mt-6">
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-muted">{label as string}</p>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
              {(list as ReturnType<typeof usBudgets>).map((b) => (
                <Link
                  key={b.slug}
                  href={`/budget/${b.slug}/`}
                  className="rounded-2xl border border-black/5 bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
                >
                  <p className="text-lg font-extrabold text-brand-700">{b.label ?? money(b.amount, 0, b.currency ?? "USD")}</p>
                  <p className="text-xs text-muted">{b.label ? "budget" : "a month"}</p>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Calculator */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-3xl font-extrabold text-brand-900">Try it with your own pay</h2>
        <p className="mb-6 mt-2 text-muted">Nothing is saved or sent anywhere — the math happens in your browser.</p>
        <BudgetCalculator />
      </section>

      {/* Calculators */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-3xl font-extrabold text-brand-900">Free money calculators</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {CALCS.map((c) => (
            <Card key={c.slug} href={`/calculators/${c.slug}/`} title={c.title} text={c.short} tag={c.tag} />
          ))}
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-3xl bg-brand-900 p-8 text-white md:p-12">
          <h2 className="text-3xl font-extrabold">New here? Start with 3 steps</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ["See where it goes", "For 7 days, write down everything you spend. No shame, no fixing yet."],
              ["Build a $500 safety net", "Before anything fancy, save $500 in a separate account."],
              ["Grow slowly", "Once debt is shrinking, put small amounts away every month. Boring wins."],
            ].map(([t, d], i) => (
              <div key={t}>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-sun font-extrabold text-brand-900">{i + 1}</span>
                <p className="mt-3 text-lg font-bold">{t}</p>
                <p className="mt-1 text-brand-100/80">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-3xl font-extrabold text-brand-900">Plain-English guides</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {GUIDES.map((g) => (
            <Card key={g.slug} href={`/guides/${g.slug}/`} title={g.title} text={g.description} tag={`${g.tag} · ${g.minutes} min`} />
          ))}
        </div>
      </section>
    </>
  );
}
