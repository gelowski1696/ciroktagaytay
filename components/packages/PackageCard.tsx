import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { formatPHP } from "@/lib/utils";
import type { Package } from "@/types";

export function PackageCard({ pkg }: { pkg: Package }) {
  return (
    <Card className="overflow-hidden">
      <Image
        src={pkg.images[0]}
        alt={pkg.name}
        width={1200}
        height={900}
        className="h-72 w-full object-cover"
      />
      <div className="space-y-5 p-6">
        <div className="space-y-3">
          <Badge>{pkg.highlight}</Badge>
          <div className="space-y-2">
            <h2 className="font-display text-4xl font-light text-text">{pkg.name}</h2>
            <p className="text-sm leading-6 text-text-muted">{pkg.description}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {pkg.features.map((feature) => (
            <span
              key={feature}
              className="rounded-sm bg-stone-pale px-2 py-1 text-xs uppercase tracking-[0.08em] text-text-muted"
            >
              {feature}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-stone-light pt-5">
          <p className="text-sm text-text-muted">
            <span className="font-display text-3xl text-earth">{formatPHP(pkg.price)}</span>{" "}
            / night
          </p>
          <Link href={`/packages/${pkg.slug}`} className={buttonVariants({ variant: "secondary" })}>
            View Package
          </Link>
        </div>
      </div>
    </Card>
  );
}
