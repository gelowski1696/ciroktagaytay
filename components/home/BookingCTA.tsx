"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/Button";

export function BookingCTA() {
  return (
    <section className="section-shell">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="section-inner overflow-hidden rounded-sm border border-stone-light bg-text"
      >
        <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[320px]">
            <Image
              src="/taal_view.jpg"
              alt="Taal Lake and volcano view from Cirok Tagaytay"
              width={1200}
              height={1000}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center bg-[linear-gradient(135deg,#25440f_0%,#1d2718_100%)] px-8 py-12 text-cream md:px-12">
            <div className="max-w-xl space-y-6">
              <p className="eyebrow text-moss-pale">Booking</p>
              <h2 className="display-title text-5xl md:text-6xl">
                Ready to lock in your Tagaytay penthouse dates?
              </h2>
              <p className="text-base leading-7 text-stone-pale md:text-lg">
                Send your preferred package and dates today. Booking is first to pay,
                first confirmed, with check-in at 2:00 PM and check-out at 11:00 AM.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/booking"
                  className={buttonVariants({
                    className: "bg-cream text-moss hover:bg-stone-pale hover:text-moss",
                  })}
                >
                  Start Booking
                </Link>
                <Link
                  href="/contact"
                  className={buttonVariants({
                    variant: "secondary",
                    className:
                      "border-stone-light/60 bg-transparent text-cream hover:border-cream hover:bg-transparent hover:text-cream",
                  })}
                >
                  Ask A Question
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
