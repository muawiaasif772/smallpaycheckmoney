export type BudgetLine = { cat: string; amount: number; group: "need" | "want" | "save"; note: string };

import type { Currency } from "@/lib/site";

export type BudgetPage = {
  slug: string;
  amount: number;
  /** Defaults to USD / US */
  currency?: Currency;
  region?: "US" | "UK";
  /** Short label for chips, e.g. "$15 an hour" */
  label?: string;
  title: string;
  description: string;
  hourly: string;
  person: { name: string; situation: string };
  lines: BudgetLine[];
  intro: string[];
  sections: { h: string; p: string[] }[];
  tips: string[];
  faqs: { q: string; a: string }[];
};

export const BUDGETS: BudgetPage[] = [
  {
    slug: "how-to-budget-2000-a-month",
    amount: 2000,
    title: "How to Budget $2,000 a Month (Realistic Example)",
    description:
      "A realistic $2,000-a-month budget with real line items, a shared-housing plan, and how to still save $100 a month on a tight paycheck.",
    hourly: "about $14–15/hour full-time before tax",
    person: {
      name: "Dani",
      situation: "works full-time in retail, shares a 2-bedroom apartment with a roommate, and takes the bus",
    },
    lines: [
      { cat: "Rent (share of 2-bed)", amount: 750, group: "need", note: "Half of a $1,500 apartment" },
      { cat: "Utilities & internet (share)", amount: 90, group: "need", note: "Split with roommate" },
      { cat: "Phone (prepaid plan)", amount: 30, group: "need", note: "Prepaid plans are often half the price" },
      { cat: "Groceries", amount: 300, group: "need", note: "About $70 a week, mostly cooking at home" },
      { cat: "Bus pass", amount: 70, group: "need", note: "No car payment or insurance" },
      { cat: "Minimum debt payment", amount: 60, group: "need", note: "One store card" },
      { cat: "Personal & household", amount: 70, group: "need", note: "Toiletries, cleaning, laundry" },
      { cat: "Eating out & fun", amount: 120, group: "want", note: "Two cheap meals out + one outing" },
      { cat: "Streaming (one service)", amount: 12, group: "want", note: "Rotate services instead of stacking them" },
      { cat: "Clothes & extras", amount: 50, group: "want", note: "Saved up, not bought on impulse" },
      { cat: "Emergency fund", amount: 100, group: "save", note: "Automatic transfer on payday" },
      { cat: "Irregular costs buffer", amount: 60, group: "save", note: "Birthdays, doctor co-pays, shoes" },
    ],
    intro: [
      "Living on $2,000 a month is tight in most of the US, but it is workable when your two biggest costs — housing and transport — stay small. On this budget there is no room for a $500 car payment or a solo apartment in an expensive city, and that's okay. The goal is a plan that covers every bill, leaves a little for fun, and still builds a cushion.",
      "Below is a full example month, line by line. Change the numbers to match your life — the shape of the plan is what matters.",
    ],
    sections: [
      {
        h: "Why the 50/30/20 rule doesn't fit $2,000",
        p: [
          "The classic rule says 50% for needs. That's $1,000 — and in most places rent alone is close to that. So on a $2,000 paycheck a more honest split is roughly 70% needs, 10–15% wants, and 10–15% savings. In Dani's example, needs come to $1,370 (68.5%), wants to $182 (9%) and savings to $160 (8%), with $288 left as breathing room for months that go wrong.",
          "A small savings rate is still a real savings rate. $100 a month is $1,200 a year — enough to cover the surprise bill that would otherwise go on a credit card.",
        ],
      },
      {
        h: "The two decisions that make $2,000 work",
        p: [
          "First, housing. Sharing an apartment is the single biggest lever on this income. Going from a $1,200 studio to a $750 share frees up $450 a month — more than every 'skip the latte' tip combined.",
          "Second, transport. A car costs far more than the payment: insurance, gas, repairs and parking. If you can use a bus pass, bike or walk, this budget gets a lot calmer. If you need a car, keep it older, paid off and simple.",
        ],
      },
      {
        h: "What to do with the leftover $288",
        p: [
          "Don't spend it by default. Leave it in checking for the first two months to see if your real spending matches the plan. If it does, move half to your emergency fund and use the other half for the debt with the highest interest.",
        ],
      },
    ],
    tips: [
      "Pay yourself first: set the $100 savings transfer for payday, not the end of the month.",
      "Use a prepaid phone plan — it's one of the easiest $30–$50 monthly savings.",
      "Keep one streaming service at a time and rotate monthly.",
      "Build a 'sinking fund' for irregular costs so they don't wreck one month.",
    ],
    faqs: [
      { q: "Can you live on $2,000 a month?", a: "Yes, for one person in a lower-cost area or with shared housing. It is much harder alone in a high-rent city. Keeping rent near 35–40% of your pay and avoiding a car payment are the two biggest factors." },
      { q: "How much should I save on $2,000 a month?", a: "Start with $50–$100 a month. The first goal is a $500 emergency fund, then $1,000. A small amount saved automatically beats a big amount you never start." },
      { q: "What hourly wage is $2,000 a month?", a: "Roughly $14–15 an hour at 40 hours a week before tax gives around $2,000 a month take-home in many states, depending on taxes and deductions. Use the hourly calculator for your own numbers." },
    ],
  },
  {
    slug: "how-to-budget-2500-a-month",
    amount: 2500,
    title: "How to Budget $2,500 a Month (Line-by-Line Example)",
    description:
      "A $2,500-a-month budget example with a used car, a small apartment, and a plan to pay off a credit card while building savings.",
    hourly: "about $17–18/hour full-time before tax",
    person: {
      name: "Marcus",
      situation: "is a warehouse associate who rents a small 1-bedroom in a mid-size city and drives a paid-off used car",
    },
    lines: [
      { cat: "Rent (small 1-bed)", amount: 980, group: "need", note: "Older building, outside downtown" },
      { cat: "Utilities & internet", amount: 140, group: "need", note: "Electric, water, basic internet" },
      { cat: "Phone", amount: 35, group: "need", note: "Budget carrier" },
      { cat: "Groceries", amount: 320, group: "need", note: "Meal prep on Sundays" },
      { cat: "Car insurance", amount: 110, group: "need", note: "Car is paid off — no payment" },
      { cat: "Gas", amount: 120, group: "need", note: "Commute ~15 miles each way" },
      { cat: "Credit card minimum", amount: 75, group: "need", note: "$2,400 balance" },
      { cat: "Personal & household", amount: 60, group: "need", note: "" },
      { cat: "Eating out & fun", amount: 150, group: "want", note: "Friday food with friends" },
      { cat: "Subscriptions", amount: 25, group: "want", note: "Music + one streaming service" },
      { cat: "Hobbies", amount: 40, group: "want", note: "Gym or gaming" },
      { cat: "Extra credit card payment", amount: 150, group: "save", note: "On top of the minimum" },
      { cat: "Emergency fund", amount: 100, group: "save", note: "Until it reaches $1,000" },
      { cat: "Car repair fund", amount: 50, group: "save", note: "Older cars need this" },
    ],
    intro: [
      "$2,500 a month gives you a little more room than $2,000 — enough to rent alone in many mid-size cities or keep a modest car. The catch is that a credit card balance can quietly eat that extra room through interest.",
      "Here's a full month for someone with a small apartment, a paid-off car and a $2,400 credit card balance — and how they get out of debt without stopping their savings.",
    ],
    sections: [
      {
        h: "The split for $2,500",
        p: [
          "In Marcus's month, needs are $1,840 (74%), wants $215 (9%) and savings plus extra debt payments $300 (12%), leaving $145 unassigned. Needs are high because he rents alone — that's the trade-off for privacy. The fix isn't guilt about coffee; it's making sure the savings and debt lines are paid first.",
        ],
      },
      {
        h: "Paying off the card while saving",
        p: [
          "Paying only the $75 minimum on $2,400 at a typical card rate can take years. Adding $150 extra — $225 a month total — clears it in about a year and saves a lot in interest. You can test your own numbers in the credit card payoff calculator.",
          "Marcus still saves $100 a month while he pays the card. That matters: without a small cushion, the next car repair goes right back on the card and the cycle restarts.",
        ],
      },
      {
        h: "Owning a used car on this budget",
        p: [
          "A paid-off car is cheap to own, but not free. Insurance and gas here are $230 a month, and a $50 repair fund means a $600 brake job is annoying, not a crisis. If you're shopping for a car on $2,500 a month, aim to keep the payment, insurance and gas together under about 15% of your pay.",
        ],
      },
    ],
    tips: [
      "Put any raise or overtime straight onto the credit card until it's gone.",
      "Once the card is paid off, move that $225 into savings — you're already used to living without it.",
      "Shop car insurance every year; loyalty rarely gets the best price.",
      "Meal prep twice a week to keep groceries near $80 a week.",
    ],
    faqs: [
      { q: "Is $2,500 a month enough to live alone?", a: "In many mid-size and smaller US cities, yes, if rent stays around $1,000 or less. In expensive metros it usually means roommates." },
      { q: "Should I save or pay off debt first on $2,500 a month?", a: "Do both in small amounts: build a starter emergency fund of $500–$1,000 while paying extra on high-interest debt. Then put most of your extra money toward the debt." },
      { q: "What salary is $2,500 a month take-home?", a: "Roughly $35,000–$38,000 a year before tax, depending on your state and deductions. Check your pay stub for the exact take-home figure." },
    ],
  },
  {
    slug: "how-to-budget-3000-a-month",
    amount: 3000,
    title: "How to Budget $3,000 a Month (Full Example + Calculator)",
    description:
      "A complete $3,000-a-month budget with every line item, a 50/30/20 calculator, and how to save $350+ a month on an average paycheck.",
    hourly: "about $21–22/hour full-time before tax",
    person: {
      name: "Leo",
      situation: "is an office administrator who rents a 1-bedroom, drives a car with a small loan, and wants to stop living paycheck to paycheck",
    },
    lines: [
      { cat: "Rent", amount: 1100, group: "need", note: "1-bedroom, mid-size city" },
      { cat: "Utilities & internet", amount: 150, group: "need", note: "" },
      { cat: "Phone", amount: 40, group: "need", note: "" },
      { cat: "Groceries", amount: 350, group: "need", note: "About $80 a week" },
      { cat: "Car payment", amount: 220, group: "need", note: "Small loan on a used car" },
      { cat: "Car insurance & gas", amount: 200, group: "need", note: "" },
      { cat: "Health costs", amount: 60, group: "need", note: "Co-pays and prescriptions" },
      { cat: "Personal & household", amount: 60, group: "need", note: "" },
      { cat: "Eating out & coffee", amount: 160, group: "want", note: "Was $380 before tracking" },
      { cat: "Subscriptions", amount: 30, group: "want", note: "Cut from $74" },
      { cat: "Fun & hobbies", amount: 90, group: "want", note: "" },
      { cat: "Clothes", amount: 40, group: "want", note: "" },
      { cat: "Emergency fund", amount: 250, group: "save", note: "Auto-transfer on payday" },
      { cat: "Retirement (IRA)", amount: 100, group: "save", note: "Starts small, grows with raises" },
      { cat: "Irregular costs", amount: 75, group: "save", note: "Gifts, car registration, holidays" },
    ],
    intro: [
      "$3,000 a month is close to what many full-time workers in the US take home. It's not a lot, but it's enough to cover the basics, enjoy some life and save every month — if the money has a plan before it arrives.",
      "Leo used to earn $3,000 and still run out before payday. When he tracked one month, he found $220 in food delivery and $44 in subscriptions he'd forgotten. Here's the plan he moved to.",
    ],
    sections: [
      {
        h: "How $3,000 splits up",
        p: [
          "Using the 50/30/20 rule, $3,000 becomes $1,500 for needs, $900 for wants and $600 for savings and debt. Most people on this income can't hit 50% for needs once rent passes $1,000, so Leo's real split is $2,180 for needs (73%), $320 for wants (11%) and $425 for savings (14%), with $75 left over.",
          "That's fine. The rule is a starting point, not a test you pass or fail. What matters is that savings is a fixed line, not 'whatever is left'.",
        ],
      },
      {
        h: "Where the extra $264 came from",
        p: [
          "Leo didn't get a raise. He cut food delivery from about $380 to $160 a month by keeping one takeout night a week, and dropped two unused subscriptions. That $264 became his emergency fund transfer.",
          "The lesson: on an average paycheck, savings usually come from two or three big leaks, not from cutting everything you enjoy.",
        ],
      },
      {
        h: "What Leo's savings add up to",
        p: [
          "$250 a month in the emergency fund reaches $1,000 in four months and $3,000 — about one month of his expenses — within a year. The $100 a month for retirement looks small, but starting at 25 instead of 35 gives that money ten extra years to grow.",
        ],
      },
    ],
    tips: [
      "Track every dollar for 7 days before changing anything — most people find their leak in week one.",
      "Set savings transfers for the day after payday.",
      "Keep one 'fun money' line so the budget doesn't feel like punishment.",
      "When the car loan ends, keep paying that $220 — into savings.",
    ],
    faqs: [
      { q: "Is $3,000 a month a good income?", a: "For one person in a low or mid-cost area it's livable with room to save. For a family or in an expensive city it's tight. Location and housing cost decide most of it." },
      { q: "How much rent can I afford on $3,000 a month?", a: "A common guideline is about 30% of take-home, which is $900. On this income many people pay $1,000–$1,200 and make up for it with lower transport and food costs." },
      { q: "How much should I save from $3,000 a month?", a: "Aim for 10–20% — $300 to $600. If that's not possible yet, start at $100 and raise it every time a bill ends or your pay goes up." },
      { q: "What hourly pay is $3,000 a month?", a: "$3,000 a month take-home usually means around $21–22 an hour before tax at 40 hours a week, depending on your state and deductions." },
    ],
  },
  {
    slug: "how-to-budget-3500-a-month",
    amount: 3500,
    title: "How to Budget $3,500 a Month (Single Parent Example)",
    description:
      "A $3,500-a-month budget example for a single parent with one child, including childcare, a sinking fund, and a realistic savings target.",
    hourly: "about $25/hour full-time before tax",
    person: {
      name: "Maya",
      situation: "is a single mom with one school-age child who works as a medical receptionist and rents a 2-bedroom",
    },
    lines: [
      { cat: "Rent (2-bedroom)", amount: 1350, group: "need", note: "" },
      { cat: "Utilities & internet", amount: 170, group: "need", note: "" },
      { cat: "Phone", amount: 45, group: "need", note: "" },
      { cat: "Groceries (2 people)", amount: 480, group: "need", note: "Bulk buys + store brand" },
      { cat: "After-school care", amount: 300, group: "need", note: "" },
      { cat: "Car insurance & gas", amount: 210, group: "need", note: "Older car, paid off" },
      { cat: "Child costs", amount: 80, group: "need", note: "School supplies, clothes, activities" },
      { cat: "Personal & household", amount: 70, group: "need", note: "" },
      { cat: "Family fun", amount: 100, group: "want", note: "Park days, movie night at home" },
      { cat: "Eating out", amount: 80, group: "want", note: "" },
      { cat: "Subscriptions", amount: 20, group: "want", note: "" },
      { cat: "Emergency fund", amount: 250, group: "save", note: "" },
      { cat: "Kid's sinking fund", amount: 75, group: "save", note: "Birthdays, school trips, summer camp" },
      { cat: "Car repair fund", amount: 60, group: "save", note: "" },
    ],
    intro: [
      "$3,500 a month goes a long way for one person, but it gets tighter fast with a child. Housing needs an extra bedroom, groceries double and childcare becomes a real bill.",
      "This example follows a single parent with one child. The key idea is planning for the costs that aren't monthly — school trips, birthdays, summer — so they never become emergencies.",
    ],
    sections: [
      {
        h: "The real split for a parent on $3,500",
        p: [
          "In Maya's month, needs are $2,705 (77%), wants $200 (6%) and savings $385 (11%), with $210 left as a buffer. With a child, a high needs share is normal; the plan works because every non-monthly cost has its own small fund.",
        ],
      },
      {
        h: "Sinking funds: the parent's secret weapon",
        p: [
          "A sinking fund is money you set aside each month for a cost you know is coming. $75 a month becomes $900 a year for birthdays, school trips and camp. Without it, those costs land on a credit card at the worst time.",
          "Name each fund clearly — 'Summer 2027', 'Car repairs' — and keep them in a separate savings account so they don't blend into spending money.",
        ],
      },
      {
        h: "Check what help you qualify for",
        p: [
          "Depending on your state and income, you may qualify for tax credits for working parents, childcare help or school meal programs. These rules change, so check official government sites for your state each year — it can add real money to this budget.",
        ],
      },
    ],
    tips: [
      "Cook in batches on weekends — it saves both money and weeknight stress.",
      "Buy kids' clothes one size ahead during end-of-season sales.",
      "Use free family activities: libraries, parks, community events.",
      "Raise the emergency fund to one month of expenses before investing.",
    ],
    faqs: [
      { q: "Can a single parent live on $3,500 a month?", a: "Often yes, in a low or mid-cost area, especially if childcare costs are moderate. High childcare or rent can make it very tight, so check which family support programs you qualify for." },
      { q: "How much should a single parent save?", a: "Start with a $1,000 emergency fund, then build toward one to three months of essential bills. Small sinking funds for kid costs are just as important." },
      { q: "What salary is $3,500 a month after tax?", a: "Roughly $48,000–$52,000 a year before tax, depending on your state, filing status and deductions." },
    ],
  },
  {
    slug: "how-to-budget-4000-a-month",
    amount: 4000,
    title: "How to Budget $4,000 a Month (and Actually Build Wealth)",
    description:
      "A $4,000-a-month budget example with a 20% savings rate, retirement investing, and how to avoid lifestyle creep after a raise.",
    hourly: "about $28–30/hour full-time before tax",
    person: {
      name: "Oscar",
      situation: "just got a raise to $4,000 a month take-home as an IT support specialist and wants to make it count",
    },
    lines: [
      { cat: "Rent", amount: 1300, group: "need", note: "Kept the same apartment after the raise" },
      { cat: "Utilities & internet", amount: 160, group: "need", note: "" },
      { cat: "Phone", amount: 45, group: "need", note: "" },
      { cat: "Groceries", amount: 400, group: "need", note: "" },
      { cat: "Car payment", amount: 280, group: "need", note: "" },
      { cat: "Car insurance & gas", amount: 210, group: "need", note: "" },
      { cat: "Health & personal", amount: 120, group: "need", note: "" },
      { cat: "Eating out", amount: 250, group: "want", note: "" },
      { cat: "Travel fund", amount: 150, group: "want", note: "One trip a year, paid in cash" },
      { cat: "Fun & hobbies", amount: 200, group: "want", note: "" },
      { cat: "Subscriptions", amount: 35, group: "want", note: "" },
      { cat: "Retirement investing", amount: 400, group: "save", note: "Increased by half the raise" },
      { cat: "Emergency fund", amount: 250, group: "save", note: "Target: 3 months of expenses" },
      { cat: "Irregular costs", amount: 100, group: "save", note: "" },
    ],
    intro: [
      "At $4,000 a month the 50/30/20 rule finally starts to fit. That's the point where your choices matter most — a raise can turn into real savings, or quietly disappear into a nicer car and more takeout.",
      "This example follows someone who just moved up from $3,200 to $4,000 a month and used the 'half the raise' rule to grow savings without feeling deprived.",
    ],
    sections: [
      {
        h: "The 50/30/20 split for $4,000",
        p: [
          "By the classic rule, $4,000 gives $2,000 for needs, $1,200 for wants and $800 for savings. Oscar's plan is close: needs $2,515 (63%), wants $635 (16%) and savings $750 (19%), with $100 spare.",
        ],
      },
      {
        h: "The half-the-raise rule",
        p: [
          "When Oscar's pay went up by $800 a month, he sent $400 to savings and investing and let himself enjoy the other $400. He kept the same apartment. That one decision is why his savings rate jumped from about 8% to almost 20% while he still felt the raise.",
          "Lifestyle creep usually happens through fixed costs — a bigger rent, a newer car payment. Those are hard to undo. Fun spending is easy to adjust later.",
        ],
      },
      {
        h: "Where to put the savings",
        p: [
          "A common order is: emergency fund of about three months of expenses, any employer retirement match, high-interest debt, then more retirement investing. The exact accounts and limits depend on your country and situation, so check current rules or ask a qualified professional before choosing.",
        ],
      },
    ],
    tips: [
      "Use 'half the raise' every time your pay goes up.",
      "Keep fixed costs (rent, car) the same for at least a year after a raise.",
      "Pay for travel from a monthly fund, never a credit card.",
      "Automate investing so it happens before you see the money.",
    ],
    faqs: [
      { q: "Is $4,000 a month a good salary?", a: "For one person it's a comfortable income in most of the US outside the most expensive cities, with room to save 15–20%." },
      { q: "How much should I invest from $4,000 a month?", a: "Many people aim for 10–15% for retirement once they have an emergency fund and no high-interest debt. That's $400–$600 a month on this income." },
      { q: "What hourly wage is $4,000 a month after tax?", a: "Roughly $28–30 an hour full-time before tax, depending on your state and deductions." },
    ],
  },
  {
    slug: "how-to-budget-15-an-hour",
    amount: 2150,
    label: "$15 an hour",
    title: "How to Budget on $15 an Hour (Full-Time Example)",
    description:
      "What $15 an hour really pays per month after tax, plus a full example budget that covers rent, food and a $75-a-month savings habit.",
    hourly: "about $15/hour, 40 hours a week, after an estimated 17% for tax and deductions",
    person: {
      name: "Ana",
      situation: "works full-time as a cashier at $15 an hour, rents a room in a shared house and drives a 12-year-old car",
    },
    lines: [
      { cat: "Room in shared house", amount: 720, group: "need", note: "Utilities included" },
      { cat: "Phone (prepaid)", amount: 25, group: "need", note: "" },
      { cat: "Groceries", amount: 300, group: "need", note: "Cooks big batches with housemates" },
      { cat: "Car insurance", amount: 105, group: "need", note: "Liability only on an older car" },
      { cat: "Gas", amount: 110, group: "need", note: "" },
      { cat: "Minimum debt payment", amount: 50, group: "need", note: "Small credit card balance" },
      { cat: "Personal & household", amount: 60, group: "need", note: "" },
      { cat: "Eating out & fun", amount: 100, group: "want", note: "" },
      { cat: "Streaming", amount: 10, group: "want", note: "One service" },
      { cat: "Clothes & extras", amount: 40, group: "want", note: "" },
      { cat: "Emergency fund", amount: 75, group: "save", note: "Auto-transfer every payday" },
      { cat: "Car repair fund", amount: 60, group: "save", note: "Old car = expect repairs" },
    ],
    intro: [
      "At $15 an hour and 40 hours a week, you earn $31,200 a year before tax — about $2,600 a month. After federal tax, Social Security, Medicare and any state tax, many people take home roughly $2,100–$2,250. This example uses $2,150.",
      "That's enough to live on in many parts of the US, but only if housing stays cheap. Here's a month that works, with every line shown.",
    ],
    sections: [
      {
        h: "The math: $15 an hour per month",
        p: [
          "$15 × 40 hours × 52 weeks = $31,200 a year, or $2,600 a month before tax. Paid every two weeks, that's $1,200 per paycheck before tax and roughly $990 after. If you work fewer hours, use the hourly to monthly calculator to get your own number.",
          "Because two months a year have three biweekly paydays, some people budget on two paychecks a month and treat the extra checks as a bonus for savings.",
        ],
      },
      {
        h: "Why renting a room changes everything",
        p: [
          "On $2,150 a month, a $1,200 studio would take more than half your pay. Ana pays $720 for a room with utilities included, which keeps housing at about a third of her take-home. That single choice is what leaves room for savings.",
        ],
      },
      {
        h: "Small savings, real protection",
        p: [
          "In Ana's month, needs are $1,370 (64%), wants $150 (7%) and savings $135 (6%), with $495 left over. She leaves the leftover in checking until she's sure the plan holds, then moves most of it into her emergency fund. Saving $75 automatically plus some of the leftover reaches $1,000 in well under a year.",
        ],
      },
    ],
    tips: [
      "Ask about overtime or a second short shift — at $15 an hour, 5 extra hours a week is about $300 a month before tax.",
      "Use the three-paycheck months to jump-start savings.",
      "Keep an older car running instead of taking a car payment.",
      "Check if your employer offers a retirement match — it's free money even on small contributions.",
    ],
    faqs: [
      { q: "How much is $15 an hour a month after taxes?", a: "Full-time, it's $2,600 a month before tax. After typical deductions most people take home about $2,100–$2,250, depending on their state and benefits." },
      { q: "Can you live on $15 an hour?", a: "One person can in many lower-cost areas, especially with shared housing. It's very hard alone in high-rent cities or with dependents." },
      { q: "How much rent can I afford on $15 an hour?", a: "Using the 30% guideline on about $2,150 take-home, around $650. Many people pay up to $800 by sharing utilities and keeping transport costs low." },
    ],
  },
  {
    slug: "how-to-budget-20-an-hour",
    amount: 2850,
    label: "$20 an hour",
    title: "How to Budget on $20 an Hour (Monthly Breakdown)",
    description:
      "$20 an hour is $41,600 a year. See the monthly take-home, a realistic budget with a 1-bedroom apartment, and how to save $300 a month.",
    hourly: "about $20/hour, 40 hours a week, after an estimated 18% for tax and deductions",
    person: {
      name: "Jordan",
      situation: "is a medical assistant earning $20 an hour, renting a 1-bedroom alone and paying off a small car loan",
    },
    lines: [
      { cat: "Rent (1-bedroom)", amount: 1050, group: "need", note: "" },
      { cat: "Utilities & internet", amount: 140, group: "need", note: "" },
      { cat: "Phone", amount: 35, group: "need", note: "" },
      { cat: "Groceries", amount: 340, group: "need", note: "" },
      { cat: "Car payment", amount: 210, group: "need", note: "" },
      { cat: "Car insurance & gas", amount: 210, group: "need", note: "" },
      { cat: "Personal & household", amount: 70, group: "need", note: "" },
      { cat: "Eating out & fun", amount: 180, group: "want", note: "" },
      { cat: "Subscriptions", amount: 25, group: "want", note: "" },
      { cat: "Hobbies & clothes", amount: 80, group: "want", note: "" },
      { cat: "Emergency fund", amount: 200, group: "save", note: "" },
      { cat: "Retirement", amount: 100, group: "save", note: "Enough to get the employer match" },
      { cat: "Irregular costs", amount: 60, group: "save", note: "" },
    ],
    intro: [
      "$20 an hour full-time is $41,600 a year, or about $3,467 a month before tax. After typical deductions, take-home often lands around $2,800–$2,900. This example uses $2,850.",
      "This is the point where living alone becomes realistic in many cities — as long as the car and rent don't both get expensive at the same time.",
    ],
    sections: [
      {
        h: "$20 an hour: yearly, monthly, weekly",
        p: [
          "Before tax: $41,600 a year, $3,467 a month, $800 a week, or $1,600 per biweekly paycheck. After an estimated 18% for tax and deductions: about $34,100 a year, $2,850 a month and $656 a week.",
        ],
      },
      {
        h: "Jordan's split",
        p: [
          "Needs come to $2,055 (72%), wants $285 (10%) and savings $360 (13%), leaving $150 as a buffer. Rent at 37% of take-home is the biggest pressure point; the car payment ending in two years is the plan's built-in raise.",
        ],
      },
      {
        h: "Get the match first",
        p: [
          "If your employer matches retirement contributions, contributing enough to get the full match is usually the best return available. Jordan puts in $100 a month, which unlocks the match, before adding more to anything else.",
        ],
      },
    ],
    tips: [
      "When the car loan ends, send that $210 straight to savings.",
      "Ask HR exactly how the retirement match works — many people leave it unclaimed.",
      "Keep rent under about $1,100 on this income if you live alone.",
      "Budget on two paychecks a month; save the extra ones.",
    ],
    faqs: [
      { q: "How much is $20 an hour a year?", a: "$41,600 a year before tax at 40 hours a week, 52 weeks a year." },
      { q: "How much is $20 an hour per month after taxes?", a: "About $3,467 a month before tax, and roughly $2,800–$2,900 after typical deductions, depending on your state and benefits." },
      { q: "Is $20 an hour good pay?", a: "It's a livable wage for one person in much of the US, with room to save 10–15%. In high-cost cities it usually means roommates or a long commute." },
    ],
  },
  {
    slug: "budget-on-uk-minimum-wage",
    amount: 1780,
    currency: "GBP",
    region: "UK",
    label: "UK minimum wage",
    title: "How to Budget on UK Minimum Wage (2026/27)",
    description:
      "The National Living Wage is £12.71 an hour from April 2026. See the monthly take-home after tax and NI, and a realistic budget that still saves.",
    hourly: "£12.71/hour for 37.5 hours a week after Income Tax and National Insurance, before any pension",
    person: {
      name: "Ellie",
      situation: "works 37.5 hours a week on the National Living Wage in a care home, rents a room in a shared house and gets the bus",
    },
    lines: [
      { cat: "Room in shared house", amount: 620, group: "need", note: "Bills included except council tax" },
      { cat: "Council tax (share)", amount: 45, group: "need", note: "Ask about the single person discount if you live alone" },
      { cat: "Mobile (SIM-only)", amount: 10, group: "need", note: "" },
      { cat: "Food shopping", amount: 220, group: "need", note: "About £50 a week, own-brand" },
      { cat: "Bus pass", amount: 75, group: "need", note: "" },
      { cat: "Personal & household", amount: 50, group: "need", note: "" },
      { cat: "Minimum debt payment", amount: 40, group: "need", note: "Credit card" },
      { cat: "Eating out & going out", amount: 90, group: "want", note: "" },
      { cat: "Streaming", amount: 11, group: "want", note: "One service" },
      { cat: "Clothes & extras", amount: 40, group: "want", note: "" },
      { cat: "Emergency savings", amount: 100, group: "save", note: "Easy-access savings account" },
      { cat: "Christmas & birthdays pot", amount: 40, group: "save", note: "" },
    ],
    intro: [
      "From 1 April 2026, the National Living Wage for workers aged 21 and over is £12.71 an hour. Full-time at 37.5 hours a week, that's about £24,785 a year before tax.",
      "After Income Tax and National Insurance, that works out at roughly £1,780 a month — less if you pay into a workplace pension. Here's a full month on that take-home, line by line.",
    ],
    sections: [
      {
        h: "Minimum wage take-home: the 2026/27 numbers",
        p: [
          "£12.71 × 37.5 hours × 52 weeks ≈ £24,785 a year. The first £12,570 is your Personal Allowance. On the rest you pay about £2,443 Income Tax (20%) and about £977 National Insurance (8%), leaving around £21,364 a year, or £1,780 a month.",
          "If you're auto-enrolled into a workplace pension, a small percentage comes off too, so check your payslip. If you work 40 hours a week instead, take-home is about £1,880 a month. Scotland's income tax bands are different, so the numbers there change slightly.",
          "Under-21s are paid at different minimum rates: £10.85 an hour for 18–20 year olds and £8.00 for under-18s and first-year apprentices.",
        ],
      },
      {
        h: "Making £1,780 a month work",
        p: [
          "In Ellie's month, needs come to £1,060 (60%), wants £141 (8%) and savings £140 (8%), leaving about £439 as a buffer for weeks with fewer shifts. A room with bills included is what makes this budget calm — renting a one-bed alone would swallow most of it outside the cheapest areas.",
        ],
      },
      {
        h: "Check what support you can claim",
        p: [
          "Depending on your hours, rent and circumstances, you may be entitled to Universal Credit or a council tax reduction even while working full-time. Use an official benefits calculator linked from GOV.UK to check — it takes about 15 minutes and many people miss money they're owed.",
        ],
      },
    ],
    tips: [
      "Check your payslip every month: your employer must pay at least the correct minimum rate for your age.",
      "Look for a room with bills included — it makes the budget much more predictable.",
      "Switch to a SIM-only phone deal when your contract ends.",
      "Put £25 a week into an easy-access savings account on payday.",
    ],
    faqs: [
      { q: "What is the UK minimum wage in 2026?", a: "From 1 April 2026: £12.71 an hour for workers aged 21 and over (the National Living Wage), £10.85 for 18–20 year olds, and £8.00 for 16–17 year olds and apprentices in their first year." },
      { q: "How much is minimum wage a month after tax?", a: "At £12.71 an hour for 37.5 hours a week, roughly £1,780 a month after Income Tax and National Insurance, before any pension contributions (England, Wales and Northern Ireland)." },
      { q: "How much is minimum wage a year?", a: "About £24,785 a year before tax for 37.5 hours a week, or about £26,437 for 40 hours a week." },
    ],
  },
  {
    slug: "how-to-budget-25000-a-year-uk",
    amount: 1793,
    currency: "GBP",
    region: "UK",
    label: "£25,000 a year",
    title: "How to Budget on £25,000 a Year (UK, 2026/27)",
    description:
      "£25,000 a year is about £1,793 a month after tax and NI. See a full UK budget example and how to save £150 a month on this salary.",
    hourly: "a £25,000 salary after Income Tax and National Insurance, before any pension",
    person: {
      name: "Tom",
      situation: "is a 24-year-old admin assistant in the Midlands who flat-shares with a friend and commutes by train",
    },
    lines: [
      { cat: "Rent (half of 2-bed flat)", amount: 525, group: "need", note: "" },
      { cat: "Council tax (half)", amount: 70, group: "need", note: "" },
      { cat: "Energy (half)", amount: 60, group: "need", note: "Gas & electric" },
      { cat: "Water & broadband (half)", amount: 40, group: "need", note: "" },
      { cat: "Mobile (SIM-only)", amount: 12, group: "need", note: "" },
      { cat: "Food shopping", amount: 200, group: "need", note: "" },
      { cat: "Train season ticket", amount: 140, group: "need", note: "Railcard where eligible" },
      { cat: "Personal & household", amount: 40, group: "need", note: "" },
      { cat: "Eating out & pub", amount: 120, group: "want", note: "" },
      { cat: "Gym", amount: 25, group: "want", note: "Budget gym chain" },
      { cat: "Subscriptions", amount: 20, group: "want", note: "" },
      { cat: "Clothes & extras", amount: 50, group: "want", note: "" },
      { cat: "Emergency savings", amount: 150, group: "save", note: "" },
      { cat: "Holiday pot", amount: 50, group: "save", note: "" },
    ],
    intro: [
      "A £25,000 salary is close to full-time National Living Wage pay in 2026/27. After Income Tax (about £2,486) and National Insurance (about £994), your take-home is around £21,520 a year — roughly £1,793 a month, or £1,700-ish once a typical workplace pension comes off.",
      "Here's how a flat-share budget on £25k looks in practice.",
    ],
    sections: [
      {
        h: "£25,000 after tax, step by step",
        p: [
          "Personal Allowance: the first £12,570 is tax-free. The remaining £12,430 is taxed at 20% (£2,486) and charged National Insurance at 8% (£994). That leaves £21,520 a year, £1,793 a month or about £414 a week. Our UK take-home calculator lets you add a pension percentage.",
        ],
      },
      {
        h: "Tom's split",
        p: [
          "Needs are £1,087 (61%), wants £215 (12%) and savings £200 (11%), with about £291 spare. Sharing a flat keeps housing, council tax and bills under 40% of take-home — the main reason this salary feels manageable.",
        ],
      },
      {
        h: "Saving on £25k",
        p: [
          "£150 a month into an easy-access savings account builds £1,800 in a year. Once that buffer is in place, a stocks and shares or Lifetime ISA may be worth looking at — check current rules on GOV.UK before opening one.",
        ],
      },
    ],
    tips: [
      "Check if you qualify for a railcard — it can cut a third off many fares.",
      "Split bills with an app so nobody fronts the full amount.",
      "Don't opt out of your workplace pension without understanding what you'd lose from your employer.",
      "Review energy and broadband deals when contracts end.",
    ],
    faqs: [
      { q: "How much is £25,000 a year after tax per month?", a: "About £1,793 a month in 2026/27 (England, Wales and Northern Ireland), before pension contributions or student loan repayments." },
      { q: "Is £25k a good salary in the UK?", a: "It's slightly below the typical full-time salary. It's workable for one person sharing accommodation, but tight living alone in London or the South East." },
      { q: "How much rent can I afford on £25,000?", a: "A common guideline is around 30–35% of take-home: about £540–£630 a month including or excluding bills depending on the deal." },
    ],
  },
  {
    slug: "how-to-budget-30000-a-year-uk",
    amount: 2093,
    currency: "GBP",
    region: "UK",
    label: "£30,000 a year",
    title: "How to Budget on £30,000 a Year (UK, 2026/27)",
    description:
      "£30,000 a year is about £2,093 a month after tax and NI. A realistic UK budget for living alone, plus how to save and invest on £30k.",
    hourly: "a £30,000 salary after Income Tax and National Insurance, before any pension",
    person: {
      name: "Priya",
      situation: "is a junior marketing executive in the North West who rents a one-bed flat alone and doesn't own a car",
    },
    lines: [
      { cat: "Rent (1-bed flat)", amount: 750, group: "need", note: "" },
      { cat: "Council tax", amount: 105, group: "need", note: "With 25% single person discount" },
      { cat: "Energy", amount: 95, group: "need", note: "" },
      { cat: "Water & broadband", amount: 65, group: "need", note: "" },
      { cat: "Mobile", amount: 12, group: "need", note: "" },
      { cat: "Food shopping", amount: 230, group: "need", note: "" },
      { cat: "Transport", amount: 90, group: "need", note: "Bus & occasional train" },
      { cat: "Contents insurance & personal", amount: 55, group: "need", note: "" },
      { cat: "Eating out & social", amount: 150, group: "want", note: "" },
      { cat: "Subscriptions & gym", amount: 45, group: "want", note: "" },
      { cat: "Clothes & extras", amount: 60, group: "want", note: "" },
      { cat: "Emergency savings", amount: 200, group: "save", note: "Until 3 months of bills" },
      { cat: "ISA / investing", amount: 100, group: "save", note: "" },
      { cat: "Holiday & gifts pot", amount: 60, group: "save", note: "" },
    ],
    intro: [
      "On a £30,000 salary in 2026/27 you pay about £3,486 Income Tax and £1,394 National Insurance, leaving roughly £25,120 a year — about £2,093 a month before any pension.",
      "That's enough to rent alone in much of the UK outside London. Here's a full month for someone doing exactly that.",
    ],
    sections: [
      {
        h: "£30k take-home in detail",
        p: [
          "£30,000 − £12,570 Personal Allowance = £17,430 taxable. 20% Income Tax is £3,486, and 8% National Insurance on the same band is £1,394. Take-home: £25,120 a year, £2,093 a month, about £483 a week. A 5% pension contribution would lower monthly take-home, but your employer adds to it too.",
        ],
      },
      {
        h: "Living alone on £30k",
        p: [
          "Priya's needs are £1,402 (67%), wants £255 (12%) and savings £360 (17%), with about £76 spare. Living alone costs more than sharing — rent plus council tax and bills is nearly half her pay — but having no car keeps the plan balanced.",
          "If you live alone, make sure you claim the 25% single person council tax discount. Many people forget to apply.",
        ],
      },
      {
        h: "Next steps on £30k",
        p: [
          "Build an emergency fund of about three months of essential bills (around £4,000 here) in easy-access savings first. After that, regular investing through an ISA is a common next step — check the current allowance and rules on GOV.UK.",
        ],
      },
    ],
    tips: [
      "Apply for the single person council tax discount if you live alone.",
      "Pay yourself first: set standing orders for savings on payday.",
      "Use a separate pot for annual costs like car tax, TV licence or insurance renewals.",
      "Increase pension contributions by 1% with each pay rise — you'll barely notice.",
    ],
    faqs: [
      { q: "How much is £30,000 a year after tax per month?", a: "About £2,093 a month in 2026/27 (England, Wales and Northern Ireland), before pension contributions or student loan repayments." },
      { q: "Can you live alone on £30k in the UK?", a: "In most areas outside London and parts of the South East, yes — with a modest one-bed flat and no car payment." },
      { q: "How much should I save on £30,000 a year?", a: "Aim for 10–20% of take-home (£200–£400 a month) once essentials are covered, plus your workplace pension." },
    ],
  },
  {
    slug: "living-on-2000-a-month-uk",
    amount: 2000,
    currency: "GBP",
    region: "UK",
    label: "£2,000 a month",
    title: "Living on £2,000 a Month in the UK (Budget Example)",
    description:
      "What salary gives £2,000 a month take-home, and a realistic UK budget for a couple sharing costs or a single person outside London.",
    hourly: "roughly a £28,400 salary after Income Tax and National Insurance, before any pension",
    person: {
      name: "Sam",
      situation: "is a warehouse supervisor in Yorkshire who rents a small one-bed and runs an older car",
    },
    lines: [
      { cat: "Rent (1-bed)", amount: 650, group: "need", note: "" },
      { cat: "Council tax", amount: 100, group: "need", note: "Single person discount applied" },
      { cat: "Energy", amount: 90, group: "need", note: "" },
      { cat: "Water & broadband", amount: 60, group: "need", note: "" },
      { cat: "Mobile", amount: 10, group: "need", note: "" },
      { cat: "Food shopping", amount: 220, group: "need", note: "" },
      { cat: "Car insurance & fuel", amount: 170, group: "need", note: "" },
      { cat: "Personal & household", amount: 45, group: "need", note: "" },
      { cat: "Eating out & social", amount: 120, group: "want", note: "" },
      { cat: "Subscriptions", amount: 20, group: "want", note: "" },
      { cat: "Hobbies & clothes", amount: 60, group: "want", note: "" },
      { cat: "Emergency savings", amount: 150, group: "save", note: "" },
      { cat: "Car costs pot", amount: 60, group: "save", note: "MOT, servicing, tyres" },
      { cat: "Christmas & gifts", amount: 30, group: "save", note: "" },
    ],
    intro: [
      "To take home £2,000 a month in 2026/27 you'd need a salary of roughly £28,400 (England, Wales and Northern Ireland), before pension contributions. That's £24,000 a year after tax.",
      "£2,000 a month is workable for one person outside London. Here's a full month that includes running a car.",
    ],
    sections: [
      {
        h: "The split for £2,000",
        p: [
          "Sam's needs are £1,345 (67%), wants £200 (10%) and savings £240 (12%), with £215 left as a buffer. The car costs £170 a month plus a £60 pot for MOT and repairs — if you can manage without a car, this budget gets much more comfortable.",
        ],
      },
      {
        h: "Annual costs: the budget killers",
        p: [
          "MOT, servicing, car insurance renewals, Christmas and birthdays don't arrive every month, so they wreck budgets that only plan monthly. Sam saves a small amount each month into named pots so these costs are already covered when they arrive.",
        ],
      },
    ],
    tips: [
      "Add up every annual cost and divide by 12 — then save that each month.",
      "Shop around for car insurance three to four weeks before renewal.",
      "Use your bank's savings pots and name each one.",
      "If you share with a partner, split bills in proportion to income.",
    ],
    faqs: [
      { q: "What salary is £2,000 a month after tax in the UK?", a: "Roughly £28,400 a year in 2026/27 (England, Wales and Northern Ireland), before pension contributions or student loan repayments." },
      { q: "Is £2,000 a month enough to live on in the UK?", a: "For one person outside London, generally yes with a modest one-bed or shared home. It's tight in London once rent is paid." },
    ],
  },
];

export const getBudget = (slug: string) => BUDGETS.find((b) => b.slug === slug);

export const usBudgets = () => BUDGETS.filter((b) => (b.region ?? "US") === "US");
export const ukBudgets = () => BUDGETS.filter((b) => b.region === "UK");
