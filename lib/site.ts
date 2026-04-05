import type { Metadata } from "next";

const siteName = "Cirok Tagaytay";
const siteDescription =
  "A scenic Tagaytay penthouse stay with flexible packages for 2 to 10 guests, two balconies, spacious interiors, and cool mountain air.";
const defaultKeywords = [
  "Cirok Tagaytay",
  "Tagaytay penthouse",
  "Tagaytay staycation",
  "Tagaytay accommodation",
  "Tagaytay booking",
  "Tagaytay stay",
  "SMDC Wind Residences",
  "Taal view stay",
  "Tagaytay group stay",
  "Tagaytay resort",
];

export const siteConfig = {
  name: siteName,
  title: "Cirok Tagaytay | Nature Resort & Accommodation",
  description: siteDescription,
  ogImage: "/images/og-image.svg",
  logo: "/logo.jpg",
  email: "ciroktagaytay@gmail.com",
  locality: "Tagaytay City",
  region: "Cavite",
  country: "PH",
  priceRange: "PHP 8,500 - 15,000",
  sameAs: [
    "https://www.facebook.com/profile.php?id=61584358877521",
    "https://www.instagram.com/cirok_tagaytay",
  ],
};

export function getBaseUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
    /\/$/,
    "",
  );
}

export function absoluteUrl(path = "/") {
  return new URL(path, getBaseUrl()).toString();
}

export function createLodgingBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: siteConfig.name,
    description: siteConfig.description,
    url: absoluteUrl("/"),
    image: absoluteUrl("/taal_view.jpg"),
    logo: absoluteUrl(siteConfig.logo),
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.locality,
      addressRegion: siteConfig.region,
      addressCountry: siteConfig.country,
    },
    checkinTime: "14:00",
    checkoutTime: "11:00",
    priceRange: siteConfig.priceRange,
    sameAs: siteConfig.sameAs,
  };
}

export function createWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    description: siteConfig.description,
    inLanguage: "en-PH",
  };
}

export function createBreadcrumbSchema(
  items: Array<{
    name: string;
    path: string;
  }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildMetadata({
  title,
  description,
  path = "/",
  image = siteConfig.ogImage,
  keywords = [],
  noIndex = false,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
} = {}): Metadata {
  const resolvedTitle = title ?? siteConfig.title;
  const resolvedDescription = description ?? siteConfig.description;
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const resolvedKeywords = Array.from(
    new Set([...defaultKeywords, ...keywords]),
  );

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    metadataBase: new URL(getBaseUrl()),
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: "travel",
    manifest: "/manifest.webmanifest",
    keywords: resolvedKeywords,
    alternates: {
      canonical: url,
    },
    referrer: "origin-when-cross-origin",
    formatDetection: {
      address: false,
      email: false,
      telephone: false,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            noimageindex: false,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    icons: {
      icon: [{ url: "/logo.jpg", type: "image/jpeg" }],
      shortcut: ["/logo.jpg"],
      apple: [{ url: "/logo.jpg", type: "image/jpeg" }],
    },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url,
      siteName,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: resolvedTitle,
        },
      ],
      locale: "en_PH",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [imageUrl],
    },
  };
}
