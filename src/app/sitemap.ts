import fs from "fs";
import path from "path";
import type { MetadataRoute } from "next";

const BASE_URL = "https://tahirahmedt.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const postsDir = path.join(process.cwd(), "posts");
  const blogEntries: MetadataRoute.Sitemap = fs.existsSync(postsDir)
    ? fs
        .readdirSync(postsDir)
        .filter((file) => file.endsWith(".md"))
        .map((file) => ({
          url: `${BASE_URL}/blogs/${file.replace(/\.md$/, "")}`,
          lastModified: new Date(),
          changeFrequency: "monthly",
          priority: 0.6,
        }))
    : [];

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/experience`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/projects`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blogs`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...blogEntries,
  ];
}
