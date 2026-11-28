import type { MetadataRoute } from "next";
import { BUDGETS } from "@/lib/budgets";
import { CALCS } from "@/lib/calcs";
import { GUIDES } from "@/lib/guides";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/budget/", "/calculators/", "/guides/", "/about/", "/disclaimer/", "/privacy/",
    ...BUDGETS.map((b) => `/budget/${b.slug}/`),
    ...CALCS.map((c) => `/calculators/${c.slug}/`),
    ...GUIDES.map((g) => `/guides/${g.slug}/`),
  ];
  return paths.map((p) => ({ url: SITE.url + p, lastModified: SITE.updated }));
}
