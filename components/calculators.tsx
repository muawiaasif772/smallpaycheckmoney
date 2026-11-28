"use client";

import { useMemo, useState } from "react";
import { money as fmt, type Currency } from "@/lib/site";

const money = (n: number, d = 0) => fmt(n, d);

function Field({
  label,
  value,
  onChange,
  prefix,
  suffix,
  step = 1,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  prefix?: string;
  suffix?: string;
  step?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-ink">{label}</span>
      <div className="mt-1.5 flex items-center rounded-xl border border-black/10 bg-white focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100">
        {prefix && <span className="pl-3 font-semibold text-muted">{prefix}</span>}
        <input
          type="number"
          inputMode="decimal"
          min={0}
          step={step}
          value={Number.isFinite(value) ? value : ""}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full rounded-xl bg-transparent px-3 py-2.5 text-lg font-semibold outline-none"
        />
        {suffix && <span className="pr-3 font-semibold text-muted">{suffix}</span>}
      </div>
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

function Shell({ children, result }: { children: React.ReactNode; result: React.ReactNode }) {
  return (
    <div className="grid gap-6 rounded-3xl border border-black/5 bg-white p-5 shadow-sm md:grid-cols-2 md:p-7">
      <div className="space-y-4">{children}</div>
      <div className="rounded-2xl bg-brand-50 p-5">{result}</div>
    </div>
  );
}

function Stat({ label, value, sub, strong }: { label: string; value: string; sub?: string; strong?: boolean }) {
  return (
    <div className="rounded-xl bg-white p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-muted">{label}</p>
      <p className={`mt-1 font-extrabold ${strong ? "text-3xl text-brand-700" : "text-2xl text-ink"}`}>{value}</p>
      {sub && <p className="mt-1 text-xs text-muted">{sub}</p>}
    </div>
  );
}

/* ---------- 50/30/20 ---------- */
export function BudgetCalculator({ initial = 3000, currency = "USD" }: { initial?: number; currency?: Currency }) {
  const money = (n: number, d = 0) => fmt(n, d, currency);
  const sym = currency === "GBP" ? "£" : "$";
  const [pay, setPay] = useState(initial);
  const p = Math.max(pay || 0, 0);
  const rows = [
    { label: "Needs (50%)", value: p * 0.5, color: "bg-brand-500", text: "Rent, utilities, groceries, transport, minimum debt payments" },
    { label: "Wants (30%)", value: p * 0.3, color: "bg-sun", text: "Eating out, streaming, hobbies, shopping" },
    { label: "Savings & debt (20%)", value: p * 0.2, color: "bg-brand-900", text: "Emergency fund, extra debt payments, retirement" },
  ];
  return (
    <Shell
      result={
        <div className="space-y-3">
          <div className="flex h-4 overflow-hidden rounded-full">
            <div className="bg-brand-500" style={{ width: "50%" }} />
            <div className="bg-sun" style={{ width: "30%" }} />
            <div className="bg-brand-900" style={{ width: "20%" }} />
          </div>
          {rows.map((r) => (
            <div key={r.label} className="rounded-xl bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-bold">
                  <span className={`h-3 w-3 rounded-full ${r.color}`} />
                  {r.label}
                </span>
                <span className="text-xl font-extrabold">{money(r.value)}</span>
              </div>
              <p className="mt-1 text-xs text-muted">{r.text}</p>
            </div>
          ))}
          <p className="text-xs text-muted">
            Per week, your 20% savings is about <strong>{money((p * 0.2 * 12) / 52)}</strong>.
          </p>
        </div>
      }
    >
      <Field label="Monthly take-home pay" prefix={sym} value={pay} onChange={setPay} step={50}
        hint="Use what actually lands in your bank account after tax, not your salary." />
      <p className="text-sm leading-relaxed text-muted">
        If your rent alone is more than half your pay, the 50% won&apos;t fit — that&apos;s normal on a small
        paycheck. Try 60/20/20 or 70/20/10 and keep the savings slice, even if it&apos;s small.
      </p>
    </Shell>
  );
}

/* ---------- Savings goal ---------- */
export function SavingsGoalCalculator() {
  const [goal, setGoal] = useState(1000);
  const [have, setHave] = useState(0);
  const [monthly, setMonthly] = useState(100);
  const left = Math.max((goal || 0) - (have || 0), 0);
  const months = monthly > 0 ? Math.ceil(left / monthly) : Infinity;
  const date = useMemo(() => {
    if (!Number.isFinite(months)) return "—";
    const d = new Date();
    d.setMonth(d.getMonth() + months);
    return d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  }, [months]);
  const pct = goal > 0 ? Math.min(((have || 0) / goal) * 100, 100) : 0;
  return (
    <Shell
      result={
        <div className="space-y-3">
          <Stat strong label="Time to reach your goal"
            value={!Number.isFinite(months) ? "Add a monthly amount" : months === 0 ? "Done!" : `${months} month${months === 1 ? "" : "s"}`}
            sub={Number.isFinite(months) && months > 0 ? `Around ${date}` : undefined} />
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Still to save" value={money(left)} />
            <Stat label="Per week" value={money(((monthly || 0) * 12) / 52)} />
          </div>
          <div>
            <div className="h-3 overflow-hidden rounded-full bg-white">
              <div className="h-full bg-brand-500" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-1 text-xs text-muted">{pct.toFixed(0)}% of the way there</p>
          </div>
        </div>
      }
    >
      <Field label="Savings goal" prefix="$" value={goal} onChange={setGoal} step={50} hint="A first emergency fund of $500–$1,000 is a great starting goal." />
      <Field label="Already saved" prefix="$" value={have} onChange={setHave} step={10} />
      <Field label="You can save each month" prefix="$" value={monthly} onChange={setMonthly} step={5} />
    </Shell>
  );
}

/* ---------- Credit card payoff ---------- */
export function CreditCardCalculator() {
  const [balance, setBalance] = useState(3000);
  const [apr, setApr] = useState(24);
  const [pay, setPay] = useState(100);
  const r = useMemo(() => {
    const rate = (apr || 0) / 100 / 12;
    let b = balance || 0;
    let interest = 0;
    let m = 0;
    if ((pay || 0) <= b * rate) return { months: Infinity, interest: Infinity, firstInterest: b * rate };
    while (b > 0.005 && m < 1200) {
      const i = b * rate;
      interest += i;
      b = b + i - pay;
      m++;
    }
    return { months: m, interest, firstInterest: (balance || 0) * rate };
  }, [balance, apr, pay]);
  const years = Math.floor(r.months / 12);
  const rem = r.months % 12;
  return (
    <Shell
      result={
        Number.isFinite(r.months) ? (
          <div className="space-y-3">
            <Stat strong label="Debt-free in"
              value={`${years ? `${years} yr ` : ""}${rem} mo`} sub={`${r.months} payments of ${money(pay)}`} />
            <div className="grid grid-cols-2 gap-3">
              <Stat label="Total interest" value={money(r.interest)} />
              <Stat label="Total paid" value={money((balance || 0) + r.interest)} />
            </div>
            <p className="text-xs text-muted">
              This month, {money(r.firstInterest, 2)} of your payment goes to interest. Add even $25 more a month and
              watch the time drop.
            </p>
          </div>
        ) : (
          <div className="rounded-xl bg-white p-5">
            <p className="text-lg font-extrabold text-red-700">This payment never pays it off.</p>
            <p className="mt-2 text-sm text-muted">
              Interest this month is about {money(r.firstInterest, 2)}. Your payment must be higher than that, or the
              balance keeps growing.
            </p>
          </div>
        )
      }
    >
      <Field label="Card balance" prefix="$" value={balance} onChange={setBalance} step={100} />
      <Field label="Interest rate (APR)" suffix="%" value={apr} onChange={setApr} step={0.5} hint="Find it on your statement." />
      <Field label="Monthly payment" prefix="$" value={pay} onChange={setPay} step={5} hint="Assumes no new spending on the card." />
    </Shell>
  );
}

/* ---------- Hourly to monthly ---------- */
export function HourlyCalculator({ initial = 17 }: { initial?: number }) {
  const [rate, setRate] = useState(initial);
  const [hours, setHours] = useState(40);
  const [tax, setTax] = useState(18);
  const gross = (rate || 0) * (hours || 0) * 52;
  const net = gross * (1 - (tax || 0) / 100);
  return (
    <Shell
      result={
        <div className="space-y-3">
          <Stat strong label="Estimated monthly take-home" value={money(net / 12)} sub={`If about ${tax || 0}% goes to tax and deductions`} />
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Yearly (before tax)" value={money(gross)} />
            <Stat label="Monthly (before tax)" value={money(gross / 12)} />
            <Stat label="Per paycheck (biweekly)" value={money(net / 26)} />
            <Stat label="Per week (take-home)" value={money(net / 52)} />
          </div>
        </div>
      }
    >
      <Field label="Hourly pay" prefix="$" value={rate} onChange={setRate} step={0.25} />
      <Field label="Hours per week" value={hours} onChange={setHours} />
      <Field label="Tax & deductions (estimate)" suffix="%" value={tax} onChange={setTax}
        hint="Varies by state and benefits. Check a real pay stub to get your own number." />
    </Shell>
  );
}

/* ---------- UK take-home (England, Wales, NI) ---------- */
export function ukTakeHome(gross: number, pensionPct = 0) {
  const PA = 12570, BASIC = 37700, UEL = 50270;
  const pension = Math.max(gross, 0) * (pensionPct / 100);
  const taxable = Math.max(gross - pension - PA, 0);
  const tax = Math.min(taxable, BASIC) * 0.2 + Math.max(taxable - BASIC, 0) * 0.4;
  const ni = Math.max(Math.min(gross, UEL) - PA, 0) * 0.08 + Math.max(gross - UEL, 0) * 0.02;
  return { tax, ni, pension, net: gross - tax - ni - pension };
}

export function UkTakeHomeCalculator() {
  const gbp = (n: number, d = 0) => fmt(n, d, "GBP");
  const [salary, setSalary] = useState(25000);
  const [pension, setPension] = useState(5);
  const g = Math.max(salary || 0, 0);
  const r = ukTakeHome(g, pension || 0);
  return (
    <Shell
      result={
        <div className="space-y-3">
          <Stat strong label="Take-home per month" value={gbp(r.net / 12)} sub={`${gbp(r.net)} a year`} />
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Income Tax" value={gbp(r.tax / 12)} sub="per month" />
            <Stat label="National Insurance" value={gbp(r.ni / 12)} sub="per month" />
            <Stat label="Pension" value={gbp(r.pension / 12)} sub="per month" />
            <Stat label="Per week" value={gbp(r.net / 52)} sub="take-home" />
          </div>
          <p className="text-xs text-muted">
            2026/27 rates for England, Wales &amp; Northern Ireland, standard 1257L tax code, no student loan. Scotland has
            different income tax bands.
          </p>
        </div>
      }
    >
      <Field label="Annual salary (before tax)" prefix="£" value={salary} onChange={setSalary} step={500} />
      <Field label="Your pension contribution" suffix="%" value={pension} onChange={setPension} step={1}
        hint="Simplified: taken from your whole salary before tax. Set 0 if you're not in a workplace pension." />
    </Shell>
  );
}

/* ---------- Rent affordability ---------- */
export function RentCalculator() {
  const [pay, setPay] = useState(3000);
  const [debts, setDebts] = useState(150);
  const p = Math.max(pay || 0, 0);
  const comfy = p * 0.3;
  const stretch = p * 0.4;
  const afterDebt = Math.max(p * 0.5 - (debts || 0), 0);
  return (
    <Shell
      result={
        <div className="space-y-3">
          <Stat strong label="Comfortable rent (30%)" value={money(comfy)} sub="Leaves room to save every month" />
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Stretch limit (40%)" value={money(stretch)} sub="Tight — cut wants to make it work" />
            <Stat label="Max with your debts" value={money(Math.min(afterDebt, stretch))} sub="Rent + debt payments ≤ 50% of pay" />
          </div>
          <p className="text-xs text-muted">Add utilities, renters insurance and parking on top of rent when you compare places.</p>
        </div>
      }
    >
      <Field label="Monthly take-home pay" prefix="$" value={pay} onChange={setPay} step={50} />
      <Field label="Monthly debt payments" prefix="$" value={debts} onChange={setDebts} step={10}
        hint="Car loan, credit card minimums, student loans." />
    </Shell>
  );
}
