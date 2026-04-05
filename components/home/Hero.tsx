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
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,18,17,0.94)_0%,rgba(14,18,17,0.82)_24%,rgba(14,18,17,0.54)_44%,rgba(14,18,17,0.2)_62%,rgba(14,18,17,0.24)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,18,17,0.28)_0%,rgba(14,18,17,0.04)_34%,rgba(14,18,17,0.3)_100%)]" />
        <div className="absolute inset-y-0 left-0 w-[min(42rem,54vw)] bg-[linear-gradient(90deg,rgba(18,24,22,0.72)_0%,rgba(18,24,22,0.54)_62%,rgba(18,24,22,0)_100%)]" />
        <Image
          src="/taal_view.jpg"
          alt="Taal outlook view from Cirok Tagaytay"
          fill
          priority
          className="object-contain object-center opacity-95"
        />
      </div>
      <div className="relative mx-auto grid min-h-[calc(100svh-82px)] max-w-[80rem] items-center px-4 py-10 md:py-12">
        <div className="relative max-w-[30rem] space-y-5 md:max-w-[32rem] md:space-y-6">
          <div className="absolute -inset-x-6 -inset-y-6 rounded-sm bg-[linear-gradient(135deg,rgba(22,28,26,0.58)_0%,rgba(22,28,26,0.38)_55%,rgba(22,28,26,0.08)_100%)] backdrop-blur-[2px] md:-inset-x-8 md:-inset-y-7" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={heroTransition}
            className="relative space-y-4"
          >
            <p className="eyebrow text-moss-pale drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]">
              Cirok Tagaytay
            </p>
            <h1 className="display-title text-[3.3rem] leading-[0.92] text-cream drop-shadow-[0_8px_28px_rgba(0,0,0,0.36)] md:text-[4.15rem] lg:text-[4.55rem]">
              Scenic penthouse stays with cool Tagaytay air and room packages for groups.
            </h1>
            <p className="max-w-[28rem] text-[0.98rem] leading-7 text-stone-pale drop-shadow-[0_3px_14px_rgba(0,0,0,0.28)] md:text-[1.02rem]">
              Book flexible penthouse packages for 2 to 10 guests with scenic
              balconies, spacious interiors, smart entertainment, and a broad view
              across Tagaytay.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...heroTransition, delay: 0.12 }}
            className="relative flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="/packages"
              className={buttonVariants({
                className:
                  "bg-cream text-moss shadow-[0_14px_28px_rgba(0,0,0,0.16)] hover:bg-stone-pale hover:text-moss",
              })}
            >
              Explore Packages
            </Link>
            <Link
              href="/booking"
              className={buttonVariants({
                variant: "secondary",
                className:
                  "border-cream/60 bg-black/10 text-cream backdrop-blur-[2px] hover:border-cream hover:bg-black/20 hover:text-cream",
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
