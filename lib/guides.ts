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
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
