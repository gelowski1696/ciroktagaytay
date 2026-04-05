"use client";

import Link from "next/link";

const socialLinks = [
  {
    href: "https://www.facebook.com/profile.php?id=61584358877521",
    label: "Facebook",
  },
  {
    href: "https://www.instagram.com/cirok_tagaytay",
    label: "Instagram",
  },
];

export function Footer() {
  return (
    <footer className="border-t border-stone-light bg-stone-pale/70">
      <div className="mx-auto grid max-w-[80rem] gap-10 px-4 py-12 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-3">
          <p className="eyebrow text-moss">Cirok Tagaytay</p>
          <p className="font-display text-4xl font-light text-text">
            Nature, quiet, and cool mountain air in Tagaytay City.
          </p>
          <p className="max-w-xl text-sm leading-6 text-text-muted">
            Browse packages, check preferred dates, and send a booking request for
            your next garden stay.
          </p>
        </div>
        <div className="grid gap-3 text-sm text-text-muted">
          <p>ciroktagaytay@gmail.com</p>
          <p>Tagaytay City, Cavite, Philippines</p>
          <div className="mt-2 flex gap-4">
            {socialLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="uppercase tracking-[0.08em] hover:text-moss"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
