import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = { title: "About", description: "Who runs Small Paycheck Money and how we create our budgets and calculators.", alternates: { canonical: "/about/" } };

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Breadcrumbs items={[{ label: "About" }]} />
      <h1 className="text-4xl font-extrabold text-brand-900">About Small Paycheck Money</h1>
      <div className="prose-money mt-6">
        <p>Most money advice is written for people with big salaries. This site is for everyone else — people on $2,000, $3,000 or $4,000 a month who want a plan that actually fits their paycheck.</p>
        <h2>Who builds this site</h2>
        <p>Hi, I&apos;m Muawia Asif, a frontend developer with several years of experience building web and mobile apps. I build and test every calculator on this site myself, and I write the budgets so that the math is easy to check.</p>
        <p>I started Small Paycheck Money because most budgeting advice skips the hard part: making the numbers work when the paycheck is small. Every page here starts from a real paycheck size and shows where each dollar or pound goes.</p>
        <h2>How we create content</h2>
        <ul>
          <li>Every example budget adds up — we check the math in code, not by eye.</li>
          <li>Examples use illustrative, clearly labeled numbers. We don&apos;t invent statistics.</li>
          <li>We use AI tools to help draft, and every page is reviewed and edited by a person before it goes live.</li>
          <li>We update pages when rules, rates or prices change, and show the date on each page.</li>
        </ul>
        <h2>What we are not</h2>
        <p>We are not financial advisors, and nothing here is personal financial advice. For decisions about your own taxes, debts or investments, talk to a qualified professional.</p>
        <h2>Contact</h2>
        <p>Spotted a mistake or have a question? Email <strong>muawiaasif772@gmail.com</strong>.</p>
      </div>
    </div>
  );
}
