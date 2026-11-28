import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Small Paycheck Money handles your data.", alternates: { canonical: "/privacy/" } };

export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
      <h1 className="text-4xl font-extrabold text-brand-900">Privacy Policy</h1>
      <div className="prose-money mt-6">
        <p><strong>Calculators:</strong> numbers you type into our calculators stay in your browser. They are not saved or sent to us.</p>
        <p><strong>Analytics:</strong> we may use privacy-friendly analytics, such as Vercel Analytics or Google Search Console, to count page visits. These tools do not tell us who you are.</p>
        <p><strong>Advertising:</strong> if we add ads (for example Google AdSense), third-party vendors may use cookies to show ads. We will update this page before any ads are shown.</p>
        <p><strong>Contact:</strong> muawiaasif772@gmail.com</p>
      </div>
    </div>
  );
}
