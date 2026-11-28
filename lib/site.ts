export const SITE = {
  name: "Small Paycheck Money",
  shortName: "SPM",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://smallpaycheckmoney.vercel.app").replace(/\/$/, ""),
  email: "muawiaasif772@gmail.com",
  tagline: "Budgeting that works on a normal paycheck",
  description:
    "Free calculators and plain-English money guides for people on a small or average paycheck. Real numbers, small steps, no get-rich-quick hype.",
  updated: "2026-11-28",
};

export const NAV = [
  { href: "/budget/", label: "Budgets by Paycheck" },
  { href: "/calculators/", label: "Calculators" },
  { href: "/guides/", label: "Guides" },
  { href: "/about/", label: "About" },
];

export type Currency = "USD" | "GBP";

export const money = (n: number, digits = 0, currency: Currency = "USD") =>
  Number.isFinite(n)
    ? n.toLocaleString(currency === "GBP" ? "en-GB" : "en-US", {
        style: "currency",
        currency,
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      })
    : "—";
