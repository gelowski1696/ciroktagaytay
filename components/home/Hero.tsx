"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/Button";

const heroTransition = { duration: 0.8 };

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-stone-light bg-[#1f2a28] text-cream">
      <div className="absolute inset-0">
        <Image
          src="/taal_view.jpg"
          alt=""
          fill
          aria-hidden
          className="object-cover object-center opacity-45 blur-sm scale-105"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,24,20,0.82)_0%,rgba(20,24,20,0.58)_34%,rgba(20,24,20,0.2)_60%,rgba(20,24,20,0.22)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,24,20,0.2)_0%,rgba(20,24,20,0)_36%,rgba(20,24,20,0.28)_100%)]" />
        <Image
          src="/taal_view.jpg"
          alt="Taal outlook view from Cirok Tagaytay"
          fill
          priority
          className="object-contain object-center"
        />
      </div>
      <div className="relative mx-auto grid min-h-[calc(100svh-82px)] max-w-[80rem] items-center px-4 py-10 md:py-12">
        <div className="max-w-[34rem] space-y-5 md:space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={heroTransition}
            className="space-y-4"
          >
            <p className="eyebrow text-moss-pale">Cirok Tagaytay</p>
            <h1 className="display-title text-[3.85rem] leading-[0.92] md:text-[4.7rem] lg:text-[5.15rem]">
              Scenic penthouse stays with cool Tagaytay air and room packages for groups.
            </h1>
            <p className="max-w-xl text-base leading-7 text-stone-pale md:text-[1.02rem]">
              Book flexible penthouse packages for 2 to 10 guests with scenic
              balconies, spacious interiors, smart entertainment, and a broad view
              across Tagaytay.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...heroTransition, delay: 0.12 }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="/packages"
              className={buttonVariants({
                className: "bg-cream text-moss hover:bg-stone-pale hover:text-moss",
              })}
            >
              Explore Packages
            </Link>
            <Link
              href="/booking"
              className={buttonVariants({
                variant: "secondary",
                className:
                  "border-stone-light/60 bg-transparent text-cream hover:border-cream hover:bg-transparent hover:text-cream",
              })}
            >
              Send Booking Request
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
