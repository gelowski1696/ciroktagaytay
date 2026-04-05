import type { Metadata } from "next";
import Link from "next/link";
import { StructuredData } from "@/components/seo/StructuredData";
import {
  buildMetadata,
  createBreadcrumbSchema,
  createLodgingBusinessSchema,
} from "@/lib/site";

const contactLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61584358877521",
    value: "facebook.com/ciroktagaytay",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/cirok_tagaytay",
    value: "@cirok_tagaytay",
  },
  {
    label: "Email",
    href: "mailto:ciroktagaytay@gmail.com",
    value: "ciroktagaytay@gmail.com",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Contact | Cirok Tagaytay",
    description:
      "Connect with Cirok Tagaytay for stay inquiries, social updates, and resort details.",
    path: "/contact",
    keywords: ["Cirok Tagaytay contact", "Tagaytay stay inquiry", "Tagaytay booking contact"],
  });
}

export default function ContactPage() {
  const schema = [
    createBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ]),
    createLodgingBusinessSchema(),
  ];

  return (
    <div className="section-shell">
      <StructuredData data={schema} />
      <div className="section-inner grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-5">
          <p className="eyebrow text-moss">Contact</p>
          <h1 className="display-title text-5xl text-text md:text-6xl">
            Reach the resort team through social or email.
          </h1>
          <p className="text-base leading-7 text-text-muted md:text-lg">
            Use the links below for booking questions, updates, and direct
            communication with the resort.
          </p>
        </div>
        <div className="grid gap-4">
          {contactLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-sm border border-stone-light bg-white px-6 py-5 hover:-translate-y-1"
            >
              <p className="eyebrow text-stone">{item.label}</p>
              <p className="mt-3 text-xl font-medium text-text">{item.value}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
