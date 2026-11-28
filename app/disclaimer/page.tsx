import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = { title: "Disclaimer", description: "Small Paycheck Money provides general education, not financial advice.", alternates: { canonical: "/disclaimer/" } };

export default function Disclaimer() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Disclaimer" }]} />
      <h1 className="text-4xl font-extrabold text-brand-900">Disclaimer</h1>
      <div className="prose-money mt-6">
        <p>The content on Small Paycheck Money is for general educational purposes only. It is not financial, tax, legal or investment advice, and it does not take your personal situation into account.</p>
        <p>Example budgets and calculator results use illustrative numbers and simplified math. Taxes, prices, interest rates and rules vary by location and change over time. Always check your own documents and current official sources.</p>
        <p>Before making decisions about debt, taxes, insurance or investments, consider speaking with a qualified professional.</p>
        <p>Some pages may in the future contain affiliate links or ads. If they do, we will say so clearly on the page, and it will never change the math in our examples or calculators.</p>
      </div>
    </div>
  );
}
