import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { PageDirectory } from "@/components/home/PageDirectory";
import { PackagePreview } from "@/components/home/PackagePreview";
import { StructuredData } from "@/components/seo/StructuredData";
import {
  buildMetadata,
  createLodgingBusinessSchema,
  createWebsiteSchema,
} from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    path: "/",
    image: "/taal_view.jpg",
  });
}

export default function HomePage() {
  return (
    <>
      <StructuredData
        data={[createWebsiteSchema(), createLodgingBusinessSchema()]}
      />
      <Hero />
      <PackagePreview />
      <PageDirectory />
    </>
  );
}
