export type Demo = {
  slug: string;
  name: string;
  sector: string;
  summary: string;
  description: string;
  previewUrl: string;
};

export const demos: Demo[] = [
  {
    slug: "helcyn",
    name: "Helcyn Systems",
    sector: "IT Services",
    summary: "Enterprise hero section with high-contrast CTA flow.",
    description:
      "A conversion-focused company site for engineering services with a clean hero, service highlights, and social proof blocks.",
    previewUrl: "https://example.com/helcyn",
  },
  {
    slug: "solarmap",
    name: "SolarMap",
    sector: "Energy Analytics",
    summary: "Map-first dashboard with layered data cards.",
    description:
      "An analytics-heavy interface for solar potential and energy forecasting with strong hierarchy and concise controls.",
    previewUrl: "https://example.com/solarmap",
  },
  {
    slug: "clearcrm",
    name: "ClearCRM",
    sector: "SaaS",
    summary: "Pipeline and account views built for sales teams.",
    description:
      "A minimal CRM app concept with card-driven deal tracking, timeline interactions, and quick action surfaces.",
    previewUrl: "https://example.com/clearcrm",
  },
  {
    slug: "quicknest",
    name: "QuickNest",
    sector: "Real Estate",
    summary: "Property listing experience optimized for mobile.",
    description:
      "A listing and booking concept for rental discovery with clear filters, visual browsing, and simple inquiry flow.",
    previewUrl: "https://example.com/quicknest",
  },
];

export function getDemoBySlug(slug: string) {
  return demos.find((demo) => demo.slug === slug);
}
