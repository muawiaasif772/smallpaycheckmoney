export const CALCS = [
  {
    slug: "50-30-20-budget-calculator",
    title: "50/30/20 Budget Calculator",
    short: "Split your take-home pay into needs, wants and savings in seconds.",
    tag: "Budget",
  },
  {
    slug: "savings-goal-calculator",
    title: "Savings Goal Calculator",
    short: "See exactly how many months until you hit $500, $1,000 or any goal.",
    tag: "Save",
  },
  {
    slug: "credit-card-payoff-calculator",
    title: "Credit Card Payoff Calculator",
    short: "Find out how long your card will take to pay off — and what it costs in interest.",
    tag: "Debt",
  },
  {
    slug: "hourly-to-monthly-calculator",
    title: "Hourly to Monthly Pay Calculator",
    short: "Turn your hourly wage into monthly, weekly and per-paycheck take-home.",
    tag: "Income",
  },
  {
    slug: "uk-take-home-pay-calculator",
    title: "UK Take-Home Pay Calculator 2026/27",
    short: "Your salary after Income Tax, National Insurance and pension — per month and per week.",
    tag: "UK",
  },
  {
    slug: "rent-affordability-calculator",
    title: "How Much Rent Can I Afford?",
    short: "A comfortable rent, a stretch limit and a debt-aware maximum from your take-home pay.",
    tag: "Housing",
  },
] as const;

export type CalcSlug = (typeof CALCS)[number]["slug"];
