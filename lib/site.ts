import type { Metadata } from "next";

const siteName = "Cirok Tagaytay";
const siteDescription =
  "A scenic Tagaytay penthouse stay with flexible packages for 2 to 10 guests, two balconies, spacious interiors, and cool mountain air.";

export const siteConfig = {
  name: siteName,
  title: "Cirok Tagaytay | Nature Resort & Accommodation",
  description: siteDescription,
  ogImage: "/images/og-image.svg",
};

export function getBaseUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

export function buildMetadata({
  title,
  description,
  path = "/",
}: {
  title?: string;
  description?: string;
  path?: string;
} = {}): Metadata {
  const resolvedTitle = title ?? siteConfig.title;
  const resolvedDescription = description ?? siteConfig.description;
  const url = new URL(path, getBaseUrl()).toString();

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    metadataBase: new URL(getBaseUrl()),
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url,
      siteName,
      images: [siteConfig.ogImage],
      locale: "en_PH",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [siteConfig.ogImage],
    },
  };
}
