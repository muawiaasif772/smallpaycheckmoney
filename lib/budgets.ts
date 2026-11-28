export type BudgetLine = { cat: string; amount: number; group: "need" | "want" | "save"; note: string };

export type BudgetPage = {
  slug: string;
  amount: number;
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
    title: "How to Budget $3,500 a Month (Couple or Single Example)",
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
];

export const getBudget = (slug: string) => BUDGETS.find((b) => b.slug === slug);
