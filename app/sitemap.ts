import type { MetadataRoute } from "next";
import { packages } from "@/data/packages";
import { getBaseUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const now = new Date();

  const staticRoutes = [
    "",
    "/packages",
    "/gallery",
    "/videos",
    "/reviews",
    "/faq",
    "/about",
    "/contact",
    "/booking",
  ];

  const staticEntries = staticRoutes.map((path) => ({
    url: `${baseUrl}${path || "/"}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/packages" ? 0.9 : 0.7,
  })) satisfies MetadataRoute.Sitemap;

  const packageEntries = packages.map((pkg) => ({
    url: `${baseUrl}/packages/${pkg.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  })) satisfies MetadataRoute.Sitemap;

  return [...staticEntries, ...packageEntries];
}
