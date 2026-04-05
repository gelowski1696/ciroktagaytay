import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";
import { faqItems } from "@/data/faq";

export function FaqPreview() {
  const previewItems = faqItems.slice(0, 4);

  return (
    <section className="section-shell">
      <div className="section-inner space-y-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl space-y-4">
            <p className="eyebrow text-moss">FAQ</p>
            <h2 className="display-title text-5xl text-text md:text-6xl">
              The most common booking, access, and stay questions in one place.
            </h2>
            <p className="max-w-2xl text-base leading-7 text-text-muted md:text-lg">
              These answers come from the client-provided FAQ cards and help guests
              understand the location, occupancy, facilities, and reservation flow.
            </p>
          </div>
          <Link href="/faq" className={buttonVariants({ variant: "secondary" })}>
            View Full FAQ
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {previewItems.map((item, index) => (
            <article
              key={item.question}
              className="rounded-sm border border-stone-light bg-white px-6 py-5"
            >
              <p className="eyebrow text-stone">Question {index + 1}</p>
              <h3 className="mt-3 font-display text-3xl font-light text-text">
                {item.question}
              </h3>
              <p className="mt-3 text-sm leading-6 text-text-muted">{item.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
