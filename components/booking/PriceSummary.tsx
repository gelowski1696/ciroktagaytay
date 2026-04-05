import { bookingRules } from "@/data/resort";
import { packages } from "@/data/packages";
import { calculateNights, formatPHP } from "@/lib/utils";

export function PriceSummary({
  packageSlug,
  checkin,
  checkout,
  guests,
}: {
  packageSlug: string;
  checkin: string;
  checkout: string;
  guests: number;
}) {
  const selectedPackage =
    packages.find((item) => item.slug === packageSlug) ?? packages[0];
  const hasDates = Boolean(checkin && checkout);
  const nights = hasDates ? calculateNights(checkin, checkout) : 1;
  const total = selectedPackage.price * nights;

  return (
    <aside className="rounded-sm border border-stone-light bg-stone-pale/70 p-6">
      <p className="eyebrow text-moss">Price Summary</p>
      <div className="mt-5 space-y-3 text-sm text-text-muted">
        <div className="flex items-center justify-between">
          <span>Package</span>
          <span className="font-medium text-text">{selectedPackage.name}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Rate</span>
          <span className="font-medium text-text">{formatPHP(selectedPackage.price)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Nights</span>
          <span className="font-medium text-text">{nights}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Guests</span>
          <span className="font-medium text-text">{guests}</span>
        </div>
      </div>
      <div className="mt-5 border-t border-stone-light pt-5">
        <p className="text-sm uppercase tracking-[0.08em] text-text-muted">Estimated total</p>
        <p className="mt-2 font-display text-5xl font-light text-earth">{formatPHP(total)}</p>
      </div>
      <div className="mt-5 grid gap-2 border-t border-stone-light pt-5">
        {bookingRules.map((rule) => (
          <p key={rule} className="text-xs leading-5 text-text-muted">
            {rule}
          </p>
        ))}
      </div>
    </aside>
  );
}
