import type { MetadataRoute } from "next";
import { COURSES } from "@/lib/courses";
import { APP_URL } from "@/lib/config";

// Lesson pages are gated behind auth/purchase, so we only expose the public
// marketing + course-overview routes to crawlers.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = APP_URL;

  const staticRoutes = ["", "/courses", "/pricing", "/about", "/auth/signup"].map(
    (path) => ({
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    }),
  );

  const courseRoutes = COURSES.map((c) => ({
    url: `${base}/courses/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...courseRoutes];
}
