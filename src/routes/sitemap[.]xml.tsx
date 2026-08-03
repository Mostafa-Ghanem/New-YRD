import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { PROJECTS as CORPORATE } from "./corporate.index";
import { PROJECTS as COMMERCIAL } from "./commercial.index";
import { PROJECTS as RESIDENTIAL } from "./residential.index";
import { toSlug } from "@/lib/project-slug";
import { SITE_URL } from "@/lib/site-nav";

const BASE_URL = SITE_URL;

interface SitemapEntry {
  path: string;
  changefreq?: "weekly" | "monthly" | "yearly";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const staticEntries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/services", changefreq: "monthly", priority: "0.9" },
          { path: "/about", changefreq: "monthly", priority: "0.8" },
          { path: "/contact", changefreq: "monthly", priority: "0.8" },
          { path: "/estimate", changefreq: "monthly", priority: "0.9" },
          { path: "/corporate", changefreq: "weekly", priority: "0.9" },
          { path: "/commercial", changefreq: "weekly", priority: "0.9" },
          { path: "/residential", changefreq: "weekly", priority: "0.9" },
        ];
        const dynamicEntries: SitemapEntry[] = [
          ...CORPORATE.map((p) => ({ path: `/corporate/${toSlug(p.name)}`, changefreq: "monthly" as const, priority: "0.8" })),
          ...COMMERCIAL.map((p) => ({ path: `/commercial/${toSlug(p.name)}`, changefreq: "monthly" as const, priority: "0.8" })),
          ...RESIDENTIAL.map((p) => ({ path: `/residential/${toSlug(p.name)}`, changefreq: "monthly" as const, priority: "0.8" })),
        ];
        const entries = [...staticEntries, ...dynamicEntries];
        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ].filter(Boolean).join("\n"),
        );
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
