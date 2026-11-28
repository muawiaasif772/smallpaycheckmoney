import type { Metadata } from "next";
import { Breadcrumbs, Card } from "@/components/ui";
import { CALCS } from "@/lib/calcs";

export const metadata: Metadata = {
  title: "Free Money Calculators for Everyday Budgets",
  description: "Free budget, savings, credit card payoff and hourly pay calculators. No sign-up, nothing saved.",
  alternates: { canonical: "/calculators/" },
};

export default function Calcs() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Calculators" }]} />
      <h1 className="text-4xl font-extrabold text-brand-900">Free money calculators</h1>
      <p className="mt-3 text-lg text-muted">Never trust vague advice — see your own numbers. Everything runs in your browser; nothing is saved or sent.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {CALCS.map((c) => <Card key={c.slug} href={`/calculators/${c.slug}/`} title={c.title} text={c.short} tag={c.tag} />)}
      </div>
    </div>
  );
}
