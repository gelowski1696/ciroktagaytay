import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { PageDirectory } from "@/components/home/PageDirectory";
import { PackagePreview } from "@/components/home/PackagePreview";
import { buildMetadata } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ path: "/" });
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <PackagePreview />
      <PageDirectory />
    </>
  );
}
