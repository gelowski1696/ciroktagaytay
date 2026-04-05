"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import { featuredPackages } from "@/data/packages";
import { formatPHP } from "@/lib/utils";

export function PackagePreview() {
  return (
    <section className="section-shell">
      <div className="section-inner space-y-16">
        <div className="max-w-3xl space-y-4">
          <p className="eyebrow text-moss">Packages</p>
          <h2 className="display-title text-5xl text-text md:text-6xl">
            Three penthouse packages sized for smaller stays, families, and full groups.
          </h2>
          <p className="max-w-2xl text-base leading-7 text-text-muted md:text-lg">
            The stay is booked by package, with bedroom access and capacity changing
            based on your group size. Each option keeps the same balconies, shared
            spaces, and Tagaytay atmosphere.
          </p>
        </div>
        <div className="space-y-16">
          {featuredPackages.map((pkg, index) => {
            const reversed = index % 2 === 1;

            return (
              <motion.article
                key={pkg.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
                className="grid gap-8 lg:grid-cols-2 lg:items-center"
              >
                <div className={reversed ? "lg:order-2" : undefined}>
                  <div className="overflow-hidden rounded-sm border border-stone-light bg-stone-pale">
                    <Image
                      src={pkg.images[0]}
                      alt={pkg.name}
                      width={1200}
                      height={900}
                      className="h-[320px] w-full object-cover md:h-[420px]"
                    />
                  </div>
                </div>
                <div className={reversed ? "lg:order-1" : undefined}>
                  <div className="max-w-xl space-y-5">
                    <Badge className="border-moss/20 bg-moss-pale text-moss">
                      {pkg.highlight}
                    </Badge>
                    <div className="space-y-4">
                      <h3 className="display-title text-4xl text-text md:text-5xl">
                        {pkg.name}
                      </h3>
                      <p className="text-base leading-7 text-text-muted md:text-lg">
                        {pkg.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {pkg.features.map((feature) => (
                        <span
                          key={feature}
                          className="border-b border-stone-light pb-1 text-sm text-text-muted"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-col gap-4 border-t border-stone-light pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-lg text-text">
                        <span className="font-display text-3xl text-earth">
                          {formatPHP(pkg.price)}
                        </span>{" "}
                        per night
                      </p>
                      <div className="flex flex-col gap-3 sm:flex-row">
                        <Link
                          href={`/packages/${pkg.slug}`}
                          className={buttonVariants({ variant: "secondary" })}
                        >
                          View Details
                        </Link>
                        <Link
                          href={`/booking?package=${pkg.slug}`}
                          className={buttonVariants()}
                        >
                          Reserve This Package
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
