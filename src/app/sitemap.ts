import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/seo";

// Built per request from the database: the production build runs without a
// live DB, and new posts/events should appear without a rebuild.
export const dynamic = "force-dynamic";

const STATIC_ROUTES: {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/events", changeFrequency: "weekly", priority: 0.8 },
  { path: "/free-content", changeFrequency: "monthly", priority: 0.7 },
  { path: "/shop", changeFrequency: "monthly", priority: 0.6 },
  { path: "/practice", changeFrequency: "monthly", priority: 0.6 },
  { path: "/practice/breathing-circle", changeFrequency: "yearly", priority: 0.4 },
  { path: "/practice/breath-timer", changeFrequency: "yearly", priority: 0.4 },
  { path: "/practice/audio-practice", changeFrequency: "yearly", priority: 0.4 },
  { path: "/b2b", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.6 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.2 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const published = { where: { published: true }, select: { slug: true, updatedAt: true } };
  const [posts, programs, events, ebooks, products] = await Promise.all([
    prisma.post.findMany(published),
    prisma.program.findMany(published),
    prisma.event.findMany(published),
    prisma.ebook.findMany(published),
    prisma.product.findMany(published),
  ]);

  const dynamicEntries = (
    prefix: string,
    items: { slug: string; updatedAt: Date }[],
    priority: number
  ): MetadataRoute.Sitemap =>
    items.map((item) => ({
      url: `${SITE_URL}${prefix}/${item.slug}`,
      lastModified: item.updatedAt,
      changeFrequency: "monthly",
      priority,
    }));

  return [
    ...STATIC_ROUTES.map(({ path, changeFrequency, priority }) => ({
      url: `${SITE_URL}${path === "/" ? "" : path}`,
      changeFrequency,
      priority,
    })),
    ...dynamicEntries("/programs", programs, 0.9),
    ...dynamicEntries("/events", events, 0.7),
    ...dynamicEntries("/blog", posts, 0.7),
    ...dynamicEntries("/free-content", ebooks, 0.6),
    ...dynamicEntries("/shop", products, 0.5),
  ];
}
