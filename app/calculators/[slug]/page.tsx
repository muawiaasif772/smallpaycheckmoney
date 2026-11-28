import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BudgetCalculator,
  CreditCardCalculator,
  HourlyCalculator,
  SavingsGoalCalculator,
} from "@/components/calculators";
import { Breadcrumbs, FaqList, JsonLd, Note, faqSchema } from "@/components/ui";
import { CALCS, type CalcSlug } from "@/lib/calcs";
import { SITE } from "@/lib/site";

type Content = {
  metaTitle: string;
  intro: string;
  widget: React.ReactNode;
  how: { h: string; p: string[] }[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
};

const CONTENT: Record<CalcSlug, Content> = {
  "50-30-20-budget-calculator": {
    metaTitle: "50/30/20 Budget Calculator (Free, for Small Paychecks)",
    intro: "Type in your monthly take-home pay and see how much goes to needs, wants and savings under the 50/30/20 rule.",
    widget: <BudgetCalculator />,
    how: [
      { h: "How the 50/30/20 rule works", p: [
        "The rule splits your take-home pay into three buckets: 50% for needs (housing, utilities, groceries, transport, minimum debt payments), 30% for wants (eating out, hobbies, subscriptions) and 20% for savings and extra debt payments.",
        "It's popular because it's simple — three numbers instead of a 40-line spreadsheet.",
      ]},
      { h: "When your needs are more than 50%", p: [
        "On a small paycheck, rent often takes 35–45% on its own, so needs land at 60–75%. That doesn't mean you've failed. Shrink the wants bucket first and protect at least 10% for savings, even if it's only $100 a month.",
      ]},
    ],
    faqs: [
      { q: "Should I use gross or take-home pay?", a: "Use take-home pay — the amount that actually lands in your bank account after taxes and deductions." },
      { q: "Does debt go in needs or savings?", a: "Minimum payments are needs. Anything extra you pay to clear debt faster counts toward the 20% savings bucket." },
      { q: "Is 50/30/20 realistic on $2,000 a month?", a: "Usually not exactly. Many people on that income use something closer to 70/15/15. See our $2,000 budget example for a full breakdown." },
    ],
    related: [
      { href: "/budget/how-to-budget-3000-a-month/", label: "Example: $3,000 a month budget" },
      { href: "/budget/how-to-budget-2000-a-month/", label: "Example: $2,000 a month budget" },
    ],
  },
  "savings-goal-calculator": {
    metaTitle: "Savings Goal Calculator: How Long to Save $500, $1,000 or More",
    intro: "Enter a goal and how much you can save each month to see how long it will take — and the month you'll get there.",
    widget: <SavingsGoalCalculator />,
    how: [
      { h: "How it works", p: [
        "The calculator subtracts what you've already saved from your goal, then divides by your monthly amount and rounds up to whole months. It doesn't include interest, so the real result may be slightly faster if your savings account pays interest.",
      ]},
      { h: "Good first goals", p: [
        "A $500 starter emergency fund is reachable for most people in a few months. After that, try $1,000, then one month of essential bills. Small, finished goals build the habit faster than one huge goal you never reach.",
      ]},
    ],
    faqs: [
      { q: "How long does it take to save $1,000?", a: "At $100 a month it takes 10 months; at $50 a week (about $217 a month) it takes about 5 months." },
      { q: "Where should I keep savings?", a: "Keep emergency savings in a separate savings account that's easy to reach but not linked to your everyday debit card." },
    ],
    related: [
      { href: "/guides/emergency-fund-start-at-500/", label: "Why to start your emergency fund at $500" },
      { href: "/guides/the-5-dollar-a-day-math/", label: "The $5-a-day math" },
    ],
  },
  "credit-card-payoff-calculator": {
    metaTitle: "Credit Card Payoff Calculator: How Long Will It Take?",
    intro: "Enter your balance, interest rate and monthly payment to see how many months until you're debt-free and how much interest you'll pay.",
    widget: <CreditCardCalculator />,
    how: [
      { h: "How it works", p: [
        "Each month, interest is added at your APR divided by 12, then your payment is subtracted. The calculator repeats this until the balance reaches zero. It assumes you don't add new charges to the card.",
      ]},
      { h: "Why the minimum payment is a trap", p: [
        "Card minimums are designed to be small, so a big part of each payment goes to interest. Adding even $25–$50 a month above the minimum can cut years off the payoff time. Try changing the payment in the calculator to see the difference.",
      ]},
    ],
    faqs: [
      { q: "What if my payment is less than the interest?", a: "Then the balance never goes down. The calculator will warn you. You'll need to pay more, or look into a lower-rate option." },
      { q: "Should I pay off cards or save first?", a: "A common approach is to build a small emergency fund first ($500–$1,000), then put extra money toward the highest-interest debt." },
    ],
    related: [
      { href: "/guides/debt-snowball-vs-avalanche/", label: "Snowball vs avalanche" },
      { href: "/budget/how-to-budget-2500-a-month/", label: "Example: paying off a card on $2,500 a month" },
    ],
  },
  "hourly-to-monthly-calculator": {
    metaTitle: "Hourly to Monthly Pay Calculator (Take-Home Estimate)",
    intro: "Turn your hourly wage into yearly, monthly, weekly and per-paycheck amounts, with an estimate of take-home pay after tax.",
    widget: <HourlyCalculator />,
    how: [
      { h: "How it works", p: [
        "Yearly pay is your hourly rate × hours per week × 52 weeks. Monthly is yearly divided by 12, and biweekly paychecks are yearly divided by 26. Take-home is estimated by subtracting the tax and deductions percentage you enter.",
        "Taxes depend on your state, filing status and benefits, so the percentage is only an estimate. Your pay stub is the best source for your real number.",
      ]},
    ],
    faqs: [
      { q: "How much is $20 an hour per month?", a: "At 40 hours a week, $20 an hour is about $3,467 a month before tax, or roughly $2,800–$2,900 take-home if around 17–19% goes to tax and deductions." },
      { q: "How much is $15 an hour per month?", a: "At 40 hours a week, $15 an hour is $2,600 a month before tax, or about $2,100–$2,200 after typical deductions." },
    ],
    related: [
      { href: "/budget/how-to-budget-2500-a-month/", label: "Budget for about $17–18 an hour" },
      { href: "/budget/how-to-budget-3000-a-month/", label: "Budget for about $21–22 an hour" },
    ],
  },
};

export const dynamicParams = false;
export function generateStaticParams() {
  return CALCS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug as CalcSlug;
  const c = CONTENT[slug];
  if (!c) return {};
  return { title: c.metaTitle, description: c.intro, alternates: { canonical: `/calculators/${slug}/` } };
}

export default async function CalcPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug as CalcSlug;
  const meta = CALCS.find((c) => c.slug === slug);
  const c = CONTENT[slug];
  if (!meta || !c) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "WebApplication", name: meta.title,
        applicationCategory: "FinanceApplication", operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, url: `${SITE.url}/calculators/${slug}/`,
      }} />
      <JsonLd data={faqSchema(c.faqs)} />
      <Breadcrumbs items={[{ href: "/calculators/", label: "Calculators" }, { label: meta.title }]} />
      <h1 className="text-4xl font-extrabold text-brand-900">{meta.title}</h1>
      <p className="mb-8 mt-3 text-lg text-muted">{c.intro}</p>
      {c.widget}
      <div className="prose-money mt-10 max-w-3xl">
        {c.how.map((s) => (
          <section key={s.h}><h2>{s.h}</h2>{s.p.map((p) => <p key={p}>{p}</p>)}</section>
        ))}
      </div>
      <h2 className="mb-4 mt-10 text-2xl font-extrabold text-brand-900">Questions</h2>
      <FaqList faqs={c.faqs} />
      <h2 className="mb-3 mt-10 text-xl font-extrabold text-brand-900">Keep reading</h2>
      <ul className="space-y-2">
        {c.related.map((r) => <li key={r.href}><Link href={r.href} className="font-bold text-brand-600 underline underline-offset-4">{r.label}</Link></li>)}
      </ul>
      <Note>These calculators are for learning. Results are estimates, not guarantees, and not personal financial advice.</Note>
    </div>
  );
}
