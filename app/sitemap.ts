
import type { MetadataRoute } from "next";
import posts from "@/content/blog-posts.json";

type Post = { slug: string };

const publicRoutes = [
  "/",
  "/about",
  "/board-of-directors",
  "/careers",
  "/co-working",
  "/events",
  "/events/gallery",
  "/faqs",
  "/marketplace",
  "/media",
  "/platforms",
  "/platforms/ai-career-finder",
  "/platforms/caselab",
  "/platforms/data-lake",
  "/programs",
  "/programs/ai-masterclass",
  "/programs/corporate-innovation",
  "/programs/nuage",
  "/resources/blog",
  "/resources/impact-stories",
  "/tenders",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://tgmath.org";

  const staticPages = publicRoutes.map((route) => ({
    url: new URL(route, siteUrl).toString(),
    changeFrequency: "weekly" as const,
    priority: route === "/" ? 1 : 0.7,
  }));

  const blogPages = (posts as Post[]).map((post) => ({
    url: new URL(
      `/resources/blog/${post.slug}`,
      siteUrl
    ).toString(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...blogPages];
}
