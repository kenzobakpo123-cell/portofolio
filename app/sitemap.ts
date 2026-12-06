import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date("2026-11-30"), changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/cv`, lastModified: new Date("2026-11-30"), changeFrequency: "monthly", priority: 0.6 },
    ...projects.map((project) => ({
      url: `${site.url}/proyek/${project.slug}`,
      lastModified: new Date("2026-11-30"),
      changeFrequency: "monthly" as const,
      priority: project.featured ? 0.8 : 0.5,
    })),
  ];
}
