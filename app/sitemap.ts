import { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { getAllBlogsMeta } from "@/lib/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  // Main pages
  const routes: MetadataRoute.Sitemap = [
    {
      url: `https://portfolio-firdaus-hakimi.vercel.app`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `https://portfolio-firdaus-hakimi.vercel.app/skills`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `https://portfolio-firdaus-hakimi.vercel.app/projects`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `https://portfolio-firdaus-hakimi.vercel.app/experience`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `https://portfolio-firdaus-hakimi.vercel.app/contributions`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },

    {
      url: `https://portfolio-firdaus-hakimi.vercel.app/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `https://portfolio-firdaus-hakimi.vercel.app/resume`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];


  return [...routes];
}
