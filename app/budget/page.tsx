import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui";
import { BUDGETS } from "@/lib/budgets";
import { money } from "@/lib/site";

export const metadata: Metadata = {
  title: "Budgets by Paycheck: $2,000 to $4,000 a Month",
  description: "Realistic example budgets for every common paycheck, from $2,000 to $4,000 a month, with line items and calculators.",
  alternates: { canonical: "/budget/" },
};

export default function BudgetIndex() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Budgets by Paycheck" }]} />
      <h1 className="text-4xl font-extrabold text-brand-900">Budgets by paycheck</h1>
      <p className="mt-3 text-lg text-muted">
        Each page shows a real example month for one paycheck size — every bill, every dollar — plus a calculator to try your own numbers.
      </p>
      <div className="mt-8 space-y-4">
        {BUDGETS.map((b) => (
          <Link key={b.slug} href={`/budget/${b.slug}/`}
            className="flex items-center gap-5 rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition hover:shadow-md">
            <span className="min-w-28 text-2xl font-extrabold text-brand-700">{money(b.amount)}</span>
            <span>
              <span className="block font-bold text-ink">{b.title}</span>
              <span className="text-sm text-muted">{b.description}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
