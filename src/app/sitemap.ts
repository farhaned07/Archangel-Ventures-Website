import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-09-21");
  const redesignDate = new Date("2026-12-14");

  return [
    { url: absoluteUrl("/implementation-partners"), lastModified: new Date("2026-12-07"), changeFrequency: "monthly", priority: 0.95 },
    {
      url: absoluteUrl("/"),
      lastModified: redesignDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/capabilities"),
      lastModified: redesignDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: absoluteUrl("/company"),
      lastModified: redesignDate,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: absoluteUrl("/ai-transformation-partner-thailand"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: absoluteUrl("/ai-transformation-partner-bangkok"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: absoluteUrl("/insights/what-is-an-ai-transformation-partner"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/th/ai-transformation-partner-thailand"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/ai-transformation"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/farhan-sabbir"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/insights/ai-transformation-thailand-2026"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/missions"),
      lastModified: redesignDate,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: absoluteUrl("/privacy"),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
