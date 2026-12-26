// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.

import { writeFileSync } from "fs";
import { resolve } from "path";

// Matches the domain used in public/robots.txt and the index.html canonical tag.
const BASE_URL = "https://wulardata.com";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

// Update a route's date only when that page's content changes. These are
// page-specific content dates, not sitemap or build-generation dates.
const LAST_MODIFIED_BY_ROUTE: Record<string, string> = {
  "/": "2026-12-26",
  "/data-center-services": "2026-10-15",
  "/data-center-services/dedicated-servers": "2026-11-27",
  "/data-center-services/vps": "2026-11-27",
  "/data-center-services/colocation": "2026-11-27",
  "/data-center-services/application-hosting": "2026-12-14",
  "/data-center-services/database-hosting": "2026-10-21",
  "/data-center-services/storage-provisioning": "2026-12-14",
  "/data-center-services/backup-and-dr": "2026-12-14",
  "/data-center-services/connectivity-and-cdn": "2026-12-14",
  "/hosting-services": "2026-10-15",
  "/hosting-services/domain-registration": "2026-12-14",
  "/hosting-services/web-hosting": "2026-12-14",
  "/hosting-services/app-development": "2026-12-14",
  "/hosting-services/business-email": "2026-12-14",
  "/it-infrastructure": "2026-12-26",
  "/it-infrastructure/it-managed-services": "2026-12-26",
  "/it-infrastructure/consulting-and-migration": "2026-12-14",
  "/it-infrastructure/hardware-support": "2026-12-26",
  "/it-infrastructure/amc": "2026-12-26",
  "/about": "2026-10-15",
  "/contact": "2026-10-15",
  "/legal": "2026-10-21",
  "/legal/customer-agreement": "2026-10-21",
  "/legal/service-terms": "2026-10-21",
  "/legal/sla": "2026-10-21",
  "/legal/acceptable-use": "2026-10-21",
  "/legal/privacy": "2026-10-21",
  "/legal/cookies": "2026-10-21",
  "/legal/refund-policy": "2026-10-21",
  "/legal/website-terms": "2026-10-21",
};

// Public, indexable routes only. Omit /not-found, /lovable, auth, portal and
// admin (authenticated/internal) routes — these should not be indexed.
// Service pages mirror the pillar/service structure in src/data/services.ts.
const PILLAR_SERVICES: Record<string, string[]> = {
  "data-center-services": [
    "dedicated-servers",
    "vps",
    "colocation",
    "application-hosting",
    "database-hosting",
    "storage-provisioning",
    "backup-and-dr",
    "connectivity-and-cdn",
  ],
  "hosting-services": [
    "domain-registration",
    "web-hosting",
    "app-development",
    "business-email",
  ],
  "it-infrastructure": [
    "it-managed-services",
    "consulting-and-migration",
    "hardware-support",
    "amc",
  ],
};

const entries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  ...Object.entries(PILLAR_SERVICES).flatMap(([pillar, services]) => [
    { path: `/${pillar}`, changefreq: "monthly" as const, priority: "0.9" },
    ...services.map((s) => ({
      path: `/${pillar}/${s}`,
      changefreq: "monthly" as const,
      priority: "0.8",
    })),
  ]),
  { path: "/about", changefreq: "yearly", priority: "0.5" },
  { path: "/contact", changefreq: "yearly", priority: "0.5" },
  ...[
    "/legal",
    "/legal/customer-agreement",
    "/legal/service-terms",
    "/legal/sla",
    "/legal/acceptable-use",
    "/legal/privacy",
    "/legal/cookies",
    "/legal/refund-policy",
    "/legal/website-terms",
  ].map((path) => ({ path, changefreq: "yearly" as const, priority: "0.3" })),
].map((entry) => {
  const lastmod = LAST_MODIFIED_BY_ROUTE[entry.path];
  if (!lastmod) {
    throw new Error(`Missing page-specific lastmod date for ${entry.path}`);
  }
  return { ...entry, lastmod };
});

function generateSitemap(entries: SitemapEntry[]) {
  const urls = entries.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}

writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries));
console.log(`sitemap.xml written (${entries.length} entries)`);
