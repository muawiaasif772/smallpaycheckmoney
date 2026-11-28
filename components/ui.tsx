import Link from "next/link";
import { NAV, SITE } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-extrabold text-brand-900">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-lg text-white shadow-sm">
        $
      </span>
      <span className="leading-tight">
        Small Paycheck
        <span className="block text-xs font-semibold uppercase tracking-widest text-brand-600">
          Money
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-semibold text-muted md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-brand-600">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/calculators/50-30-20-budget-calculator/"
          className="rounded-full bg-brand-600 px-4 py-2 text-sm font-bold text-white hover:bg-brand-700"
        >
          Try the calculator
        </Link>
      </div>
      <nav className="flex gap-4 overflow-x-auto px-4 pb-2 text-sm font-semibold text-muted md:hidden">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className="whitespace-nowrap">
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 border-t border-black/5 bg-brand-900 text-brand-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-lg font-extrabold text-white">{SITE.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-brand-100/80">{SITE.description}</p>
        </div>
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-white">Tools</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/calculators/50-30-20-budget-calculator/">50/30/20 Calculator</Link></li>
            <li><Link href="/calculators/savings-goal-calculator/">Savings Goal Calculator</Link></li>
            <li><Link href="/calculators/credit-card-payoff-calculator/">Credit Card Payoff</Link></li>
            <li><Link href="/calculators/hourly-to-monthly-calculator/">Hourly to Monthly</Link></li>
            <li><Link href="/calculators/uk-take-home-pay-calculator/">UK Take-Home Pay</Link></li>
            <li><Link href="/calculators/rent-affordability-calculator/">Rent Affordability</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-white">Site</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/budget/">Budgets by Paycheck</Link></li>
            <li><Link href="/guides/">Guides</Link></li>
            <li><Link href="/about/">About</Link></li>
            <li><Link href="/disclaimer/">Disclaimer</Link></li>
            <li><Link href="/privacy/">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 px-4 py-5 text-center text-xs text-brand-100/70">
        © {new Date().getFullYear()} {SITE.name}. General education only — not personal financial advice.
      </p>
    </footer>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ href: "/", label: "Home" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      ...(it.href ? { item: SITE.url + it.href } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
      <JsonLd data={schema} />
      <Link href="/" className="hover:text-brand-600">Home</Link>
      {items.map((it) => (
        <span key={it.label}>
          <span className="mx-2">/</span>
          {it.href ? (
            <Link href={it.href} className="hover:text-brand-600">{it.label}</Link>
          ) : (
            <span className="text-ink">{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 rounded-2xl border border-sun/40 bg-sun/10 p-4 text-sm leading-relaxed text-ink">
      {children}
    </div>
  );
}

export function Card({
  href,
  title,
  text,
  tag,
}: {
  href: string;
  title: string;
  text: string;
  tag?: string;
}) {
  return (
    <Link
      href={href}
      className="group flex flex-col rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      {tag && (
        <span className="mb-2 w-fit rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700">
          {tag}
        </span>
      )}
      <span className="text-lg font-bold text-ink group-hover:text-brand-600">{title}</span>
      <span className="mt-1 text-sm leading-relaxed text-muted">{text}</span>
      <span className="mt-4 text-sm font-bold text-brand-600">Open →</span>
    </Link>
  );
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-black/5 rounded-2xl border border-black/5 bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group p-5">
          <summary className="cursor-pointer list-none font-bold text-ink marker:hidden">
            <span className="mr-2 text-brand-600 group-open:hidden">+</span>
            <span className="mr-2 hidden text-brand-600 group-open:inline">−</span>
            {f.q}
          </summary>
          <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function articleSchema(opts: { title: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    url: SITE.url + opts.path,
    dateModified: SITE.updated,
    datePublished: SITE.updated,
    author: { "@type": "Person", name: "Muawia Asif", url: SITE.url + "/about/" },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    image: SITE.url + "/og.png",
  };
}
