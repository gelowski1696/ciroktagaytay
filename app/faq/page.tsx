import type { Metadata } from "next";
import Image from "next/image";
import { FaqList } from "@/components/faq/FaqList";
import { StructuredData } from "@/components/seo/StructuredData";
import { buildMetadata } from "@/lib/site";
import { faqImages, faqItems } from "@/data/faq";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "FAQ | Cirok Tagaytay",
    description:
      "Read the most frequently asked questions about location, guest capacity, amenities, parking, and reservations at Cirok Tagaytay.",
    path: "/faq",
    keywords: ["Tagaytay FAQ", "Cirok Tagaytay FAQ", "Tagaytay stay questions"],
  });
}

export default function FaqPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="section-shell">
      <StructuredData data={schema} />
      <div className="section-inner space-y-14">
        <div className="max-w-3xl space-y-4">
          <p className="eyebrow text-moss">FAQ</p>
          <h1 className="display-title text-5xl text-text md:text-6xl">
            Frequently asked questions for guests planning a Cirok Tagaytay stay.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-text-muted md:text-lg">
            This page organizes the client-provided FAQ details into a readable
            format while also keeping the original FAQ cards visible below.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <FaqList />
          <div className="grid gap-4">
            {faqImages.map((image, index) => (
              <div
                key={image}
                className="overflow-hidden rounded-sm border border-stone-light bg-stone-pale"
              >
                <Image
                  src={image}
                  alt={`Cirok Tagaytay FAQ card ${index + 1}`}
                  width={900}
                  height={900}
                  className="h-auto w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
