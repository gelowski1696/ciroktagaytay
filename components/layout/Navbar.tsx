"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/Button";

const navLinks = [
  { href: "/packages", label: "Packages" },
  { href: "/gallery", label: "Gallery" },
  { href: "/videos", label: "Videos" },
  { href: "/reviews", label: "Reviews" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-light/70 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-[80rem] items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <Image
            src="/logo.jpg"
            alt="Cirok Tagaytay logo"
            width={46}
            height={46}
            className="rounded-sm border border-stone-light object-cover"
          />
          <div>
            <p className="font-display text-2xl font-light leading-none text-text">
              Cirok Tagaytay
            </p>
            <p className="eyebrow mt-1 text-stone">Nature Resort</p>
          </div>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          <nav className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium uppercase tracking-[0.08em] text-text-muted hover:text-moss"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link href="/booking" className={buttonVariants()}>
            Book A Stay
          </Link>
        </div>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((current) => !current)}
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-sm border bg-white transition-colors md:hidden",
            isOpen
              ? "border-moss bg-moss text-cream"
              : "border-stone-light text-text",
          )}
        >
          <span className="relative h-5 w-5">
            <span
              className={cn(
                "absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rotate-45 border-l-2 border-t-2 border-current transition-transform duration-200",
                isOpen && "top-0.5 scale-95",
              )}
            />
            <span
              className={cn(
                "absolute bottom-0 left-[2px] h-2.5 w-[16px] rounded-[2px] border-2 border-current transition-transform duration-200",
                isOpen && "translate-y-[-1px]",
              )}
            />
            <span
              className={cn(
                "absolute bottom-[2px] left-1/2 h-2 w-[2px] -translate-x-1/2 rounded-full bg-current transition-opacity duration-200",
                isOpen && "opacity-80",
              )}
            />
          </span>
        </button>
      </div>
      <div
        id="mobile-nav"
        className={cn(
          "overflow-hidden border-t border-stone-light/70 bg-cream px-4 transition-[max-height,opacity] duration-300 md:hidden",
          isOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="grid gap-2 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="rounded-sm border border-transparent px-3 py-3 text-sm font-medium uppercase tracking-[0.08em] text-text-muted hover:border-stone-light hover:bg-white hover:text-moss"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/booking"
            onClick={() => setIsOpen(false)}
            className={buttonVariants({ className: "mt-2 w-full" })}
          >
            Book A Stay
          </Link>
        </nav>
      </div>
    </header>
  );
}
