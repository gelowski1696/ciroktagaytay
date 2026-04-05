import { faqItems } from "@/data/faq";

export function FaqList() {
  return (
    <div className="grid gap-4">
      {faqItems.map((item, index) => (
        <article
          key={item.question}
          className="rounded-sm border border-stone-light bg-white px-6 py-5"
        >
          <p className="eyebrow text-stone">Question {index + 1}</p>
          <h3 className="mt-3 font-display text-3xl font-light text-text">
            {item.question}
          </h3>
          <p className="mt-3 text-base leading-7 text-text-muted">{item.answer}</p>
        </article>
      ))}
    </div>
  );
}
