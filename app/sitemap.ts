import type { MetadataRoute } from "next";
import { CARDS } from "@/lib/cards";
import { CHAINS } from "@/lib/chains";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-06T08:00:00+08:00");

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/plaza`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE.url}/draw`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/chains`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/guide`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/create`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/invite`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE.url}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE.url}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const cardPages: MetadataRoute.Sitemap = CARDS.map((card) => ({
    url: `${SITE.url}/card/${card.slug}`,
    lastModified: new Date(`${card.date}T08:00:00+08:00`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const chainPages: MetadataRoute.Sitemap = CHAINS.map((chain) => ({
    url: `${SITE.url}/chain/${chain.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticPages, ...chainPages, ...cardPages];
}
