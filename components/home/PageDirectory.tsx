import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";

const primaryPages = [
  {
    href: "/packages",
    title: "Packages",
    description:
      "Browse the penthouse package options for 2 to 10 guests and compare nightly rates.",
    image: "/room_full_view.jpg",
  },
  {
    href: "/gallery",
    title: "Gallery",
    description:
      "See the package interiors, views, shared spaces, and guest moments through the full photo collection.",
    image: "/top_view2.jpg",
  },
  {
    href: "/videos",
    title: "Videos",
    description:
      "Watch walkthroughs and short reels that show the penthouse atmosphere in motion.",
    image: "/building_view.jpg",
  },
  {
    href: "/reviews",
    title: "Reviews",
    description:
      "Read guest feedback and browse real group stays at Cirok Tagaytay.",
    image: "/client_photo8.jpg",
  },
  {
    href: "/faq",
    title: "FAQ",
    description:
      "Get quick answers about location, guest count, facilities, parking, and reservations.",
    image: "/faq_1.jpg",
  },
  {
    href: "/booking",
    title: "Booking",
    description:
      "Send your preferred package, date range, and guest count to reserve your stay.",
    image: "/taal_view.jpg",
  },
];

const secondaryPages = [
  { href: "/about", label: "About The Stay" },
  { href: "/contact", label: "Contact" },
];

export function PageDirectory() {
  return (
    <section className="section-shell">
      <div className="section-inner space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="eyebrow text-moss">Explore By Page</p>
          <h2 className="display-title text-5xl text-text md:text-6xl">
            Open the part of the site you need instead of scrolling through one long page.
          </h2>
          <p className="max-w-2xl text-base leading-7 text-text-muted md:text-lg">
            Use the destinations below to jump straight into packages, photos, videos,
            reviews, questions, or the booking form.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {primaryPages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              className="group relative min-h-[24rem] overflow-hidden rounded-sm border border-stone-light bg-text"
            >
              <Image
                src={page.image}
                alt={page.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,33,21,0.12)_0%,rgba(28,33,21,0.78)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 space-y-3 px-6 py-6 text-cream">
                <p className="eyebrow text-moss-pale">Page</p>
                <h3 className="font-display text-4xl font-light">{page.title}</h3>
                <p className="max-w-md text-sm leading-6 text-stone-pale">
                  {page.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-stone-light pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-3">
            {secondaryPages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className={buttonVariants({ variant: "secondary" })}
              >
                {page.label}
              </Link>
            ))}
          </div>
          <p className="text-sm leading-6 text-text-muted">
            The homepage is now a quick starting point, while the full details live on
            their own dedicated pages.
          </p>
        </div>
      </div>
    </section>
  );
}
