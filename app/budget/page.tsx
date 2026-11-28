import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui";
import { type BudgetPage, ukBudgets, usBudgets } from "@/lib/budgets";
import { money } from "@/lib/site";

export const metadata: Metadata = {
  title: "Budgets by Paycheck: Real Example Budgets (US & UK)",
  description: "Realistic example budgets for common paychecks — $2,000 to $4,000 a month, $15 and $20 an hour, UK minimum wage, £25k and £30k — with every line item.",
  alternates: { canonical: "/budget/" },
};

function List({ items }: { items: BudgetPage[] }) {
  return (
    <div className="mt-4 space-y-4">
      {items.map((b) => (
        <Link key={b.slug} href={`/budget/${b.slug}/`}
          className="flex items-center gap-5 rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition hover:shadow-md">
          <span className="min-w-28 text-xl font-extrabold text-brand-700">
            {b.label ?? money(b.amount, 0, b.currency ?? "USD")}
          </span>
          <span>
            <span className="block font-bold text-ink">{b.title}</span>
            <span className="text-sm text-muted">{b.description}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

export default function BudgetIndex() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Budgets by Paycheck" }]} />
      <h1 className="text-4xl font-extrabold text-brand-900">Budgets by paycheck</h1>
      <p className="mt-3 text-lg text-muted">
        Each page shows a real example month for one paycheck size — every bill, every dollar or pound — plus a calculator to try your own numbers.
      </p>
      <h2 className="mt-10 text-2xl font-extrabold text-brand-900">🇺🇸 United States</h2>
      <List items={usBudgets()} />
      <h2 className="mt-12 text-2xl font-extrabold text-brand-900">🇬🇧 United Kingdom</h2>
      <List items={ukBudgets()} />
    </div>
  );
}
