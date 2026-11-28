export type Guide = {
  slug: string;
  title: string;
  description: string;
  tag: "Save" | "Debt" | "Budget";
  minutes: number;
  intro: string;
  sections: { h: string; p: string[]; list?: string[] }[];
  action: string;
  related: { href: string; label: string }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "emergency-fund-start-at-500",
    title: "Emergency Fund: Start at $500, Not $10,000",
    description:
      "Why your first emergency fund should be $500, how to build it on a small paycheck in 10 weeks, and where to keep it.",
    tag: "Save",
    minutes: 5,
    intro:
      "Most advice says to save three to six months of expenses. On a small paycheck that can feel like $10,000 — so impossible that many people never start. Start smaller. A $500 fund is reachable in a couple of months and already stops the most common money emergencies from turning into debt.",
    sections: [
      {
        h: "Why $500 first?",
        p: [
          "Many everyday emergencies — a car repair, a vet visit, a broken phone, a medical co-pay — cost a few hundred dollars. Without savings, they go on a credit card at 20%+ interest. With $500 set aside, they're just an annoying week.",
          "A small goal also builds the habit. Once you've proven you can save $500, $1,000 feels possible, and then one month of expenses.",
        ],
      },
      {
        h: "How to save $500 in 10 weeks",
        p: ["$500 over 10 weeks is $50 a week. If that's too much, $25 a week gets you there in 20 weeks. Pick a pace you can keep."],
        list: [
          "Open a separate savings account so the money isn't sitting next to your spending money.",
          "Set an automatic transfer for the day after payday.",
          "Add 'found money': refunds, cash gifts, a sold item, overtime.",
          "Cancel one subscription and send that amount to the fund.",
        ],
      },
      {
        h: "What counts as an emergency?",
        p: [
          "Use the fund for things that are urgent, necessary and unexpected: a car repair you need to get to work, an essential bill after a cut in hours, a medical cost. A sale, a holiday or a new phone you want are not emergencies — give those their own savings goal.",
          "If you use the fund, that's what it's for. Refill it before going back to other goals.",
        ],
      },
      {
        h: "After $500: the next steps",
        p: [
          "Once you hit $500, many people tackle high-interest debt next, while still adding a little to savings. After that, grow the fund to $1,000, then one month of essential bills, then three months.",
        ],
      },
    ],
    action: "Open the savings goal calculator, set $500 as your goal, and choose a weekly amount you can automate this payday.",
    related: [
      { href: "/calculators/savings-goal-calculator/", label: "Savings goal calculator" },
      { href: "/guides/subscription-audit/", label: "Find money with a subscription audit" },
    ],
  },
  {
    slug: "subscription-audit",
    title: "The Subscription Audit: Find Money You Already Have",
    description:
      "A 20-minute subscription audit that finds forgotten monthly charges — with a simple keep, pause or cancel rule.",
    tag: "Budget",
    minutes: 4,
    intro:
      "Subscriptions are easy to start and easy to forget. $9 here and $14 there doesn't feel like much — until you add them up. A subscription audit takes about 20 minutes and is one of the fastest ways to find money without cutting anything you actually use.",
    sections: [
      {
        h: "Step 1: List every repeat charge",
        p: ["Open the last two or three months of bank and card statements. Write down every charge that repeats: streaming, music, apps, cloud storage, gym, meal kits, news sites, gaming, 'free trials' that turned into payments."],
      },
      {
        h: "Step 2: Keep, pause or cancel",
        p: ["Go down the list and ask one question: did I use this in the last 30 days?"],
        list: [
          "Used weekly and you'd miss it → keep.",
          "Used sometimes → pause, or rotate (one streaming service a month).",
          "Not used in 30 days → cancel today.",
        ],
      },
      {
        h: "Step 3: Send the savings somewhere",
        p: [
          "This is the step most people skip. If you cancel $35 of subscriptions but don't move the $35, it will disappear into other spending. Set up a $35 monthly transfer to savings the same day.",
          "$35 a month is $420 a year — most of a starter emergency fund.",
        ],
      },
    ],
    action: "Block 20 minutes this week, open your last two statements, and cancel anything you haven't used in 30 days.",
    related: [
      { href: "/guides/the-5-dollar-a-day-math/", label: "The $5-a-day math" },
      { href: "/calculators/50-30-20-budget-calculator/", label: "50/30/20 calculator" },
    ],
  },
  {
    slug: "debt-snowball-vs-avalanche",
    title: "Debt Snowball vs. Avalanche (With Real Numbers)",
    description:
      "Snowball or avalanche? A plain-English comparison with a worked example of three debts, and how to choose the method you'll stick with.",
    tag: "Debt",
    minutes: 6,
    intro:
      "When you have more than one debt, the question is which to attack first. There are two popular methods. Both work. The best one is the one you'll actually stick with.",
    sections: [
      {
        h: "The two methods",
        p: ["For both, you pay the minimum on every debt and put all your extra money on one target debt. When it's paid off, you roll that payment onto the next one."],
        list: [
          "Snowball: target the smallest balance first. You get quick wins that keep you motivated.",
          "Avalanche: target the highest interest rate first. You pay the least interest overall.",
        ],
      },
      {
        h: "A worked example",
        p: [
          "Say you have three debts: a $400 store card at 28%, a $2,500 credit card at 22%, and a $6,000 car loan at 7%. You have $150 a month extra on top of the minimums.",
          "Snowball pays the $400 store card first — gone in about two to three months. That quick win feels great, and the freed-up payment rolls onto the credit card.",
          "Avalanche also starts with the store card here, because it happens to have the highest rate. After that, the two methods agree again on the credit card. They only differ when your smallest debt isn't your most expensive one.",
        ],
      },
      {
        h: "So which should you choose?",
        p: [
          "If you've tried to pay off debt before and lost motivation, choose snowball — the early wins matter more than a little extra interest. If you're motivated by numbers and want to minimise cost, choose avalanche.",
          "Whichever you choose, stop adding new debt and keep a small emergency fund so a surprise doesn't undo your progress.",
        ],
      },
    ],
    action: "List all your debts with balance, rate and minimum payment. Then pick one method and name your first target debt.",
    related: [
      { href: "/calculators/credit-card-payoff-calculator/", label: "Credit card payoff calculator" },
      { href: "/guides/emergency-fund-start-at-500/", label: "Start an emergency fund at $500" },
    ],
  },
  {
    slug: "the-5-dollar-a-day-math",
    title: "The $5-a-Day Math That Changes a Year",
    description:
      "What $5 a day really adds up to in a month, a year and five years — and how to use it without giving up everything you enjoy.",
    tag: "Save",
    minutes: 3,
    intro:
      "$5 doesn't feel like money. But small daily spending adds up faster than most people expect. This isn't about banning coffee — it's about choosing which $5 you actually care about.",
    sections: [
      {
        h: "The math",
        p: ["$5 a day is about $150 a month, $1,825 a year and over $9,000 in five years. On a $3,000-a-month paycheck, $150 is 5% of your take-home."],
        list: [
          "$3 a day ≈ $1,095 a year",
          "$5 a day ≈ $1,825 a year",
          "$10 a day ≈ $3,650 a year",
        ],
      },
      {
        h: "Keep the coffee you love, cut the one you forget",
        p: [
          "Look at your daily spending for a week. Some of it you genuinely enjoy. Some of it you barely notice — a vending machine snack, a delivery fee, an extra drink you didn't really want.",
          "Keep the first kind. Cut the second. Then move that amount to savings automatically, so the change actually shows up somewhere.",
        ],
      },
    ],
    action: "For the next 7 days, write down every purchase under $10. At the end of the week, pick one to drop and automate that amount into savings.",
    related: [
      { href: "/calculators/savings-goal-calculator/", label: "See how fast $5 a day reaches your goal" },
      { href: "/budget/how-to-budget-3000-a-month/", label: "Example budget on $3,000 a month" },
    ],
  },
  {
    slug: "stop-living-paycheck-to-paycheck",
    title: "How to Stop Living Paycheck to Paycheck (7 Steps)",
    description:
      "A realistic 7-step plan to stop running out of money before payday, built for small and average incomes — no extreme frugality required.",
    tag: "Budget",
    minutes: 7,
    intro:
      "Living paycheck to paycheck means every dollar is gone before the next one arrives, so one surprise bill becomes a crisis. It's extremely common, and it isn't only about income — people on decent salaries live this way too. The way out is a small buffer and a plan that runs on autopilot.",
    sections: [
      {
        h: "1. Find your real monthly number",
        p: ["Add up what actually lands in your account each month — not your salary. If you're paid every two weeks, use two paychecks as your monthly number and treat the third-paycheck months as a bonus."],
      },
      {
        h: "2. List your fixed bills by due date",
        p: ["Write every bill with its amount and due date. Many people run short not because they earn too little, but because three big bills hit the week before payday. Ask providers to move due dates so they line up with your paychecks."],
      },
      {
        h: "3. Track one week of spending",
        p: ["For seven days, write down everything you spend. Most people find one or two leaks — delivery fees, forgotten subscriptions, convenience-store stops — that add up to $100–$300 a month."],
      },
      {
        h: "4. Build a one-week buffer",
        p: ["Your first goal isn't three months of savings — it's being one week ahead. Save until you have one week of spending sitting in checking. That alone stops the overdraft-and-fees cycle."],
      },
      {
        h: "5. Automate a small savings transfer",
        p: ["Set a transfer for the day after payday, even $10–$25. Automatic beats willpower every time. Grow it to a $500 emergency fund, then $1,000."],
      },
      {
        h: "6. Stop the debt treadmill",
        p: ["Stop adding to credit cards, then pick one debt to pay off faster using the snowball or avalanche method. Every payment you finish is money freed for the next step."],
      },
      {
        h: "7. Give every raise a job",
        p: ["When your pay goes up, send at least half of the increase to savings or debt before you get used to spending it. This is how people actually get ahead on an ordinary income."],
      },
    ],
    action: "Today, list your bills by due date and see if any can be moved to just after payday. Then set up one automatic transfer, however small.",
    related: [
      { href: "/guides/emergency-fund-start-at-500/", label: "Start an emergency fund at $500" },
      { href: "/calculators/50-30-20-budget-calculator/", label: "50/30/20 calculator" },
    ],
  },
  {
    slug: "sinking-funds-explained",
    title: "Sinking Funds Explained: Stop Surprise Bills Wrecking Your Budget",
    description:
      "What a sinking fund is, which ones to start first, and how to work out the monthly amount — with a simple example on a small paycheck.",
    tag: "Save",
    minutes: 5,
    intro:
      "Most budgets fail on the costs that don't come every month: car repairs, birthdays, the holidays, annual subscriptions, school trips. A sinking fund fixes that by saving a little every month for a cost you know is coming.",
    sections: [
      {
        h: "Sinking fund vs emergency fund",
        p: [
          "An emergency fund is for things you can't predict. A sinking fund is for things you can — you just don't know the exact week. Car tyres will wear out. Christmas comes every December. Saving for those separately means your emergency fund stays untouched for real emergencies.",
        ],
      },
      {
        h: "How to work out the monthly amount",
        p: ["Estimate the yearly cost and divide by 12."],
        list: [
          "Holidays & gifts: $600 a year → $50 a month",
          "Car maintenance: $720 a year → $60 a month",
          "Annual subscriptions & renewals: $240 a year → $20 a month",
        ],
      },
      {
        h: "Which to start first",
        p: [
          "Start with the one that hurt you most last year. For most people that's car repairs or the holidays. One sinking fund done well beats six that are never funded.",
          "Use your bank's savings 'pots' or 'buckets' if it has them, and name each one so the money has a clear job.",
        ],
      },
    ],
    action: "Look at last year's bank statements, find the three biggest non-monthly costs, and set up a sinking fund for the biggest one this payday.",
    related: [
      { href: "/budget/how-to-budget-3500-a-month/", label: "Sinking funds in a single-parent budget" },
      { href: "/calculators/savings-goal-calculator/", label: "Savings goal calculator" },
    ],
  },
  {
    slug: "is-40000-a-year-a-good-salary",
    title: "Is $40,000 a Year a Good Salary? (Monthly, Hourly & Budget)",
    description:
      "$40,000 a year is about $19.23 an hour and $3,333 a month before tax. See take-home pay, what it covers, and a budget that still saves.",
    tag: "Budget",
    minutes: 5,
    intro:
      "Whether $40,000 is a good salary depends on where you live and who you support. For one person in a low or mid-cost area, it covers the basics with room to save. For a family or in an expensive city, it's tight. Here's the math.",
    sections: [
      {
        h: "$40,000 a year broken down",
        p: ["Before tax, $40,000 a year is:"],
        list: [
          "$3,333 a month",
          "$1,538 per biweekly paycheck",
          "$769 a week",
          "About $19.23 an hour at 40 hours a week",
        ],
      },
      {
        h: "Take-home pay on $40k",
        p: [
          "After federal income tax, Social Security, Medicare and any state income tax, many single filers take home somewhere around $2,750–$2,900 a month. States with no income tax land toward the top of that range. Check your own pay stub, and use our hourly calculator with your tax rate.",
        ],
      },
      {
        h: "What a $40k budget looks like",
        p: [
          "On about $2,850 a month, a typical plan might be rent around $1,000–$1,100, transport $300–$400, groceries $350, and $250–$350 a month to savings. See our full $20-an-hour example budget for every line item.",
        ],
      },
      {
        h: "So is it good?",
        p: [
          "It's a solid starting salary and a livable one for a single person in most of the US. The bigger question is what you do with it: keep housing near a third of take-home, avoid a large car payment, and save automatically, and $40k can build real security.",
        ],
      },
    ],
    action: "Put your real take-home pay into the 50/30/20 calculator and see whether your rent fits under 35% of it.",
    related: [
      { href: "/budget/how-to-budget-20-an-hour/", label: "Budget on $20 an hour (~$41,600 a year)" },
      { href: "/calculators/hourly-to-monthly-calculator/", label: "Hourly to monthly calculator" },
    ],
  },
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
