"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { logoutAction } from "@/app/admin/actions";
import { cn } from "@/lib/utils";

const adminLinks = [
  {
    href: "/admin/bookings",
    label: "Bookings",
    description: "Requests and records",
  },
];

function AdminMenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative flex h-10 w-10 items-center justify-center rounded-sm border border-stone-light bg-white text-text">
      <span
        className={cn(
          "absolute h-[1.5px] w-4 bg-current transition-transform duration-200",
          open ? "translate-y-0 rotate-45" : "-translate-y-[5px]",
        )}
      />
      <span
        className={cn(
          "absolute h-[1.5px] w-4 bg-current transition-opacity duration-200",
          open ? "opacity-0" : "opacity-100",
        )}
      />
      <span
        className={cn(
          "absolute h-[1.5px] w-4 bg-current transition-transform duration-200",
          open ? "translate-y-0 -rotate-45" : "translate-y-[5px]",
        )}
      />
    </span>
  );
}

export function AdminShell({
  children,
  sessionEmail,
  todayLabel,
}: {
  children: React.ReactNode;
  sessionEmail: string;
  todayLabel: string;
}) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,rgba(250,248,244,0.98)_0%,rgba(241,239,232,0.98)_100%)]">
      <div className="mx-auto flex min-h-screen max-w-[96rem]">
        <aside className="hidden w-[18rem] border-r border-stone-light/70 bg-stone-pale/45 px-6 py-8 lg:flex lg:flex-col">
          <Link href="/admin/bookings" className="space-y-2">
            <p className="eyebrow text-moss">Admin Workspace</p>
            <div>
              <p className="font-display text-4xl font-light text-text">
                Cirok Tagaytay
              </p>
              <p className="mt-2 text-sm leading-6 text-text-muted">
                Internal booking review, records, and schedule visibility.
              </p>
            </div>
          </Link>

          <nav className="mt-10 grid gap-2">
            {adminLinks.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-sm border px-4 py-4 transition-colors duration-200",
                    active
                      ? "border-moss bg-white text-text shadow-[0_16px_40px_rgba(44,44,42,0.08)]"
                      : "border-transparent text-text-muted hover:border-stone-light hover:bg-white/70 hover:text-text",
                  )}
                >
                  <p className="text-sm font-medium uppercase tracking-[0.12em]">
                    {link.label}
                  </p>
                  <p className="mt-2 text-sm leading-6">{link.description}</p>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto grid gap-4 rounded-sm border border-stone-light bg-white px-4 py-4 text-sm text-text-muted">
            <div>
              <p className="eyebrow text-moss">Signed In</p>
              <p className="mt-2 break-all text-text">{sessionEmail}</p>
            </div>
            <div>
              <p className="eyebrow text-moss">Today</p>
              <p className="mt-2 text-text">{todayLabel}</p>
            </div>
            <div className="flex gap-3 pt-1">
              <Link
                href="/"
                className="text-xs font-medium uppercase tracking-[0.16em] text-text-muted hover:text-moss"
              >
                View Site
              </Link>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="text-xs font-medium uppercase tracking-[0.16em] text-text-muted hover:text-earth"
                >
                  Sign Out
                </button>
              </form>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-stone-light/70 bg-cream/90 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-6 lg:px-8">
              <div>
                <p className="eyebrow text-moss">Admin Dashboard</p>
                <p className="text-sm text-text-muted">{todayLabel}</p>
              </div>
              <div className="flex items-center gap-3 lg:hidden">
                <Link
                  href="/"
                  className="hidden text-xs font-medium uppercase tracking-[0.16em] text-text-muted sm:inline"
                >
                  View Site
                </Link>
                <button
                  type="button"
                  onClick={() => setIsOpen((current) => !current)}
                  aria-expanded={isOpen}
                  aria-controls="admin-mobile-nav"
                  className="text-text"
                >
                  <AdminMenuIcon open={isOpen} />
                </button>
              </div>
            </div>
            <div
              id="admin-mobile-nav"
              className={cn(
                "overflow-hidden border-t border-stone-light/70 transition-[max-height] duration-300 lg:hidden",
                isOpen ? "max-h-80" : "max-h-0",
              )}
            >
              <div className="grid gap-3 px-4 py-4 md:px-6">
                {adminLinks.map((link) => {
                  const active = pathname === link.href;

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "rounded-sm border px-4 py-4 text-sm",
                        active
                          ? "border-moss bg-moss-pale text-text"
                          : "border-stone-light bg-white text-text-muted",
                      )}
                    >
                      <span className="block font-medium uppercase tracking-[0.12em] text-text">
                        {link.label}
                      </span>
                      <span className="mt-2 block leading-6">{link.description}</span>
                    </Link>
                  );
                })}
                <div className="grid gap-2 rounded-sm border border-stone-light bg-white px-4 py-4 text-sm text-text-muted">
                  <p className="break-all text-text">{sessionEmail}</p>
                  <form action={logoutAction}>
                    <button
                      type="submit"
                      className="w-fit text-xs font-medium uppercase tracking-[0.16em] text-earth"
                    >
                      Sign Out
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 py-6 md:px-6 lg:px-8 lg:py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
